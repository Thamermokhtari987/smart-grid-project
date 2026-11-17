import { SolarForecastHour } from '../types';

/** Sfax/Tunisia default used by the original dashboard deployment. */
export const DEFAULT_FORECAST_LATITUDE = 34.74;
export const DEFAULT_FORECAST_LONGITUDE = 10.76;

/** Default array geometry used when the operator has not configured panel area separately. */
export const DEFAULT_PANEL_AREA_M2 = 90;
/** Monocrystalline module efficiency at Standard Test Conditions. */
export const DEFAULT_PANEL_EFFICIENCY = 0.2;
/** Cell temperature above which linear derating applies. */
export const STC_CELL_TEMPERATURE_C = 25;
/** -0.4% of nominal power per °C above 25 °C. */
export const TEMPERATURE_DERATE_PER_C = 0.004;
export const HEAVY_CLOUD_THRESHOLD_PCT = 60;
export const HEAVY_CLOUD_RESERVE_PCT = 45;
export const LOW_SOLAR_DAYLIGHT_HOURS = 6;

const FORECAST_CACHE_TTL_MS = 15 * 60 * 1000;

export interface ForecastCoordinates {
  latitude: number;
  longitude: number;
}

export interface SolarForecastResult {
  hours: SolarForecastHour[];
  averageCloudCoverPct: number;
  maxCloudCoverPct: number;
  averageRadiationWm2: number;
  lowSolarHours: number;
  heavyCloud: boolean;
  alertReason: string | null;
  min_soc_reserve: number;
  recommendedReservePct: number;
  coordinates: ForecastCoordinates;
}

interface CachedForecast {
  expiresAt: number;
  value: SolarForecastResult;
}

const forecastCache = new Map<string, CachedForecast>();

/**
 * Build the Open-Meteo request URL. With the default coordinates this returns
 * the exact historical endpoint:
 * https://api.open-meteo.com/v1/forecast?latitude=34.74&longitude=10.76&hourly=shortwave_radiation,temperature_2m,cloud_cover
 */
export function buildOpenMeteoUrl(
  latitude: number = DEFAULT_FORECAST_LATITUDE,
  longitude: number = DEFAULT_FORECAST_LONGITUDE,
): string {
  const safeLatitude = Number.isFinite(latitude) ? latitude : DEFAULT_FORECAST_LATITUDE;
  const safeLongitude = Number.isFinite(longitude) ? longitude : DEFAULT_FORECAST_LONGITUDE;
  return `https://api.open-meteo.com/v1/forecast?latitude=${safeLatitude}&longitude=${safeLongitude}&hourly=shortwave_radiation,temperature_2m,cloud_cover`;
}

/**
 * Convert irradiance into DC panel output using module area, efficiency and a
 * linear temperature derating of -0.4%/°C above the 25 °C STC cell temperature.
 *
 * P(W) = G(W/m²) × A(m²) × η × [1 - 0.004 × max(0, Tcell - 25)]
 * Tcell ≈ Tambient + 0.03 × G  (typical NOCT-based approximation)
 */
export function calculateSolarPowerW(
  shortwaveRadiationWm2: number,
  temperatureC: number,
  panelAreaM2: number = DEFAULT_PANEL_AREA_M2,
  panelEfficiency: number = DEFAULT_PANEL_EFFICIENCY,
): number {
  const radiation = Math.max(0, Number(shortwaveRadiationWm2) || 0);
  const ambient = Number(temperatureC) || 0;
  const cellTemperatureC = ambient + 0.03 * radiation;
  const temperatureDerate = temperatureDerateFor(cellTemperatureC);
  const powerW = radiation * panelAreaM2 * Math.max(0, Math.min(1, panelEfficiency)) * temperatureDerate;
  return Math.max(0, Math.round(powerW));
}

export function temperatureDerateFor(cellTemperatureC: number): number {
  const excess = Math.max(0, cellTemperatureC - STC_CELL_TEMPERATURE_C);
  return Math.max(0.6, 1 - TEMPERATURE_DERATE_PER_C * excess);
}

function hourOf(time: string): number {
  const match = /T(\d{2}):/.exec(time);
  return match ? Number(match[1]) : 0;
}

function circularHourWindow<T>(values: T[], currentHour: number, length: number): T[] {
  if (values.length === 0) return [];

  const start = Math.max(0, values.findIndex((_, index) => index === currentHour));
  const ordered = [...values.slice(start), ...values.slice(0, start)];
  return ordered.slice(0, Math.min(length, ordered.length));
}

function buildAlertReason(
  averageCloudCoverPct: number,
  maxCloudCoverPct: number,
  lowSolarHours: number,
  averageRadiationWm2: number,
): string | null {
  if (averageCloudCoverPct >= HEAVY_CLOUD_THRESHOLD_PCT) {
    return `24h average cloud cover ${averageCloudCoverPct}% (threshold ${HEAVY_CLOUD_THRESHOLD_PCT}%)`;
  }
  if (maxCloudCoverPct >= 90) {
    return `Peak cloud cover ${maxCloudCoverPct}% in the next 24h`;
  }
  if (lowSolarHours >= LOW_SOLAR_DAYLIGHT_HOURS) {
    return `${lowSolarHours} low-solar daylight hours (average radiation ${averageRadiationWm2} W/m²)`;
  }
  return null;
}

/**
 * Fetch the Open-Meteo hourly forecast for the configured coordinates and
 * derive the next 24 hours of PV output plus the cloud-driven SOC recommendation.
 */
