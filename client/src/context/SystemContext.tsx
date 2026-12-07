import React, { createContext, useContext, useEffect, useState, useCallback, useRef, useMemo } from 'react';
import {
  SystemKPIs,
  SystemSettings,
  NotificationItem,
  Zone,
  Battery,
  SolarForecastHour,
  SurvivalEstimate,
  WeatherStatus,
  ZoneBoost,
  ZoneNumber,
  ZonePowerState,
  PowerBalanceState,
} from '../types';
import { api } from '../services/api';
import { fetchSolarForecast } from '../services/meteoService';
import {
  estimateSurvivalHorizon,
  getBlackoutShedZones,
  getBlackoutStage,
} from '../services/survivalService';
import { useLanguage } from './LanguageContext';

interface SystemContextType {
  kpis: SystemKPIs | null;
  settings: SystemSettings | null;
  mode: 'AUTOMATIC' | 'MANUAL' | 'ECO';
  unreadAlertsCount: number;
  recentAlerts: NotificationItem[];
  isLoading: boolean;
  error: string | null;
  zones: Zone[];
  batteries: Battery[];
  forecast: SolarForecastHour[];
  survival: SurvivalEstimate | null;
  weather: WeatherStatus | null;
  effectiveMinSocReservePct: number;
  isBlackout: boolean;
  blackoutStartedAt: string | null;
  blackoutStage: 0 | 1 | 2;
  shedZones: number[];
  zonePowerState: ZonePowerState[];
  powerBalance: PowerBalanceState | null;
  zoneBoost: ZoneBoost | null;
  refreshSystem: () => Promise<void>;
  refreshWeather: () => Promise<void>;
  updateOperatingMode: (newMode: 'AUTOMATIC' | 'MANUAL' | 'ECO') => Promise<void>;
  toggleBlackout: () => Promise<void>;
  enableZoneBoost: (zoneNumber: ZoneNumber) => Promise<void>;
  cancelZoneBoost: () => Promise<void>;
  overrideZoneActive: (zoneNumber: ZoneNumber, active: boolean) => Promise<void>;
  markAlertRead: (id: string) => Promise<void>;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

const FALLBACK_KPIS: SystemKPIs = {
  solarProductionKw: 12.4,
  totalConsumptionKw: 14.2,
  requestedConsumptionKw: 14.2,
  availableBatteryEnergyKwh: 32.5,
  avgBatteryChargePct: 70.0,
  activeZonesCount: 4,
  totalZonesCount: 4,
  totalEnergySoldKwh: 124.6,
  totalRevenueSoldTnd: 31.15,
  netPowerBalanceKw: -1.8,
  systemState: 'DEFICIT',
  gridImportKw: 0,
  gridExportKw: 0,
};

export const SystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useLanguage();
  const [kpis, setKpis] = useState<SystemKPIs | null>(null);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [mode, setMode] = useState<'AUTOMATIC' | 'MANUAL' | 'ECO'>('AUTOMATIC');
  const [unreadAlertsCount, setUnreadAlertsCount] = useState<number>(0);
  const [recentAlerts, setRecentAlerts] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [rawZones, setRawZones] = useState<Zone[]>([]);
  const [zonePowerState, setZonePowerState] = useState<ZonePowerState[]>([]);
  const [powerBalance, setPowerBalance] = useState<PowerBalanceState | null>(null);
  const [batteries, setBatteries] = useState<Battery[]>([]);
  const [forecast, setForecast] = useState<SolarForecastHour[]>([]);
  const [survival, setSurvival] = useState<SurvivalEstimate | null>(null);
  const [weather, setWeather] = useState<WeatherStatus | null>(null);
  const [effectiveMinSocReservePct, setEffectiveMinSocReservePct] = useState<number>(30);
  const [isBlackout, setIsBlackout] = useState<boolean>(false);
  const [blackoutStartedAt, setBlackoutStartedAt] = useState<string | null>(null);
  const [blackoutStage, setBlackoutStage] = useState<0 | 1 | 2>(0);
  const [zoneBoost, setZoneBoostState] = useState<ZoneBoost | null>(null);
  const weatherAlertSentRef = useRef<string | null>(null);

  /** Live EMS states are the single source of truth for every consumer. */
  const resolvedZoneStates = useMemo<ZonePowerState[]>(() => {
    if (zonePowerState.length) return zonePowerState;
    return rawZones.map((zone) => ({
      zoneNumber: zone.zoneNumber,
      savedConnected: zone.isConnected,
      active: zone.isConnected,
      shed: !zone.isConnected,
      shedReason: zone.isConnected ? null : 'MANUAL',
      nominalKw: zone.currentConsumption,
      requestedKw: zone.currentConsumption,
      activeKw: zone.isConnected ? zone.currentConsumption : 0,
      boosted: false,
    }));
  }, [zonePowerState, rawZones]);

