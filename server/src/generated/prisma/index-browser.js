
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  email: 'email',
  name: 'name',
  role: 'role',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ZoneScalarFieldEnum = {
  id: 'id',
  zoneNumber: 'zoneNumber',
  name: 'name',
  priority: 'priority',
  priorityLevel: 'priorityLevel',
  defaultConsumption: 'defaultConsumption',
  currentConsumption: 'currentConsumption',
  dailyConsumption: 'dailyConsumption',
  monthlyConsumption: 'monthlyConsumption',
  maxLimit: 'maxLimit',
  isConnected: 'isConnected',
  reductionPercent: 'reductionPercent',
  color: 'color',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ApplianceScalarFieldEnum = {
  id: 'id',
  name: 'name',
  category: 'category',
  zoneId: 'zoneId',
  nominalPower: 'nominalPower',
  dailyHours: 'dailyHours',
  operatingFreq: 'operatingFreq',
  installationDate: 'installationDate',
  ageYears: 'ageYears',
  efficiency: 'efficiency',
  status: 'status',
  energyClass: 'energyClass',
  degradationRate: 'degradationRate',
  maintenanceCondition: 'maintenanceCondition',
  baselineKwh: 'baselineKwh',
  estimatedDailyKwh: 'estimatedDailyKwh',
  estimatedMonthlyKwh: 'estimatedMonthlyKwh',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.BatteryScalarFieldEnum = {
  id: 'id',
  batteryNumber: 'batteryNumber',
  name: 'name',
  capacity: 'capacity',
  soc: 'soc',
  soh: 'soh',
  minSoc: 'minSoc',
  maxSoc: 'maxSoc',
  maxChargeKw: 'maxChargeKw',
  maxDischargeKw: 'maxDischargeKw',
  chargingStatus: 'chargingStatus',
  priority: 'priority',
  storedEnergy: 'storedEnergy',
  availableEnergy: 'availableEnergy',
  roundtripEff: 'roundtripEff',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.EnergyReadingScalarFieldEnum = {
  id: 'id',
  timestamp: 'timestamp',
  solarProduction: 'solarProduction',
  totalConsumption: 'totalConsumption',
  batteryPower: 'batteryPower',
  gridImport: 'gridImport',
  gridExport: 'gridExport',
  netBalance: 'netBalance',
  state: 'state',
  intervalType: 'intervalType'
};

exports.Prisma.SolarProductionScalarFieldEnum = {
  id: 'id',
  timestamp: 'timestamp',
  powerKw: 'powerKw',
  irradiation: 'irradiation',
  temperature: 'temperature',
  weatherCondition: 'weatherCondition'
};

exports.Prisma.EnergyTransactionScalarFieldEnum = {
  id: 'id',
  timestamp: 'timestamp',
  energyKwh: 'energyKwh',
  pricePerKwh: 'pricePerKwh',
  totalAmountTnd: 'totalAmountTnd',
  type: 'type',
  status: 'status'
};

exports.Prisma.SimulationScenarioScalarFieldEnum = {
  id: 'id',
  name: 'name',
  description: 'description',
  solarFactor: 'solarFactor',
  zone1Multiplier: 'zone1Multiplier',
  zone2Multiplier: 'zone2Multiplier',
  zone3Multiplier: 'zone3Multiplier',
  zone4Multiplier: 'zone4Multiplier',
  battery1Soc: 'battery1Soc',
  battery2Soc: 'battery2Soc',
  battery3Soc: 'battery3Soc',
  isPreset: 'isPreset',
  createdAt: 'createdAt'
};

exports.Prisma.SimulationResultScalarFieldEnum = {
  id: 'id',
  scenarioName: 'scenarioName',
  timestamp: 'timestamp',
  initialDeficitSurplus: 'initialDeficitSurplus',
  finalDeficitSurplus: 'finalDeficitSurplus',
  zonesShed: 'zonesShed',
  batteriesUsed: 'batteriesUsed',
  energyExported: 'energyExported',
  financialImpactTnd: 'financialImpactTnd',
  decisionLogs: 'decisionLogs'
};

exports.Prisma.DistributionDecisionScalarFieldEnum = {
  id: 'id',
  timestamp: 'timestamp',
  reason: 'reason',
  situation: 'situation',
  action: 'action',
  affectedEntity: 'affectedEntity',
  mode: 'mode'
};

exports.Prisma.NotificationScalarFieldEnum = {
  id: 'id',
  timestamp: 'timestamp',
  severity: 'severity',
  title: 'title',
  description: 'description',
  entityType: 'entityType',
  entityId: 'entityId',
  isRead: 'isRead'
};

exports.Prisma.TariffVersionScalarFieldEnum = {
  id: 'id',
  name: 'name',
  version: 'version',
  effectiveFrom: 'effectiveFrom',
  effectiveTo: 'effectiveTo',
  customerCategory: 'customerCategory',
  powerFeePerKva: 'powerFeePerKva',
  isActive: 'isActive',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.TariffBracketScalarFieldEnum = {
  id: 'id',
  tariffVersionId: 'tariffVersionId',
  minKwh: 'minKwh',
  maxKwh: 'maxKwh',
  pricePerKwhTnd: 'pricePerKwhTnd',
  vatRate: 'vatRate'
};

exports.Prisma.ElectricityBillScalarFieldEnum = {
  id: 'id',
  customerType: 'customerType',
  contractedPowerKva: 'contractedPowerKva',
  billingPeriodMonths: 'billingPeriodMonths',
  startPeriod: 'startPeriod',
  endPeriod: 'endPeriod',
  totalKwh: 'totalKwh',
  solarDeductionKwh: 'solarDeductionKwh',
  netKwh: 'netKwh',
  energyCostTnd: 'energyCostTnd',
  fixedPowerFeeTnd: 'fixedPowerFeeTnd',
  vatTnd: 'vatTnd',
  municipalTaxTnd: 'municipalTaxTnd',
  energyTransitionTaxTnd: 'energyTransitionTaxTnd',
  rttTaxTnd: 'rttTaxTnd',
  totalTtcTnd: 'totalTtcTnd',
  isSimulated: 'isSimulated',
  createdAt: 'createdAt'
};

exports.Prisma.MonthlyReportScalarFieldEnum = {
  id: 'id',
  month: 'month',
  year: 'year',
  totalSolarKwh: 'totalSolarKwh',
  totalConsumptionKwh: 'totalConsumptionKwh',
  selfConsumedKwh: 'selfConsumedKwh',
  exportedKwh: 'exportedKwh',
  importedKwh: 'importedKwh',
  estimatedBillTnd: 'estimatedBillTnd',
  savingsTnd: 'savingsTnd',
  co2AvoidedKg: 'co2AvoidedKg',
  peakDemandKw: 'peakDemandKw',
  createdAt: 'createdAt'
};

exports.Prisma.SystemSettingsScalarFieldEnum = {
  id: 'id',
  platformName: 'platformName',
  currency: 'currency',
  language: 'language',
  timezone: 'timezone',
  operatingMode: 'operatingMode',
  autoSellEnabled: 'autoSellEnabled',
  sellPriceTnd: 'sellPriceTnd',
  minBatteryReservePct: 'minBatteryReservePct',
  forecastLatitude: 'forecastLatitude',
  forecastLongitude: 'forecastLongitude',
  panelAreaM2: 'panelAreaM2',
  panelEfficiency: 'panelEfficiency',
  exportThresholdKw: 'exportThresholdKw',
  co2FactorKgPerKwh: 'co2FactorKgPerKwh',
  simulationSpeed: 'simulationSpeed',
  defaultSolarCapacity: 'defaultSolarCapacity',
  updatedAt: 'updatedAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  User: 'User',
  Zone: 'Zone',
  Appliance: 'Appliance',
  Battery: 'Battery',
  EnergyReading: 'EnergyReading',
  SolarProduction: 'SolarProduction',
  EnergyTransaction: 'EnergyTransaction',
  SimulationScenario: 'SimulationScenario',
  SimulationResult: 'SimulationResult',
  DistributionDecision: 'DistributionDecision',
  Notification: 'Notification',
  TariffVersion: 'TariffVersion',
  TariffBracket: 'TariffBracket',
  ElectricityBill: 'ElectricityBill',
  MonthlyReport: 'MonthlyReport',
  SystemSettings: 'SystemSettings'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
