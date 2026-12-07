export interface SystemKPIs {
  solarProductionKw: number;
  totalConsumptionKw: number;
  requestedConsumptionKw: number;
  availableBatteryEnergyKwh: number;
  avgBatteryChargePct: number;
  activeZonesCount: number;
  totalZonesCount: number;
  totalEnergySoldKwh: number;
  totalRevenueSoldTnd: number;
  netPowerBalanceKw: number;
  systemState: 'SURPLUS' | 'BALANCED' | 'DEFICIT' | 'CRITICAL';
  gridImportKw: number;
  gridExportKw: number;
}

export type ZoneShedReason = 'AUTOMATIC' | 'BLACKOUT' | 'MANUAL' | null;

/** Live EMS state shared by the API, SystemContext, Overview and Zones pages. */
export interface ZonePowerState {
  zoneNumber: number;
  savedConnected: boolean;
  active: boolean;
  shed: boolean;
  shedReason: ZoneShedReason;
  nominalKw: number;
  requestedKw: number;
  activeKw: number;
  boosted: boolean;
}

export interface PowerBalanceState {
  solarKw: number;
  batteryDischargeKw: number;
  gridImportKw: number;
  gridExportKw: number;
  gridImportCapKw: number | null;
  availableSupplyKw: number;
  activeLoadKw: number;
  requestedLoadKw: number;
  balanced: boolean;
}

export interface Zone {
  id: string;
  zoneNumber: number;
  name: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  priorityLevel: number;
  defaultConsumption: number;
  currentConsumption: number;
  dailyConsumption: number;
  monthlyConsumption: number;
  maxLimit: number;
  isConnected: boolean;
  reductionPercent: number;
  color: string;
  appliances?: Appliance[];
  /** Live EMS view; saved records from the API are never mutated. */
  nominalConsumptionKw?: number;
  savedConnected?: boolean;
  shedReason?: ZoneShedReason;
}

export interface LivePowerState {
  zones: ZonePowerState[];
  balance: PowerBalanceState;
}

export interface Appliance {
  id: string;
  name: string;
  category: string;
  zoneId: string;
  zone?: Zone;
  nominalPower: number;
  dailyHours: number;
  operatingFreq: number;
  installationDate: string;
  ageYears: number;
  efficiency: number;
  status: 'ON' | 'OFF' | 'REDUCED';
  energyClass: string;
  degradationRate: number;
  maintenanceCondition: string;
  baselineKwh: number;
  estimatedDailyKwh: number;
  estimatedMonthlyKwh: number;
}

export interface Battery {
  id: string;
  batteryNumber: number;
  name: string;
  capacity: number;
  soc: number;
  soh: number;
  minSoc: number;
  maxSoc: number;
  maxChargeKw: number;
  maxDischargeKw: number;
  chargingStatus: 'IDLE' | 'CHARGING' | 'DISCHARGING' | 'FAULT';
  priority: number;
  storedEnergy: number;
  availableEnergy: number;
  roundtripEff?: number;
}

export interface DistributionDecision {
  id: string;
  timestamp: string;
  reason: string;
  situation: 'SURPLUS' | 'DEFICIT' | 'BALANCED' | 'CRITICAL' | 'NORMAL' | 'CONFIG_CHANGE' | 'DISCONNECTED';
  action: string;
  affectedEntity: string;
  mode: 'AUTOMATIC' | 'MANUAL' | 'ECO';
}

export interface NotificationItem {
  id: string;
  timestamp: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFORMATION';
  title: string;
  description: string;
  entityType?: string;
  entityId?: string;
  isRead: boolean;
}

export interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  solarFactor: number;
  zone1Multiplier: number;
  zone2Multiplier: number;
  zone3Multiplier: number;
  zone4Multiplier: number;
  battery1Soc: number;
  battery2Soc: number;
  battery3Soc: number;
  isPreset: boolean;
}

export interface StegBracketLine {
  bracketName: string;
  minKwh: number;
  maxKwh: number;
  consumedKwhInBracket: number;
  rateTnd: number;
  amountHtTnd: number;
  vatRate: number;
  vatAmountTnd: number;
}

export interface StegBillResult {
  customerType: string;
  contractedPowerKva: number;
  billingPeriodMonths: number;
  totalGrossKwh: number;
  solarSelfConsumedKwh: number;
  netBilledGridKwh: number;
  averageMonthlyKwh: number;
  bracketBreakdown: StegBracketLine[];
  energyCostHtTnd: number;
  fixedPowerFeeHtTnd: number;
  fixedPowerFeeVatTnd: number;
  totalHtTnd: number;
  energyVatTnd: number;
  totalVatTnd: number;
  municipalTaxClTnd: number;
  energyTransitionFundFteTnd: number;
  rttTaxTnd: number;
  stampDutyTnd: number;
  totalTaxesAndFeesTnd: number;
  totalTtcTnd: number;
  solarExportRevenueTnd: number;
  netPayableAfterSolarTnd: number;
  isSimulated: boolean;
  tariffVersionName: string;
  disclaimer: string;
}

export interface SystemSettings {
  id: string;
  platformName: string;
  currency: string;
  language: string;
  timezone: string;
  operatingMode: 'AUTOMATIC' | 'MANUAL' | 'ECO';
  autoSellEnabled: boolean;
  sellPriceTnd: number;
  minBatteryReservePct: number;
  forecastLatitude: number;
  forecastLongitude: number;
  panelAreaM2: number;
  panelEfficiency: number;
  exportThresholdKw: number;
  co2FactorKgPerKwh: number;
  simulationSpeed: number;
  defaultSolarCapacity: number;
}

export interface SolarForecastHour {
  offsetHours: number;
  hourLabel: string;
  time: string;
  shortwaveRadiationWm2: number;
  temperatureC: number;
  cloudCoverPct: number;
  cellTemperatureC: number;
  temperatureDerate: number;
  predictedSolarW: number;
  predictedSolarKw: number;
}

export interface WeatherStatus {
  min_soc_reserve: number | null;
  cloudCoverPct: number | null;
  averageRadiationWm2?: number | null;
  lowSolarHours?: number | null;
  heavyCloud: boolean;
  alertReason?: string | null;
  checkedAt: string | null;
}

export type ZoneNumber = 1 | 2 | 3 | 4;

export interface SurvivalEstimate {
  usableEnergyKwh: number;
  totalCapacityKwh: number;
  criticalLoadKw: number;
  allPriorityLoadKw: number;
  criticalHours: number;
  criticalDeadline: Date | null;
  zone3ShedHours: number;
  zone3ShedAt: Date | null;
  zone2ShedHours: number;
  zone2ShedAt: Date | null;
  zone1OnlyHours: number;
  zone1OnlyDeadline: Date | null;
  boostedZone?: ZoneNumber | null;
  boostExtraLoadKw?: number;
}

export interface ZoneBoost {
  zoneNumber: ZoneNumber;
  expiresAt: string;
  active: boolean;
  remainingMinutes: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary_bullets: string[];
  prosumer_tip: string;
  topic: 'solar' | 'storage' | 'grid';
  source_name: string;
  source_url: string;
  publishedAt: string | null;
}

export interface NewsAgentResponse {
  articles: NewsArticle[];
  source: 'groq' | 'mock';
  model: string | null;
  generatedAt: string;
}