  const zones = useMemo<Zone[]>(() => rawZones.map((zone) => {
    const state = resolvedZoneStates.find((item) => item.zoneNumber === zone.zoneNumber);
    if (!state) return zone;
    return {
      ...zone,
      isConnected: state.active,
      currentConsumption: state.activeKw,
      nominalConsumptionKw: state.nominalKw,
      savedConnected: state.savedConnected,
      shedReason: state.shedReason,
      reductionPercent: state.shed
        ? 100
        : state.requestedKw > state.activeKw
          ? 0
          : zone.reductionPercent,
    };
  }), [rawZones, resolvedZoneStates]);

  const shedZones = useMemo(() => {
    const fromLiveState = resolvedZoneStates
      .filter((state) => state.shed)
      .map((state) => state.zoneNumber);
    // Local stage timer gives immediate island-mode feedback between 4 s polls.
    const staged = isBlackout && blackoutStartedAt
      ? getBlackoutShedZones(blackoutStage).filter((number) => zoneBoost?.zoneNumber !== number)
      : [];
    return Array.from(new Set([...fromLiveState, ...staged])).sort((a, b) => a - b);
  }, [resolvedZoneStates, isBlackout, blackoutStartedAt, blackoutStage, zoneBoost]);

  const refreshSystem = useCallback(async () => {
    try {
      const [statusRes, alertsRes] = await Promise.all([
        api.getSystemStatus(),
        api.getAlerts(undefined, false),
      ]);

      setKpis(statusRes.kpis);
      setSettings(statusRes.settings);
      setMode(statusRes.mode);
      setWeather(statusRes.weather);
      setZonePowerState(statusRes.powerState?.zones ?? []);
      setPowerBalance(statusRes.powerState?.balance ?? null);
      setEffectiveMinSocReservePct(
        statusRes.blackout?.effectiveMinSocReservePct ?? statusRes.settings?.minBatteryReservePct ?? 30,
      );
      setIsBlackout(Boolean(statusRes.blackout?.active));
      setBlackoutStartedAt(statusRes.blackout?.startedAt ?? null);
      setBlackoutStage(statusRes.blackout?.stage ?? getBlackoutStage(statusRes.blackout?.startedAt ?? null));
      setZoneBoostState(statusRes.blackout?.zoneBoost ?? null);
      setRecentAlerts(alertsRes);
      setUnreadAlertsCount(alertsRes.filter((alert) => !alert.isRead).length);
      setError(null);
    } catch (err: any) {
      console.warn('System poll error:', err.message);
      // Keep the UI interactive even before the server starts.
      setKpis((prev) => prev ?? FALLBACK_KPIS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSystem();
    const interval = setInterval(refreshSystem, 4000);
    return () => clearInterval(interval);
  }, [refreshSystem]);

  useEffect(() => {
    Promise.all([api.getZones(), api.getBatteries()])
      .then(([zoneRes, batteryRes]) => {
        setRawZones(zoneRes);
        setBatteries(batteryRes);
      })
      .catch((err) => console.warn('Zone/battery snapshot error:', err.message));
  }, []);

  // Advance the staged shedding locally every second so the UI is not tied to
  // the 4-second system poll.
  useEffect(() => {
    if (!isBlackout || !blackoutStartedAt) {
      setBlackoutStage(0);
      return;
    }
    const updateStage = () => {
      setBlackoutStage(getBlackoutStage(blackoutStartedAt));
    };
    updateStage();
    const timer = setInterval(updateStage, 1000);
    return () => clearInterval(timer);
  }, [isBlackout, blackoutStartedAt]);

  const forecastLatitude = settings?.forecastLatitude;
  const forecastLongitude = settings?.forecastLongitude;
  const panelAreaM2 = settings?.panelAreaM2;
  const panelEfficiency = settings?.panelEfficiency;
  const baseReservePct = settings?.minBatteryReservePct;

  const refreshWeather = useCallback(async () => {
    try {
      const result = await fetchSolarForecast({
        baseReservePct: baseReservePct ?? 30,
        latitude: forecastLatitude,
        longitude: forecastLongitude,
        panelAreaM2,
        panelEfficiency,
      });
      setForecast(result.hours);
      setWeather((prev) => ({
        ...prev,
        min_soc_reserve: result.min_soc_reserve,
        cloudCoverPct: result.averageCloudCoverPct,
        averageRadiationWm2: result.averageRadiationWm2,
        lowSolarHours: result.lowSolarHours,
        heavyCloud: result.heavyCloud,
        alertReason: result.alertReason,
        checkedAt: new Date().toISOString(),
      }));

      await api.setWeatherReserve({
        min_soc_reserve: result.heavyCloud ? result.min_soc_reserve : null,
        cloudCoverPct: result.averageCloudCoverPct,
        averageRadiationWm2: result.averageRadiationWm2,
        lowSolarHours: result.lowSolarHours,
        heavyCloud: result.heavyCloud,
        alertReason: result.alertReason,
      });

      if (result.heavyCloud) {
        const dayKey = `${new Date().toISOString().slice(0, 10)}|${result.coordinates.latitude}|${result.coordinates.longitude}`;
        if (weatherAlertSentRef.current !== dayKey) {
          await api.createWeatherAlert({
            title: t('weather_alert_title'),
            description: t('weather_alert_desc', {
              reserve: result.min_soc_reserve,
              reason: result.alertReason ?? t('weather_cloud_alert_reason'),
            }),
            severity: 'WARNING',
            entityId: `weather-reserve-${dayKey}`,
          });
          weatherAlertSentRef.current = dayKey;
        }
      } else {
        weatherAlertSentRef.current = null;
      }

      await refreshSystem();
    } catch (err: any) {
      console.warn('Open-Meteo forecast error:', err.message);
    }
  }, [refreshSystem, baseReservePct, forecastLatitude, forecastLongitude, panelAreaM2, panelEfficiency, t]);

  useEffect(() => {
    refreshWeather();
    const interval = setInterval(refreshWeather, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [refreshWeather]);

  useEffect(() => {
    setSurvival(
      estimateSurvivalHorizon({
        forecast,
        zones,
        batteries,
        reservePct: effectiveMinSocReservePct,
        isBlackout,
        shedZones,
        zoneBoost: zoneBoost?.active
          ? { zoneNumber: zoneBoost.zoneNumber, remainingMinutes: zoneBoost.remainingMinutes }
          : null,
      }),
    );
  }, [forecast, zones, batteries, effectiveMinSocReservePct, isBlackout, shedZones, zoneBoost]);

  const updateOperatingMode = async (newMode: 'AUTOMATIC' | 'MANUAL' | 'ECO') => {
    setMode(newMode);
    try {
      await api.setOperatingMode(newMode);
      await refreshSystem();
    } catch (err: any) {
      console.error(err);
    }
  };

  const toggleBlackout = useCallback(async () => {
    try {
      await api.setBlackoutState(!isBlackout);
      await refreshSystem();
    } catch (err: any) {
      console.error(err);
    }
  }, [isBlackout, refreshSystem]);

  const enableZoneBoost = useCallback(async (zoneNumber: ZoneNumber) => {
    try {
      const response = await api.setZoneBoost(zoneNumber, 60);
      setZoneBoostState(response.zoneBoost);
      await refreshSystem();
    } catch (err: any) {
      console.error(err);
    }
  }, [refreshSystem]);

  const cancelZoneBoost = useCallback(async () => {
    try {
      await api.clearZoneBoost();
      setZoneBoostState(null);
      await refreshSystem();
    } catch (err: any) {
      console.error(err);
    }
  }, [refreshSystem]);

  const overrideZoneActive = useCallback(async (zoneNumber: ZoneNumber, active: boolean) => {
    try {
      await api.setZoneOverride(zoneNumber, active);
      await refreshSystem();
    } catch (err: any) {
      console.error(err);
    }
  }, [refreshSystem]);

  const markAlertRead = async (id: string) => {
    try {
      await api.markAlertRead(id);
      setRecentAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, isRead: true } : alert)));
      setUnreadAlertsCount((prev) => Math.max(0, prev - 1));
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <SystemContext.Provider
      value={{
        kpis,
        settings,
        mode,
        unreadAlertsCount,
        recentAlerts,
        isLoading,
        error,
        zones,
        batteries,
        forecast,
        survival,
        weather,
        effectiveMinSocReservePct,
        isBlackout,
        blackoutStartedAt,
        blackoutStage,
        shedZones,
        zonePowerState: resolvedZoneStates,
        powerBalance,
        zoneBoost,
        refreshSystem,
        refreshWeather,
        updateOperatingMode,
        toggleBlackout,
        enableZoneBoost,
        cancelZoneBoost,
        overrideZoneActive,
        markAlertRead,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) throw new Error('useSystem must be used within SystemProvider');
  return context;
};
