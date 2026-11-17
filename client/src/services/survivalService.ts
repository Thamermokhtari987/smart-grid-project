import { Battery, SolarForecastHour, SurvivalEstimate, Zone, ZoneNumber } from '../types';

const DEFAULT_ZONE_LOADS = [5, 4, 6, 3];
const DEFAULT_BATTERIES = [
  { capacity: 20, soc: 95, minSoc: 20 },
  { capacity: 15, soc: 70, minSoc: 20 },
  { capacity: 10, soc: 45, minSoc: 20 },
];

/** Zone 4 is shed immediately; Zone 3 follows after a short, visible staging delay. */
export const BLACKOUT_STAGE2_DELAY_MS = 8000;

export interface ActiveZoneBoost {
  zoneNumber: ZoneNumber;
  remainingMinutes?: number;
}

interface SurvivalParams {
  forecast: SolarForecastHour[];
  zones: Zone[];
  batteries: Battery[];
  reservePct: number;
  isBlackout?: boolean;
  shedZones?: number[];
  zoneBoost?: ActiveZoneBoost | null;
  now?: Date;
}

function defaultSolarForHour(hour: number): number {
  if (hour < 6 || hour > 18.5) return 0;
  return 16.5 * Math.sin(((hour - 6) / 12.5) * Math.PI);
}

export function getBlackoutStage(startedAt: string | null, now: Date = new Date()): 0 | 1 | 2 {
  if (!startedAt) return 0;
  const started = new Date(startedAt).getTime();
  if (Number.isNaN(started)) return 0;
  return now.getTime() - started >= BLACKOUT_STAGE2_DELAY_MS ? 2 : 1;
}

export function getBlackoutShedZones(stage: 0 | 1 | 2): number[] {
  if (stage === 2) return [3, 4];
  if (stage === 1) return [4];
  return [];
}

function simulatedHours(params: {
  usableEnergyKwh: number;
  totalCapacityKwh: number;
  loadKw: number;
  boostExtraLoadKw?: number;
  forecast: SolarForecastHour[];
  now: Date;
}): { hours: number; deadline: Date | null } {
  let energy = params.usableEnergyKwh;
  const horizonHours = 24;
  const nowHour = params.now.getHours();

  for (let index = 0; index < horizonHours; index += 1) {
    const forecastHour = params.forecast[index];
    const hour = forecastHour
      ? Number(forecastHour.hourLabel.slice(0, 2))
      : (nowHour + index) % 24;
    const solarKw = forecastHour ? forecastHour.predictedSolarKw : defaultSolarForHour(hour);
    // A one-hour boost only affects the first hour of the projection horizon.
    const loadKw = params.loadKw + (index === 0 ? params.boostExtraLoadKw || 0 : 0);
    const netLoadKw = Math.max(0, loadKw - solarKw);

    if (netLoadKw > 0) {
      const energyBeforeHour = energy;
      energy -= netLoadKw;

      if (energy <= 0) {
        // Interpolate inside the hour so 18h30m is displayed instead of 19h.
        const fraction = Math.max(0.02, Math.min(1, energyBeforeHour / netLoadKw));
        const hours = index + fraction;
        return {
          hours,
          deadline: new Date(params.now.getTime() + hours * 60 * 60 * 1000),
        };
      }
    } else {
      // Surplus recharges the bank, capped by the installed storage capacity.
      energy = Math.min(params.totalCapacityKwh, energy + Math.min(6, -netLoadKw) * 0.9);
    }
  }

  return {
    hours: horizonHours + 1,
    deadline: new Date(params.now.getTime() + (horizonHours + 1) * 60 * 60 * 1000),
  };
}

/** Estimate how long priority zones remain supplied before reserve is exhausted. */
export function estimateSurvivalHorizon(params: SurvivalParams): SurvivalEstimate {
  const now = params.now ?? new Date();
  const reservePct = Math.max(0, Number(params.reservePct) || 0);
  const shedZones = params.shedZones || (params.isBlackout ? [3, 4] : []);

  const batteries = params.batteries.length
    ? params.batteries.map((battery) => ({
        capacity: Number(battery.capacity) || 0,
        soc: Number(battery.soc) || 0,
        minSoc: Number(battery.minSoc) || 0,
      }))
    : DEFAULT_BATTERIES;

  const totalCapacityKwh = batteries.reduce((sum, battery) => sum + battery.capacity, 0);
  const usableEnergyKwh = batteries.reduce((sum, battery) => {
    const protectedSoc = Math.max(battery.minSoc, reservePct);
    return sum + Math.max(0, (battery.capacity * (battery.soc - protectedSoc)) / 100);
  }, 0);

  const loadOf = (zoneNumber: number): number => {
    const zone = params.zones.find((item) => item.zoneNumber === zoneNumber);
    return zone ? Number(zone.currentConsumption) || 0 : DEFAULT_ZONE_LOADS[zoneNumber - 1];
  };

  const zone1Kw = loadOf(1);
  const zone2Kw = loadOf(2);
  const zone3Kw = loadOf(3);

  const boost = params.zoneBoost;
  // A boosted zone consumes 25% more. If it was shed, the boost temporarily
  // restores it at that higher level, so the extra draw is the full boosted load.
  const boostExtraLoadKw = boost
    ? (shedZones.includes(boost.zoneNumber) ? 1.25 : 0.25) * loadOf(boost.zoneNumber)
    : 0;

  const criticalLoadKw = Math.max(0.1, zone1Kw + zone2Kw);
  const allPriorityLoadKw = Math.max(
    0.1,
    zone1Kw + zone2Kw + (shedZones.includes(3) ? 0 : zone3Kw),
  );
  const zone1OnlyLoadKw = Math.max(0.1, zone1Kw);

  const simulation = (loadKw: number) => simulatedHours({
    usableEnergyKwh,
    totalCapacityKwh,
    loadKw,
    boostExtraLoadKw,
    forecast: params.forecast,
    now,
  });

  const critical = simulation(criticalLoadKw);
  const zone3 = simulation(allPriorityLoadKw);
  const zone2 = simulation(zone1OnlyLoadKw);
  const zone1Only = simulation(zone1OnlyLoadKw);

  return {
    usableEnergyKwh: Number(usableEnergyKwh.toFixed(2)),
    totalCapacityKwh: Number(totalCapacityKwh.toFixed(2)),
    criticalLoadKw: Number(criticalLoadKw.toFixed(2)),
    allPriorityLoadKw: Number(allPriorityLoadKw.toFixed(2)),
    criticalHours: critical.hours,
    criticalDeadline: critical.deadline,
    zone3ShedHours: zone3.hours,
    zone3ShedAt: zone3.deadline,
    zone2ShedHours: zone2.hours,
    zone2ShedAt: zone2.deadline,
    zone1OnlyHours: zone1Only.hours,
    zone1OnlyDeadline: zone1Only.deadline,
    boostedZone: boost?.zoneNumber ?? null,
    boostExtraLoadKw: Number(boostExtraLoadKw.toFixed(2)),
  };
}

export function formatCountdown(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return [hours, minutes, secs].map((part) => String(part).padStart(2, '0')).join(':');
}

/** Format a fractional duration as `18h 30m` (or `18h` when exact). */
export function formatHoursMinutes(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return '--';
  if (hours > 24) return '24h+';

  const totalMinutes = Math.max(1, Math.round(hours * 60));
  const wholeHours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes
    ? `${wholeHours}h ${String(minutes).padStart(2, '0')}m`
    : `${wholeHours}h`;
}

export function formatHoursLabel(hours: number): string {
  return formatHoursMinutes(hours);
}