export async function fetchSolarForecast(options?: {
  force?: boolean;
  latitude?: number;
  longitude?: number;
  panelAreaM2?: number;
  panelEfficiency?: number;
  baseReservePct?: number;
}): Promise<SolarForecastResult> {
  const latitude = options?.latitude ?? DEFAULT_FORECAST_LATITUDE;
  const longitude = options?.longitude ?? DEFAULT_FORECAST_LONGITUDE;
  const panelAreaM2 = options?.panelAreaM2 ?? DEFAULT_PANEL_AREA_M2;
  const panelEfficiency = options?.panelEfficiency ?? DEFAULT_PANEL_EFFICIENCY;
  const baseReservePct = options?.baseReservePct ?? 30;

  const cacheKey = [latitude, longitude, panelAreaM2, panelEfficiency, baseReservePct].join('|');
  const now = Date.now();
  const cached = forecastCache.get(cacheKey);
  if (!options?.force && cached && cached.expiresAt > now) {
    return cached.value;
  }

  const response = await fetch(buildOpenMeteoUrl(latitude, longitude));
  if (!response.ok) {
    throw new Error(`Open-Meteo request failed (${response.status})`);
  }

  const payload = await response.json() as {
    hourly?: {
      time?: string[];
      shortwave_radiation?: (number | null)[];
      temperature_2m?: (number | null)[];
      cloud_cover?: (number | null)[];
    };
  };

  const hourly = payload.hourly;
  if (!hourly?.time?.length) {
    throw new Error('Open-Meteo returned no hourly forecast');
  }

  const currentHour = new Date().getHours();
  const times = circularHourWindow(hourly.time, currentHour, 24);
  const radiationValues = circularHourWindow(hourly.shortwave_radiation || [], currentHour, 24);
  const temperatureValues = circularHourWindow(hourly.temperature_2m || [], currentHour, 24);
  const cloudValues = circularHourWindow(hourly.cloud_cover || [], currentHour, 24);

  const hours: SolarForecastHour[] = times.map((time, index) => {
    const radiation = Number(radiationValues[index] ?? 0) || 0;
    const temperature = Number(temperatureValues[index] ?? 25) || 25;
    const cloudCover = Number(cloudValues[index] ?? 0) || 0;
    const predictedSolarW = calculateSolarPowerW(radiation, temperature, panelAreaM2, panelEfficiency);
    const cellTemperatureC = temperature + 0.03 * radiation;
    const temperatureDerate = temperatureDerateFor(cellTemperatureC);

    return {
      offsetHours: index,
      hourLabel: `${String(hourOf(time)).padStart(2, '0')}:00`,
      time,
      shortwaveRadiationWm2: Number(radiation.toFixed(1)),
      temperatureC: Number(temperature.toFixed(1)),
      cloudCoverPct: Number(cloudCover.toFixed(0)),
      cellTemperatureC: Number(cellTemperatureC.toFixed(1)),
      temperatureDerate: Number(temperatureDerate.toFixed(3)),
      predictedSolarW,
      predictedSolarKw: Number((predictedSolarW / 1000).toFixed(2)),
    };
  });

  const averageCloudCoverPct = hours.length
    ? hours.reduce((sum, hour) => sum + hour.cloudCoverPct, 0) / hours.length
    : 0;
  const maxCloudCoverPct = hours.reduce((max, hour) => Math.max(max, hour.cloudCoverPct), 0);
  const averageRadiationWm2 = hours.length
    ? hours.reduce((sum, hour) => sum + hour.shortwaveRadiationWm2, 0) / hours.length
    : 0;
  const daylightHours = hours.filter((hour) => {
    const hourNumber = Number(hour.hourLabel.slice(0, 2));
    return hourNumber >= 6 && hourNumber <= 18;
  });
  const lowSolarHours = daylightHours.filter((hour) => (
    hour.cloudCoverPct >= 70 || hour.predictedSolarKw < 1.2
  )).length;

  const alertReason = buildAlertReason(
    averageCloudCoverPct,
    maxCloudCoverPct,
    lowSolarHours,
    averageRadiationWm2,
  );
  const heavyCloud = alertReason !== null;
  const min_soc_reserve = heavyCloud
    ? Math.min(70, Math.max(baseReservePct + 15, HEAVY_CLOUD_RESERVE_PCT))
    : baseReservePct;

  const value: SolarForecastResult = {
    hours,
    averageCloudCoverPct: Number(averageCloudCoverPct.toFixed(0)),
    maxCloudCoverPct: Number(maxCloudCoverPct.toFixed(0)),
    averageRadiationWm2: Number(averageRadiationWm2.toFixed(0)),
    lowSolarHours,
    heavyCloud,
    alertReason,
    min_soc_reserve,
    recommendedReservePct: min_soc_reserve,
    coordinates: { latitude, longitude },
  };

  forecastCache.set(cacheKey, { expiresAt: now + FORECAST_CACHE_TTL_MS, value });
  return value;
}

export function getCachedSolarForecast(
  latitude: number = DEFAULT_FORECAST_LATITUDE,
  longitude: number = DEFAULT_FORECAST_LONGITUDE,
): SolarForecastResult | null {
  const cached = forecastCache.get(`${latitude}|${longitude}|${DEFAULT_PANEL_AREA_M2}|${DEFAULT_PANEL_EFFICIENCY}|30`);
  return cached && cached.expiresAt > Date.now() ? cached.value : null;
}
