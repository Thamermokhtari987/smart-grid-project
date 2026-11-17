
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Zone
 * 
 */
export type Zone = $Result.DefaultSelection<Prisma.$ZonePayload>
/**
 * Model Appliance
 * 
 */
export type Appliance = $Result.DefaultSelection<Prisma.$AppliancePayload>
/**
 * Model Battery
 * 
 */
export type Battery = $Result.DefaultSelection<Prisma.$BatteryPayload>
/**
 * Model EnergyReading
 * 
 */
export type EnergyReading = $Result.DefaultSelection<Prisma.$EnergyReadingPayload>
/**
 * Model SolarProduction
 * 
 */
export type SolarProduction = $Result.DefaultSelection<Prisma.$SolarProductionPayload>
/**
 * Model EnergyTransaction
 * 
 */
export type EnergyTransaction = $Result.DefaultSelection<Prisma.$EnergyTransactionPayload>
/**
 * Model SimulationScenario
 * 
 */
export type SimulationScenario = $Result.DefaultSelection<Prisma.$SimulationScenarioPayload>
/**
 * Model SimulationResult
 * 
 */
export type SimulationResult = $Result.DefaultSelection<Prisma.$SimulationResultPayload>
/**
 * Model DistributionDecision
 * 
 */
export type DistributionDecision = $Result.DefaultSelection<Prisma.$DistributionDecisionPayload>
/**
 * Model Notification
 * 
 */
export type Notification = $Result.DefaultSelection<Prisma.$NotificationPayload>
/**
 * Model TariffVersion
 * 
 */
export type TariffVersion = $Result.DefaultSelection<Prisma.$TariffVersionPayload>
/**
 * Model TariffBracket
 * 
 */
export type TariffBracket = $Result.DefaultSelection<Prisma.$TariffBracketPayload>
/**
 * Model ElectricityBill
 * 
 */
export type ElectricityBill = $Result.DefaultSelection<Prisma.$ElectricityBillPayload>
/**
 * Model MonthlyReport
 * 
 */
export type MonthlyReport = $Result.DefaultSelection<Prisma.$MonthlyReportPayload>
/**
 * Model SystemSettings
 * 
 */
export type SystemSettings = $Result.DefaultSelection<Prisma.$SystemSettingsPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.zone`: Exposes CRUD operations for the **Zone** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Zones
    * const zones = await prisma.zone.findMany()
    * ```
    */
  get zone(): Prisma.ZoneDelegate<ExtArgs>;

  /**
   * `prisma.appliance`: Exposes CRUD operations for the **Appliance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Appliances
    * const appliances = await prisma.appliance.findMany()
    * ```
    */
  get appliance(): Prisma.ApplianceDelegate<ExtArgs>;

  /**
   * `prisma.battery`: Exposes CRUD operations for the **Battery** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Batteries
    * const batteries = await prisma.battery.findMany()
    * ```
    */
  get battery(): Prisma.BatteryDelegate<ExtArgs>;

  /**
   * `prisma.energyReading`: Exposes CRUD operations for the **EnergyReading** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EnergyReadings
    * const energyReadings = await prisma.energyReading.findMany()
    * ```
    */
  get energyReading(): Prisma.EnergyReadingDelegate<ExtArgs>;

  /**
   * `prisma.solarProduction`: Exposes CRUD operations for the **SolarProduction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SolarProductions
    * const solarProductions = await prisma.solarProduction.findMany()
    * ```
    */
  get solarProduction(): Prisma.SolarProductionDelegate<ExtArgs>;

  /**
   * `prisma.energyTransaction`: Exposes CRUD operations for the **EnergyTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EnergyTransactions
    * const energyTransactions = await prisma.energyTransaction.findMany()
    * ```
    */
  get energyTransaction(): Prisma.EnergyTransactionDelegate<ExtArgs>;

  /**
   * `prisma.simulationScenario`: Exposes CRUD operations for the **SimulationScenario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SimulationScenarios
    * const simulationScenarios = await prisma.simulationScenario.findMany()
    * ```
    */
  get simulationScenario(): Prisma.SimulationScenarioDelegate<ExtArgs>;

  /**
   * `prisma.simulationResult`: Exposes CRUD operations for the **SimulationResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SimulationResults
    * const simulationResults = await prisma.simulationResult.findMany()
    * ```
    */
  get simulationResult(): Prisma.SimulationResultDelegate<ExtArgs>;

  /**
   * `prisma.distributionDecision`: Exposes CRUD operations for the **DistributionDecision** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DistributionDecisions
    * const distributionDecisions = await prisma.distributionDecision.findMany()
    * ```
    */
  get distributionDecision(): Prisma.DistributionDecisionDelegate<ExtArgs>;

  /**
   * `prisma.notification`: Exposes CRUD operations for the **Notification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notifications
    * const notifications = await prisma.notification.findMany()
    * ```
    */
  get notification(): Prisma.NotificationDelegate<ExtArgs>;

  /**
   * `prisma.tariffVersion`: Exposes CRUD operations for the **TariffVersion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TariffVersions
    * const tariffVersions = await prisma.tariffVersion.findMany()
    * ```
    */
  get tariffVersion(): Prisma.TariffVersionDelegate<ExtArgs>;

  /**
   * `prisma.tariffBracket`: Exposes CRUD operations for the **TariffBracket** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TariffBrackets
    * const tariffBrackets = await prisma.tariffBracket.findMany()
    * ```
    */
  get tariffBracket(): Prisma.TariffBracketDelegate<ExtArgs>;

  /**
   * `prisma.electricityBill`: Exposes CRUD operations for the **ElectricityBill** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ElectricityBills
    * const electricityBills = await prisma.electricityBill.findMany()
    * ```
    */
  get electricityBill(): Prisma.ElectricityBillDelegate<ExtArgs>;

  /**
   * `prisma.monthlyReport`: Exposes CRUD operations for the **MonthlyReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MonthlyReports
    * const monthlyReports = await prisma.monthlyReport.findMany()
    * ```
    */
  get monthlyReport(): Prisma.MonthlyReportDelegate<ExtArgs>;

  /**
   * `prisma.systemSettings`: Exposes CRUD operations for the **SystemSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SystemSettings
    * const systemSettings = await prisma.systemSettings.findMany()
    * ```
    */
  get systemSettings(): Prisma.SystemSettingsDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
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

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "user" | "zone" | "appliance" | "battery" | "energyReading" | "solarProduction" | "energyTransaction" | "simulationScenario" | "simulationResult" | "distributionDecision" | "notification" | "tariffVersion" | "tariffBracket" | "electricityBill" | "monthlyReport" | "systemSettings"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Zone: {
        payload: Prisma.$ZonePayload<ExtArgs>
        fields: Prisma.ZoneFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ZoneFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ZoneFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findFirst: {
            args: Prisma.ZoneFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ZoneFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findMany: {
            args: Prisma.ZoneFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          create: {
            args: Prisma.ZoneCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          createMany: {
            args: Prisma.ZoneCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ZoneCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          delete: {
            args: Prisma.ZoneDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          update: {
            args: Prisma.ZoneUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          deleteMany: {
            args: Prisma.ZoneDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ZoneUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ZoneUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          aggregate: {
            args: Prisma.ZoneAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateZone>
          }
          groupBy: {
            args: Prisma.ZoneGroupByArgs<ExtArgs>
            result: $Utils.Optional<ZoneGroupByOutputType>[]
          }
          count: {
            args: Prisma.ZoneCountArgs<ExtArgs>
            result: $Utils.Optional<ZoneCountAggregateOutputType> | number
          }
        }
      }
      Appliance: {
        payload: Prisma.$AppliancePayload<ExtArgs>
        fields: Prisma.ApplianceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApplianceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApplianceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>
          }
          findFirst: {
            args: Prisma.ApplianceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApplianceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>
          }
          findMany: {
            args: Prisma.ApplianceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>[]
          }
          create: {
            args: Prisma.ApplianceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>
          }
          createMany: {
            args: Prisma.ApplianceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApplianceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>[]
          }
          delete: {
            args: Prisma.ApplianceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>
          }
          update: {
            args: Prisma.ApplianceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>
          }
          deleteMany: {
            args: Prisma.ApplianceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApplianceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ApplianceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AppliancePayload>
          }
          aggregate: {
            args: Prisma.ApplianceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAppliance>
          }
          groupBy: {
            args: Prisma.ApplianceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplianceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApplianceCountArgs<ExtArgs>
            result: $Utils.Optional<ApplianceCountAggregateOutputType> | number
          }
        }
      }
      Battery: {
        payload: Prisma.$BatteryPayload<ExtArgs>
        fields: Prisma.BatteryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BatteryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BatteryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>
          }
          findFirst: {
            args: Prisma.BatteryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BatteryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>
          }
          findMany: {
            args: Prisma.BatteryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>[]
          }
          create: {
            args: Prisma.BatteryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>
          }
          createMany: {
            args: Prisma.BatteryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BatteryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>[]
          }
          delete: {
            args: Prisma.BatteryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>
          }
          update: {
            args: Prisma.BatteryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>
          }
          deleteMany: {
            args: Prisma.BatteryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BatteryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BatteryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatteryPayload>
          }
          aggregate: {
            args: Prisma.BatteryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBattery>
          }
          groupBy: {
            args: Prisma.BatteryGroupByArgs<ExtArgs>
            result: $Utils.Optional<BatteryGroupByOutputType>[]
          }
          count: {
            args: Prisma.BatteryCountArgs<ExtArgs>
            result: $Utils.Optional<BatteryCountAggregateOutputType> | number
          }
        }
      }
      EnergyReading: {
        payload: Prisma.$EnergyReadingPayload<ExtArgs>
        fields: Prisma.EnergyReadingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EnergyReadingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EnergyReadingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>
          }
          findFirst: {
            args: Prisma.EnergyReadingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EnergyReadingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>
          }
          findMany: {
            args: Prisma.EnergyReadingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>[]
          }
          create: {
            args: Prisma.EnergyReadingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>
          }
          createMany: {
            args: Prisma.EnergyReadingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EnergyReadingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>[]
          }
          delete: {
            args: Prisma.EnergyReadingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>
          }
          update: {
            args: Prisma.EnergyReadingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>
          }
          deleteMany: {
            args: Prisma.EnergyReadingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EnergyReadingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.EnergyReadingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyReadingPayload>
          }
          aggregate: {
            args: Prisma.EnergyReadingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEnergyReading>
          }
          groupBy: {
            args: Prisma.EnergyReadingGroupByArgs<ExtArgs>
            result: $Utils.Optional<EnergyReadingGroupByOutputType>[]
          }
          count: {
            args: Prisma.EnergyReadingCountArgs<ExtArgs>
            result: $Utils.Optional<EnergyReadingCountAggregateOutputType> | number
          }
        }
      }
      SolarProduction: {
        payload: Prisma.$SolarProductionPayload<ExtArgs>
        fields: Prisma.SolarProductionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SolarProductionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SolarProductionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>
          }
          findFirst: {
            args: Prisma.SolarProductionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SolarProductionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>
          }
          findMany: {
            args: Prisma.SolarProductionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>[]
          }
          create: {
            args: Prisma.SolarProductionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>
          }
          createMany: {
            args: Prisma.SolarProductionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SolarProductionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>[]
          }
          delete: {
            args: Prisma.SolarProductionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>
          }
          update: {
            args: Prisma.SolarProductionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>
          }
          deleteMany: {
            args: Prisma.SolarProductionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SolarProductionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SolarProductionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolarProductionPayload>
          }
          aggregate: {
            args: Prisma.SolarProductionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSolarProduction>
          }
          groupBy: {
            args: Prisma.SolarProductionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SolarProductionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SolarProductionCountArgs<ExtArgs>
            result: $Utils.Optional<SolarProductionCountAggregateOutputType> | number
          }
        }
      }
      EnergyTransaction: {
        payload: Prisma.$EnergyTransactionPayload<ExtArgs>
        fields: Prisma.EnergyTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EnergyTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EnergyTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>
          }
          findFirst: {
            args: Prisma.EnergyTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EnergyTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>
          }
          findMany: {
            args: Prisma.EnergyTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>[]
          }
          create: {
            args: Prisma.EnergyTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>
          }
          createMany: {
            args: Prisma.EnergyTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EnergyTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>[]
          }
          delete: {
            args: Prisma.EnergyTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>
          }
          update: {
            args: Prisma.EnergyTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>
          }
          deleteMany: {
            args: Prisma.EnergyTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EnergyTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.EnergyTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EnergyTransactionPayload>
          }
          aggregate: {
            args: Prisma.EnergyTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEnergyTransaction>
          }
          groupBy: {
            args: Prisma.EnergyTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<EnergyTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.EnergyTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<EnergyTransactionCountAggregateOutputType> | number
          }
        }
      }
      SimulationScenario: {
        payload: Prisma.$SimulationScenarioPayload<ExtArgs>
        fields: Prisma.SimulationScenarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SimulationScenarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SimulationScenarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>
          }
          findFirst: {
            args: Prisma.SimulationScenarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SimulationScenarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>
          }
          findMany: {
            args: Prisma.SimulationScenarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>[]
          }
          create: {
            args: Prisma.SimulationScenarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>
          }
          createMany: {
            args: Prisma.SimulationScenarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SimulationScenarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>[]
          }
          delete: {
            args: Prisma.SimulationScenarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>
          }
          update: {
            args: Prisma.SimulationScenarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>
          }
          deleteMany: {
            args: Prisma.SimulationScenarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SimulationScenarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SimulationScenarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationScenarioPayload>
          }
          aggregate: {
            args: Prisma.SimulationScenarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSimulationScenario>
          }
          groupBy: {
            args: Prisma.SimulationScenarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<SimulationScenarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.SimulationScenarioCountArgs<ExtArgs>
            result: $Utils.Optional<SimulationScenarioCountAggregateOutputType> | number
          }
        }
      }
      SimulationResult: {
        payload: Prisma.$SimulationResultPayload<ExtArgs>
        fields: Prisma.SimulationResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SimulationResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SimulationResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>
          }
          findFirst: {
            args: Prisma.SimulationResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SimulationResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>
          }
          findMany: {
            args: Prisma.SimulationResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>[]
          }
          create: {
            args: Prisma.SimulationResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>
          }
          createMany: {
            args: Prisma.SimulationResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SimulationResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>[]
          }
          delete: {
            args: Prisma.SimulationResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>
          }
          update: {
            args: Prisma.SimulationResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>
          }
          deleteMany: {
            args: Prisma.SimulationResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SimulationResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SimulationResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SimulationResultPayload>
          }
          aggregate: {
            args: Prisma.SimulationResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSimulationResult>
          }
          groupBy: {
            args: Prisma.SimulationResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<SimulationResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.SimulationResultCountArgs<ExtArgs>
            result: $Utils.Optional<SimulationResultCountAggregateOutputType> | number
          }
        }
      }
      DistributionDecision: {
        payload: Prisma.$DistributionDecisionPayload<ExtArgs>
        fields: Prisma.DistributionDecisionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DistributionDecisionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DistributionDecisionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>
          }
          findFirst: {
            args: Prisma.DistributionDecisionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DistributionDecisionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>
          }
          findMany: {
            args: Prisma.DistributionDecisionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>[]
          }
          create: {
            args: Prisma.DistributionDecisionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>
          }
          createMany: {
            args: Prisma.DistributionDecisionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DistributionDecisionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>[]
          }
          delete: {
            args: Prisma.DistributionDecisionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>
          }
          update: {
            args: Prisma.DistributionDecisionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>
          }
          deleteMany: {
            args: Prisma.DistributionDecisionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DistributionDecisionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DistributionDecisionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DistributionDecisionPayload>
          }
          aggregate: {
            args: Prisma.DistributionDecisionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDistributionDecision>
          }
          groupBy: {
            args: Prisma.DistributionDecisionGroupByArgs<ExtArgs>
            result: $Utils.Optional<DistributionDecisionGroupByOutputType>[]
          }
          count: {
            args: Prisma.DistributionDecisionCountArgs<ExtArgs>
            result: $Utils.Optional<DistributionDecisionCountAggregateOutputType> | number
          }
        }
      }
      Notification: {
        payload: Prisma.$NotificationPayload<ExtArgs>
        fields: Prisma.NotificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NotificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NotificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          findFirst: {
            args: Prisma.NotificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NotificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          findMany: {
            args: Prisma.NotificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>[]
          }
          create: {
            args: Prisma.NotificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          createMany: {
            args: Prisma.NotificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NotificationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>[]
          }
          delete: {
            args: Prisma.NotificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          update: {
            args: Prisma.NotificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          deleteMany: {
            args: Prisma.NotificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NotificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NotificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NotificationPayload>
          }
          aggregate: {
            args: Prisma.NotificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotification>
          }
          groupBy: {
            args: Prisma.NotificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.NotificationCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationCountAggregateOutputType> | number
          }
        }
      }
      TariffVersion: {
        payload: Prisma.$TariffVersionPayload<ExtArgs>
        fields: Prisma.TariffVersionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TariffVersionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TariffVersionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>
          }
          findFirst: {
            args: Prisma.TariffVersionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TariffVersionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>
          }
          findMany: {
            args: Prisma.TariffVersionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>[]
          }
          create: {
            args: Prisma.TariffVersionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>
          }
          createMany: {
            args: Prisma.TariffVersionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TariffVersionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>[]
          }
          delete: {
            args: Prisma.TariffVersionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>
          }
          update: {
            args: Prisma.TariffVersionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>
          }
          deleteMany: {
            args: Prisma.TariffVersionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TariffVersionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TariffVersionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffVersionPayload>
          }
          aggregate: {
            args: Prisma.TariffVersionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTariffVersion>
          }
          groupBy: {
            args: Prisma.TariffVersionGroupByArgs<ExtArgs>
            result: $Utils.Optional<TariffVersionGroupByOutputType>[]
          }
          count: {
            args: Prisma.TariffVersionCountArgs<ExtArgs>
            result: $Utils.Optional<TariffVersionCountAggregateOutputType> | number
          }
        }
      }
      TariffBracket: {
        payload: Prisma.$TariffBracketPayload<ExtArgs>
        fields: Prisma.TariffBracketFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TariffBracketFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TariffBracketFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>
          }
          findFirst: {
            args: Prisma.TariffBracketFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TariffBracketFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>
          }
          findMany: {
            args: Prisma.TariffBracketFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>[]
          }
          create: {
            args: Prisma.TariffBracketCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>
          }
          createMany: {
            args: Prisma.TariffBracketCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TariffBracketCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>[]
          }
          delete: {
            args: Prisma.TariffBracketDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>
          }
          update: {
            args: Prisma.TariffBracketUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>
          }
          deleteMany: {
            args: Prisma.TariffBracketDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TariffBracketUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TariffBracketUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TariffBracketPayload>
          }
          aggregate: {
            args: Prisma.TariffBracketAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTariffBracket>
          }
          groupBy: {
            args: Prisma.TariffBracketGroupByArgs<ExtArgs>
            result: $Utils.Optional<TariffBracketGroupByOutputType>[]
          }
          count: {
            args: Prisma.TariffBracketCountArgs<ExtArgs>
            result: $Utils.Optional<TariffBracketCountAggregateOutputType> | number
          }
        }
      }
      ElectricityBill: {
        payload: Prisma.$ElectricityBillPayload<ExtArgs>
        fields: Prisma.ElectricityBillFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ElectricityBillFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ElectricityBillFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>
          }
          findFirst: {
            args: Prisma.ElectricityBillFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ElectricityBillFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>
          }
          findMany: {
            args: Prisma.ElectricityBillFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>[]
          }
          create: {
            args: Prisma.ElectricityBillCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>
          }
          createMany: {
            args: Prisma.ElectricityBillCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ElectricityBillCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>[]
          }
          delete: {
            args: Prisma.ElectricityBillDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>
          }
          update: {
            args: Prisma.ElectricityBillUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>
          }
          deleteMany: {
            args: Prisma.ElectricityBillDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ElectricityBillUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ElectricityBillUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectricityBillPayload>
          }
          aggregate: {
            args: Prisma.ElectricityBillAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateElectricityBill>
          }
          groupBy: {
            args: Prisma.ElectricityBillGroupByArgs<ExtArgs>
            result: $Utils.Optional<ElectricityBillGroupByOutputType>[]
          }
          count: {
            args: Prisma.ElectricityBillCountArgs<ExtArgs>
            result: $Utils.Optional<ElectricityBillCountAggregateOutputType> | number
          }
        }
      }
      MonthlyReport: {
        payload: Prisma.$MonthlyReportPayload<ExtArgs>
        fields: Prisma.MonthlyReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MonthlyReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MonthlyReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>
          }
          findFirst: {
            args: Prisma.MonthlyReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MonthlyReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>
          }
          findMany: {
            args: Prisma.MonthlyReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>[]
          }
          create: {
            args: Prisma.MonthlyReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>
          }
          createMany: {
            args: Prisma.MonthlyReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MonthlyReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>[]
          }
          delete: {
            args: Prisma.MonthlyReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>
          }
          update: {
            args: Prisma.MonthlyReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>
          }
          deleteMany: {
            args: Prisma.MonthlyReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MonthlyReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MonthlyReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyReportPayload>
          }
          aggregate: {
            args: Prisma.MonthlyReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMonthlyReport>
          }
          groupBy: {
            args: Prisma.MonthlyReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<MonthlyReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.MonthlyReportCountArgs<ExtArgs>
            result: $Utils.Optional<MonthlyReportCountAggregateOutputType> | number
          }
        }
      }
      SystemSettings: {
        payload: Prisma.$SystemSettingsPayload<ExtArgs>
        fields: Prisma.SystemSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SystemSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SystemSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          findFirst: {
            args: Prisma.SystemSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SystemSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          findMany: {
            args: Prisma.SystemSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>[]
          }
          create: {
            args: Prisma.SystemSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          createMany: {
            args: Prisma.SystemSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SystemSettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>[]
          }
          delete: {
            args: Prisma.SystemSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          update: {
            args: Prisma.SystemSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          deleteMany: {
            args: Prisma.SystemSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SystemSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SystemSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SystemSettingsPayload>
          }
          aggregate: {
            args: Prisma.SystemSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSystemSettings>
          }
          groupBy: {
            args: Prisma.SystemSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<SystemSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.SystemSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<SystemSettingsCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ZoneCountOutputType
   */

  export type ZoneCountOutputType = {
    appliances: number
  }

  export type ZoneCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    appliances?: boolean | ZoneCountOutputTypeCountAppliancesArgs
  }

  // Custom InputTypes
  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneCountOutputType
     */
    select?: ZoneCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountAppliancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplianceWhereInput
  }


  /**
   * Count Type TariffVersionCountOutputType
   */

  export type TariffVersionCountOutputType = {
    brackets: number
  }

  export type TariffVersionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    brackets?: boolean | TariffVersionCountOutputTypeCountBracketsArgs
  }

  // Custom InputTypes
  /**
   * TariffVersionCountOutputType without action
   */
  export type TariffVersionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersionCountOutputType
     */
    select?: TariffVersionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TariffVersionCountOutputType without action
   */
  export type TariffVersionCountOutputTypeCountBracketsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TariffBracketWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    role: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    name: string | null
    role: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    name: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    name?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    name?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    name?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    name: string
    role: string
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    name?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      name: string
      role: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
  }


  /**
   * Model Zone
   */

  export type AggregateZone = {
    _count: ZoneCountAggregateOutputType | null
    _avg: ZoneAvgAggregateOutputType | null
    _sum: ZoneSumAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  export type ZoneAvgAggregateOutputType = {
    zoneNumber: number | null
    priorityLevel: number | null
    defaultConsumption: number | null
    currentConsumption: number | null
    dailyConsumption: number | null
    monthlyConsumption: number | null
    maxLimit: number | null
    reductionPercent: number | null
  }

  export type ZoneSumAggregateOutputType = {
    zoneNumber: number | null
    priorityLevel: number | null
    defaultConsumption: number | null
    currentConsumption: number | null
    dailyConsumption: number | null
    monthlyConsumption: number | null
    maxLimit: number | null
    reductionPercent: number | null
  }

  export type ZoneMinAggregateOutputType = {
    id: string | null
    zoneNumber: number | null
    name: string | null
    priority: string | null
    priorityLevel: number | null
    defaultConsumption: number | null
    currentConsumption: number | null
    dailyConsumption: number | null
    monthlyConsumption: number | null
    maxLimit: number | null
    isConnected: boolean | null
    reductionPercent: number | null
    color: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneMaxAggregateOutputType = {
    id: string | null
    zoneNumber: number | null
    name: string | null
    priority: string | null
    priorityLevel: number | null
    defaultConsumption: number | null
    currentConsumption: number | null
    dailyConsumption: number | null
    monthlyConsumption: number | null
    maxLimit: number | null
    isConnected: boolean | null
    reductionPercent: number | null
    color: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneCountAggregateOutputType = {
    id: number
    zoneNumber: number
    name: number
    priority: number
    priorityLevel: number
    defaultConsumption: number
    currentConsumption: number
    dailyConsumption: number
    monthlyConsumption: number
    maxLimit: number
    isConnected: number
    reductionPercent: number
    color: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ZoneAvgAggregateInputType = {
    zoneNumber?: true
    priorityLevel?: true
    defaultConsumption?: true
    currentConsumption?: true
    dailyConsumption?: true
    monthlyConsumption?: true
    maxLimit?: true
    reductionPercent?: true
  }

  export type ZoneSumAggregateInputType = {
    zoneNumber?: true
    priorityLevel?: true
    defaultConsumption?: true
    currentConsumption?: true
    dailyConsumption?: true
    monthlyConsumption?: true
    maxLimit?: true
    reductionPercent?: true
  }

  export type ZoneMinAggregateInputType = {
    id?: true
    zoneNumber?: true
    name?: true
    priority?: true
    priorityLevel?: true
    defaultConsumption?: true
    currentConsumption?: true
    dailyConsumption?: true
    monthlyConsumption?: true
    maxLimit?: true
    isConnected?: true
    reductionPercent?: true
    color?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneMaxAggregateInputType = {
    id?: true
    zoneNumber?: true
    name?: true
    priority?: true
    priorityLevel?: true
    defaultConsumption?: true
    currentConsumption?: true
    dailyConsumption?: true
    monthlyConsumption?: true
    maxLimit?: true
    isConnected?: true
    reductionPercent?: true
    color?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneCountAggregateInputType = {
    id?: true
    zoneNumber?: true
    name?: true
    priority?: true
    priorityLevel?: true
    defaultConsumption?: true
    currentConsumption?: true
    dailyConsumption?: true
    monthlyConsumption?: true
    maxLimit?: true
    isConnected?: true
    reductionPercent?: true
    color?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ZoneAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zone to aggregate.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Zones
    **/
    _count?: true | ZoneCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ZoneAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ZoneSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ZoneMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ZoneMaxAggregateInputType
  }

  export type GetZoneAggregateType<T extends ZoneAggregateArgs> = {
        [P in keyof T & keyof AggregateZone]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateZone[P]>
      : GetScalarType<T[P], AggregateZone[P]>
  }




  export type ZoneGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ZoneWhereInput
    orderBy?: ZoneOrderByWithAggregationInput | ZoneOrderByWithAggregationInput[]
    by: ZoneScalarFieldEnum[] | ZoneScalarFieldEnum
    having?: ZoneScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ZoneCountAggregateInputType | true
    _avg?: ZoneAvgAggregateInputType
    _sum?: ZoneSumAggregateInputType
    _min?: ZoneMinAggregateInputType
    _max?: ZoneMaxAggregateInputType
  }

  export type ZoneGroupByOutputType = {
    id: string
    zoneNumber: number
    name: string
    priority: string
    priorityLevel: number
    defaultConsumption: number
    currentConsumption: number
    dailyConsumption: number
    monthlyConsumption: number
    maxLimit: number
    isConnected: boolean
    reductionPercent: number
    color: string
    createdAt: Date
    updatedAt: Date
    _count: ZoneCountAggregateOutputType | null
    _avg: ZoneAvgAggregateOutputType | null
    _sum: ZoneSumAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  type GetZoneGroupByPayload<T extends ZoneGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ZoneGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ZoneGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ZoneGroupByOutputType[P]>
            : GetScalarType<T[P], ZoneGroupByOutputType[P]>
        }
      >
    >


  export type ZoneSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneNumber?: boolean
    name?: boolean
    priority?: boolean
    priorityLevel?: boolean
    defaultConsumption?: boolean
    currentConsumption?: boolean
    dailyConsumption?: boolean
    monthlyConsumption?: boolean
    maxLimit?: boolean
    isConnected?: boolean
    reductionPercent?: boolean
    color?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    appliances?: boolean | Zone$appliancesArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneNumber?: boolean
    name?: boolean
    priority?: boolean
    priorityLevel?: boolean
    defaultConsumption?: boolean
    currentConsumption?: boolean
    dailyConsumption?: boolean
    monthlyConsumption?: boolean
    maxLimit?: boolean
    isConnected?: boolean
    reductionPercent?: boolean
    color?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectScalar = {
    id?: boolean
    zoneNumber?: boolean
    name?: boolean
    priority?: boolean
    priorityLevel?: boolean
    defaultConsumption?: boolean
    currentConsumption?: boolean
    dailyConsumption?: boolean
    monthlyConsumption?: boolean
    maxLimit?: boolean
    isConnected?: boolean
    reductionPercent?: boolean
    color?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ZoneInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    appliances?: boolean | Zone$appliancesArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ZoneIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ZonePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Zone"
    objects: {
      appliances: Prisma.$AppliancePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      zoneNumber: number
      name: string
      priority: string
      priorityLevel: number
      defaultConsumption: number
      currentConsumption: number
      dailyConsumption: number
      monthlyConsumption: number
      maxLimit: number
      isConnected: boolean
      reductionPercent: number
      color: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["zone"]>
    composites: {}
  }

  type ZoneGetPayload<S extends boolean | null | undefined | ZoneDefaultArgs> = $Result.GetResult<Prisma.$ZonePayload, S>

  type ZoneCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ZoneFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ZoneCountAggregateInputType | true
    }

  export interface ZoneDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Zone'], meta: { name: 'Zone' } }
    /**
     * Find zero or one Zone that matches the filter.
     * @param {ZoneFindUniqueArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ZoneFindUniqueArgs>(args: SelectSubset<T, ZoneFindUniqueArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Zone that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ZoneFindUniqueOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ZoneFindUniqueOrThrowArgs>(args: SelectSubset<T, ZoneFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Zone that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ZoneFindFirstArgs>(args?: SelectSubset<T, ZoneFindFirstArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Zone that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ZoneFindFirstOrThrowArgs>(args?: SelectSubset<T, ZoneFindFirstOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Zones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Zones
     * const zones = await prisma.zone.findMany()
     * 
     * // Get first 10 Zones
     * const zones = await prisma.zone.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const zoneWithIdOnly = await prisma.zone.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ZoneFindManyArgs>(args?: SelectSubset<T, ZoneFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Zone.
     * @param {ZoneCreateArgs} args - Arguments to create a Zone.
     * @example
     * // Create one Zone
     * const Zone = await prisma.zone.create({
     *   data: {
     *     // ... data to create a Zone
     *   }
     * })
     * 
     */
    create<T extends ZoneCreateArgs>(args: SelectSubset<T, ZoneCreateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Zones.
     * @param {ZoneCreateManyArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ZoneCreateManyArgs>(args?: SelectSubset<T, ZoneCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Zones and returns the data saved in the database.
     * @param {ZoneCreateManyAndReturnArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Zones and only return the `id`
     * const zoneWithIdOnly = await prisma.zone.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ZoneCreateManyAndReturnArgs>(args?: SelectSubset<T, ZoneCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Zone.
     * @param {ZoneDeleteArgs} args - Arguments to delete one Zone.
     * @example
     * // Delete one Zone
     * const Zone = await prisma.zone.delete({
     *   where: {
     *     // ... filter to delete one Zone
     *   }
     * })
     * 
     */
    delete<T extends ZoneDeleteArgs>(args: SelectSubset<T, ZoneDeleteArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Zone.
     * @param {ZoneUpdateArgs} args - Arguments to update one Zone.
     * @example
     * // Update one Zone
     * const zone = await prisma.zone.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ZoneUpdateArgs>(args: SelectSubset<T, ZoneUpdateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Zones.
     * @param {ZoneDeleteManyArgs} args - Arguments to filter Zones to delete.
     * @example
     * // Delete a few Zones
     * const { count } = await prisma.zone.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ZoneDeleteManyArgs>(args?: SelectSubset<T, ZoneDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Zones
     * const zone = await prisma.zone.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ZoneUpdateManyArgs>(args: SelectSubset<T, ZoneUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Zone.
     * @param {ZoneUpsertArgs} args - Arguments to update or create a Zone.
     * @example
     * // Update or create a Zone
     * const zone = await prisma.zone.upsert({
     *   create: {
     *     // ... data to create a Zone
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Zone we want to update
     *   }
     * })
     */
    upsert<T extends ZoneUpsertArgs>(args: SelectSubset<T, ZoneUpsertArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneCountArgs} args - Arguments to filter Zones to count.
     * @example
     * // Count the number of Zones
     * const count = await prisma.zone.count({
     *   where: {
     *     // ... the filter for the Zones we want to count
     *   }
     * })
    **/
    count<T extends ZoneCountArgs>(
      args?: Subset<T, ZoneCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ZoneCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ZoneAggregateArgs>(args: Subset<T, ZoneAggregateArgs>): Prisma.PrismaPromise<GetZoneAggregateType<T>>

    /**
     * Group by Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ZoneGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ZoneGroupByArgs['orderBy'] }
        : { orderBy?: ZoneGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ZoneGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetZoneGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Zone model
   */
  readonly fields: ZoneFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Zone.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ZoneClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    appliances<T extends Zone$appliancesArgs<ExtArgs> = {}>(args?: Subset<T, Zone$appliancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Zone model
   */ 
  interface ZoneFieldRefs {
    readonly id: FieldRef<"Zone", 'String'>
    readonly zoneNumber: FieldRef<"Zone", 'Int'>
    readonly name: FieldRef<"Zone", 'String'>
    readonly priority: FieldRef<"Zone", 'String'>
    readonly priorityLevel: FieldRef<"Zone", 'Int'>
    readonly defaultConsumption: FieldRef<"Zone", 'Float'>
    readonly currentConsumption: FieldRef<"Zone", 'Float'>
    readonly dailyConsumption: FieldRef<"Zone", 'Float'>
    readonly monthlyConsumption: FieldRef<"Zone", 'Float'>
    readonly maxLimit: FieldRef<"Zone", 'Float'>
    readonly isConnected: FieldRef<"Zone", 'Boolean'>
    readonly reductionPercent: FieldRef<"Zone", 'Float'>
    readonly color: FieldRef<"Zone", 'String'>
    readonly createdAt: FieldRef<"Zone", 'DateTime'>
    readonly updatedAt: FieldRef<"Zone", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Zone findUnique
   */
  export type ZoneFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findUniqueOrThrow
   */
  export type ZoneFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findFirst
   */
  export type ZoneFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findFirstOrThrow
   */
  export type ZoneFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findMany
   */
  export type ZoneFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zones to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone create
   */
  export type ZoneCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to create a Zone.
     */
    data: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
  }

  /**
   * Zone createMany
   */
  export type ZoneCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
  }

  /**
   * Zone createManyAndReturn
   */
  export type ZoneCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
  }

  /**
   * Zone update
   */
  export type ZoneUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to update a Zone.
     */
    data: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
    /**
     * Choose, which Zone to update.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone updateMany
   */
  export type ZoneUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Zones.
     */
    data: XOR<ZoneUpdateManyMutationInput, ZoneUncheckedUpdateManyInput>
    /**
     * Filter which Zones to update
     */
    where?: ZoneWhereInput
  }

  /**
   * Zone upsert
   */
  export type ZoneUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The filter to search for the Zone to update in case it exists.
     */
    where: ZoneWhereUniqueInput
    /**
     * In case the Zone found by the `where` argument doesn't exist, create a new Zone with this data.
     */
    create: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
    /**
     * In case the Zone was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
  }

  /**
   * Zone delete
   */
  export type ZoneDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter which Zone to delete.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone deleteMany
   */
  export type ZoneDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zones to delete
     */
    where?: ZoneWhereInput
  }

  /**
   * Zone.appliances
   */
  export type Zone$appliancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    where?: ApplianceWhereInput
    orderBy?: ApplianceOrderByWithRelationInput | ApplianceOrderByWithRelationInput[]
    cursor?: ApplianceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApplianceScalarFieldEnum | ApplianceScalarFieldEnum[]
  }

  /**
   * Zone without action
   */
  export type ZoneDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
  }


  /**
   * Model Appliance
   */

  export type AggregateAppliance = {
    _count: ApplianceCountAggregateOutputType | null
    _avg: ApplianceAvgAggregateOutputType | null
    _sum: ApplianceSumAggregateOutputType | null
    _min: ApplianceMinAggregateOutputType | null
    _max: ApplianceMaxAggregateOutputType | null
  }

  export type ApplianceAvgAggregateOutputType = {
    nominalPower: number | null
    dailyHours: number | null
    operatingFreq: number | null
    ageYears: number | null
    efficiency: number | null
    degradationRate: number | null
    baselineKwh: number | null
    estimatedDailyKwh: number | null
    estimatedMonthlyKwh: number | null
  }

  export type ApplianceSumAggregateOutputType = {
    nominalPower: number | null
    dailyHours: number | null
    operatingFreq: number | null
    ageYears: number | null
    efficiency: number | null
    degradationRate: number | null
    baselineKwh: number | null
    estimatedDailyKwh: number | null
    estimatedMonthlyKwh: number | null
  }

  export type ApplianceMinAggregateOutputType = {
    id: string | null
    name: string | null
    category: string | null
    zoneId: string | null
    nominalPower: number | null
    dailyHours: number | null
    operatingFreq: number | null
    installationDate: Date | null
    ageYears: number | null
    efficiency: number | null
    status: string | null
    energyClass: string | null
    degradationRate: number | null
    maintenanceCondition: string | null
    baselineKwh: number | null
    estimatedDailyKwh: number | null
    estimatedMonthlyKwh: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ApplianceMaxAggregateOutputType = {
    id: string | null
    name: string | null
    category: string | null
    zoneId: string | null
    nominalPower: number | null
    dailyHours: number | null
    operatingFreq: number | null
    installationDate: Date | null
    ageYears: number | null
    efficiency: number | null
    status: string | null
    energyClass: string | null
    degradationRate: number | null
    maintenanceCondition: string | null
    baselineKwh: number | null
    estimatedDailyKwh: number | null
    estimatedMonthlyKwh: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ApplianceCountAggregateOutputType = {
    id: number
    name: number
    category: number
    zoneId: number
    nominalPower: number
    dailyHours: number
    operatingFreq: number
    installationDate: number
    ageYears: number
    efficiency: number
    status: number
    energyClass: number
    degradationRate: number
    maintenanceCondition: number
    baselineKwh: number
    estimatedDailyKwh: number
    estimatedMonthlyKwh: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ApplianceAvgAggregateInputType = {
    nominalPower?: true
    dailyHours?: true
    operatingFreq?: true
    ageYears?: true
    efficiency?: true
    degradationRate?: true
    baselineKwh?: true
    estimatedDailyKwh?: true
    estimatedMonthlyKwh?: true
  }

  export type ApplianceSumAggregateInputType = {
    nominalPower?: true
    dailyHours?: true
    operatingFreq?: true
    ageYears?: true
    efficiency?: true
    degradationRate?: true
    baselineKwh?: true
    estimatedDailyKwh?: true
    estimatedMonthlyKwh?: true
  }

  export type ApplianceMinAggregateInputType = {
    id?: true
    name?: true
    category?: true
    zoneId?: true
    nominalPower?: true
    dailyHours?: true
    operatingFreq?: true
    installationDate?: true
    ageYears?: true
    efficiency?: true
    status?: true
    energyClass?: true
    degradationRate?: true
    maintenanceCondition?: true
    baselineKwh?: true
    estimatedDailyKwh?: true
    estimatedMonthlyKwh?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ApplianceMaxAggregateInputType = {
    id?: true
    name?: true
    category?: true
    zoneId?: true
    nominalPower?: true
    dailyHours?: true
    operatingFreq?: true
    installationDate?: true
    ageYears?: true
    efficiency?: true
    status?: true
    energyClass?: true
    degradationRate?: true
    maintenanceCondition?: true
    baselineKwh?: true
    estimatedDailyKwh?: true
    estimatedMonthlyKwh?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ApplianceCountAggregateInputType = {
    id?: true
    name?: true
    category?: true
    zoneId?: true
    nominalPower?: true
    dailyHours?: true
    operatingFreq?: true
    installationDate?: true
    ageYears?: true
    efficiency?: true
    status?: true
    energyClass?: true
    degradationRate?: true
    maintenanceCondition?: true
    baselineKwh?: true
    estimatedDailyKwh?: true
    estimatedMonthlyKwh?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ApplianceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Appliance to aggregate.
     */
    where?: ApplianceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appliances to fetch.
     */
    orderBy?: ApplianceOrderByWithRelationInput | ApplianceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApplianceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appliances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appliances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Appliances
    **/
    _count?: true | ApplianceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApplianceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApplianceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplianceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplianceMaxAggregateInputType
  }

  export type GetApplianceAggregateType<T extends ApplianceAggregateArgs> = {
        [P in keyof T & keyof AggregateAppliance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAppliance[P]>
      : GetScalarType<T[P], AggregateAppliance[P]>
  }




  export type ApplianceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApplianceWhereInput
    orderBy?: ApplianceOrderByWithAggregationInput | ApplianceOrderByWithAggregationInput[]
    by: ApplianceScalarFieldEnum[] | ApplianceScalarFieldEnum
    having?: ApplianceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplianceCountAggregateInputType | true
    _avg?: ApplianceAvgAggregateInputType
    _sum?: ApplianceSumAggregateInputType
    _min?: ApplianceMinAggregateInputType
    _max?: ApplianceMaxAggregateInputType
  }

  export type ApplianceGroupByOutputType = {
    id: string
    name: string
    category: string
    zoneId: string
    nominalPower: number
    dailyHours: number
    operatingFreq: number
    installationDate: Date
    ageYears: number
    efficiency: number
    status: string
    energyClass: string
    degradationRate: number
    maintenanceCondition: string
    baselineKwh: number
    estimatedDailyKwh: number
    estimatedMonthlyKwh: number
    createdAt: Date
    updatedAt: Date
    _count: ApplianceCountAggregateOutputType | null
    _avg: ApplianceAvgAggregateOutputType | null
    _sum: ApplianceSumAggregateOutputType | null
    _min: ApplianceMinAggregateOutputType | null
    _max: ApplianceMaxAggregateOutputType | null
  }

  type GetApplianceGroupByPayload<T extends ApplianceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplianceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplianceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplianceGroupByOutputType[P]>
            : GetScalarType<T[P], ApplianceGroupByOutputType[P]>
        }
      >
    >


  export type ApplianceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    zoneId?: boolean
    nominalPower?: boolean
    dailyHours?: boolean
    operatingFreq?: boolean
    installationDate?: boolean
    ageYears?: boolean
    efficiency?: boolean
    status?: boolean
    energyClass?: boolean
    degradationRate?: boolean
    maintenanceCondition?: boolean
    baselineKwh?: boolean
    estimatedDailyKwh?: boolean
    estimatedMonthlyKwh?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["appliance"]>

  export type ApplianceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    zoneId?: boolean
    nominalPower?: boolean
    dailyHours?: boolean
    operatingFreq?: boolean
    installationDate?: boolean
    ageYears?: boolean
    efficiency?: boolean
    status?: boolean
    energyClass?: boolean
    degradationRate?: boolean
    maintenanceCondition?: boolean
    baselineKwh?: boolean
    estimatedDailyKwh?: boolean
    estimatedMonthlyKwh?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["appliance"]>

  export type ApplianceSelectScalar = {
    id?: boolean
    name?: boolean
    category?: boolean
    zoneId?: boolean
    nominalPower?: boolean
    dailyHours?: boolean
    operatingFreq?: boolean
    installationDate?: boolean
    ageYears?: boolean
    efficiency?: boolean
    status?: boolean
    energyClass?: boolean
    degradationRate?: boolean
    maintenanceCondition?: boolean
    baselineKwh?: boolean
    estimatedDailyKwh?: boolean
    estimatedMonthlyKwh?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ApplianceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type ApplianceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }

  export type $AppliancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Appliance"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      category: string
      zoneId: string
      nominalPower: number
      dailyHours: number
      operatingFreq: number
      installationDate: Date
      ageYears: number
      efficiency: number
      status: string
      energyClass: string
      degradationRate: number
      maintenanceCondition: string
      baselineKwh: number
      estimatedDailyKwh: number
      estimatedMonthlyKwh: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["appliance"]>
    composites: {}
  }

  type ApplianceGetPayload<S extends boolean | null | undefined | ApplianceDefaultArgs> = $Result.GetResult<Prisma.$AppliancePayload, S>

  type ApplianceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ApplianceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ApplianceCountAggregateInputType | true
    }

  export interface ApplianceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Appliance'], meta: { name: 'Appliance' } }
    /**
     * Find zero or one Appliance that matches the filter.
     * @param {ApplianceFindUniqueArgs} args - Arguments to find a Appliance
     * @example
     * // Get one Appliance
     * const appliance = await prisma.appliance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApplianceFindUniqueArgs>(args: SelectSubset<T, ApplianceFindUniqueArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Appliance that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ApplianceFindUniqueOrThrowArgs} args - Arguments to find a Appliance
     * @example
     * // Get one Appliance
     * const appliance = await prisma.appliance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApplianceFindUniqueOrThrowArgs>(args: SelectSubset<T, ApplianceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Appliance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceFindFirstArgs} args - Arguments to find a Appliance
     * @example
     * // Get one Appliance
     * const appliance = await prisma.appliance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApplianceFindFirstArgs>(args?: SelectSubset<T, ApplianceFindFirstArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Appliance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceFindFirstOrThrowArgs} args - Arguments to find a Appliance
     * @example
     * // Get one Appliance
     * const appliance = await prisma.appliance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApplianceFindFirstOrThrowArgs>(args?: SelectSubset<T, ApplianceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Appliances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Appliances
     * const appliances = await prisma.appliance.findMany()
     * 
     * // Get first 10 Appliances
     * const appliances = await prisma.appliance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const applianceWithIdOnly = await prisma.appliance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApplianceFindManyArgs>(args?: SelectSubset<T, ApplianceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Appliance.
     * @param {ApplianceCreateArgs} args - Arguments to create a Appliance.
     * @example
     * // Create one Appliance
     * const Appliance = await prisma.appliance.create({
     *   data: {
     *     // ... data to create a Appliance
     *   }
     * })
     * 
     */
    create<T extends ApplianceCreateArgs>(args: SelectSubset<T, ApplianceCreateArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Appliances.
     * @param {ApplianceCreateManyArgs} args - Arguments to create many Appliances.
     * @example
     * // Create many Appliances
     * const appliance = await prisma.appliance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApplianceCreateManyArgs>(args?: SelectSubset<T, ApplianceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Appliances and returns the data saved in the database.
     * @param {ApplianceCreateManyAndReturnArgs} args - Arguments to create many Appliances.
     * @example
     * // Create many Appliances
     * const appliance = await prisma.appliance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Appliances and only return the `id`
     * const applianceWithIdOnly = await prisma.appliance.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApplianceCreateManyAndReturnArgs>(args?: SelectSubset<T, ApplianceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Appliance.
     * @param {ApplianceDeleteArgs} args - Arguments to delete one Appliance.
     * @example
     * // Delete one Appliance
     * const Appliance = await prisma.appliance.delete({
     *   where: {
     *     // ... filter to delete one Appliance
     *   }
     * })
     * 
     */
    delete<T extends ApplianceDeleteArgs>(args: SelectSubset<T, ApplianceDeleteArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Appliance.
     * @param {ApplianceUpdateArgs} args - Arguments to update one Appliance.
     * @example
     * // Update one Appliance
     * const appliance = await prisma.appliance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApplianceUpdateArgs>(args: SelectSubset<T, ApplianceUpdateArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Appliances.
     * @param {ApplianceDeleteManyArgs} args - Arguments to filter Appliances to delete.
     * @example
     * // Delete a few Appliances
     * const { count } = await prisma.appliance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApplianceDeleteManyArgs>(args?: SelectSubset<T, ApplianceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Appliances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Appliances
     * const appliance = await prisma.appliance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApplianceUpdateManyArgs>(args: SelectSubset<T, ApplianceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Appliance.
     * @param {ApplianceUpsertArgs} args - Arguments to update or create a Appliance.
     * @example
     * // Update or create a Appliance
     * const appliance = await prisma.appliance.upsert({
     *   create: {
     *     // ... data to create a Appliance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Appliance we want to update
     *   }
     * })
     */
    upsert<T extends ApplianceUpsertArgs>(args: SelectSubset<T, ApplianceUpsertArgs<ExtArgs>>): Prisma__ApplianceClient<$Result.GetResult<Prisma.$AppliancePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Appliances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceCountArgs} args - Arguments to filter Appliances to count.
     * @example
     * // Count the number of Appliances
     * const count = await prisma.appliance.count({
     *   where: {
     *     // ... the filter for the Appliances we want to count
     *   }
     * })
    **/
    count<T extends ApplianceCountArgs>(
      args?: Subset<T, ApplianceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplianceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Appliance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplianceAggregateArgs>(args: Subset<T, ApplianceAggregateArgs>): Prisma.PrismaPromise<GetApplianceAggregateType<T>>

    /**
     * Group by Appliance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplianceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApplianceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApplianceGroupByArgs['orderBy'] }
        : { orderBy?: ApplianceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApplianceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplianceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Appliance model
   */
  readonly fields: ApplianceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Appliance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApplianceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends ZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ZoneDefaultArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Appliance model
   */ 
  interface ApplianceFieldRefs {
    readonly id: FieldRef<"Appliance", 'String'>
    readonly name: FieldRef<"Appliance", 'String'>
    readonly category: FieldRef<"Appliance", 'String'>
    readonly zoneId: FieldRef<"Appliance", 'String'>
    readonly nominalPower: FieldRef<"Appliance", 'Float'>
    readonly dailyHours: FieldRef<"Appliance", 'Float'>
    readonly operatingFreq: FieldRef<"Appliance", 'Float'>
    readonly installationDate: FieldRef<"Appliance", 'DateTime'>
    readonly ageYears: FieldRef<"Appliance", 'Float'>
    readonly efficiency: FieldRef<"Appliance", 'Float'>
    readonly status: FieldRef<"Appliance", 'String'>
    readonly energyClass: FieldRef<"Appliance", 'String'>
    readonly degradationRate: FieldRef<"Appliance", 'Float'>
    readonly maintenanceCondition: FieldRef<"Appliance", 'String'>
    readonly baselineKwh: FieldRef<"Appliance", 'Float'>
    readonly estimatedDailyKwh: FieldRef<"Appliance", 'Float'>
    readonly estimatedMonthlyKwh: FieldRef<"Appliance", 'Float'>
    readonly createdAt: FieldRef<"Appliance", 'DateTime'>
    readonly updatedAt: FieldRef<"Appliance", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Appliance findUnique
   */
  export type ApplianceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * Filter, which Appliance to fetch.
     */
    where: ApplianceWhereUniqueInput
  }

  /**
   * Appliance findUniqueOrThrow
   */
  export type ApplianceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * Filter, which Appliance to fetch.
     */
    where: ApplianceWhereUniqueInput
  }

  /**
   * Appliance findFirst
   */
  export type ApplianceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * Filter, which Appliance to fetch.
     */
    where?: ApplianceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appliances to fetch.
     */
    orderBy?: ApplianceOrderByWithRelationInput | ApplianceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Appliances.
     */
    cursor?: ApplianceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appliances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appliances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Appliances.
     */
    distinct?: ApplianceScalarFieldEnum | ApplianceScalarFieldEnum[]
  }

  /**
   * Appliance findFirstOrThrow
   */
  export type ApplianceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * Filter, which Appliance to fetch.
     */
    where?: ApplianceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appliances to fetch.
     */
    orderBy?: ApplianceOrderByWithRelationInput | ApplianceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Appliances.
     */
    cursor?: ApplianceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appliances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appliances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Appliances.
     */
    distinct?: ApplianceScalarFieldEnum | ApplianceScalarFieldEnum[]
  }

  /**
   * Appliance findMany
   */
  export type ApplianceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * Filter, which Appliances to fetch.
     */
    where?: ApplianceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Appliances to fetch.
     */
    orderBy?: ApplianceOrderByWithRelationInput | ApplianceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Appliances.
     */
    cursor?: ApplianceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Appliances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Appliances.
     */
    skip?: number
    distinct?: ApplianceScalarFieldEnum | ApplianceScalarFieldEnum[]
  }

  /**
   * Appliance create
   */
  export type ApplianceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * The data needed to create a Appliance.
     */
    data: XOR<ApplianceCreateInput, ApplianceUncheckedCreateInput>
  }

  /**
   * Appliance createMany
   */
  export type ApplianceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Appliances.
     */
    data: ApplianceCreateManyInput | ApplianceCreateManyInput[]
  }

  /**
   * Appliance createManyAndReturn
   */
  export type ApplianceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Appliances.
     */
    data: ApplianceCreateManyInput | ApplianceCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Appliance update
   */
  export type ApplianceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * The data needed to update a Appliance.
     */
    data: XOR<ApplianceUpdateInput, ApplianceUncheckedUpdateInput>
    /**
     * Choose, which Appliance to update.
     */
    where: ApplianceWhereUniqueInput
  }

  /**
   * Appliance updateMany
   */
  export type ApplianceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Appliances.
     */
    data: XOR<ApplianceUpdateManyMutationInput, ApplianceUncheckedUpdateManyInput>
    /**
     * Filter which Appliances to update
     */
    where?: ApplianceWhereInput
  }

  /**
   * Appliance upsert
   */
  export type ApplianceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * The filter to search for the Appliance to update in case it exists.
     */
    where: ApplianceWhereUniqueInput
    /**
     * In case the Appliance found by the `where` argument doesn't exist, create a new Appliance with this data.
     */
    create: XOR<ApplianceCreateInput, ApplianceUncheckedCreateInput>
    /**
     * In case the Appliance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApplianceUpdateInput, ApplianceUncheckedUpdateInput>
  }

  /**
   * Appliance delete
   */
  export type ApplianceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
    /**
     * Filter which Appliance to delete.
     */
    where: ApplianceWhereUniqueInput
  }

  /**
   * Appliance deleteMany
   */
  export type ApplianceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Appliances to delete
     */
    where?: ApplianceWhereInput
  }

  /**
   * Appliance without action
   */
  export type ApplianceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Appliance
     */
    select?: ApplianceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApplianceInclude<ExtArgs> | null
  }


  /**
   * Model Battery
   */

  export type AggregateBattery = {
    _count: BatteryCountAggregateOutputType | null
    _avg: BatteryAvgAggregateOutputType | null
    _sum: BatterySumAggregateOutputType | null
    _min: BatteryMinAggregateOutputType | null
    _max: BatteryMaxAggregateOutputType | null
  }

  export type BatteryAvgAggregateOutputType = {
    batteryNumber: number | null
    capacity: number | null
    soc: number | null
    soh: number | null
    minSoc: number | null
    maxSoc: number | null
    maxChargeKw: number | null
    maxDischargeKw: number | null
    priority: number | null
    storedEnergy: number | null
    availableEnergy: number | null
    roundtripEff: number | null
  }

  export type BatterySumAggregateOutputType = {
    batteryNumber: number | null
    capacity: number | null
    soc: number | null
    soh: number | null
    minSoc: number | null
    maxSoc: number | null
    maxChargeKw: number | null
    maxDischargeKw: number | null
    priority: number | null
    storedEnergy: number | null
    availableEnergy: number | null
    roundtripEff: number | null
  }

  export type BatteryMinAggregateOutputType = {
    id: string | null
    batteryNumber: number | null
    name: string | null
    capacity: number | null
    soc: number | null
    soh: number | null
    minSoc: number | null
    maxSoc: number | null
    maxChargeKw: number | null
    maxDischargeKw: number | null
    chargingStatus: string | null
    priority: number | null
    storedEnergy: number | null
    availableEnergy: number | null
    roundtripEff: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BatteryMaxAggregateOutputType = {
    id: string | null
    batteryNumber: number | null
    name: string | null
    capacity: number | null
    soc: number | null
    soh: number | null
    minSoc: number | null
    maxSoc: number | null
    maxChargeKw: number | null
    maxDischargeKw: number | null
    chargingStatus: string | null
    priority: number | null
    storedEnergy: number | null
    availableEnergy: number | null
    roundtripEff: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BatteryCountAggregateOutputType = {
    id: number
    batteryNumber: number
    name: number
    capacity: number
    soc: number
    soh: number
    minSoc: number
    maxSoc: number
    maxChargeKw: number
    maxDischargeKw: number
    chargingStatus: number
    priority: number
    storedEnergy: number
    availableEnergy: number
    roundtripEff: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BatteryAvgAggregateInputType = {
    batteryNumber?: true
    capacity?: true
    soc?: true
    soh?: true
    minSoc?: true
    maxSoc?: true
    maxChargeKw?: true
    maxDischargeKw?: true
    priority?: true
    storedEnergy?: true
    availableEnergy?: true
    roundtripEff?: true
  }

  export type BatterySumAggregateInputType = {
    batteryNumber?: true
    capacity?: true
    soc?: true
    soh?: true
    minSoc?: true
    maxSoc?: true
    maxChargeKw?: true
    maxDischargeKw?: true
    priority?: true
    storedEnergy?: true
    availableEnergy?: true
    roundtripEff?: true
  }

  export type BatteryMinAggregateInputType = {
    id?: true
    batteryNumber?: true
    name?: true
    capacity?: true
    soc?: true
    soh?: true
    minSoc?: true
    maxSoc?: true
    maxChargeKw?: true
    maxDischargeKw?: true
    chargingStatus?: true
    priority?: true
    storedEnergy?: true
    availableEnergy?: true
    roundtripEff?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BatteryMaxAggregateInputType = {
    id?: true
    batteryNumber?: true
    name?: true
    capacity?: true
    soc?: true
    soh?: true
    minSoc?: true
    maxSoc?: true
    maxChargeKw?: true
    maxDischargeKw?: true
    chargingStatus?: true
    priority?: true
    storedEnergy?: true
    availableEnergy?: true
    roundtripEff?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BatteryCountAggregateInputType = {
    id?: true
    batteryNumber?: true
    name?: true
    capacity?: true
    soc?: true
    soh?: true
    minSoc?: true
    maxSoc?: true
    maxChargeKw?: true
    maxDischargeKw?: true
    chargingStatus?: true
    priority?: true
    storedEnergy?: true
    availableEnergy?: true
    roundtripEff?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BatteryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Battery to aggregate.
     */
    where?: BatteryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batteries to fetch.
     */
    orderBy?: BatteryOrderByWithRelationInput | BatteryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BatteryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batteries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batteries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Batteries
    **/
    _count?: true | BatteryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BatteryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BatterySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BatteryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BatteryMaxAggregateInputType
  }

  export type GetBatteryAggregateType<T extends BatteryAggregateArgs> = {
        [P in keyof T & keyof AggregateBattery]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBattery[P]>
      : GetScalarType<T[P], AggregateBattery[P]>
  }




  export type BatteryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatteryWhereInput
    orderBy?: BatteryOrderByWithAggregationInput | BatteryOrderByWithAggregationInput[]
    by: BatteryScalarFieldEnum[] | BatteryScalarFieldEnum
    having?: BatteryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BatteryCountAggregateInputType | true
    _avg?: BatteryAvgAggregateInputType
    _sum?: BatterySumAggregateInputType
    _min?: BatteryMinAggregateInputType
    _max?: BatteryMaxAggregateInputType
  }

  export type BatteryGroupByOutputType = {
    id: string
    batteryNumber: number
    name: string
    capacity: number
    soc: number
    soh: number
    minSoc: number
    maxSoc: number
    maxChargeKw: number
    maxDischargeKw: number
    chargingStatus: string
    priority: number
    storedEnergy: number
    availableEnergy: number
    roundtripEff: number
    createdAt: Date
    updatedAt: Date
    _count: BatteryCountAggregateOutputType | null
    _avg: BatteryAvgAggregateOutputType | null
    _sum: BatterySumAggregateOutputType | null
    _min: BatteryMinAggregateOutputType | null
    _max: BatteryMaxAggregateOutputType | null
  }

  type GetBatteryGroupByPayload<T extends BatteryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BatteryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BatteryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BatteryGroupByOutputType[P]>
            : GetScalarType<T[P], BatteryGroupByOutputType[P]>
        }
      >
    >


  export type BatterySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batteryNumber?: boolean
    name?: boolean
    capacity?: boolean
    soc?: boolean
    soh?: boolean
    minSoc?: boolean
    maxSoc?: boolean
    maxChargeKw?: boolean
    maxDischargeKw?: boolean
    chargingStatus?: boolean
    priority?: boolean
    storedEnergy?: boolean
    availableEnergy?: boolean
    roundtripEff?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["battery"]>

  export type BatterySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batteryNumber?: boolean
    name?: boolean
    capacity?: boolean
    soc?: boolean
    soh?: boolean
    minSoc?: boolean
    maxSoc?: boolean
    maxChargeKw?: boolean
    maxDischargeKw?: boolean
    chargingStatus?: boolean
    priority?: boolean
    storedEnergy?: boolean
    availableEnergy?: boolean
    roundtripEff?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["battery"]>

  export type BatterySelectScalar = {
    id?: boolean
    batteryNumber?: boolean
    name?: boolean
    capacity?: boolean
    soc?: boolean
    soh?: boolean
    minSoc?: boolean
    maxSoc?: boolean
    maxChargeKw?: boolean
    maxDischargeKw?: boolean
    chargingStatus?: boolean
    priority?: boolean
    storedEnergy?: boolean
    availableEnergy?: boolean
    roundtripEff?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $BatteryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Battery"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      batteryNumber: number
      name: string
      capacity: number
      soc: number
      soh: number
      minSoc: number
      maxSoc: number
      maxChargeKw: number
      maxDischargeKw: number
      chargingStatus: string
      priority: number
      storedEnergy: number
      availableEnergy: number
      roundtripEff: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["battery"]>
    composites: {}
  }

  type BatteryGetPayload<S extends boolean | null | undefined | BatteryDefaultArgs> = $Result.GetResult<Prisma.$BatteryPayload, S>

  type BatteryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BatteryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BatteryCountAggregateInputType | true
    }

  export interface BatteryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Battery'], meta: { name: 'Battery' } }
    /**
     * Find zero or one Battery that matches the filter.
     * @param {BatteryFindUniqueArgs} args - Arguments to find a Battery
     * @example
     * // Get one Battery
     * const battery = await prisma.battery.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BatteryFindUniqueArgs>(args: SelectSubset<T, BatteryFindUniqueArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Battery that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BatteryFindUniqueOrThrowArgs} args - Arguments to find a Battery
     * @example
     * // Get one Battery
     * const battery = await prisma.battery.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BatteryFindUniqueOrThrowArgs>(args: SelectSubset<T, BatteryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Battery that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryFindFirstArgs} args - Arguments to find a Battery
     * @example
     * // Get one Battery
     * const battery = await prisma.battery.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BatteryFindFirstArgs>(args?: SelectSubset<T, BatteryFindFirstArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Battery that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryFindFirstOrThrowArgs} args - Arguments to find a Battery
     * @example
     * // Get one Battery
     * const battery = await prisma.battery.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BatteryFindFirstOrThrowArgs>(args?: SelectSubset<T, BatteryFindFirstOrThrowArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Batteries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Batteries
     * const batteries = await prisma.battery.findMany()
     * 
     * // Get first 10 Batteries
     * const batteries = await prisma.battery.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const batteryWithIdOnly = await prisma.battery.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BatteryFindManyArgs>(args?: SelectSubset<T, BatteryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Battery.
     * @param {BatteryCreateArgs} args - Arguments to create a Battery.
     * @example
     * // Create one Battery
     * const Battery = await prisma.battery.create({
     *   data: {
     *     // ... data to create a Battery
     *   }
     * })
     * 
     */
    create<T extends BatteryCreateArgs>(args: SelectSubset<T, BatteryCreateArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Batteries.
     * @param {BatteryCreateManyArgs} args - Arguments to create many Batteries.
     * @example
     * // Create many Batteries
     * const battery = await prisma.battery.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BatteryCreateManyArgs>(args?: SelectSubset<T, BatteryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Batteries and returns the data saved in the database.
     * @param {BatteryCreateManyAndReturnArgs} args - Arguments to create many Batteries.
     * @example
     * // Create many Batteries
     * const battery = await prisma.battery.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Batteries and only return the `id`
     * const batteryWithIdOnly = await prisma.battery.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BatteryCreateManyAndReturnArgs>(args?: SelectSubset<T, BatteryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Battery.
     * @param {BatteryDeleteArgs} args - Arguments to delete one Battery.
     * @example
     * // Delete one Battery
     * const Battery = await prisma.battery.delete({
     *   where: {
     *     // ... filter to delete one Battery
     *   }
     * })
     * 
     */
    delete<T extends BatteryDeleteArgs>(args: SelectSubset<T, BatteryDeleteArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Battery.
     * @param {BatteryUpdateArgs} args - Arguments to update one Battery.
     * @example
     * // Update one Battery
     * const battery = await prisma.battery.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BatteryUpdateArgs>(args: SelectSubset<T, BatteryUpdateArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Batteries.
     * @param {BatteryDeleteManyArgs} args - Arguments to filter Batteries to delete.
     * @example
     * // Delete a few Batteries
     * const { count } = await prisma.battery.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BatteryDeleteManyArgs>(args?: SelectSubset<T, BatteryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Batteries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Batteries
     * const battery = await prisma.battery.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BatteryUpdateManyArgs>(args: SelectSubset<T, BatteryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Battery.
     * @param {BatteryUpsertArgs} args - Arguments to update or create a Battery.
     * @example
     * // Update or create a Battery
     * const battery = await prisma.battery.upsert({
     *   create: {
     *     // ... data to create a Battery
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Battery we want to update
     *   }
     * })
     */
    upsert<T extends BatteryUpsertArgs>(args: SelectSubset<T, BatteryUpsertArgs<ExtArgs>>): Prisma__BatteryClient<$Result.GetResult<Prisma.$BatteryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Batteries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryCountArgs} args - Arguments to filter Batteries to count.
     * @example
     * // Count the number of Batteries
     * const count = await prisma.battery.count({
     *   where: {
     *     // ... the filter for the Batteries we want to count
     *   }
     * })
    **/
    count<T extends BatteryCountArgs>(
      args?: Subset<T, BatteryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BatteryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Battery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BatteryAggregateArgs>(args: Subset<T, BatteryAggregateArgs>): Prisma.PrismaPromise<GetBatteryAggregateType<T>>

    /**
     * Group by Battery.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatteryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BatteryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BatteryGroupByArgs['orderBy'] }
        : { orderBy?: BatteryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BatteryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBatteryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Battery model
   */
  readonly fields: BatteryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Battery.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BatteryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Battery model
   */ 
  interface BatteryFieldRefs {
    readonly id: FieldRef<"Battery", 'String'>
    readonly batteryNumber: FieldRef<"Battery", 'Int'>
    readonly name: FieldRef<"Battery", 'String'>
    readonly capacity: FieldRef<"Battery", 'Float'>
    readonly soc: FieldRef<"Battery", 'Float'>
    readonly soh: FieldRef<"Battery", 'Float'>
    readonly minSoc: FieldRef<"Battery", 'Float'>
    readonly maxSoc: FieldRef<"Battery", 'Float'>
    readonly maxChargeKw: FieldRef<"Battery", 'Float'>
    readonly maxDischargeKw: FieldRef<"Battery", 'Float'>
    readonly chargingStatus: FieldRef<"Battery", 'String'>
    readonly priority: FieldRef<"Battery", 'Int'>
    readonly storedEnergy: FieldRef<"Battery", 'Float'>
    readonly availableEnergy: FieldRef<"Battery", 'Float'>
    readonly roundtripEff: FieldRef<"Battery", 'Float'>
    readonly createdAt: FieldRef<"Battery", 'DateTime'>
    readonly updatedAt: FieldRef<"Battery", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Battery findUnique
   */
  export type BatteryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * Filter, which Battery to fetch.
     */
    where: BatteryWhereUniqueInput
  }

  /**
   * Battery findUniqueOrThrow
   */
  export type BatteryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * Filter, which Battery to fetch.
     */
    where: BatteryWhereUniqueInput
  }

  /**
   * Battery findFirst
   */
  export type BatteryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * Filter, which Battery to fetch.
     */
    where?: BatteryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batteries to fetch.
     */
    orderBy?: BatteryOrderByWithRelationInput | BatteryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batteries.
     */
    cursor?: BatteryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batteries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batteries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batteries.
     */
    distinct?: BatteryScalarFieldEnum | BatteryScalarFieldEnum[]
  }

  /**
   * Battery findFirstOrThrow
   */
  export type BatteryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * Filter, which Battery to fetch.
     */
    where?: BatteryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batteries to fetch.
     */
    orderBy?: BatteryOrderByWithRelationInput | BatteryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batteries.
     */
    cursor?: BatteryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batteries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batteries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batteries.
     */
    distinct?: BatteryScalarFieldEnum | BatteryScalarFieldEnum[]
  }

  /**
   * Battery findMany
   */
  export type BatteryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * Filter, which Batteries to fetch.
     */
    where?: BatteryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batteries to fetch.
     */
    orderBy?: BatteryOrderByWithRelationInput | BatteryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Batteries.
     */
    cursor?: BatteryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batteries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batteries.
     */
    skip?: number
    distinct?: BatteryScalarFieldEnum | BatteryScalarFieldEnum[]
  }

  /**
   * Battery create
   */
  export type BatteryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * The data needed to create a Battery.
     */
    data: XOR<BatteryCreateInput, BatteryUncheckedCreateInput>
  }

  /**
   * Battery createMany
   */
  export type BatteryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Batteries.
     */
    data: BatteryCreateManyInput | BatteryCreateManyInput[]
  }

  /**
   * Battery createManyAndReturn
   */
  export type BatteryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Batteries.
     */
    data: BatteryCreateManyInput | BatteryCreateManyInput[]
  }

  /**
   * Battery update
   */
  export type BatteryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * The data needed to update a Battery.
     */
    data: XOR<BatteryUpdateInput, BatteryUncheckedUpdateInput>
    /**
     * Choose, which Battery to update.
     */
    where: BatteryWhereUniqueInput
  }

  /**
   * Battery updateMany
   */
  export type BatteryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Batteries.
     */
    data: XOR<BatteryUpdateManyMutationInput, BatteryUncheckedUpdateManyInput>
    /**
     * Filter which Batteries to update
     */
    where?: BatteryWhereInput
  }

  /**
   * Battery upsert
   */
  export type BatteryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * The filter to search for the Battery to update in case it exists.
     */
    where: BatteryWhereUniqueInput
    /**
     * In case the Battery found by the `where` argument doesn't exist, create a new Battery with this data.
     */
    create: XOR<BatteryCreateInput, BatteryUncheckedCreateInput>
    /**
     * In case the Battery was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BatteryUpdateInput, BatteryUncheckedUpdateInput>
  }

  /**
   * Battery delete
   */
  export type BatteryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
    /**
     * Filter which Battery to delete.
     */
    where: BatteryWhereUniqueInput
  }

  /**
   * Battery deleteMany
   */
  export type BatteryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batteries to delete
     */
    where?: BatteryWhereInput
  }

  /**
   * Battery without action
   */
  export type BatteryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Battery
     */
    select?: BatterySelect<ExtArgs> | null
  }


  /**
   * Model EnergyReading
   */

  export type AggregateEnergyReading = {
    _count: EnergyReadingCountAggregateOutputType | null
    _avg: EnergyReadingAvgAggregateOutputType | null
    _sum: EnergyReadingSumAggregateOutputType | null
    _min: EnergyReadingMinAggregateOutputType | null
    _max: EnergyReadingMaxAggregateOutputType | null
  }

  export type EnergyReadingAvgAggregateOutputType = {
    solarProduction: number | null
    totalConsumption: number | null
    batteryPower: number | null
    gridImport: number | null
    gridExport: number | null
    netBalance: number | null
  }

  export type EnergyReadingSumAggregateOutputType = {
    solarProduction: number | null
    totalConsumption: number | null
    batteryPower: number | null
    gridImport: number | null
    gridExport: number | null
    netBalance: number | null
  }

  export type EnergyReadingMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    solarProduction: number | null
    totalConsumption: number | null
    batteryPower: number | null
    gridImport: number | null
    gridExport: number | null
    netBalance: number | null
    state: string | null
    intervalType: string | null
  }

  export type EnergyReadingMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    solarProduction: number | null
    totalConsumption: number | null
    batteryPower: number | null
    gridImport: number | null
    gridExport: number | null
    netBalance: number | null
    state: string | null
    intervalType: string | null
  }

  export type EnergyReadingCountAggregateOutputType = {
    id: number
    timestamp: number
    solarProduction: number
    totalConsumption: number
    batteryPower: number
    gridImport: number
    gridExport: number
    netBalance: number
    state: number
    intervalType: number
    _all: number
  }


  export type EnergyReadingAvgAggregateInputType = {
    solarProduction?: true
    totalConsumption?: true
    batteryPower?: true
    gridImport?: true
    gridExport?: true
    netBalance?: true
  }

  export type EnergyReadingSumAggregateInputType = {
    solarProduction?: true
    totalConsumption?: true
    batteryPower?: true
    gridImport?: true
    gridExport?: true
    netBalance?: true
  }

  export type EnergyReadingMinAggregateInputType = {
    id?: true
    timestamp?: true
    solarProduction?: true
    totalConsumption?: true
    batteryPower?: true
    gridImport?: true
    gridExport?: true
    netBalance?: true
    state?: true
    intervalType?: true
  }

  export type EnergyReadingMaxAggregateInputType = {
    id?: true
    timestamp?: true
    solarProduction?: true
    totalConsumption?: true
    batteryPower?: true
    gridImport?: true
    gridExport?: true
    netBalance?: true
    state?: true
    intervalType?: true
  }

  export type EnergyReadingCountAggregateInputType = {
    id?: true
    timestamp?: true
    solarProduction?: true
    totalConsumption?: true
    batteryPower?: true
    gridImport?: true
    gridExport?: true
    netBalance?: true
    state?: true
    intervalType?: true
    _all?: true
  }

  export type EnergyReadingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EnergyReading to aggregate.
     */
    where?: EnergyReadingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyReadings to fetch.
     */
    orderBy?: EnergyReadingOrderByWithRelationInput | EnergyReadingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EnergyReadingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyReadings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyReadings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EnergyReadings
    **/
    _count?: true | EnergyReadingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EnergyReadingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EnergyReadingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EnergyReadingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EnergyReadingMaxAggregateInputType
  }

  export type GetEnergyReadingAggregateType<T extends EnergyReadingAggregateArgs> = {
        [P in keyof T & keyof AggregateEnergyReading]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEnergyReading[P]>
      : GetScalarType<T[P], AggregateEnergyReading[P]>
  }




  export type EnergyReadingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EnergyReadingWhereInput
    orderBy?: EnergyReadingOrderByWithAggregationInput | EnergyReadingOrderByWithAggregationInput[]
    by: EnergyReadingScalarFieldEnum[] | EnergyReadingScalarFieldEnum
    having?: EnergyReadingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EnergyReadingCountAggregateInputType | true
    _avg?: EnergyReadingAvgAggregateInputType
    _sum?: EnergyReadingSumAggregateInputType
    _min?: EnergyReadingMinAggregateInputType
    _max?: EnergyReadingMaxAggregateInputType
  }

  export type EnergyReadingGroupByOutputType = {
    id: string
    timestamp: Date
    solarProduction: number
    totalConsumption: number
    batteryPower: number
    gridImport: number
    gridExport: number
    netBalance: number
    state: string
    intervalType: string
    _count: EnergyReadingCountAggregateOutputType | null
    _avg: EnergyReadingAvgAggregateOutputType | null
    _sum: EnergyReadingSumAggregateOutputType | null
    _min: EnergyReadingMinAggregateOutputType | null
    _max: EnergyReadingMaxAggregateOutputType | null
  }

  type GetEnergyReadingGroupByPayload<T extends EnergyReadingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EnergyReadingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EnergyReadingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EnergyReadingGroupByOutputType[P]>
            : GetScalarType<T[P], EnergyReadingGroupByOutputType[P]>
        }
      >
    >


  export type EnergyReadingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    solarProduction?: boolean
    totalConsumption?: boolean
    batteryPower?: boolean
    gridImport?: boolean
    gridExport?: boolean
    netBalance?: boolean
    state?: boolean
    intervalType?: boolean
  }, ExtArgs["result"]["energyReading"]>

  export type EnergyReadingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    solarProduction?: boolean
    totalConsumption?: boolean
    batteryPower?: boolean
    gridImport?: boolean
    gridExport?: boolean
    netBalance?: boolean
    state?: boolean
    intervalType?: boolean
  }, ExtArgs["result"]["energyReading"]>

  export type EnergyReadingSelectScalar = {
    id?: boolean
    timestamp?: boolean
    solarProduction?: boolean
    totalConsumption?: boolean
    batteryPower?: boolean
    gridImport?: boolean
    gridExport?: boolean
    netBalance?: boolean
    state?: boolean
    intervalType?: boolean
  }


  export type $EnergyReadingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EnergyReading"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      solarProduction: number
      totalConsumption: number
      batteryPower: number
      gridImport: number
      gridExport: number
      netBalance: number
      state: string
      intervalType: string
    }, ExtArgs["result"]["energyReading"]>
    composites: {}
  }

  type EnergyReadingGetPayload<S extends boolean | null | undefined | EnergyReadingDefaultArgs> = $Result.GetResult<Prisma.$EnergyReadingPayload, S>

  type EnergyReadingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<EnergyReadingFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: EnergyReadingCountAggregateInputType | true
    }

  export interface EnergyReadingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EnergyReading'], meta: { name: 'EnergyReading' } }
    /**
     * Find zero or one EnergyReading that matches the filter.
     * @param {EnergyReadingFindUniqueArgs} args - Arguments to find a EnergyReading
     * @example
     * // Get one EnergyReading
     * const energyReading = await prisma.energyReading.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EnergyReadingFindUniqueArgs>(args: SelectSubset<T, EnergyReadingFindUniqueArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one EnergyReading that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {EnergyReadingFindUniqueOrThrowArgs} args - Arguments to find a EnergyReading
     * @example
     * // Get one EnergyReading
     * const energyReading = await prisma.energyReading.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EnergyReadingFindUniqueOrThrowArgs>(args: SelectSubset<T, EnergyReadingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first EnergyReading that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingFindFirstArgs} args - Arguments to find a EnergyReading
     * @example
     * // Get one EnergyReading
     * const energyReading = await prisma.energyReading.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EnergyReadingFindFirstArgs>(args?: SelectSubset<T, EnergyReadingFindFirstArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first EnergyReading that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingFindFirstOrThrowArgs} args - Arguments to find a EnergyReading
     * @example
     * // Get one EnergyReading
     * const energyReading = await prisma.energyReading.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EnergyReadingFindFirstOrThrowArgs>(args?: SelectSubset<T, EnergyReadingFindFirstOrThrowArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more EnergyReadings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EnergyReadings
     * const energyReadings = await prisma.energyReading.findMany()
     * 
     * // Get first 10 EnergyReadings
     * const energyReadings = await prisma.energyReading.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const energyReadingWithIdOnly = await prisma.energyReading.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EnergyReadingFindManyArgs>(args?: SelectSubset<T, EnergyReadingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a EnergyReading.
     * @param {EnergyReadingCreateArgs} args - Arguments to create a EnergyReading.
     * @example
     * // Create one EnergyReading
     * const EnergyReading = await prisma.energyReading.create({
     *   data: {
     *     // ... data to create a EnergyReading
     *   }
     * })
     * 
     */
    create<T extends EnergyReadingCreateArgs>(args: SelectSubset<T, EnergyReadingCreateArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many EnergyReadings.
     * @param {EnergyReadingCreateManyArgs} args - Arguments to create many EnergyReadings.
     * @example
     * // Create many EnergyReadings
     * const energyReading = await prisma.energyReading.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EnergyReadingCreateManyArgs>(args?: SelectSubset<T, EnergyReadingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EnergyReadings and returns the data saved in the database.
     * @param {EnergyReadingCreateManyAndReturnArgs} args - Arguments to create many EnergyReadings.
     * @example
     * // Create many EnergyReadings
     * const energyReading = await prisma.energyReading.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EnergyReadings and only return the `id`
     * const energyReadingWithIdOnly = await prisma.energyReading.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EnergyReadingCreateManyAndReturnArgs>(args?: SelectSubset<T, EnergyReadingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a EnergyReading.
     * @param {EnergyReadingDeleteArgs} args - Arguments to delete one EnergyReading.
     * @example
     * // Delete one EnergyReading
     * const EnergyReading = await prisma.energyReading.delete({
     *   where: {
     *     // ... filter to delete one EnergyReading
     *   }
     * })
     * 
     */
    delete<T extends EnergyReadingDeleteArgs>(args: SelectSubset<T, EnergyReadingDeleteArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one EnergyReading.
     * @param {EnergyReadingUpdateArgs} args - Arguments to update one EnergyReading.
     * @example
     * // Update one EnergyReading
     * const energyReading = await prisma.energyReading.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EnergyReadingUpdateArgs>(args: SelectSubset<T, EnergyReadingUpdateArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more EnergyReadings.
     * @param {EnergyReadingDeleteManyArgs} args - Arguments to filter EnergyReadings to delete.
     * @example
     * // Delete a few EnergyReadings
     * const { count } = await prisma.energyReading.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EnergyReadingDeleteManyArgs>(args?: SelectSubset<T, EnergyReadingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EnergyReadings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EnergyReadings
     * const energyReading = await prisma.energyReading.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EnergyReadingUpdateManyArgs>(args: SelectSubset<T, EnergyReadingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one EnergyReading.
     * @param {EnergyReadingUpsertArgs} args - Arguments to update or create a EnergyReading.
     * @example
     * // Update or create a EnergyReading
     * const energyReading = await prisma.energyReading.upsert({
     *   create: {
     *     // ... data to create a EnergyReading
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EnergyReading we want to update
     *   }
     * })
     */
    upsert<T extends EnergyReadingUpsertArgs>(args: SelectSubset<T, EnergyReadingUpsertArgs<ExtArgs>>): Prisma__EnergyReadingClient<$Result.GetResult<Prisma.$EnergyReadingPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of EnergyReadings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingCountArgs} args - Arguments to filter EnergyReadings to count.
     * @example
     * // Count the number of EnergyReadings
     * const count = await prisma.energyReading.count({
     *   where: {
     *     // ... the filter for the EnergyReadings we want to count
     *   }
     * })
    **/
    count<T extends EnergyReadingCountArgs>(
      args?: Subset<T, EnergyReadingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EnergyReadingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EnergyReading.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EnergyReadingAggregateArgs>(args: Subset<T, EnergyReadingAggregateArgs>): Prisma.PrismaPromise<GetEnergyReadingAggregateType<T>>

    /**
     * Group by EnergyReading.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyReadingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EnergyReadingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EnergyReadingGroupByArgs['orderBy'] }
        : { orderBy?: EnergyReadingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EnergyReadingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEnergyReadingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EnergyReading model
   */
  readonly fields: EnergyReadingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EnergyReading.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EnergyReadingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EnergyReading model
   */ 
  interface EnergyReadingFieldRefs {
    readonly id: FieldRef<"EnergyReading", 'String'>
    readonly timestamp: FieldRef<"EnergyReading", 'DateTime'>
    readonly solarProduction: FieldRef<"EnergyReading", 'Float'>
    readonly totalConsumption: FieldRef<"EnergyReading", 'Float'>
    readonly batteryPower: FieldRef<"EnergyReading", 'Float'>
    readonly gridImport: FieldRef<"EnergyReading", 'Float'>
    readonly gridExport: FieldRef<"EnergyReading", 'Float'>
    readonly netBalance: FieldRef<"EnergyReading", 'Float'>
    readonly state: FieldRef<"EnergyReading", 'String'>
    readonly intervalType: FieldRef<"EnergyReading", 'String'>
  }
    

  // Custom InputTypes
  /**
   * EnergyReading findUnique
   */
  export type EnergyReadingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * Filter, which EnergyReading to fetch.
     */
    where: EnergyReadingWhereUniqueInput
  }

  /**
   * EnergyReading findUniqueOrThrow
   */
  export type EnergyReadingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * Filter, which EnergyReading to fetch.
     */
    where: EnergyReadingWhereUniqueInput
  }

  /**
   * EnergyReading findFirst
   */
  export type EnergyReadingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * Filter, which EnergyReading to fetch.
     */
    where?: EnergyReadingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyReadings to fetch.
     */
    orderBy?: EnergyReadingOrderByWithRelationInput | EnergyReadingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EnergyReadings.
     */
    cursor?: EnergyReadingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyReadings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyReadings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EnergyReadings.
     */
    distinct?: EnergyReadingScalarFieldEnum | EnergyReadingScalarFieldEnum[]
  }

  /**
   * EnergyReading findFirstOrThrow
   */
  export type EnergyReadingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * Filter, which EnergyReading to fetch.
     */
    where?: EnergyReadingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyReadings to fetch.
     */
    orderBy?: EnergyReadingOrderByWithRelationInput | EnergyReadingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EnergyReadings.
     */
    cursor?: EnergyReadingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyReadings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyReadings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EnergyReadings.
     */
    distinct?: EnergyReadingScalarFieldEnum | EnergyReadingScalarFieldEnum[]
  }

  /**
   * EnergyReading findMany
   */
  export type EnergyReadingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * Filter, which EnergyReadings to fetch.
     */
    where?: EnergyReadingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyReadings to fetch.
     */
    orderBy?: EnergyReadingOrderByWithRelationInput | EnergyReadingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EnergyReadings.
     */
    cursor?: EnergyReadingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyReadings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyReadings.
     */
    skip?: number
    distinct?: EnergyReadingScalarFieldEnum | EnergyReadingScalarFieldEnum[]
  }

  /**
   * EnergyReading create
   */
  export type EnergyReadingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * The data needed to create a EnergyReading.
     */
    data: XOR<EnergyReadingCreateInput, EnergyReadingUncheckedCreateInput>
  }

  /**
   * EnergyReading createMany
   */
  export type EnergyReadingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EnergyReadings.
     */
    data: EnergyReadingCreateManyInput | EnergyReadingCreateManyInput[]
  }

  /**
   * EnergyReading createManyAndReturn
   */
  export type EnergyReadingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many EnergyReadings.
     */
    data: EnergyReadingCreateManyInput | EnergyReadingCreateManyInput[]
  }

  /**
   * EnergyReading update
   */
  export type EnergyReadingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * The data needed to update a EnergyReading.
     */
    data: XOR<EnergyReadingUpdateInput, EnergyReadingUncheckedUpdateInput>
    /**
     * Choose, which EnergyReading to update.
     */
    where: EnergyReadingWhereUniqueInput
  }

  /**
   * EnergyReading updateMany
   */
  export type EnergyReadingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EnergyReadings.
     */
    data: XOR<EnergyReadingUpdateManyMutationInput, EnergyReadingUncheckedUpdateManyInput>
    /**
     * Filter which EnergyReadings to update
     */
    where?: EnergyReadingWhereInput
  }

  /**
   * EnergyReading upsert
   */
  export type EnergyReadingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * The filter to search for the EnergyReading to update in case it exists.
     */
    where: EnergyReadingWhereUniqueInput
    /**
     * In case the EnergyReading found by the `where` argument doesn't exist, create a new EnergyReading with this data.
     */
    create: XOR<EnergyReadingCreateInput, EnergyReadingUncheckedCreateInput>
    /**
     * In case the EnergyReading was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EnergyReadingUpdateInput, EnergyReadingUncheckedUpdateInput>
  }

  /**
   * EnergyReading delete
   */
  export type EnergyReadingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
    /**
     * Filter which EnergyReading to delete.
     */
    where: EnergyReadingWhereUniqueInput
  }

  /**
   * EnergyReading deleteMany
   */
  export type EnergyReadingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EnergyReadings to delete
     */
    where?: EnergyReadingWhereInput
  }

  /**
   * EnergyReading without action
   */
  export type EnergyReadingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyReading
     */
    select?: EnergyReadingSelect<ExtArgs> | null
  }


  /**
   * Model SolarProduction
   */

  export type AggregateSolarProduction = {
    _count: SolarProductionCountAggregateOutputType | null
    _avg: SolarProductionAvgAggregateOutputType | null
    _sum: SolarProductionSumAggregateOutputType | null
    _min: SolarProductionMinAggregateOutputType | null
    _max: SolarProductionMaxAggregateOutputType | null
  }

  export type SolarProductionAvgAggregateOutputType = {
    powerKw: number | null
    irradiation: number | null
    temperature: number | null
  }

  export type SolarProductionSumAggregateOutputType = {
    powerKw: number | null
    irradiation: number | null
    temperature: number | null
  }

  export type SolarProductionMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    powerKw: number | null
    irradiation: number | null
    temperature: number | null
    weatherCondition: string | null
  }

  export type SolarProductionMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    powerKw: number | null
    irradiation: number | null
    temperature: number | null
    weatherCondition: string | null
  }

  export type SolarProductionCountAggregateOutputType = {
    id: number
    timestamp: number
    powerKw: number
    irradiation: number
    temperature: number
    weatherCondition: number
    _all: number
  }


  export type SolarProductionAvgAggregateInputType = {
    powerKw?: true
    irradiation?: true
    temperature?: true
  }

  export type SolarProductionSumAggregateInputType = {
    powerKw?: true
    irradiation?: true
    temperature?: true
  }

  export type SolarProductionMinAggregateInputType = {
    id?: true
    timestamp?: true
    powerKw?: true
    irradiation?: true
    temperature?: true
    weatherCondition?: true
  }

  export type SolarProductionMaxAggregateInputType = {
    id?: true
    timestamp?: true
    powerKw?: true
    irradiation?: true
    temperature?: true
    weatherCondition?: true
  }

  export type SolarProductionCountAggregateInputType = {
    id?: true
    timestamp?: true
    powerKw?: true
    irradiation?: true
    temperature?: true
    weatherCondition?: true
    _all?: true
  }

  export type SolarProductionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SolarProduction to aggregate.
     */
    where?: SolarProductionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SolarProductions to fetch.
     */
    orderBy?: SolarProductionOrderByWithRelationInput | SolarProductionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SolarProductionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SolarProductions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SolarProductions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SolarProductions
    **/
    _count?: true | SolarProductionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SolarProductionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SolarProductionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SolarProductionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SolarProductionMaxAggregateInputType
  }

  export type GetSolarProductionAggregateType<T extends SolarProductionAggregateArgs> = {
        [P in keyof T & keyof AggregateSolarProduction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSolarProduction[P]>
      : GetScalarType<T[P], AggregateSolarProduction[P]>
  }




  export type SolarProductionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SolarProductionWhereInput
    orderBy?: SolarProductionOrderByWithAggregationInput | SolarProductionOrderByWithAggregationInput[]
    by: SolarProductionScalarFieldEnum[] | SolarProductionScalarFieldEnum
    having?: SolarProductionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SolarProductionCountAggregateInputType | true
    _avg?: SolarProductionAvgAggregateInputType
    _sum?: SolarProductionSumAggregateInputType
    _min?: SolarProductionMinAggregateInputType
    _max?: SolarProductionMaxAggregateInputType
  }

  export type SolarProductionGroupByOutputType = {
    id: string
    timestamp: Date
    powerKw: number
    irradiation: number
    temperature: number
    weatherCondition: string
    _count: SolarProductionCountAggregateOutputType | null
    _avg: SolarProductionAvgAggregateOutputType | null
    _sum: SolarProductionSumAggregateOutputType | null
    _min: SolarProductionMinAggregateOutputType | null
    _max: SolarProductionMaxAggregateOutputType | null
  }

  type GetSolarProductionGroupByPayload<T extends SolarProductionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SolarProductionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SolarProductionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SolarProductionGroupByOutputType[P]>
            : GetScalarType<T[P], SolarProductionGroupByOutputType[P]>
        }
      >
    >


  export type SolarProductionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    powerKw?: boolean
    irradiation?: boolean
    temperature?: boolean
    weatherCondition?: boolean
  }, ExtArgs["result"]["solarProduction"]>

  export type SolarProductionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    powerKw?: boolean
    irradiation?: boolean
    temperature?: boolean
    weatherCondition?: boolean
  }, ExtArgs["result"]["solarProduction"]>

  export type SolarProductionSelectScalar = {
    id?: boolean
    timestamp?: boolean
    powerKw?: boolean
    irradiation?: boolean
    temperature?: boolean
    weatherCondition?: boolean
  }


  export type $SolarProductionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SolarProduction"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      powerKw: number
      irradiation: number
      temperature: number
      weatherCondition: string
    }, ExtArgs["result"]["solarProduction"]>
    composites: {}
  }

  type SolarProductionGetPayload<S extends boolean | null | undefined | SolarProductionDefaultArgs> = $Result.GetResult<Prisma.$SolarProductionPayload, S>

  type SolarProductionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SolarProductionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SolarProductionCountAggregateInputType | true
    }

  export interface SolarProductionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SolarProduction'], meta: { name: 'SolarProduction' } }
    /**
     * Find zero or one SolarProduction that matches the filter.
     * @param {SolarProductionFindUniqueArgs} args - Arguments to find a SolarProduction
     * @example
     * // Get one SolarProduction
     * const solarProduction = await prisma.solarProduction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SolarProductionFindUniqueArgs>(args: SelectSubset<T, SolarProductionFindUniqueArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SolarProduction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SolarProductionFindUniqueOrThrowArgs} args - Arguments to find a SolarProduction
     * @example
     * // Get one SolarProduction
     * const solarProduction = await prisma.solarProduction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SolarProductionFindUniqueOrThrowArgs>(args: SelectSubset<T, SolarProductionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SolarProduction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionFindFirstArgs} args - Arguments to find a SolarProduction
     * @example
     * // Get one SolarProduction
     * const solarProduction = await prisma.solarProduction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SolarProductionFindFirstArgs>(args?: SelectSubset<T, SolarProductionFindFirstArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SolarProduction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionFindFirstOrThrowArgs} args - Arguments to find a SolarProduction
     * @example
     * // Get one SolarProduction
     * const solarProduction = await prisma.solarProduction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SolarProductionFindFirstOrThrowArgs>(args?: SelectSubset<T, SolarProductionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SolarProductions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SolarProductions
     * const solarProductions = await prisma.solarProduction.findMany()
     * 
     * // Get first 10 SolarProductions
     * const solarProductions = await prisma.solarProduction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const solarProductionWithIdOnly = await prisma.solarProduction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SolarProductionFindManyArgs>(args?: SelectSubset<T, SolarProductionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SolarProduction.
     * @param {SolarProductionCreateArgs} args - Arguments to create a SolarProduction.
     * @example
     * // Create one SolarProduction
     * const SolarProduction = await prisma.solarProduction.create({
     *   data: {
     *     // ... data to create a SolarProduction
     *   }
     * })
     * 
     */
    create<T extends SolarProductionCreateArgs>(args: SelectSubset<T, SolarProductionCreateArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SolarProductions.
     * @param {SolarProductionCreateManyArgs} args - Arguments to create many SolarProductions.
     * @example
     * // Create many SolarProductions
     * const solarProduction = await prisma.solarProduction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SolarProductionCreateManyArgs>(args?: SelectSubset<T, SolarProductionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SolarProductions and returns the data saved in the database.
     * @param {SolarProductionCreateManyAndReturnArgs} args - Arguments to create many SolarProductions.
     * @example
     * // Create many SolarProductions
     * const solarProduction = await prisma.solarProduction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SolarProductions and only return the `id`
     * const solarProductionWithIdOnly = await prisma.solarProduction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SolarProductionCreateManyAndReturnArgs>(args?: SelectSubset<T, SolarProductionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SolarProduction.
     * @param {SolarProductionDeleteArgs} args - Arguments to delete one SolarProduction.
     * @example
     * // Delete one SolarProduction
     * const SolarProduction = await prisma.solarProduction.delete({
     *   where: {
     *     // ... filter to delete one SolarProduction
     *   }
     * })
     * 
     */
    delete<T extends SolarProductionDeleteArgs>(args: SelectSubset<T, SolarProductionDeleteArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SolarProduction.
     * @param {SolarProductionUpdateArgs} args - Arguments to update one SolarProduction.
     * @example
     * // Update one SolarProduction
     * const solarProduction = await prisma.solarProduction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SolarProductionUpdateArgs>(args: SelectSubset<T, SolarProductionUpdateArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SolarProductions.
     * @param {SolarProductionDeleteManyArgs} args - Arguments to filter SolarProductions to delete.
     * @example
     * // Delete a few SolarProductions
     * const { count } = await prisma.solarProduction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SolarProductionDeleteManyArgs>(args?: SelectSubset<T, SolarProductionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SolarProductions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SolarProductions
     * const solarProduction = await prisma.solarProduction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SolarProductionUpdateManyArgs>(args: SelectSubset<T, SolarProductionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SolarProduction.
     * @param {SolarProductionUpsertArgs} args - Arguments to update or create a SolarProduction.
     * @example
     * // Update or create a SolarProduction
     * const solarProduction = await prisma.solarProduction.upsert({
     *   create: {
     *     // ... data to create a SolarProduction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SolarProduction we want to update
     *   }
     * })
     */
    upsert<T extends SolarProductionUpsertArgs>(args: SelectSubset<T, SolarProductionUpsertArgs<ExtArgs>>): Prisma__SolarProductionClient<$Result.GetResult<Prisma.$SolarProductionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SolarProductions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionCountArgs} args - Arguments to filter SolarProductions to count.
     * @example
     * // Count the number of SolarProductions
     * const count = await prisma.solarProduction.count({
     *   where: {
     *     // ... the filter for the SolarProductions we want to count
     *   }
     * })
    **/
    count<T extends SolarProductionCountArgs>(
      args?: Subset<T, SolarProductionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SolarProductionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SolarProduction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SolarProductionAggregateArgs>(args: Subset<T, SolarProductionAggregateArgs>): Prisma.PrismaPromise<GetSolarProductionAggregateType<T>>

    /**
     * Group by SolarProduction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolarProductionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SolarProductionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SolarProductionGroupByArgs['orderBy'] }
        : { orderBy?: SolarProductionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SolarProductionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSolarProductionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SolarProduction model
   */
  readonly fields: SolarProductionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SolarProduction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SolarProductionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SolarProduction model
   */ 
  interface SolarProductionFieldRefs {
    readonly id: FieldRef<"SolarProduction", 'String'>
    readonly timestamp: FieldRef<"SolarProduction", 'DateTime'>
    readonly powerKw: FieldRef<"SolarProduction", 'Float'>
    readonly irradiation: FieldRef<"SolarProduction", 'Float'>
    readonly temperature: FieldRef<"SolarProduction", 'Float'>
    readonly weatherCondition: FieldRef<"SolarProduction", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SolarProduction findUnique
   */
  export type SolarProductionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * Filter, which SolarProduction to fetch.
     */
    where: SolarProductionWhereUniqueInput
  }

  /**
   * SolarProduction findUniqueOrThrow
   */
  export type SolarProductionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * Filter, which SolarProduction to fetch.
     */
    where: SolarProductionWhereUniqueInput
  }

  /**
   * SolarProduction findFirst
   */
  export type SolarProductionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * Filter, which SolarProduction to fetch.
     */
    where?: SolarProductionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SolarProductions to fetch.
     */
    orderBy?: SolarProductionOrderByWithRelationInput | SolarProductionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SolarProductions.
     */
    cursor?: SolarProductionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SolarProductions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SolarProductions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SolarProductions.
     */
    distinct?: SolarProductionScalarFieldEnum | SolarProductionScalarFieldEnum[]
  }

  /**
   * SolarProduction findFirstOrThrow
   */
  export type SolarProductionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * Filter, which SolarProduction to fetch.
     */
    where?: SolarProductionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SolarProductions to fetch.
     */
    orderBy?: SolarProductionOrderByWithRelationInput | SolarProductionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SolarProductions.
     */
    cursor?: SolarProductionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SolarProductions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SolarProductions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SolarProductions.
     */
    distinct?: SolarProductionScalarFieldEnum | SolarProductionScalarFieldEnum[]
  }

  /**
   * SolarProduction findMany
   */
  export type SolarProductionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * Filter, which SolarProductions to fetch.
     */
    where?: SolarProductionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SolarProductions to fetch.
     */
    orderBy?: SolarProductionOrderByWithRelationInput | SolarProductionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SolarProductions.
     */
    cursor?: SolarProductionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SolarProductions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SolarProductions.
     */
    skip?: number
    distinct?: SolarProductionScalarFieldEnum | SolarProductionScalarFieldEnum[]
  }

  /**
   * SolarProduction create
   */
  export type SolarProductionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * The data needed to create a SolarProduction.
     */
    data: XOR<SolarProductionCreateInput, SolarProductionUncheckedCreateInput>
  }

  /**
   * SolarProduction createMany
   */
  export type SolarProductionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SolarProductions.
     */
    data: SolarProductionCreateManyInput | SolarProductionCreateManyInput[]
  }

  /**
   * SolarProduction createManyAndReturn
   */
  export type SolarProductionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SolarProductions.
     */
    data: SolarProductionCreateManyInput | SolarProductionCreateManyInput[]
  }

  /**
   * SolarProduction update
   */
  export type SolarProductionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * The data needed to update a SolarProduction.
     */
    data: XOR<SolarProductionUpdateInput, SolarProductionUncheckedUpdateInput>
    /**
     * Choose, which SolarProduction to update.
     */
    where: SolarProductionWhereUniqueInput
  }

  /**
   * SolarProduction updateMany
   */
  export type SolarProductionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SolarProductions.
     */
    data: XOR<SolarProductionUpdateManyMutationInput, SolarProductionUncheckedUpdateManyInput>
    /**
     * Filter which SolarProductions to update
     */
    where?: SolarProductionWhereInput
  }

  /**
   * SolarProduction upsert
   */
  export type SolarProductionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * The filter to search for the SolarProduction to update in case it exists.
     */
    where: SolarProductionWhereUniqueInput
    /**
     * In case the SolarProduction found by the `where` argument doesn't exist, create a new SolarProduction with this data.
     */
    create: XOR<SolarProductionCreateInput, SolarProductionUncheckedCreateInput>
    /**
     * In case the SolarProduction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SolarProductionUpdateInput, SolarProductionUncheckedUpdateInput>
  }

  /**
   * SolarProduction delete
   */
  export type SolarProductionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
    /**
     * Filter which SolarProduction to delete.
     */
    where: SolarProductionWhereUniqueInput
  }

  /**
   * SolarProduction deleteMany
   */
  export type SolarProductionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SolarProductions to delete
     */
    where?: SolarProductionWhereInput
  }

  /**
   * SolarProduction without action
   */
  export type SolarProductionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolarProduction
     */
    select?: SolarProductionSelect<ExtArgs> | null
  }


  /**
   * Model EnergyTransaction
   */

  export type AggregateEnergyTransaction = {
    _count: EnergyTransactionCountAggregateOutputType | null
    _avg: EnergyTransactionAvgAggregateOutputType | null
    _sum: EnergyTransactionSumAggregateOutputType | null
    _min: EnergyTransactionMinAggregateOutputType | null
    _max: EnergyTransactionMaxAggregateOutputType | null
  }

  export type EnergyTransactionAvgAggregateOutputType = {
    energyKwh: number | null
    pricePerKwh: number | null
    totalAmountTnd: number | null
  }

  export type EnergyTransactionSumAggregateOutputType = {
    energyKwh: number | null
    pricePerKwh: number | null
    totalAmountTnd: number | null
  }

  export type EnergyTransactionMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    energyKwh: number | null
    pricePerKwh: number | null
    totalAmountTnd: number | null
    type: string | null
    status: string | null
  }

  export type EnergyTransactionMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    energyKwh: number | null
    pricePerKwh: number | null
    totalAmountTnd: number | null
    type: string | null
    status: string | null
  }

  export type EnergyTransactionCountAggregateOutputType = {
    id: number
    timestamp: number
    energyKwh: number
    pricePerKwh: number
    totalAmountTnd: number
    type: number
    status: number
    _all: number
  }


  export type EnergyTransactionAvgAggregateInputType = {
    energyKwh?: true
    pricePerKwh?: true
    totalAmountTnd?: true
  }

  export type EnergyTransactionSumAggregateInputType = {
    energyKwh?: true
    pricePerKwh?: true
    totalAmountTnd?: true
  }

  export type EnergyTransactionMinAggregateInputType = {
    id?: true
    timestamp?: true
    energyKwh?: true
    pricePerKwh?: true
    totalAmountTnd?: true
    type?: true
    status?: true
  }

  export type EnergyTransactionMaxAggregateInputType = {
    id?: true
    timestamp?: true
    energyKwh?: true
    pricePerKwh?: true
    totalAmountTnd?: true
    type?: true
    status?: true
  }

  export type EnergyTransactionCountAggregateInputType = {
    id?: true
    timestamp?: true
    energyKwh?: true
    pricePerKwh?: true
    totalAmountTnd?: true
    type?: true
    status?: true
    _all?: true
  }

  export type EnergyTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EnergyTransaction to aggregate.
     */
    where?: EnergyTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyTransactions to fetch.
     */
    orderBy?: EnergyTransactionOrderByWithRelationInput | EnergyTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EnergyTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EnergyTransactions
    **/
    _count?: true | EnergyTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EnergyTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EnergyTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EnergyTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EnergyTransactionMaxAggregateInputType
  }

  export type GetEnergyTransactionAggregateType<T extends EnergyTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateEnergyTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEnergyTransaction[P]>
      : GetScalarType<T[P], AggregateEnergyTransaction[P]>
  }




  export type EnergyTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EnergyTransactionWhereInput
    orderBy?: EnergyTransactionOrderByWithAggregationInput | EnergyTransactionOrderByWithAggregationInput[]
    by: EnergyTransactionScalarFieldEnum[] | EnergyTransactionScalarFieldEnum
    having?: EnergyTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EnergyTransactionCountAggregateInputType | true
    _avg?: EnergyTransactionAvgAggregateInputType
    _sum?: EnergyTransactionSumAggregateInputType
    _min?: EnergyTransactionMinAggregateInputType
    _max?: EnergyTransactionMaxAggregateInputType
  }

  export type EnergyTransactionGroupByOutputType = {
    id: string
    timestamp: Date
    energyKwh: number
    pricePerKwh: number
    totalAmountTnd: number
    type: string
    status: string
    _count: EnergyTransactionCountAggregateOutputType | null
    _avg: EnergyTransactionAvgAggregateOutputType | null
    _sum: EnergyTransactionSumAggregateOutputType | null
    _min: EnergyTransactionMinAggregateOutputType | null
    _max: EnergyTransactionMaxAggregateOutputType | null
  }

  type GetEnergyTransactionGroupByPayload<T extends EnergyTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EnergyTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EnergyTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EnergyTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], EnergyTransactionGroupByOutputType[P]>
        }
      >
    >


  export type EnergyTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    energyKwh?: boolean
    pricePerKwh?: boolean
    totalAmountTnd?: boolean
    type?: boolean
    status?: boolean
  }, ExtArgs["result"]["energyTransaction"]>

  export type EnergyTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    energyKwh?: boolean
    pricePerKwh?: boolean
    totalAmountTnd?: boolean
    type?: boolean
    status?: boolean
  }, ExtArgs["result"]["energyTransaction"]>

  export type EnergyTransactionSelectScalar = {
    id?: boolean
    timestamp?: boolean
    energyKwh?: boolean
    pricePerKwh?: boolean
    totalAmountTnd?: boolean
    type?: boolean
    status?: boolean
  }


  export type $EnergyTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EnergyTransaction"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      energyKwh: number
      pricePerKwh: number
      totalAmountTnd: number
      type: string
      status: string
    }, ExtArgs["result"]["energyTransaction"]>
    composites: {}
  }

  type EnergyTransactionGetPayload<S extends boolean | null | undefined | EnergyTransactionDefaultArgs> = $Result.GetResult<Prisma.$EnergyTransactionPayload, S>

  type EnergyTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<EnergyTransactionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: EnergyTransactionCountAggregateInputType | true
    }

  export interface EnergyTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EnergyTransaction'], meta: { name: 'EnergyTransaction' } }
    /**
     * Find zero or one EnergyTransaction that matches the filter.
     * @param {EnergyTransactionFindUniqueArgs} args - Arguments to find a EnergyTransaction
     * @example
     * // Get one EnergyTransaction
     * const energyTransaction = await prisma.energyTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EnergyTransactionFindUniqueArgs>(args: SelectSubset<T, EnergyTransactionFindUniqueArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one EnergyTransaction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {EnergyTransactionFindUniqueOrThrowArgs} args - Arguments to find a EnergyTransaction
     * @example
     * // Get one EnergyTransaction
     * const energyTransaction = await prisma.energyTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EnergyTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, EnergyTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first EnergyTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionFindFirstArgs} args - Arguments to find a EnergyTransaction
     * @example
     * // Get one EnergyTransaction
     * const energyTransaction = await prisma.energyTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EnergyTransactionFindFirstArgs>(args?: SelectSubset<T, EnergyTransactionFindFirstArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first EnergyTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionFindFirstOrThrowArgs} args - Arguments to find a EnergyTransaction
     * @example
     * // Get one EnergyTransaction
     * const energyTransaction = await prisma.energyTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EnergyTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, EnergyTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more EnergyTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EnergyTransactions
     * const energyTransactions = await prisma.energyTransaction.findMany()
     * 
     * // Get first 10 EnergyTransactions
     * const energyTransactions = await prisma.energyTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const energyTransactionWithIdOnly = await prisma.energyTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EnergyTransactionFindManyArgs>(args?: SelectSubset<T, EnergyTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a EnergyTransaction.
     * @param {EnergyTransactionCreateArgs} args - Arguments to create a EnergyTransaction.
     * @example
     * // Create one EnergyTransaction
     * const EnergyTransaction = await prisma.energyTransaction.create({
     *   data: {
     *     // ... data to create a EnergyTransaction
     *   }
     * })
     * 
     */
    create<T extends EnergyTransactionCreateArgs>(args: SelectSubset<T, EnergyTransactionCreateArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many EnergyTransactions.
     * @param {EnergyTransactionCreateManyArgs} args - Arguments to create many EnergyTransactions.
     * @example
     * // Create many EnergyTransactions
     * const energyTransaction = await prisma.energyTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EnergyTransactionCreateManyArgs>(args?: SelectSubset<T, EnergyTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EnergyTransactions and returns the data saved in the database.
     * @param {EnergyTransactionCreateManyAndReturnArgs} args - Arguments to create many EnergyTransactions.
     * @example
     * // Create many EnergyTransactions
     * const energyTransaction = await prisma.energyTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EnergyTransactions and only return the `id`
     * const energyTransactionWithIdOnly = await prisma.energyTransaction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EnergyTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, EnergyTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a EnergyTransaction.
     * @param {EnergyTransactionDeleteArgs} args - Arguments to delete one EnergyTransaction.
     * @example
     * // Delete one EnergyTransaction
     * const EnergyTransaction = await prisma.energyTransaction.delete({
     *   where: {
     *     // ... filter to delete one EnergyTransaction
     *   }
     * })
     * 
     */
    delete<T extends EnergyTransactionDeleteArgs>(args: SelectSubset<T, EnergyTransactionDeleteArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one EnergyTransaction.
     * @param {EnergyTransactionUpdateArgs} args - Arguments to update one EnergyTransaction.
     * @example
     * // Update one EnergyTransaction
     * const energyTransaction = await prisma.energyTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EnergyTransactionUpdateArgs>(args: SelectSubset<T, EnergyTransactionUpdateArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more EnergyTransactions.
     * @param {EnergyTransactionDeleteManyArgs} args - Arguments to filter EnergyTransactions to delete.
     * @example
     * // Delete a few EnergyTransactions
     * const { count } = await prisma.energyTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EnergyTransactionDeleteManyArgs>(args?: SelectSubset<T, EnergyTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EnergyTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EnergyTransactions
     * const energyTransaction = await prisma.energyTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EnergyTransactionUpdateManyArgs>(args: SelectSubset<T, EnergyTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one EnergyTransaction.
     * @param {EnergyTransactionUpsertArgs} args - Arguments to update or create a EnergyTransaction.
     * @example
     * // Update or create a EnergyTransaction
     * const energyTransaction = await prisma.energyTransaction.upsert({
     *   create: {
     *     // ... data to create a EnergyTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EnergyTransaction we want to update
     *   }
     * })
     */
    upsert<T extends EnergyTransactionUpsertArgs>(args: SelectSubset<T, EnergyTransactionUpsertArgs<ExtArgs>>): Prisma__EnergyTransactionClient<$Result.GetResult<Prisma.$EnergyTransactionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of EnergyTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionCountArgs} args - Arguments to filter EnergyTransactions to count.
     * @example
     * // Count the number of EnergyTransactions
     * const count = await prisma.energyTransaction.count({
     *   where: {
     *     // ... the filter for the EnergyTransactions we want to count
     *   }
     * })
    **/
    count<T extends EnergyTransactionCountArgs>(
      args?: Subset<T, EnergyTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EnergyTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EnergyTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EnergyTransactionAggregateArgs>(args: Subset<T, EnergyTransactionAggregateArgs>): Prisma.PrismaPromise<GetEnergyTransactionAggregateType<T>>

    /**
     * Group by EnergyTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnergyTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EnergyTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EnergyTransactionGroupByArgs['orderBy'] }
        : { orderBy?: EnergyTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EnergyTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEnergyTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EnergyTransaction model
   */
  readonly fields: EnergyTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EnergyTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EnergyTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EnergyTransaction model
   */ 
  interface EnergyTransactionFieldRefs {
    readonly id: FieldRef<"EnergyTransaction", 'String'>
    readonly timestamp: FieldRef<"EnergyTransaction", 'DateTime'>
    readonly energyKwh: FieldRef<"EnergyTransaction", 'Float'>
    readonly pricePerKwh: FieldRef<"EnergyTransaction", 'Float'>
    readonly totalAmountTnd: FieldRef<"EnergyTransaction", 'Float'>
    readonly type: FieldRef<"EnergyTransaction", 'String'>
    readonly status: FieldRef<"EnergyTransaction", 'String'>
  }
    

  // Custom InputTypes
  /**
   * EnergyTransaction findUnique
   */
  export type EnergyTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * Filter, which EnergyTransaction to fetch.
     */
    where: EnergyTransactionWhereUniqueInput
  }

  /**
   * EnergyTransaction findUniqueOrThrow
   */
  export type EnergyTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * Filter, which EnergyTransaction to fetch.
     */
    where: EnergyTransactionWhereUniqueInput
  }

  /**
   * EnergyTransaction findFirst
   */
  export type EnergyTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * Filter, which EnergyTransaction to fetch.
     */
    where?: EnergyTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyTransactions to fetch.
     */
    orderBy?: EnergyTransactionOrderByWithRelationInput | EnergyTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EnergyTransactions.
     */
    cursor?: EnergyTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EnergyTransactions.
     */
    distinct?: EnergyTransactionScalarFieldEnum | EnergyTransactionScalarFieldEnum[]
  }

  /**
   * EnergyTransaction findFirstOrThrow
   */
  export type EnergyTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * Filter, which EnergyTransaction to fetch.
     */
    where?: EnergyTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyTransactions to fetch.
     */
    orderBy?: EnergyTransactionOrderByWithRelationInput | EnergyTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EnergyTransactions.
     */
    cursor?: EnergyTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EnergyTransactions.
     */
    distinct?: EnergyTransactionScalarFieldEnum | EnergyTransactionScalarFieldEnum[]
  }

  /**
   * EnergyTransaction findMany
   */
  export type EnergyTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * Filter, which EnergyTransactions to fetch.
     */
    where?: EnergyTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EnergyTransactions to fetch.
     */
    orderBy?: EnergyTransactionOrderByWithRelationInput | EnergyTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EnergyTransactions.
     */
    cursor?: EnergyTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EnergyTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EnergyTransactions.
     */
    skip?: number
    distinct?: EnergyTransactionScalarFieldEnum | EnergyTransactionScalarFieldEnum[]
  }

  /**
   * EnergyTransaction create
   */
  export type EnergyTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * The data needed to create a EnergyTransaction.
     */
    data: XOR<EnergyTransactionCreateInput, EnergyTransactionUncheckedCreateInput>
  }

  /**
   * EnergyTransaction createMany
   */
  export type EnergyTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EnergyTransactions.
     */
    data: EnergyTransactionCreateManyInput | EnergyTransactionCreateManyInput[]
  }

  /**
   * EnergyTransaction createManyAndReturn
   */
  export type EnergyTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many EnergyTransactions.
     */
    data: EnergyTransactionCreateManyInput | EnergyTransactionCreateManyInput[]
  }

  /**
   * EnergyTransaction update
   */
  export type EnergyTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * The data needed to update a EnergyTransaction.
     */
    data: XOR<EnergyTransactionUpdateInput, EnergyTransactionUncheckedUpdateInput>
    /**
     * Choose, which EnergyTransaction to update.
     */
    where: EnergyTransactionWhereUniqueInput
  }

  /**
   * EnergyTransaction updateMany
   */
  export type EnergyTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EnergyTransactions.
     */
    data: XOR<EnergyTransactionUpdateManyMutationInput, EnergyTransactionUncheckedUpdateManyInput>
    /**
     * Filter which EnergyTransactions to update
     */
    where?: EnergyTransactionWhereInput
  }

  /**
   * EnergyTransaction upsert
   */
  export type EnergyTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * The filter to search for the EnergyTransaction to update in case it exists.
     */
    where: EnergyTransactionWhereUniqueInput
    /**
     * In case the EnergyTransaction found by the `where` argument doesn't exist, create a new EnergyTransaction with this data.
     */
    create: XOR<EnergyTransactionCreateInput, EnergyTransactionUncheckedCreateInput>
    /**
     * In case the EnergyTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EnergyTransactionUpdateInput, EnergyTransactionUncheckedUpdateInput>
  }

  /**
   * EnergyTransaction delete
   */
  export type EnergyTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
    /**
     * Filter which EnergyTransaction to delete.
     */
    where: EnergyTransactionWhereUniqueInput
  }

  /**
   * EnergyTransaction deleteMany
   */
  export type EnergyTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EnergyTransactions to delete
     */
    where?: EnergyTransactionWhereInput
  }

  /**
   * EnergyTransaction without action
   */
  export type EnergyTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EnergyTransaction
     */
    select?: EnergyTransactionSelect<ExtArgs> | null
  }


  /**
   * Model SimulationScenario
   */

  export type AggregateSimulationScenario = {
    _count: SimulationScenarioCountAggregateOutputType | null
    _avg: SimulationScenarioAvgAggregateOutputType | null
    _sum: SimulationScenarioSumAggregateOutputType | null
    _min: SimulationScenarioMinAggregateOutputType | null
    _max: SimulationScenarioMaxAggregateOutputType | null
  }

  export type SimulationScenarioAvgAggregateOutputType = {
    solarFactor: number | null
    zone1Multiplier: number | null
    zone2Multiplier: number | null
    zone3Multiplier: number | null
    zone4Multiplier: number | null
    battery1Soc: number | null
    battery2Soc: number | null
    battery3Soc: number | null
  }

  export type SimulationScenarioSumAggregateOutputType = {
    solarFactor: number | null
    zone1Multiplier: number | null
    zone2Multiplier: number | null
    zone3Multiplier: number | null
    zone4Multiplier: number | null
    battery1Soc: number | null
    battery2Soc: number | null
    battery3Soc: number | null
  }

  export type SimulationScenarioMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    solarFactor: number | null
    zone1Multiplier: number | null
    zone2Multiplier: number | null
    zone3Multiplier: number | null
    zone4Multiplier: number | null
    battery1Soc: number | null
    battery2Soc: number | null
    battery3Soc: number | null
    isPreset: boolean | null
    createdAt: Date | null
  }

  export type SimulationScenarioMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    solarFactor: number | null
    zone1Multiplier: number | null
    zone2Multiplier: number | null
    zone3Multiplier: number | null
    zone4Multiplier: number | null
    battery1Soc: number | null
    battery2Soc: number | null
    battery3Soc: number | null
    isPreset: boolean | null
    createdAt: Date | null
  }

  export type SimulationScenarioCountAggregateOutputType = {
    id: number
    name: number
    description: number
    solarFactor: number
    zone1Multiplier: number
    zone2Multiplier: number
    zone3Multiplier: number
    zone4Multiplier: number
    battery1Soc: number
    battery2Soc: number
    battery3Soc: number
    isPreset: number
    createdAt: number
    _all: number
  }


  export type SimulationScenarioAvgAggregateInputType = {
    solarFactor?: true
    zone1Multiplier?: true
    zone2Multiplier?: true
    zone3Multiplier?: true
    zone4Multiplier?: true
    battery1Soc?: true
    battery2Soc?: true
    battery3Soc?: true
  }

  export type SimulationScenarioSumAggregateInputType = {
    solarFactor?: true
    zone1Multiplier?: true
    zone2Multiplier?: true
    zone3Multiplier?: true
    zone4Multiplier?: true
    battery1Soc?: true
    battery2Soc?: true
    battery3Soc?: true
  }

  export type SimulationScenarioMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    solarFactor?: true
    zone1Multiplier?: true
    zone2Multiplier?: true
    zone3Multiplier?: true
    zone4Multiplier?: true
    battery1Soc?: true
    battery2Soc?: true
    battery3Soc?: true
    isPreset?: true
    createdAt?: true
  }

  export type SimulationScenarioMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    solarFactor?: true
    zone1Multiplier?: true
    zone2Multiplier?: true
    zone3Multiplier?: true
    zone4Multiplier?: true
    battery1Soc?: true
    battery2Soc?: true
    battery3Soc?: true
    isPreset?: true
    createdAt?: true
  }

  export type SimulationScenarioCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    solarFactor?: true
    zone1Multiplier?: true
    zone2Multiplier?: true
    zone3Multiplier?: true
    zone4Multiplier?: true
    battery1Soc?: true
    battery2Soc?: true
    battery3Soc?: true
    isPreset?: true
    createdAt?: true
    _all?: true
  }

  export type SimulationScenarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SimulationScenario to aggregate.
     */
    where?: SimulationScenarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationScenarios to fetch.
     */
    orderBy?: SimulationScenarioOrderByWithRelationInput | SimulationScenarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SimulationScenarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationScenarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationScenarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SimulationScenarios
    **/
    _count?: true | SimulationScenarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SimulationScenarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SimulationScenarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SimulationScenarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SimulationScenarioMaxAggregateInputType
  }

  export type GetSimulationScenarioAggregateType<T extends SimulationScenarioAggregateArgs> = {
        [P in keyof T & keyof AggregateSimulationScenario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSimulationScenario[P]>
      : GetScalarType<T[P], AggregateSimulationScenario[P]>
  }




  export type SimulationScenarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SimulationScenarioWhereInput
    orderBy?: SimulationScenarioOrderByWithAggregationInput | SimulationScenarioOrderByWithAggregationInput[]
    by: SimulationScenarioScalarFieldEnum[] | SimulationScenarioScalarFieldEnum
    having?: SimulationScenarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SimulationScenarioCountAggregateInputType | true
    _avg?: SimulationScenarioAvgAggregateInputType
    _sum?: SimulationScenarioSumAggregateInputType
    _min?: SimulationScenarioMinAggregateInputType
    _max?: SimulationScenarioMaxAggregateInputType
  }

  export type SimulationScenarioGroupByOutputType = {
    id: string
    name: string
    description: string
    solarFactor: number
    zone1Multiplier: number
    zone2Multiplier: number
    zone3Multiplier: number
    zone4Multiplier: number
    battery1Soc: number
    battery2Soc: number
    battery3Soc: number
    isPreset: boolean
    createdAt: Date
    _count: SimulationScenarioCountAggregateOutputType | null
    _avg: SimulationScenarioAvgAggregateOutputType | null
    _sum: SimulationScenarioSumAggregateOutputType | null
    _min: SimulationScenarioMinAggregateOutputType | null
    _max: SimulationScenarioMaxAggregateOutputType | null
  }

  type GetSimulationScenarioGroupByPayload<T extends SimulationScenarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SimulationScenarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SimulationScenarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SimulationScenarioGroupByOutputType[P]>
            : GetScalarType<T[P], SimulationScenarioGroupByOutputType[P]>
        }
      >
    >


  export type SimulationScenarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    solarFactor?: boolean
    zone1Multiplier?: boolean
    zone2Multiplier?: boolean
    zone3Multiplier?: boolean
    zone4Multiplier?: boolean
    battery1Soc?: boolean
    battery2Soc?: boolean
    battery3Soc?: boolean
    isPreset?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["simulationScenario"]>

  export type SimulationScenarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    solarFactor?: boolean
    zone1Multiplier?: boolean
    zone2Multiplier?: boolean
    zone3Multiplier?: boolean
    zone4Multiplier?: boolean
    battery1Soc?: boolean
    battery2Soc?: boolean
    battery3Soc?: boolean
    isPreset?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["simulationScenario"]>

  export type SimulationScenarioSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    solarFactor?: boolean
    zone1Multiplier?: boolean
    zone2Multiplier?: boolean
    zone3Multiplier?: boolean
    zone4Multiplier?: boolean
    battery1Soc?: boolean
    battery2Soc?: boolean
    battery3Soc?: boolean
    isPreset?: boolean
    createdAt?: boolean
  }


  export type $SimulationScenarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SimulationScenario"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string
      solarFactor: number
      zone1Multiplier: number
      zone2Multiplier: number
      zone3Multiplier: number
      zone4Multiplier: number
      battery1Soc: number
      battery2Soc: number
      battery3Soc: number
      isPreset: boolean
      createdAt: Date
    }, ExtArgs["result"]["simulationScenario"]>
    composites: {}
  }

  type SimulationScenarioGetPayload<S extends boolean | null | undefined | SimulationScenarioDefaultArgs> = $Result.GetResult<Prisma.$SimulationScenarioPayload, S>

  type SimulationScenarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SimulationScenarioFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SimulationScenarioCountAggregateInputType | true
    }

  export interface SimulationScenarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SimulationScenario'], meta: { name: 'SimulationScenario' } }
    /**
     * Find zero or one SimulationScenario that matches the filter.
     * @param {SimulationScenarioFindUniqueArgs} args - Arguments to find a SimulationScenario
     * @example
     * // Get one SimulationScenario
     * const simulationScenario = await prisma.simulationScenario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SimulationScenarioFindUniqueArgs>(args: SelectSubset<T, SimulationScenarioFindUniqueArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SimulationScenario that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SimulationScenarioFindUniqueOrThrowArgs} args - Arguments to find a SimulationScenario
     * @example
     * // Get one SimulationScenario
     * const simulationScenario = await prisma.simulationScenario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SimulationScenarioFindUniqueOrThrowArgs>(args: SelectSubset<T, SimulationScenarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SimulationScenario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioFindFirstArgs} args - Arguments to find a SimulationScenario
     * @example
     * // Get one SimulationScenario
     * const simulationScenario = await prisma.simulationScenario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SimulationScenarioFindFirstArgs>(args?: SelectSubset<T, SimulationScenarioFindFirstArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SimulationScenario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioFindFirstOrThrowArgs} args - Arguments to find a SimulationScenario
     * @example
     * // Get one SimulationScenario
     * const simulationScenario = await prisma.simulationScenario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SimulationScenarioFindFirstOrThrowArgs>(args?: SelectSubset<T, SimulationScenarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SimulationScenarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SimulationScenarios
     * const simulationScenarios = await prisma.simulationScenario.findMany()
     * 
     * // Get first 10 SimulationScenarios
     * const simulationScenarios = await prisma.simulationScenario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const simulationScenarioWithIdOnly = await prisma.simulationScenario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SimulationScenarioFindManyArgs>(args?: SelectSubset<T, SimulationScenarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SimulationScenario.
     * @param {SimulationScenarioCreateArgs} args - Arguments to create a SimulationScenario.
     * @example
     * // Create one SimulationScenario
     * const SimulationScenario = await prisma.simulationScenario.create({
     *   data: {
     *     // ... data to create a SimulationScenario
     *   }
     * })
     * 
     */
    create<T extends SimulationScenarioCreateArgs>(args: SelectSubset<T, SimulationScenarioCreateArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SimulationScenarios.
     * @param {SimulationScenarioCreateManyArgs} args - Arguments to create many SimulationScenarios.
     * @example
     * // Create many SimulationScenarios
     * const simulationScenario = await prisma.simulationScenario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SimulationScenarioCreateManyArgs>(args?: SelectSubset<T, SimulationScenarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SimulationScenarios and returns the data saved in the database.
     * @param {SimulationScenarioCreateManyAndReturnArgs} args - Arguments to create many SimulationScenarios.
     * @example
     * // Create many SimulationScenarios
     * const simulationScenario = await prisma.simulationScenario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SimulationScenarios and only return the `id`
     * const simulationScenarioWithIdOnly = await prisma.simulationScenario.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SimulationScenarioCreateManyAndReturnArgs>(args?: SelectSubset<T, SimulationScenarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SimulationScenario.
     * @param {SimulationScenarioDeleteArgs} args - Arguments to delete one SimulationScenario.
     * @example
     * // Delete one SimulationScenario
     * const SimulationScenario = await prisma.simulationScenario.delete({
     *   where: {
     *     // ... filter to delete one SimulationScenario
     *   }
     * })
     * 
     */
    delete<T extends SimulationScenarioDeleteArgs>(args: SelectSubset<T, SimulationScenarioDeleteArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SimulationScenario.
     * @param {SimulationScenarioUpdateArgs} args - Arguments to update one SimulationScenario.
     * @example
     * // Update one SimulationScenario
     * const simulationScenario = await prisma.simulationScenario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SimulationScenarioUpdateArgs>(args: SelectSubset<T, SimulationScenarioUpdateArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SimulationScenarios.
     * @param {SimulationScenarioDeleteManyArgs} args - Arguments to filter SimulationScenarios to delete.
     * @example
     * // Delete a few SimulationScenarios
     * const { count } = await prisma.simulationScenario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SimulationScenarioDeleteManyArgs>(args?: SelectSubset<T, SimulationScenarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SimulationScenarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SimulationScenarios
     * const simulationScenario = await prisma.simulationScenario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SimulationScenarioUpdateManyArgs>(args: SelectSubset<T, SimulationScenarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SimulationScenario.
     * @param {SimulationScenarioUpsertArgs} args - Arguments to update or create a SimulationScenario.
     * @example
     * // Update or create a SimulationScenario
     * const simulationScenario = await prisma.simulationScenario.upsert({
     *   create: {
     *     // ... data to create a SimulationScenario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SimulationScenario we want to update
     *   }
     * })
     */
    upsert<T extends SimulationScenarioUpsertArgs>(args: SelectSubset<T, SimulationScenarioUpsertArgs<ExtArgs>>): Prisma__SimulationScenarioClient<$Result.GetResult<Prisma.$SimulationScenarioPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SimulationScenarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioCountArgs} args - Arguments to filter SimulationScenarios to count.
     * @example
     * // Count the number of SimulationScenarios
     * const count = await prisma.simulationScenario.count({
     *   where: {
     *     // ... the filter for the SimulationScenarios we want to count
     *   }
     * })
    **/
    count<T extends SimulationScenarioCountArgs>(
      args?: Subset<T, SimulationScenarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SimulationScenarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SimulationScenario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SimulationScenarioAggregateArgs>(args: Subset<T, SimulationScenarioAggregateArgs>): Prisma.PrismaPromise<GetSimulationScenarioAggregateType<T>>

    /**
     * Group by SimulationScenario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationScenarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SimulationScenarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SimulationScenarioGroupByArgs['orderBy'] }
        : { orderBy?: SimulationScenarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SimulationScenarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSimulationScenarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SimulationScenario model
   */
  readonly fields: SimulationScenarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SimulationScenario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SimulationScenarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SimulationScenario model
   */ 
  interface SimulationScenarioFieldRefs {
    readonly id: FieldRef<"SimulationScenario", 'String'>
    readonly name: FieldRef<"SimulationScenario", 'String'>
    readonly description: FieldRef<"SimulationScenario", 'String'>
    readonly solarFactor: FieldRef<"SimulationScenario", 'Float'>
    readonly zone1Multiplier: FieldRef<"SimulationScenario", 'Float'>
    readonly zone2Multiplier: FieldRef<"SimulationScenario", 'Float'>
    readonly zone3Multiplier: FieldRef<"SimulationScenario", 'Float'>
    readonly zone4Multiplier: FieldRef<"SimulationScenario", 'Float'>
    readonly battery1Soc: FieldRef<"SimulationScenario", 'Float'>
    readonly battery2Soc: FieldRef<"SimulationScenario", 'Float'>
    readonly battery3Soc: FieldRef<"SimulationScenario", 'Float'>
    readonly isPreset: FieldRef<"SimulationScenario", 'Boolean'>
    readonly createdAt: FieldRef<"SimulationScenario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SimulationScenario findUnique
   */
  export type SimulationScenarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * Filter, which SimulationScenario to fetch.
     */
    where: SimulationScenarioWhereUniqueInput
  }

  /**
   * SimulationScenario findUniqueOrThrow
   */
  export type SimulationScenarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * Filter, which SimulationScenario to fetch.
     */
    where: SimulationScenarioWhereUniqueInput
  }

  /**
   * SimulationScenario findFirst
   */
  export type SimulationScenarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * Filter, which SimulationScenario to fetch.
     */
    where?: SimulationScenarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationScenarios to fetch.
     */
    orderBy?: SimulationScenarioOrderByWithRelationInput | SimulationScenarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SimulationScenarios.
     */
    cursor?: SimulationScenarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationScenarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationScenarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SimulationScenarios.
     */
    distinct?: SimulationScenarioScalarFieldEnum | SimulationScenarioScalarFieldEnum[]
  }

  /**
   * SimulationScenario findFirstOrThrow
   */
  export type SimulationScenarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * Filter, which SimulationScenario to fetch.
     */
    where?: SimulationScenarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationScenarios to fetch.
     */
    orderBy?: SimulationScenarioOrderByWithRelationInput | SimulationScenarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SimulationScenarios.
     */
    cursor?: SimulationScenarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationScenarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationScenarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SimulationScenarios.
     */
    distinct?: SimulationScenarioScalarFieldEnum | SimulationScenarioScalarFieldEnum[]
  }

  /**
   * SimulationScenario findMany
   */
  export type SimulationScenarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * Filter, which SimulationScenarios to fetch.
     */
    where?: SimulationScenarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationScenarios to fetch.
     */
    orderBy?: SimulationScenarioOrderByWithRelationInput | SimulationScenarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SimulationScenarios.
     */
    cursor?: SimulationScenarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationScenarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationScenarios.
     */
    skip?: number
    distinct?: SimulationScenarioScalarFieldEnum | SimulationScenarioScalarFieldEnum[]
  }

  /**
   * SimulationScenario create
   */
  export type SimulationScenarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * The data needed to create a SimulationScenario.
     */
    data: XOR<SimulationScenarioCreateInput, SimulationScenarioUncheckedCreateInput>
  }

  /**
   * SimulationScenario createMany
   */
  export type SimulationScenarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SimulationScenarios.
     */
    data: SimulationScenarioCreateManyInput | SimulationScenarioCreateManyInput[]
  }

  /**
   * SimulationScenario createManyAndReturn
   */
  export type SimulationScenarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SimulationScenarios.
     */
    data: SimulationScenarioCreateManyInput | SimulationScenarioCreateManyInput[]
  }

  /**
   * SimulationScenario update
   */
  export type SimulationScenarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * The data needed to update a SimulationScenario.
     */
    data: XOR<SimulationScenarioUpdateInput, SimulationScenarioUncheckedUpdateInput>
    /**
     * Choose, which SimulationScenario to update.
     */
    where: SimulationScenarioWhereUniqueInput
  }

  /**
   * SimulationScenario updateMany
   */
  export type SimulationScenarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SimulationScenarios.
     */
    data: XOR<SimulationScenarioUpdateManyMutationInput, SimulationScenarioUncheckedUpdateManyInput>
    /**
     * Filter which SimulationScenarios to update
     */
    where?: SimulationScenarioWhereInput
  }

  /**
   * SimulationScenario upsert
   */
  export type SimulationScenarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * The filter to search for the SimulationScenario to update in case it exists.
     */
    where: SimulationScenarioWhereUniqueInput
    /**
     * In case the SimulationScenario found by the `where` argument doesn't exist, create a new SimulationScenario with this data.
     */
    create: XOR<SimulationScenarioCreateInput, SimulationScenarioUncheckedCreateInput>
    /**
     * In case the SimulationScenario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SimulationScenarioUpdateInput, SimulationScenarioUncheckedUpdateInput>
  }

  /**
   * SimulationScenario delete
   */
  export type SimulationScenarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
    /**
     * Filter which SimulationScenario to delete.
     */
    where: SimulationScenarioWhereUniqueInput
  }

  /**
   * SimulationScenario deleteMany
   */
  export type SimulationScenarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SimulationScenarios to delete
     */
    where?: SimulationScenarioWhereInput
  }

  /**
   * SimulationScenario without action
   */
  export type SimulationScenarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationScenario
     */
    select?: SimulationScenarioSelect<ExtArgs> | null
  }


  /**
   * Model SimulationResult
   */

  export type AggregateSimulationResult = {
    _count: SimulationResultCountAggregateOutputType | null
    _avg: SimulationResultAvgAggregateOutputType | null
    _sum: SimulationResultSumAggregateOutputType | null
    _min: SimulationResultMinAggregateOutputType | null
    _max: SimulationResultMaxAggregateOutputType | null
  }

  export type SimulationResultAvgAggregateOutputType = {
    initialDeficitSurplus: number | null
    finalDeficitSurplus: number | null
    energyExported: number | null
    financialImpactTnd: number | null
  }

  export type SimulationResultSumAggregateOutputType = {
    initialDeficitSurplus: number | null
    finalDeficitSurplus: number | null
    energyExported: number | null
    financialImpactTnd: number | null
  }

  export type SimulationResultMinAggregateOutputType = {
    id: string | null
    scenarioName: string | null
    timestamp: Date | null
    initialDeficitSurplus: number | null
    finalDeficitSurplus: number | null
    zonesShed: string | null
    batteriesUsed: string | null
    energyExported: number | null
    financialImpactTnd: number | null
    decisionLogs: string | null
  }

  export type SimulationResultMaxAggregateOutputType = {
    id: string | null
    scenarioName: string | null
    timestamp: Date | null
    initialDeficitSurplus: number | null
    finalDeficitSurplus: number | null
    zonesShed: string | null
    batteriesUsed: string | null
    energyExported: number | null
    financialImpactTnd: number | null
    decisionLogs: string | null
  }

  export type SimulationResultCountAggregateOutputType = {
    id: number
    scenarioName: number
    timestamp: number
    initialDeficitSurplus: number
    finalDeficitSurplus: number
    zonesShed: number
    batteriesUsed: number
    energyExported: number
    financialImpactTnd: number
    decisionLogs: number
    _all: number
  }


  export type SimulationResultAvgAggregateInputType = {
    initialDeficitSurplus?: true
    finalDeficitSurplus?: true
    energyExported?: true
    financialImpactTnd?: true
  }

  export type SimulationResultSumAggregateInputType = {
    initialDeficitSurplus?: true
    finalDeficitSurplus?: true
    energyExported?: true
    financialImpactTnd?: true
  }

  export type SimulationResultMinAggregateInputType = {
    id?: true
    scenarioName?: true
    timestamp?: true
    initialDeficitSurplus?: true
    finalDeficitSurplus?: true
    zonesShed?: true
    batteriesUsed?: true
    energyExported?: true
    financialImpactTnd?: true
    decisionLogs?: true
  }

  export type SimulationResultMaxAggregateInputType = {
    id?: true
    scenarioName?: true
    timestamp?: true
    initialDeficitSurplus?: true
    finalDeficitSurplus?: true
    zonesShed?: true
    batteriesUsed?: true
    energyExported?: true
    financialImpactTnd?: true
    decisionLogs?: true
  }

  export type SimulationResultCountAggregateInputType = {
    id?: true
    scenarioName?: true
    timestamp?: true
    initialDeficitSurplus?: true
    finalDeficitSurplus?: true
    zonesShed?: true
    batteriesUsed?: true
    energyExported?: true
    financialImpactTnd?: true
    decisionLogs?: true
    _all?: true
  }

  export type SimulationResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SimulationResult to aggregate.
     */
    where?: SimulationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationResults to fetch.
     */
    orderBy?: SimulationResultOrderByWithRelationInput | SimulationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SimulationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SimulationResults
    **/
    _count?: true | SimulationResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SimulationResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SimulationResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SimulationResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SimulationResultMaxAggregateInputType
  }

  export type GetSimulationResultAggregateType<T extends SimulationResultAggregateArgs> = {
        [P in keyof T & keyof AggregateSimulationResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSimulationResult[P]>
      : GetScalarType<T[P], AggregateSimulationResult[P]>
  }




  export type SimulationResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SimulationResultWhereInput
    orderBy?: SimulationResultOrderByWithAggregationInput | SimulationResultOrderByWithAggregationInput[]
    by: SimulationResultScalarFieldEnum[] | SimulationResultScalarFieldEnum
    having?: SimulationResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SimulationResultCountAggregateInputType | true
    _avg?: SimulationResultAvgAggregateInputType
    _sum?: SimulationResultSumAggregateInputType
    _min?: SimulationResultMinAggregateInputType
    _max?: SimulationResultMaxAggregateInputType
  }

  export type SimulationResultGroupByOutputType = {
    id: string
    scenarioName: string
    timestamp: Date
    initialDeficitSurplus: number
    finalDeficitSurplus: number
    zonesShed: string
    batteriesUsed: string
    energyExported: number
    financialImpactTnd: number
    decisionLogs: string
    _count: SimulationResultCountAggregateOutputType | null
    _avg: SimulationResultAvgAggregateOutputType | null
    _sum: SimulationResultSumAggregateOutputType | null
    _min: SimulationResultMinAggregateOutputType | null
    _max: SimulationResultMaxAggregateOutputType | null
  }

  type GetSimulationResultGroupByPayload<T extends SimulationResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SimulationResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SimulationResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SimulationResultGroupByOutputType[P]>
            : GetScalarType<T[P], SimulationResultGroupByOutputType[P]>
        }
      >
    >


  export type SimulationResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scenarioName?: boolean
    timestamp?: boolean
    initialDeficitSurplus?: boolean
    finalDeficitSurplus?: boolean
    zonesShed?: boolean
    batteriesUsed?: boolean
    energyExported?: boolean
    financialImpactTnd?: boolean
    decisionLogs?: boolean
  }, ExtArgs["result"]["simulationResult"]>

  export type SimulationResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scenarioName?: boolean
    timestamp?: boolean
    initialDeficitSurplus?: boolean
    finalDeficitSurplus?: boolean
    zonesShed?: boolean
    batteriesUsed?: boolean
    energyExported?: boolean
    financialImpactTnd?: boolean
    decisionLogs?: boolean
  }, ExtArgs["result"]["simulationResult"]>

  export type SimulationResultSelectScalar = {
    id?: boolean
    scenarioName?: boolean
    timestamp?: boolean
    initialDeficitSurplus?: boolean
    finalDeficitSurplus?: boolean
    zonesShed?: boolean
    batteriesUsed?: boolean
    energyExported?: boolean
    financialImpactTnd?: boolean
    decisionLogs?: boolean
  }


  export type $SimulationResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SimulationResult"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scenarioName: string
      timestamp: Date
      initialDeficitSurplus: number
      finalDeficitSurplus: number
      zonesShed: string
      batteriesUsed: string
      energyExported: number
      financialImpactTnd: number
      decisionLogs: string
    }, ExtArgs["result"]["simulationResult"]>
    composites: {}
  }

  type SimulationResultGetPayload<S extends boolean | null | undefined | SimulationResultDefaultArgs> = $Result.GetResult<Prisma.$SimulationResultPayload, S>

  type SimulationResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SimulationResultFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SimulationResultCountAggregateInputType | true
    }

  export interface SimulationResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SimulationResult'], meta: { name: 'SimulationResult' } }
    /**
     * Find zero or one SimulationResult that matches the filter.
     * @param {SimulationResultFindUniqueArgs} args - Arguments to find a SimulationResult
     * @example
     * // Get one SimulationResult
     * const simulationResult = await prisma.simulationResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SimulationResultFindUniqueArgs>(args: SelectSubset<T, SimulationResultFindUniqueArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SimulationResult that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SimulationResultFindUniqueOrThrowArgs} args - Arguments to find a SimulationResult
     * @example
     * // Get one SimulationResult
     * const simulationResult = await prisma.simulationResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SimulationResultFindUniqueOrThrowArgs>(args: SelectSubset<T, SimulationResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SimulationResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultFindFirstArgs} args - Arguments to find a SimulationResult
     * @example
     * // Get one SimulationResult
     * const simulationResult = await prisma.simulationResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SimulationResultFindFirstArgs>(args?: SelectSubset<T, SimulationResultFindFirstArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SimulationResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultFindFirstOrThrowArgs} args - Arguments to find a SimulationResult
     * @example
     * // Get one SimulationResult
     * const simulationResult = await prisma.simulationResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SimulationResultFindFirstOrThrowArgs>(args?: SelectSubset<T, SimulationResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SimulationResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SimulationResults
     * const simulationResults = await prisma.simulationResult.findMany()
     * 
     * // Get first 10 SimulationResults
     * const simulationResults = await prisma.simulationResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const simulationResultWithIdOnly = await prisma.simulationResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SimulationResultFindManyArgs>(args?: SelectSubset<T, SimulationResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SimulationResult.
     * @param {SimulationResultCreateArgs} args - Arguments to create a SimulationResult.
     * @example
     * // Create one SimulationResult
     * const SimulationResult = await prisma.simulationResult.create({
     *   data: {
     *     // ... data to create a SimulationResult
     *   }
     * })
     * 
     */
    create<T extends SimulationResultCreateArgs>(args: SelectSubset<T, SimulationResultCreateArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SimulationResults.
     * @param {SimulationResultCreateManyArgs} args - Arguments to create many SimulationResults.
     * @example
     * // Create many SimulationResults
     * const simulationResult = await prisma.simulationResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SimulationResultCreateManyArgs>(args?: SelectSubset<T, SimulationResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SimulationResults and returns the data saved in the database.
     * @param {SimulationResultCreateManyAndReturnArgs} args - Arguments to create many SimulationResults.
     * @example
     * // Create many SimulationResults
     * const simulationResult = await prisma.simulationResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SimulationResults and only return the `id`
     * const simulationResultWithIdOnly = await prisma.simulationResult.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SimulationResultCreateManyAndReturnArgs>(args?: SelectSubset<T, SimulationResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SimulationResult.
     * @param {SimulationResultDeleteArgs} args - Arguments to delete one SimulationResult.
     * @example
     * // Delete one SimulationResult
     * const SimulationResult = await prisma.simulationResult.delete({
     *   where: {
     *     // ... filter to delete one SimulationResult
     *   }
     * })
     * 
     */
    delete<T extends SimulationResultDeleteArgs>(args: SelectSubset<T, SimulationResultDeleteArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SimulationResult.
     * @param {SimulationResultUpdateArgs} args - Arguments to update one SimulationResult.
     * @example
     * // Update one SimulationResult
     * const simulationResult = await prisma.simulationResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SimulationResultUpdateArgs>(args: SelectSubset<T, SimulationResultUpdateArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SimulationResults.
     * @param {SimulationResultDeleteManyArgs} args - Arguments to filter SimulationResults to delete.
     * @example
     * // Delete a few SimulationResults
     * const { count } = await prisma.simulationResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SimulationResultDeleteManyArgs>(args?: SelectSubset<T, SimulationResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SimulationResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SimulationResults
     * const simulationResult = await prisma.simulationResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SimulationResultUpdateManyArgs>(args: SelectSubset<T, SimulationResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SimulationResult.
     * @param {SimulationResultUpsertArgs} args - Arguments to update or create a SimulationResult.
     * @example
     * // Update or create a SimulationResult
     * const simulationResult = await prisma.simulationResult.upsert({
     *   create: {
     *     // ... data to create a SimulationResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SimulationResult we want to update
     *   }
     * })
     */
    upsert<T extends SimulationResultUpsertArgs>(args: SelectSubset<T, SimulationResultUpsertArgs<ExtArgs>>): Prisma__SimulationResultClient<$Result.GetResult<Prisma.$SimulationResultPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SimulationResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultCountArgs} args - Arguments to filter SimulationResults to count.
     * @example
     * // Count the number of SimulationResults
     * const count = await prisma.simulationResult.count({
     *   where: {
     *     // ... the filter for the SimulationResults we want to count
     *   }
     * })
    **/
    count<T extends SimulationResultCountArgs>(
      args?: Subset<T, SimulationResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SimulationResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SimulationResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SimulationResultAggregateArgs>(args: Subset<T, SimulationResultAggregateArgs>): Prisma.PrismaPromise<GetSimulationResultAggregateType<T>>

    /**
     * Group by SimulationResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SimulationResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SimulationResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SimulationResultGroupByArgs['orderBy'] }
        : { orderBy?: SimulationResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SimulationResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSimulationResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SimulationResult model
   */
  readonly fields: SimulationResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SimulationResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SimulationResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SimulationResult model
   */ 
  interface SimulationResultFieldRefs {
    readonly id: FieldRef<"SimulationResult", 'String'>
    readonly scenarioName: FieldRef<"SimulationResult", 'String'>
    readonly timestamp: FieldRef<"SimulationResult", 'DateTime'>
    readonly initialDeficitSurplus: FieldRef<"SimulationResult", 'Float'>
    readonly finalDeficitSurplus: FieldRef<"SimulationResult", 'Float'>
    readonly zonesShed: FieldRef<"SimulationResult", 'String'>
    readonly batteriesUsed: FieldRef<"SimulationResult", 'String'>
    readonly energyExported: FieldRef<"SimulationResult", 'Float'>
    readonly financialImpactTnd: FieldRef<"SimulationResult", 'Float'>
    readonly decisionLogs: FieldRef<"SimulationResult", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SimulationResult findUnique
   */
  export type SimulationResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * Filter, which SimulationResult to fetch.
     */
    where: SimulationResultWhereUniqueInput
  }

  /**
   * SimulationResult findUniqueOrThrow
   */
  export type SimulationResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * Filter, which SimulationResult to fetch.
     */
    where: SimulationResultWhereUniqueInput
  }

  /**
   * SimulationResult findFirst
   */
  export type SimulationResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * Filter, which SimulationResult to fetch.
     */
    where?: SimulationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationResults to fetch.
     */
    orderBy?: SimulationResultOrderByWithRelationInput | SimulationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SimulationResults.
     */
    cursor?: SimulationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SimulationResults.
     */
    distinct?: SimulationResultScalarFieldEnum | SimulationResultScalarFieldEnum[]
  }

  /**
   * SimulationResult findFirstOrThrow
   */
  export type SimulationResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * Filter, which SimulationResult to fetch.
     */
    where?: SimulationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationResults to fetch.
     */
    orderBy?: SimulationResultOrderByWithRelationInput | SimulationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SimulationResults.
     */
    cursor?: SimulationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SimulationResults.
     */
    distinct?: SimulationResultScalarFieldEnum | SimulationResultScalarFieldEnum[]
  }

  /**
   * SimulationResult findMany
   */
  export type SimulationResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * Filter, which SimulationResults to fetch.
     */
    where?: SimulationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SimulationResults to fetch.
     */
    orderBy?: SimulationResultOrderByWithRelationInput | SimulationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SimulationResults.
     */
    cursor?: SimulationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SimulationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SimulationResults.
     */
    skip?: number
    distinct?: SimulationResultScalarFieldEnum | SimulationResultScalarFieldEnum[]
  }

  /**
   * SimulationResult create
   */
  export type SimulationResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * The data needed to create a SimulationResult.
     */
    data: XOR<SimulationResultCreateInput, SimulationResultUncheckedCreateInput>
  }

  /**
   * SimulationResult createMany
   */
  export type SimulationResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SimulationResults.
     */
    data: SimulationResultCreateManyInput | SimulationResultCreateManyInput[]
  }

  /**
   * SimulationResult createManyAndReturn
   */
  export type SimulationResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SimulationResults.
     */
    data: SimulationResultCreateManyInput | SimulationResultCreateManyInput[]
  }

  /**
   * SimulationResult update
   */
  export type SimulationResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * The data needed to update a SimulationResult.
     */
    data: XOR<SimulationResultUpdateInput, SimulationResultUncheckedUpdateInput>
    /**
     * Choose, which SimulationResult to update.
     */
    where: SimulationResultWhereUniqueInput
  }

  /**
   * SimulationResult updateMany
   */
  export type SimulationResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SimulationResults.
     */
    data: XOR<SimulationResultUpdateManyMutationInput, SimulationResultUncheckedUpdateManyInput>
    /**
     * Filter which SimulationResults to update
     */
    where?: SimulationResultWhereInput
  }

  /**
   * SimulationResult upsert
   */
  export type SimulationResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * The filter to search for the SimulationResult to update in case it exists.
     */
    where: SimulationResultWhereUniqueInput
    /**
     * In case the SimulationResult found by the `where` argument doesn't exist, create a new SimulationResult with this data.
     */
    create: XOR<SimulationResultCreateInput, SimulationResultUncheckedCreateInput>
    /**
     * In case the SimulationResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SimulationResultUpdateInput, SimulationResultUncheckedUpdateInput>
  }

  /**
   * SimulationResult delete
   */
  export type SimulationResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
    /**
     * Filter which SimulationResult to delete.
     */
    where: SimulationResultWhereUniqueInput
  }

  /**
   * SimulationResult deleteMany
   */
  export type SimulationResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SimulationResults to delete
     */
    where?: SimulationResultWhereInput
  }

  /**
   * SimulationResult without action
   */
  export type SimulationResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SimulationResult
     */
    select?: SimulationResultSelect<ExtArgs> | null
  }


  /**
   * Model DistributionDecision
   */

  export type AggregateDistributionDecision = {
    _count: DistributionDecisionCountAggregateOutputType | null
    _min: DistributionDecisionMinAggregateOutputType | null
    _max: DistributionDecisionMaxAggregateOutputType | null
  }

  export type DistributionDecisionMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    reason: string | null
    situation: string | null
    action: string | null
    affectedEntity: string | null
    mode: string | null
  }

  export type DistributionDecisionMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    reason: string | null
    situation: string | null
    action: string | null
    affectedEntity: string | null
    mode: string | null
  }

  export type DistributionDecisionCountAggregateOutputType = {
    id: number
    timestamp: number
    reason: number
    situation: number
    action: number
    affectedEntity: number
    mode: number
    _all: number
  }


  export type DistributionDecisionMinAggregateInputType = {
    id?: true
    timestamp?: true
    reason?: true
    situation?: true
    action?: true
    affectedEntity?: true
    mode?: true
  }

  export type DistributionDecisionMaxAggregateInputType = {
    id?: true
    timestamp?: true
    reason?: true
    situation?: true
    action?: true
    affectedEntity?: true
    mode?: true
  }

  export type DistributionDecisionCountAggregateInputType = {
    id?: true
    timestamp?: true
    reason?: true
    situation?: true
    action?: true
    affectedEntity?: true
    mode?: true
    _all?: true
  }

  export type DistributionDecisionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DistributionDecision to aggregate.
     */
    where?: DistributionDecisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DistributionDecisions to fetch.
     */
    orderBy?: DistributionDecisionOrderByWithRelationInput | DistributionDecisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DistributionDecisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DistributionDecisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DistributionDecisions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DistributionDecisions
    **/
    _count?: true | DistributionDecisionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DistributionDecisionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DistributionDecisionMaxAggregateInputType
  }

  export type GetDistributionDecisionAggregateType<T extends DistributionDecisionAggregateArgs> = {
        [P in keyof T & keyof AggregateDistributionDecision]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDistributionDecision[P]>
      : GetScalarType<T[P], AggregateDistributionDecision[P]>
  }




  export type DistributionDecisionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DistributionDecisionWhereInput
    orderBy?: DistributionDecisionOrderByWithAggregationInput | DistributionDecisionOrderByWithAggregationInput[]
    by: DistributionDecisionScalarFieldEnum[] | DistributionDecisionScalarFieldEnum
    having?: DistributionDecisionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DistributionDecisionCountAggregateInputType | true
    _min?: DistributionDecisionMinAggregateInputType
    _max?: DistributionDecisionMaxAggregateInputType
  }

  export type DistributionDecisionGroupByOutputType = {
    id: string
    timestamp: Date
    reason: string
    situation: string
    action: string
    affectedEntity: string
    mode: string
    _count: DistributionDecisionCountAggregateOutputType | null
    _min: DistributionDecisionMinAggregateOutputType | null
    _max: DistributionDecisionMaxAggregateOutputType | null
  }

  type GetDistributionDecisionGroupByPayload<T extends DistributionDecisionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DistributionDecisionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DistributionDecisionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DistributionDecisionGroupByOutputType[P]>
            : GetScalarType<T[P], DistributionDecisionGroupByOutputType[P]>
        }
      >
    >


  export type DistributionDecisionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    reason?: boolean
    situation?: boolean
    action?: boolean
    affectedEntity?: boolean
    mode?: boolean
  }, ExtArgs["result"]["distributionDecision"]>

  export type DistributionDecisionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    reason?: boolean
    situation?: boolean
    action?: boolean
    affectedEntity?: boolean
    mode?: boolean
  }, ExtArgs["result"]["distributionDecision"]>

  export type DistributionDecisionSelectScalar = {
    id?: boolean
    timestamp?: boolean
    reason?: boolean
    situation?: boolean
    action?: boolean
    affectedEntity?: boolean
    mode?: boolean
  }


  export type $DistributionDecisionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DistributionDecision"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      reason: string
      situation: string
      action: string
      affectedEntity: string
      mode: string
    }, ExtArgs["result"]["distributionDecision"]>
    composites: {}
  }

  type DistributionDecisionGetPayload<S extends boolean | null | undefined | DistributionDecisionDefaultArgs> = $Result.GetResult<Prisma.$DistributionDecisionPayload, S>

  type DistributionDecisionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<DistributionDecisionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: DistributionDecisionCountAggregateInputType | true
    }

  export interface DistributionDecisionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DistributionDecision'], meta: { name: 'DistributionDecision' } }
    /**
     * Find zero or one DistributionDecision that matches the filter.
     * @param {DistributionDecisionFindUniqueArgs} args - Arguments to find a DistributionDecision
     * @example
     * // Get one DistributionDecision
     * const distributionDecision = await prisma.distributionDecision.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DistributionDecisionFindUniqueArgs>(args: SelectSubset<T, DistributionDecisionFindUniqueArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one DistributionDecision that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {DistributionDecisionFindUniqueOrThrowArgs} args - Arguments to find a DistributionDecision
     * @example
     * // Get one DistributionDecision
     * const distributionDecision = await prisma.distributionDecision.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DistributionDecisionFindUniqueOrThrowArgs>(args: SelectSubset<T, DistributionDecisionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first DistributionDecision that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionFindFirstArgs} args - Arguments to find a DistributionDecision
     * @example
     * // Get one DistributionDecision
     * const distributionDecision = await prisma.distributionDecision.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DistributionDecisionFindFirstArgs>(args?: SelectSubset<T, DistributionDecisionFindFirstArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first DistributionDecision that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionFindFirstOrThrowArgs} args - Arguments to find a DistributionDecision
     * @example
     * // Get one DistributionDecision
     * const distributionDecision = await prisma.distributionDecision.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DistributionDecisionFindFirstOrThrowArgs>(args?: SelectSubset<T, DistributionDecisionFindFirstOrThrowArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more DistributionDecisions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DistributionDecisions
     * const distributionDecisions = await prisma.distributionDecision.findMany()
     * 
     * // Get first 10 DistributionDecisions
     * const distributionDecisions = await prisma.distributionDecision.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const distributionDecisionWithIdOnly = await prisma.distributionDecision.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DistributionDecisionFindManyArgs>(args?: SelectSubset<T, DistributionDecisionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a DistributionDecision.
     * @param {DistributionDecisionCreateArgs} args - Arguments to create a DistributionDecision.
     * @example
     * // Create one DistributionDecision
     * const DistributionDecision = await prisma.distributionDecision.create({
     *   data: {
     *     // ... data to create a DistributionDecision
     *   }
     * })
     * 
     */
    create<T extends DistributionDecisionCreateArgs>(args: SelectSubset<T, DistributionDecisionCreateArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many DistributionDecisions.
     * @param {DistributionDecisionCreateManyArgs} args - Arguments to create many DistributionDecisions.
     * @example
     * // Create many DistributionDecisions
     * const distributionDecision = await prisma.distributionDecision.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DistributionDecisionCreateManyArgs>(args?: SelectSubset<T, DistributionDecisionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DistributionDecisions and returns the data saved in the database.
     * @param {DistributionDecisionCreateManyAndReturnArgs} args - Arguments to create many DistributionDecisions.
     * @example
     * // Create many DistributionDecisions
     * const distributionDecision = await prisma.distributionDecision.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DistributionDecisions and only return the `id`
     * const distributionDecisionWithIdOnly = await prisma.distributionDecision.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DistributionDecisionCreateManyAndReturnArgs>(args?: SelectSubset<T, DistributionDecisionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a DistributionDecision.
     * @param {DistributionDecisionDeleteArgs} args - Arguments to delete one DistributionDecision.
     * @example
     * // Delete one DistributionDecision
     * const DistributionDecision = await prisma.distributionDecision.delete({
     *   where: {
     *     // ... filter to delete one DistributionDecision
     *   }
     * })
     * 
     */
    delete<T extends DistributionDecisionDeleteArgs>(args: SelectSubset<T, DistributionDecisionDeleteArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one DistributionDecision.
     * @param {DistributionDecisionUpdateArgs} args - Arguments to update one DistributionDecision.
     * @example
     * // Update one DistributionDecision
     * const distributionDecision = await prisma.distributionDecision.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DistributionDecisionUpdateArgs>(args: SelectSubset<T, DistributionDecisionUpdateArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more DistributionDecisions.
     * @param {DistributionDecisionDeleteManyArgs} args - Arguments to filter DistributionDecisions to delete.
     * @example
     * // Delete a few DistributionDecisions
     * const { count } = await prisma.distributionDecision.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DistributionDecisionDeleteManyArgs>(args?: SelectSubset<T, DistributionDecisionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DistributionDecisions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DistributionDecisions
     * const distributionDecision = await prisma.distributionDecision.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DistributionDecisionUpdateManyArgs>(args: SelectSubset<T, DistributionDecisionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one DistributionDecision.
     * @param {DistributionDecisionUpsertArgs} args - Arguments to update or create a DistributionDecision.
     * @example
     * // Update or create a DistributionDecision
     * const distributionDecision = await prisma.distributionDecision.upsert({
     *   create: {
     *     // ... data to create a DistributionDecision
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DistributionDecision we want to update
     *   }
     * })
     */
    upsert<T extends DistributionDecisionUpsertArgs>(args: SelectSubset<T, DistributionDecisionUpsertArgs<ExtArgs>>): Prisma__DistributionDecisionClient<$Result.GetResult<Prisma.$DistributionDecisionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of DistributionDecisions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionCountArgs} args - Arguments to filter DistributionDecisions to count.
     * @example
     * // Count the number of DistributionDecisions
     * const count = await prisma.distributionDecision.count({
     *   where: {
     *     // ... the filter for the DistributionDecisions we want to count
     *   }
     * })
    **/
    count<T extends DistributionDecisionCountArgs>(
      args?: Subset<T, DistributionDecisionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DistributionDecisionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DistributionDecision.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DistributionDecisionAggregateArgs>(args: Subset<T, DistributionDecisionAggregateArgs>): Prisma.PrismaPromise<GetDistributionDecisionAggregateType<T>>

    /**
     * Group by DistributionDecision.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DistributionDecisionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DistributionDecisionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DistributionDecisionGroupByArgs['orderBy'] }
        : { orderBy?: DistributionDecisionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DistributionDecisionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDistributionDecisionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DistributionDecision model
   */
  readonly fields: DistributionDecisionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DistributionDecision.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DistributionDecisionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DistributionDecision model
   */ 
  interface DistributionDecisionFieldRefs {
    readonly id: FieldRef<"DistributionDecision", 'String'>
    readonly timestamp: FieldRef<"DistributionDecision", 'DateTime'>
    readonly reason: FieldRef<"DistributionDecision", 'String'>
    readonly situation: FieldRef<"DistributionDecision", 'String'>
    readonly action: FieldRef<"DistributionDecision", 'String'>
    readonly affectedEntity: FieldRef<"DistributionDecision", 'String'>
    readonly mode: FieldRef<"DistributionDecision", 'String'>
  }
    

  // Custom InputTypes
  /**
   * DistributionDecision findUnique
   */
  export type DistributionDecisionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * Filter, which DistributionDecision to fetch.
     */
    where: DistributionDecisionWhereUniqueInput
  }

  /**
   * DistributionDecision findUniqueOrThrow
   */
  export type DistributionDecisionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * Filter, which DistributionDecision to fetch.
     */
    where: DistributionDecisionWhereUniqueInput
  }

  /**
   * DistributionDecision findFirst
   */
  export type DistributionDecisionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * Filter, which DistributionDecision to fetch.
     */
    where?: DistributionDecisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DistributionDecisions to fetch.
     */
    orderBy?: DistributionDecisionOrderByWithRelationInput | DistributionDecisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DistributionDecisions.
     */
    cursor?: DistributionDecisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DistributionDecisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DistributionDecisions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DistributionDecisions.
     */
    distinct?: DistributionDecisionScalarFieldEnum | DistributionDecisionScalarFieldEnum[]
  }

  /**
   * DistributionDecision findFirstOrThrow
   */
  export type DistributionDecisionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * Filter, which DistributionDecision to fetch.
     */
    where?: DistributionDecisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DistributionDecisions to fetch.
     */
    orderBy?: DistributionDecisionOrderByWithRelationInput | DistributionDecisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DistributionDecisions.
     */
    cursor?: DistributionDecisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DistributionDecisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DistributionDecisions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DistributionDecisions.
     */
    distinct?: DistributionDecisionScalarFieldEnum | DistributionDecisionScalarFieldEnum[]
  }

  /**
   * DistributionDecision findMany
   */
  export type DistributionDecisionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * Filter, which DistributionDecisions to fetch.
     */
    where?: DistributionDecisionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DistributionDecisions to fetch.
     */
    orderBy?: DistributionDecisionOrderByWithRelationInput | DistributionDecisionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DistributionDecisions.
     */
    cursor?: DistributionDecisionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DistributionDecisions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DistributionDecisions.
     */
    skip?: number
    distinct?: DistributionDecisionScalarFieldEnum | DistributionDecisionScalarFieldEnum[]
  }

  /**
   * DistributionDecision create
   */
  export type DistributionDecisionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * The data needed to create a DistributionDecision.
     */
    data: XOR<DistributionDecisionCreateInput, DistributionDecisionUncheckedCreateInput>
  }

  /**
   * DistributionDecision createMany
   */
  export type DistributionDecisionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DistributionDecisions.
     */
    data: DistributionDecisionCreateManyInput | DistributionDecisionCreateManyInput[]
  }

  /**
   * DistributionDecision createManyAndReturn
   */
  export type DistributionDecisionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many DistributionDecisions.
     */
    data: DistributionDecisionCreateManyInput | DistributionDecisionCreateManyInput[]
  }

  /**
   * DistributionDecision update
   */
  export type DistributionDecisionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * The data needed to update a DistributionDecision.
     */
    data: XOR<DistributionDecisionUpdateInput, DistributionDecisionUncheckedUpdateInput>
    /**
     * Choose, which DistributionDecision to update.
     */
    where: DistributionDecisionWhereUniqueInput
  }

  /**
   * DistributionDecision updateMany
   */
  export type DistributionDecisionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DistributionDecisions.
     */
    data: XOR<DistributionDecisionUpdateManyMutationInput, DistributionDecisionUncheckedUpdateManyInput>
    /**
     * Filter which DistributionDecisions to update
     */
    where?: DistributionDecisionWhereInput
  }

  /**
   * DistributionDecision upsert
   */
  export type DistributionDecisionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * The filter to search for the DistributionDecision to update in case it exists.
     */
    where: DistributionDecisionWhereUniqueInput
    /**
     * In case the DistributionDecision found by the `where` argument doesn't exist, create a new DistributionDecision with this data.
     */
    create: XOR<DistributionDecisionCreateInput, DistributionDecisionUncheckedCreateInput>
    /**
     * In case the DistributionDecision was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DistributionDecisionUpdateInput, DistributionDecisionUncheckedUpdateInput>
  }

  /**
   * DistributionDecision delete
   */
  export type DistributionDecisionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
    /**
     * Filter which DistributionDecision to delete.
     */
    where: DistributionDecisionWhereUniqueInput
  }

  /**
   * DistributionDecision deleteMany
   */
  export type DistributionDecisionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DistributionDecisions to delete
     */
    where?: DistributionDecisionWhereInput
  }

  /**
   * DistributionDecision without action
   */
  export type DistributionDecisionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DistributionDecision
     */
    select?: DistributionDecisionSelect<ExtArgs> | null
  }


  /**
   * Model Notification
   */

  export type AggregateNotification = {
    _count: NotificationCountAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  export type NotificationMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    severity: string | null
    title: string | null
    description: string | null
    entityType: string | null
    entityId: string | null
    isRead: boolean | null
  }

  export type NotificationMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    severity: string | null
    title: string | null
    description: string | null
    entityType: string | null
    entityId: string | null
    isRead: boolean | null
  }

  export type NotificationCountAggregateOutputType = {
    id: number
    timestamp: number
    severity: number
    title: number
    description: number
    entityType: number
    entityId: number
    isRead: number
    _all: number
  }


  export type NotificationMinAggregateInputType = {
    id?: true
    timestamp?: true
    severity?: true
    title?: true
    description?: true
    entityType?: true
    entityId?: true
    isRead?: true
  }

  export type NotificationMaxAggregateInputType = {
    id?: true
    timestamp?: true
    severity?: true
    title?: true
    description?: true
    entityType?: true
    entityId?: true
    isRead?: true
  }

  export type NotificationCountAggregateInputType = {
    id?: true
    timestamp?: true
    severity?: true
    title?: true
    description?: true
    entityType?: true
    entityId?: true
    isRead?: true
    _all?: true
  }

  export type NotificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notification to aggregate.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Notifications
    **/
    _count?: true | NotificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationMaxAggregateInputType
  }

  export type GetNotificationAggregateType<T extends NotificationAggregateArgs> = {
        [P in keyof T & keyof AggregateNotification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotification[P]>
      : GetScalarType<T[P], AggregateNotification[P]>
  }




  export type NotificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NotificationWhereInput
    orderBy?: NotificationOrderByWithAggregationInput | NotificationOrderByWithAggregationInput[]
    by: NotificationScalarFieldEnum[] | NotificationScalarFieldEnum
    having?: NotificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationCountAggregateInputType | true
    _min?: NotificationMinAggregateInputType
    _max?: NotificationMaxAggregateInputType
  }

  export type NotificationGroupByOutputType = {
    id: string
    timestamp: Date
    severity: string
    title: string
    description: string
    entityType: string | null
    entityId: string | null
    isRead: boolean
    _count: NotificationCountAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  type GetNotificationGroupByPayload<T extends NotificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationGroupByOutputType[P]>
        }
      >
    >


  export type NotificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    entityType?: boolean
    entityId?: boolean
    isRead?: boolean
  }, ExtArgs["result"]["notification"]>

  export type NotificationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    entityType?: boolean
    entityId?: boolean
    isRead?: boolean
  }, ExtArgs["result"]["notification"]>

  export type NotificationSelectScalar = {
    id?: boolean
    timestamp?: boolean
    severity?: boolean
    title?: boolean
    description?: boolean
    entityType?: boolean
    entityId?: boolean
    isRead?: boolean
  }


  export type $NotificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Notification"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      severity: string
      title: string
      description: string
      entityType: string | null
      entityId: string | null
      isRead: boolean
    }, ExtArgs["result"]["notification"]>
    composites: {}
  }

  type NotificationGetPayload<S extends boolean | null | undefined | NotificationDefaultArgs> = $Result.GetResult<Prisma.$NotificationPayload, S>

  type NotificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<NotificationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: NotificationCountAggregateInputType | true
    }

  export interface NotificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Notification'], meta: { name: 'Notification' } }
    /**
     * Find zero or one Notification that matches the filter.
     * @param {NotificationFindUniqueArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NotificationFindUniqueArgs>(args: SelectSubset<T, NotificationFindUniqueArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Notification that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {NotificationFindUniqueOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NotificationFindUniqueOrThrowArgs>(args: SelectSubset<T, NotificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Notification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindFirstArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NotificationFindFirstArgs>(args?: SelectSubset<T, NotificationFindFirstArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Notification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindFirstOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NotificationFindFirstOrThrowArgs>(args?: SelectSubset<T, NotificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Notifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notifications
     * const notifications = await prisma.notification.findMany()
     * 
     * // Get first 10 Notifications
     * const notifications = await prisma.notification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notificationWithIdOnly = await prisma.notification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NotificationFindManyArgs>(args?: SelectSubset<T, NotificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Notification.
     * @param {NotificationCreateArgs} args - Arguments to create a Notification.
     * @example
     * // Create one Notification
     * const Notification = await prisma.notification.create({
     *   data: {
     *     // ... data to create a Notification
     *   }
     * })
     * 
     */
    create<T extends NotificationCreateArgs>(args: SelectSubset<T, NotificationCreateArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Notifications.
     * @param {NotificationCreateManyArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notification = await prisma.notification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NotificationCreateManyArgs>(args?: SelectSubset<T, NotificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Notifications and returns the data saved in the database.
     * @param {NotificationCreateManyAndReturnArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notification = await prisma.notification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Notifications and only return the `id`
     * const notificationWithIdOnly = await prisma.notification.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NotificationCreateManyAndReturnArgs>(args?: SelectSubset<T, NotificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Notification.
     * @param {NotificationDeleteArgs} args - Arguments to delete one Notification.
     * @example
     * // Delete one Notification
     * const Notification = await prisma.notification.delete({
     *   where: {
     *     // ... filter to delete one Notification
     *   }
     * })
     * 
     */
    delete<T extends NotificationDeleteArgs>(args: SelectSubset<T, NotificationDeleteArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Notification.
     * @param {NotificationUpdateArgs} args - Arguments to update one Notification.
     * @example
     * // Update one Notification
     * const notification = await prisma.notification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NotificationUpdateArgs>(args: SelectSubset<T, NotificationUpdateArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Notifications.
     * @param {NotificationDeleteManyArgs} args - Arguments to filter Notifications to delete.
     * @example
     * // Delete a few Notifications
     * const { count } = await prisma.notification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NotificationDeleteManyArgs>(args?: SelectSubset<T, NotificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notifications
     * const notification = await prisma.notification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NotificationUpdateManyArgs>(args: SelectSubset<T, NotificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Notification.
     * @param {NotificationUpsertArgs} args - Arguments to update or create a Notification.
     * @example
     * // Update or create a Notification
     * const notification = await prisma.notification.upsert({
     *   create: {
     *     // ... data to create a Notification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Notification we want to update
     *   }
     * })
     */
    upsert<T extends NotificationUpsertArgs>(args: SelectSubset<T, NotificationUpsertArgs<ExtArgs>>): Prisma__NotificationClient<$Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationCountArgs} args - Arguments to filter Notifications to count.
     * @example
     * // Count the number of Notifications
     * const count = await prisma.notification.count({
     *   where: {
     *     // ... the filter for the Notifications we want to count
     *   }
     * })
    **/
    count<T extends NotificationCountArgs>(
      args?: Subset<T, NotificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotificationAggregateArgs>(args: Subset<T, NotificationAggregateArgs>): Prisma.PrismaPromise<GetNotificationAggregateType<T>>

    /**
     * Group by Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NotificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NotificationGroupByArgs['orderBy'] }
        : { orderBy?: NotificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NotificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Notification model
   */
  readonly fields: NotificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Notification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NotificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Notification model
   */ 
  interface NotificationFieldRefs {
    readonly id: FieldRef<"Notification", 'String'>
    readonly timestamp: FieldRef<"Notification", 'DateTime'>
    readonly severity: FieldRef<"Notification", 'String'>
    readonly title: FieldRef<"Notification", 'String'>
    readonly description: FieldRef<"Notification", 'String'>
    readonly entityType: FieldRef<"Notification", 'String'>
    readonly entityId: FieldRef<"Notification", 'String'>
    readonly isRead: FieldRef<"Notification", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Notification findUnique
   */
  export type NotificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification findUniqueOrThrow
   */
  export type NotificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification findFirst
   */
  export type NotificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification findFirstOrThrow
   */
  export type NotificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Filter, which Notification to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification findMany
   */
  export type NotificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Filter, which Notifications to fetch.
     */
    where?: NotificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Notifications to fetch.
     */
    orderBy?: NotificationOrderByWithRelationInput | NotificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Notifications.
     */
    cursor?: NotificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Notifications.
     */
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * Notification create
   */
  export type NotificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * The data needed to create a Notification.
     */
    data: XOR<NotificationCreateInput, NotificationUncheckedCreateInput>
  }

  /**
   * Notification createMany
   */
  export type NotificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Notifications.
     */
    data: NotificationCreateManyInput | NotificationCreateManyInput[]
  }

  /**
   * Notification createManyAndReturn
   */
  export type NotificationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Notifications.
     */
    data: NotificationCreateManyInput | NotificationCreateManyInput[]
  }

  /**
   * Notification update
   */
  export type NotificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * The data needed to update a Notification.
     */
    data: XOR<NotificationUpdateInput, NotificationUncheckedUpdateInput>
    /**
     * Choose, which Notification to update.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification updateMany
   */
  export type NotificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Notifications.
     */
    data: XOR<NotificationUpdateManyMutationInput, NotificationUncheckedUpdateManyInput>
    /**
     * Filter which Notifications to update
     */
    where?: NotificationWhereInput
  }

  /**
   * Notification upsert
   */
  export type NotificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * The filter to search for the Notification to update in case it exists.
     */
    where: NotificationWhereUniqueInput
    /**
     * In case the Notification found by the `where` argument doesn't exist, create a new Notification with this data.
     */
    create: XOR<NotificationCreateInput, NotificationUncheckedCreateInput>
    /**
     * In case the Notification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NotificationUpdateInput, NotificationUncheckedUpdateInput>
  }

  /**
   * Notification delete
   */
  export type NotificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
    /**
     * Filter which Notification to delete.
     */
    where: NotificationWhereUniqueInput
  }

  /**
   * Notification deleteMany
   */
  export type NotificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Notifications to delete
     */
    where?: NotificationWhereInput
  }

  /**
   * Notification without action
   */
  export type NotificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: NotificationSelect<ExtArgs> | null
  }


  /**
   * Model TariffVersion
   */

  export type AggregateTariffVersion = {
    _count: TariffVersionCountAggregateOutputType | null
    _avg: TariffVersionAvgAggregateOutputType | null
    _sum: TariffVersionSumAggregateOutputType | null
    _min: TariffVersionMinAggregateOutputType | null
    _max: TariffVersionMaxAggregateOutputType | null
  }

  export type TariffVersionAvgAggregateOutputType = {
    powerFeePerKva: number | null
  }

  export type TariffVersionSumAggregateOutputType = {
    powerFeePerKva: number | null
  }

  export type TariffVersionMinAggregateOutputType = {
    id: string | null
    name: string | null
    version: string | null
    effectiveFrom: Date | null
    effectiveTo: Date | null
    customerCategory: string | null
    powerFeePerKva: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TariffVersionMaxAggregateOutputType = {
    id: string | null
    name: string | null
    version: string | null
    effectiveFrom: Date | null
    effectiveTo: Date | null
    customerCategory: string | null
    powerFeePerKva: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TariffVersionCountAggregateOutputType = {
    id: number
    name: number
    version: number
    effectiveFrom: number
    effectiveTo: number
    customerCategory: number
    powerFeePerKva: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TariffVersionAvgAggregateInputType = {
    powerFeePerKva?: true
  }

  export type TariffVersionSumAggregateInputType = {
    powerFeePerKva?: true
  }

  export type TariffVersionMinAggregateInputType = {
    id?: true
    name?: true
    version?: true
    effectiveFrom?: true
    effectiveTo?: true
    customerCategory?: true
    powerFeePerKva?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TariffVersionMaxAggregateInputType = {
    id?: true
    name?: true
    version?: true
    effectiveFrom?: true
    effectiveTo?: true
    customerCategory?: true
    powerFeePerKva?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TariffVersionCountAggregateInputType = {
    id?: true
    name?: true
    version?: true
    effectiveFrom?: true
    effectiveTo?: true
    customerCategory?: true
    powerFeePerKva?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TariffVersionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TariffVersion to aggregate.
     */
    where?: TariffVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffVersions to fetch.
     */
    orderBy?: TariffVersionOrderByWithRelationInput | TariffVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TariffVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TariffVersions
    **/
    _count?: true | TariffVersionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TariffVersionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TariffVersionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TariffVersionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TariffVersionMaxAggregateInputType
  }

  export type GetTariffVersionAggregateType<T extends TariffVersionAggregateArgs> = {
        [P in keyof T & keyof AggregateTariffVersion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTariffVersion[P]>
      : GetScalarType<T[P], AggregateTariffVersion[P]>
  }




  export type TariffVersionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TariffVersionWhereInput
    orderBy?: TariffVersionOrderByWithAggregationInput | TariffVersionOrderByWithAggregationInput[]
    by: TariffVersionScalarFieldEnum[] | TariffVersionScalarFieldEnum
    having?: TariffVersionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TariffVersionCountAggregateInputType | true
    _avg?: TariffVersionAvgAggregateInputType
    _sum?: TariffVersionSumAggregateInputType
    _min?: TariffVersionMinAggregateInputType
    _max?: TariffVersionMaxAggregateInputType
  }

  export type TariffVersionGroupByOutputType = {
    id: string
    name: string
    version: string
    effectiveFrom: Date
    effectiveTo: Date | null
    customerCategory: string
    powerFeePerKva: number
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: TariffVersionCountAggregateOutputType | null
    _avg: TariffVersionAvgAggregateOutputType | null
    _sum: TariffVersionSumAggregateOutputType | null
    _min: TariffVersionMinAggregateOutputType | null
    _max: TariffVersionMaxAggregateOutputType | null
  }

  type GetTariffVersionGroupByPayload<T extends TariffVersionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TariffVersionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TariffVersionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TariffVersionGroupByOutputType[P]>
            : GetScalarType<T[P], TariffVersionGroupByOutputType[P]>
        }
      >
    >


  export type TariffVersionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    version?: boolean
    effectiveFrom?: boolean
    effectiveTo?: boolean
    customerCategory?: boolean
    powerFeePerKva?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    brackets?: boolean | TariffVersion$bracketsArgs<ExtArgs>
    _count?: boolean | TariffVersionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tariffVersion"]>

  export type TariffVersionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    version?: boolean
    effectiveFrom?: boolean
    effectiveTo?: boolean
    customerCategory?: boolean
    powerFeePerKva?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["tariffVersion"]>

  export type TariffVersionSelectScalar = {
    id?: boolean
    name?: boolean
    version?: boolean
    effectiveFrom?: boolean
    effectiveTo?: boolean
    customerCategory?: boolean
    powerFeePerKva?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TariffVersionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    brackets?: boolean | TariffVersion$bracketsArgs<ExtArgs>
    _count?: boolean | TariffVersionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TariffVersionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TariffVersionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TariffVersion"
    objects: {
      brackets: Prisma.$TariffBracketPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      version: string
      effectiveFrom: Date
      effectiveTo: Date | null
      customerCategory: string
      powerFeePerKva: number
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["tariffVersion"]>
    composites: {}
  }

  type TariffVersionGetPayload<S extends boolean | null | undefined | TariffVersionDefaultArgs> = $Result.GetResult<Prisma.$TariffVersionPayload, S>

  type TariffVersionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TariffVersionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TariffVersionCountAggregateInputType | true
    }

  export interface TariffVersionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TariffVersion'], meta: { name: 'TariffVersion' } }
    /**
     * Find zero or one TariffVersion that matches the filter.
     * @param {TariffVersionFindUniqueArgs} args - Arguments to find a TariffVersion
     * @example
     * // Get one TariffVersion
     * const tariffVersion = await prisma.tariffVersion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TariffVersionFindUniqueArgs>(args: SelectSubset<T, TariffVersionFindUniqueArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TariffVersion that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TariffVersionFindUniqueOrThrowArgs} args - Arguments to find a TariffVersion
     * @example
     * // Get one TariffVersion
     * const tariffVersion = await prisma.tariffVersion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TariffVersionFindUniqueOrThrowArgs>(args: SelectSubset<T, TariffVersionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TariffVersion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionFindFirstArgs} args - Arguments to find a TariffVersion
     * @example
     * // Get one TariffVersion
     * const tariffVersion = await prisma.tariffVersion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TariffVersionFindFirstArgs>(args?: SelectSubset<T, TariffVersionFindFirstArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TariffVersion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionFindFirstOrThrowArgs} args - Arguments to find a TariffVersion
     * @example
     * // Get one TariffVersion
     * const tariffVersion = await prisma.tariffVersion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TariffVersionFindFirstOrThrowArgs>(args?: SelectSubset<T, TariffVersionFindFirstOrThrowArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TariffVersions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TariffVersions
     * const tariffVersions = await prisma.tariffVersion.findMany()
     * 
     * // Get first 10 TariffVersions
     * const tariffVersions = await prisma.tariffVersion.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tariffVersionWithIdOnly = await prisma.tariffVersion.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TariffVersionFindManyArgs>(args?: SelectSubset<T, TariffVersionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TariffVersion.
     * @param {TariffVersionCreateArgs} args - Arguments to create a TariffVersion.
     * @example
     * // Create one TariffVersion
     * const TariffVersion = await prisma.tariffVersion.create({
     *   data: {
     *     // ... data to create a TariffVersion
     *   }
     * })
     * 
     */
    create<T extends TariffVersionCreateArgs>(args: SelectSubset<T, TariffVersionCreateArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TariffVersions.
     * @param {TariffVersionCreateManyArgs} args - Arguments to create many TariffVersions.
     * @example
     * // Create many TariffVersions
     * const tariffVersion = await prisma.tariffVersion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TariffVersionCreateManyArgs>(args?: SelectSubset<T, TariffVersionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TariffVersions and returns the data saved in the database.
     * @param {TariffVersionCreateManyAndReturnArgs} args - Arguments to create many TariffVersions.
     * @example
     * // Create many TariffVersions
     * const tariffVersion = await prisma.tariffVersion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TariffVersions and only return the `id`
     * const tariffVersionWithIdOnly = await prisma.tariffVersion.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TariffVersionCreateManyAndReturnArgs>(args?: SelectSubset<T, TariffVersionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TariffVersion.
     * @param {TariffVersionDeleteArgs} args - Arguments to delete one TariffVersion.
     * @example
     * // Delete one TariffVersion
     * const TariffVersion = await prisma.tariffVersion.delete({
     *   where: {
     *     // ... filter to delete one TariffVersion
     *   }
     * })
     * 
     */
    delete<T extends TariffVersionDeleteArgs>(args: SelectSubset<T, TariffVersionDeleteArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TariffVersion.
     * @param {TariffVersionUpdateArgs} args - Arguments to update one TariffVersion.
     * @example
     * // Update one TariffVersion
     * const tariffVersion = await prisma.tariffVersion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TariffVersionUpdateArgs>(args: SelectSubset<T, TariffVersionUpdateArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TariffVersions.
     * @param {TariffVersionDeleteManyArgs} args - Arguments to filter TariffVersions to delete.
     * @example
     * // Delete a few TariffVersions
     * const { count } = await prisma.tariffVersion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TariffVersionDeleteManyArgs>(args?: SelectSubset<T, TariffVersionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TariffVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TariffVersions
     * const tariffVersion = await prisma.tariffVersion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TariffVersionUpdateManyArgs>(args: SelectSubset<T, TariffVersionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TariffVersion.
     * @param {TariffVersionUpsertArgs} args - Arguments to update or create a TariffVersion.
     * @example
     * // Update or create a TariffVersion
     * const tariffVersion = await prisma.tariffVersion.upsert({
     *   create: {
     *     // ... data to create a TariffVersion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TariffVersion we want to update
     *   }
     * })
     */
    upsert<T extends TariffVersionUpsertArgs>(args: SelectSubset<T, TariffVersionUpsertArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TariffVersions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionCountArgs} args - Arguments to filter TariffVersions to count.
     * @example
     * // Count the number of TariffVersions
     * const count = await prisma.tariffVersion.count({
     *   where: {
     *     // ... the filter for the TariffVersions we want to count
     *   }
     * })
    **/
    count<T extends TariffVersionCountArgs>(
      args?: Subset<T, TariffVersionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TariffVersionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TariffVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TariffVersionAggregateArgs>(args: Subset<T, TariffVersionAggregateArgs>): Prisma.PrismaPromise<GetTariffVersionAggregateType<T>>

    /**
     * Group by TariffVersion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffVersionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TariffVersionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TariffVersionGroupByArgs['orderBy'] }
        : { orderBy?: TariffVersionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TariffVersionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTariffVersionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TariffVersion model
   */
  readonly fields: TariffVersionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TariffVersion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TariffVersionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    brackets<T extends TariffVersion$bracketsArgs<ExtArgs> = {}>(args?: Subset<T, TariffVersion$bracketsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TariffVersion model
   */ 
  interface TariffVersionFieldRefs {
    readonly id: FieldRef<"TariffVersion", 'String'>
    readonly name: FieldRef<"TariffVersion", 'String'>
    readonly version: FieldRef<"TariffVersion", 'String'>
    readonly effectiveFrom: FieldRef<"TariffVersion", 'DateTime'>
    readonly effectiveTo: FieldRef<"TariffVersion", 'DateTime'>
    readonly customerCategory: FieldRef<"TariffVersion", 'String'>
    readonly powerFeePerKva: FieldRef<"TariffVersion", 'Float'>
    readonly isActive: FieldRef<"TariffVersion", 'Boolean'>
    readonly createdAt: FieldRef<"TariffVersion", 'DateTime'>
    readonly updatedAt: FieldRef<"TariffVersion", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TariffVersion findUnique
   */
  export type TariffVersionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * Filter, which TariffVersion to fetch.
     */
    where: TariffVersionWhereUniqueInput
  }

  /**
   * TariffVersion findUniqueOrThrow
   */
  export type TariffVersionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * Filter, which TariffVersion to fetch.
     */
    where: TariffVersionWhereUniqueInput
  }

  /**
   * TariffVersion findFirst
   */
  export type TariffVersionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * Filter, which TariffVersion to fetch.
     */
    where?: TariffVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffVersions to fetch.
     */
    orderBy?: TariffVersionOrderByWithRelationInput | TariffVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TariffVersions.
     */
    cursor?: TariffVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TariffVersions.
     */
    distinct?: TariffVersionScalarFieldEnum | TariffVersionScalarFieldEnum[]
  }

  /**
   * TariffVersion findFirstOrThrow
   */
  export type TariffVersionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * Filter, which TariffVersion to fetch.
     */
    where?: TariffVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffVersions to fetch.
     */
    orderBy?: TariffVersionOrderByWithRelationInput | TariffVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TariffVersions.
     */
    cursor?: TariffVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffVersions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TariffVersions.
     */
    distinct?: TariffVersionScalarFieldEnum | TariffVersionScalarFieldEnum[]
  }

  /**
   * TariffVersion findMany
   */
  export type TariffVersionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * Filter, which TariffVersions to fetch.
     */
    where?: TariffVersionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffVersions to fetch.
     */
    orderBy?: TariffVersionOrderByWithRelationInput | TariffVersionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TariffVersions.
     */
    cursor?: TariffVersionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffVersions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffVersions.
     */
    skip?: number
    distinct?: TariffVersionScalarFieldEnum | TariffVersionScalarFieldEnum[]
  }

  /**
   * TariffVersion create
   */
  export type TariffVersionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * The data needed to create a TariffVersion.
     */
    data: XOR<TariffVersionCreateInput, TariffVersionUncheckedCreateInput>
  }

  /**
   * TariffVersion createMany
   */
  export type TariffVersionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TariffVersions.
     */
    data: TariffVersionCreateManyInput | TariffVersionCreateManyInput[]
  }

  /**
   * TariffVersion createManyAndReturn
   */
  export type TariffVersionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TariffVersions.
     */
    data: TariffVersionCreateManyInput | TariffVersionCreateManyInput[]
  }

  /**
   * TariffVersion update
   */
  export type TariffVersionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * The data needed to update a TariffVersion.
     */
    data: XOR<TariffVersionUpdateInput, TariffVersionUncheckedUpdateInput>
    /**
     * Choose, which TariffVersion to update.
     */
    where: TariffVersionWhereUniqueInput
  }

  /**
   * TariffVersion updateMany
   */
  export type TariffVersionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TariffVersions.
     */
    data: XOR<TariffVersionUpdateManyMutationInput, TariffVersionUncheckedUpdateManyInput>
    /**
     * Filter which TariffVersions to update
     */
    where?: TariffVersionWhereInput
  }

  /**
   * TariffVersion upsert
   */
  export type TariffVersionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * The filter to search for the TariffVersion to update in case it exists.
     */
    where: TariffVersionWhereUniqueInput
    /**
     * In case the TariffVersion found by the `where` argument doesn't exist, create a new TariffVersion with this data.
     */
    create: XOR<TariffVersionCreateInput, TariffVersionUncheckedCreateInput>
    /**
     * In case the TariffVersion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TariffVersionUpdateInput, TariffVersionUncheckedUpdateInput>
  }

  /**
   * TariffVersion delete
   */
  export type TariffVersionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
    /**
     * Filter which TariffVersion to delete.
     */
    where: TariffVersionWhereUniqueInput
  }

  /**
   * TariffVersion deleteMany
   */
  export type TariffVersionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TariffVersions to delete
     */
    where?: TariffVersionWhereInput
  }

  /**
   * TariffVersion.brackets
   */
  export type TariffVersion$bracketsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    where?: TariffBracketWhereInput
    orderBy?: TariffBracketOrderByWithRelationInput | TariffBracketOrderByWithRelationInput[]
    cursor?: TariffBracketWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TariffBracketScalarFieldEnum | TariffBracketScalarFieldEnum[]
  }

  /**
   * TariffVersion without action
   */
  export type TariffVersionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffVersion
     */
    select?: TariffVersionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffVersionInclude<ExtArgs> | null
  }


  /**
   * Model TariffBracket
   */

  export type AggregateTariffBracket = {
    _count: TariffBracketCountAggregateOutputType | null
    _avg: TariffBracketAvgAggregateOutputType | null
    _sum: TariffBracketSumAggregateOutputType | null
    _min: TariffBracketMinAggregateOutputType | null
    _max: TariffBracketMaxAggregateOutputType | null
  }

  export type TariffBracketAvgAggregateOutputType = {
    minKwh: number | null
    maxKwh: number | null
    pricePerKwhTnd: number | null
    vatRate: number | null
  }

  export type TariffBracketSumAggregateOutputType = {
    minKwh: number | null
    maxKwh: number | null
    pricePerKwhTnd: number | null
    vatRate: number | null
  }

  export type TariffBracketMinAggregateOutputType = {
    id: string | null
    tariffVersionId: string | null
    minKwh: number | null
    maxKwh: number | null
    pricePerKwhTnd: number | null
    vatRate: number | null
  }

  export type TariffBracketMaxAggregateOutputType = {
    id: string | null
    tariffVersionId: string | null
    minKwh: number | null
    maxKwh: number | null
    pricePerKwhTnd: number | null
    vatRate: number | null
  }

  export type TariffBracketCountAggregateOutputType = {
    id: number
    tariffVersionId: number
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate: number
    _all: number
  }


  export type TariffBracketAvgAggregateInputType = {
    minKwh?: true
    maxKwh?: true
    pricePerKwhTnd?: true
    vatRate?: true
  }

  export type TariffBracketSumAggregateInputType = {
    minKwh?: true
    maxKwh?: true
    pricePerKwhTnd?: true
    vatRate?: true
  }

  export type TariffBracketMinAggregateInputType = {
    id?: true
    tariffVersionId?: true
    minKwh?: true
    maxKwh?: true
    pricePerKwhTnd?: true
    vatRate?: true
  }

  export type TariffBracketMaxAggregateInputType = {
    id?: true
    tariffVersionId?: true
    minKwh?: true
    maxKwh?: true
    pricePerKwhTnd?: true
    vatRate?: true
  }

  export type TariffBracketCountAggregateInputType = {
    id?: true
    tariffVersionId?: true
    minKwh?: true
    maxKwh?: true
    pricePerKwhTnd?: true
    vatRate?: true
    _all?: true
  }

  export type TariffBracketAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TariffBracket to aggregate.
     */
    where?: TariffBracketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffBrackets to fetch.
     */
    orderBy?: TariffBracketOrderByWithRelationInput | TariffBracketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TariffBracketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffBrackets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffBrackets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TariffBrackets
    **/
    _count?: true | TariffBracketCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TariffBracketAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TariffBracketSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TariffBracketMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TariffBracketMaxAggregateInputType
  }

  export type GetTariffBracketAggregateType<T extends TariffBracketAggregateArgs> = {
        [P in keyof T & keyof AggregateTariffBracket]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTariffBracket[P]>
      : GetScalarType<T[P], AggregateTariffBracket[P]>
  }




  export type TariffBracketGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TariffBracketWhereInput
    orderBy?: TariffBracketOrderByWithAggregationInput | TariffBracketOrderByWithAggregationInput[]
    by: TariffBracketScalarFieldEnum[] | TariffBracketScalarFieldEnum
    having?: TariffBracketScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TariffBracketCountAggregateInputType | true
    _avg?: TariffBracketAvgAggregateInputType
    _sum?: TariffBracketSumAggregateInputType
    _min?: TariffBracketMinAggregateInputType
    _max?: TariffBracketMaxAggregateInputType
  }

  export type TariffBracketGroupByOutputType = {
    id: string
    tariffVersionId: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate: number
    _count: TariffBracketCountAggregateOutputType | null
    _avg: TariffBracketAvgAggregateOutputType | null
    _sum: TariffBracketSumAggregateOutputType | null
    _min: TariffBracketMinAggregateOutputType | null
    _max: TariffBracketMaxAggregateOutputType | null
  }

  type GetTariffBracketGroupByPayload<T extends TariffBracketGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TariffBracketGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TariffBracketGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TariffBracketGroupByOutputType[P]>
            : GetScalarType<T[P], TariffBracketGroupByOutputType[P]>
        }
      >
    >


  export type TariffBracketSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tariffVersionId?: boolean
    minKwh?: boolean
    maxKwh?: boolean
    pricePerKwhTnd?: boolean
    vatRate?: boolean
    tariffVersion?: boolean | TariffVersionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tariffBracket"]>

  export type TariffBracketSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tariffVersionId?: boolean
    minKwh?: boolean
    maxKwh?: boolean
    pricePerKwhTnd?: boolean
    vatRate?: boolean
    tariffVersion?: boolean | TariffVersionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tariffBracket"]>

  export type TariffBracketSelectScalar = {
    id?: boolean
    tariffVersionId?: boolean
    minKwh?: boolean
    maxKwh?: boolean
    pricePerKwhTnd?: boolean
    vatRate?: boolean
  }

  export type TariffBracketInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tariffVersion?: boolean | TariffVersionDefaultArgs<ExtArgs>
  }
  export type TariffBracketIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tariffVersion?: boolean | TariffVersionDefaultArgs<ExtArgs>
  }

  export type $TariffBracketPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TariffBracket"
    objects: {
      tariffVersion: Prisma.$TariffVersionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tariffVersionId: string
      minKwh: number
      maxKwh: number
      pricePerKwhTnd: number
      vatRate: number
    }, ExtArgs["result"]["tariffBracket"]>
    composites: {}
  }

  type TariffBracketGetPayload<S extends boolean | null | undefined | TariffBracketDefaultArgs> = $Result.GetResult<Prisma.$TariffBracketPayload, S>

  type TariffBracketCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TariffBracketFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TariffBracketCountAggregateInputType | true
    }

  export interface TariffBracketDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TariffBracket'], meta: { name: 'TariffBracket' } }
    /**
     * Find zero or one TariffBracket that matches the filter.
     * @param {TariffBracketFindUniqueArgs} args - Arguments to find a TariffBracket
     * @example
     * // Get one TariffBracket
     * const tariffBracket = await prisma.tariffBracket.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TariffBracketFindUniqueArgs>(args: SelectSubset<T, TariffBracketFindUniqueArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TariffBracket that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TariffBracketFindUniqueOrThrowArgs} args - Arguments to find a TariffBracket
     * @example
     * // Get one TariffBracket
     * const tariffBracket = await prisma.tariffBracket.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TariffBracketFindUniqueOrThrowArgs>(args: SelectSubset<T, TariffBracketFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TariffBracket that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketFindFirstArgs} args - Arguments to find a TariffBracket
     * @example
     * // Get one TariffBracket
     * const tariffBracket = await prisma.tariffBracket.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TariffBracketFindFirstArgs>(args?: SelectSubset<T, TariffBracketFindFirstArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TariffBracket that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketFindFirstOrThrowArgs} args - Arguments to find a TariffBracket
     * @example
     * // Get one TariffBracket
     * const tariffBracket = await prisma.tariffBracket.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TariffBracketFindFirstOrThrowArgs>(args?: SelectSubset<T, TariffBracketFindFirstOrThrowArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TariffBrackets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TariffBrackets
     * const tariffBrackets = await prisma.tariffBracket.findMany()
     * 
     * // Get first 10 TariffBrackets
     * const tariffBrackets = await prisma.tariffBracket.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tariffBracketWithIdOnly = await prisma.tariffBracket.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TariffBracketFindManyArgs>(args?: SelectSubset<T, TariffBracketFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TariffBracket.
     * @param {TariffBracketCreateArgs} args - Arguments to create a TariffBracket.
     * @example
     * // Create one TariffBracket
     * const TariffBracket = await prisma.tariffBracket.create({
     *   data: {
     *     // ... data to create a TariffBracket
     *   }
     * })
     * 
     */
    create<T extends TariffBracketCreateArgs>(args: SelectSubset<T, TariffBracketCreateArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TariffBrackets.
     * @param {TariffBracketCreateManyArgs} args - Arguments to create many TariffBrackets.
     * @example
     * // Create many TariffBrackets
     * const tariffBracket = await prisma.tariffBracket.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TariffBracketCreateManyArgs>(args?: SelectSubset<T, TariffBracketCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TariffBrackets and returns the data saved in the database.
     * @param {TariffBracketCreateManyAndReturnArgs} args - Arguments to create many TariffBrackets.
     * @example
     * // Create many TariffBrackets
     * const tariffBracket = await prisma.tariffBracket.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TariffBrackets and only return the `id`
     * const tariffBracketWithIdOnly = await prisma.tariffBracket.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TariffBracketCreateManyAndReturnArgs>(args?: SelectSubset<T, TariffBracketCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TariffBracket.
     * @param {TariffBracketDeleteArgs} args - Arguments to delete one TariffBracket.
     * @example
     * // Delete one TariffBracket
     * const TariffBracket = await prisma.tariffBracket.delete({
     *   where: {
     *     // ... filter to delete one TariffBracket
     *   }
     * })
     * 
     */
    delete<T extends TariffBracketDeleteArgs>(args: SelectSubset<T, TariffBracketDeleteArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TariffBracket.
     * @param {TariffBracketUpdateArgs} args - Arguments to update one TariffBracket.
     * @example
     * // Update one TariffBracket
     * const tariffBracket = await prisma.tariffBracket.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TariffBracketUpdateArgs>(args: SelectSubset<T, TariffBracketUpdateArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TariffBrackets.
     * @param {TariffBracketDeleteManyArgs} args - Arguments to filter TariffBrackets to delete.
     * @example
     * // Delete a few TariffBrackets
     * const { count } = await prisma.tariffBracket.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TariffBracketDeleteManyArgs>(args?: SelectSubset<T, TariffBracketDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TariffBrackets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TariffBrackets
     * const tariffBracket = await prisma.tariffBracket.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TariffBracketUpdateManyArgs>(args: SelectSubset<T, TariffBracketUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TariffBracket.
     * @param {TariffBracketUpsertArgs} args - Arguments to update or create a TariffBracket.
     * @example
     * // Update or create a TariffBracket
     * const tariffBracket = await prisma.tariffBracket.upsert({
     *   create: {
     *     // ... data to create a TariffBracket
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TariffBracket we want to update
     *   }
     * })
     */
    upsert<T extends TariffBracketUpsertArgs>(args: SelectSubset<T, TariffBracketUpsertArgs<ExtArgs>>): Prisma__TariffBracketClient<$Result.GetResult<Prisma.$TariffBracketPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TariffBrackets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketCountArgs} args - Arguments to filter TariffBrackets to count.
     * @example
     * // Count the number of TariffBrackets
     * const count = await prisma.tariffBracket.count({
     *   where: {
     *     // ... the filter for the TariffBrackets we want to count
     *   }
     * })
    **/
    count<T extends TariffBracketCountArgs>(
      args?: Subset<T, TariffBracketCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TariffBracketCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TariffBracket.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TariffBracketAggregateArgs>(args: Subset<T, TariffBracketAggregateArgs>): Prisma.PrismaPromise<GetTariffBracketAggregateType<T>>

    /**
     * Group by TariffBracket.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TariffBracketGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TariffBracketGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TariffBracketGroupByArgs['orderBy'] }
        : { orderBy?: TariffBracketGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TariffBracketGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTariffBracketGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TariffBracket model
   */
  readonly fields: TariffBracketFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TariffBracket.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TariffBracketClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tariffVersion<T extends TariffVersionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TariffVersionDefaultArgs<ExtArgs>>): Prisma__TariffVersionClient<$Result.GetResult<Prisma.$TariffVersionPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TariffBracket model
   */ 
  interface TariffBracketFieldRefs {
    readonly id: FieldRef<"TariffBracket", 'String'>
    readonly tariffVersionId: FieldRef<"TariffBracket", 'String'>
    readonly minKwh: FieldRef<"TariffBracket", 'Float'>
    readonly maxKwh: FieldRef<"TariffBracket", 'Float'>
    readonly pricePerKwhTnd: FieldRef<"TariffBracket", 'Float'>
    readonly vatRate: FieldRef<"TariffBracket", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * TariffBracket findUnique
   */
  export type TariffBracketFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * Filter, which TariffBracket to fetch.
     */
    where: TariffBracketWhereUniqueInput
  }

  /**
   * TariffBracket findUniqueOrThrow
   */
  export type TariffBracketFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * Filter, which TariffBracket to fetch.
     */
    where: TariffBracketWhereUniqueInput
  }

  /**
   * TariffBracket findFirst
   */
  export type TariffBracketFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * Filter, which TariffBracket to fetch.
     */
    where?: TariffBracketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffBrackets to fetch.
     */
    orderBy?: TariffBracketOrderByWithRelationInput | TariffBracketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TariffBrackets.
     */
    cursor?: TariffBracketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffBrackets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffBrackets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TariffBrackets.
     */
    distinct?: TariffBracketScalarFieldEnum | TariffBracketScalarFieldEnum[]
  }

  /**
   * TariffBracket findFirstOrThrow
   */
  export type TariffBracketFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * Filter, which TariffBracket to fetch.
     */
    where?: TariffBracketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffBrackets to fetch.
     */
    orderBy?: TariffBracketOrderByWithRelationInput | TariffBracketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TariffBrackets.
     */
    cursor?: TariffBracketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffBrackets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffBrackets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TariffBrackets.
     */
    distinct?: TariffBracketScalarFieldEnum | TariffBracketScalarFieldEnum[]
  }

  /**
   * TariffBracket findMany
   */
  export type TariffBracketFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * Filter, which TariffBrackets to fetch.
     */
    where?: TariffBracketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TariffBrackets to fetch.
     */
    orderBy?: TariffBracketOrderByWithRelationInput | TariffBracketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TariffBrackets.
     */
    cursor?: TariffBracketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TariffBrackets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TariffBrackets.
     */
    skip?: number
    distinct?: TariffBracketScalarFieldEnum | TariffBracketScalarFieldEnum[]
  }

  /**
   * TariffBracket create
   */
  export type TariffBracketCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * The data needed to create a TariffBracket.
     */
    data: XOR<TariffBracketCreateInput, TariffBracketUncheckedCreateInput>
  }

  /**
   * TariffBracket createMany
   */
  export type TariffBracketCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TariffBrackets.
     */
    data: TariffBracketCreateManyInput | TariffBracketCreateManyInput[]
  }

  /**
   * TariffBracket createManyAndReturn
   */
  export type TariffBracketCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TariffBrackets.
     */
    data: TariffBracketCreateManyInput | TariffBracketCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TariffBracket update
   */
  export type TariffBracketUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * The data needed to update a TariffBracket.
     */
    data: XOR<TariffBracketUpdateInput, TariffBracketUncheckedUpdateInput>
    /**
     * Choose, which TariffBracket to update.
     */
    where: TariffBracketWhereUniqueInput
  }

  /**
   * TariffBracket updateMany
   */
  export type TariffBracketUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TariffBrackets.
     */
    data: XOR<TariffBracketUpdateManyMutationInput, TariffBracketUncheckedUpdateManyInput>
    /**
     * Filter which TariffBrackets to update
     */
    where?: TariffBracketWhereInput
  }

  /**
   * TariffBracket upsert
   */
  export type TariffBracketUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * The filter to search for the TariffBracket to update in case it exists.
     */
    where: TariffBracketWhereUniqueInput
    /**
     * In case the TariffBracket found by the `where` argument doesn't exist, create a new TariffBracket with this data.
     */
    create: XOR<TariffBracketCreateInput, TariffBracketUncheckedCreateInput>
    /**
     * In case the TariffBracket was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TariffBracketUpdateInput, TariffBracketUncheckedUpdateInput>
  }

  /**
   * TariffBracket delete
   */
  export type TariffBracketDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
    /**
     * Filter which TariffBracket to delete.
     */
    where: TariffBracketWhereUniqueInput
  }

  /**
   * TariffBracket deleteMany
   */
  export type TariffBracketDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TariffBrackets to delete
     */
    where?: TariffBracketWhereInput
  }

  /**
   * TariffBracket without action
   */
  export type TariffBracketDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TariffBracket
     */
    select?: TariffBracketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TariffBracketInclude<ExtArgs> | null
  }


  /**
   * Model ElectricityBill
   */

  export type AggregateElectricityBill = {
    _count: ElectricityBillCountAggregateOutputType | null
    _avg: ElectricityBillAvgAggregateOutputType | null
    _sum: ElectricityBillSumAggregateOutputType | null
    _min: ElectricityBillMinAggregateOutputType | null
    _max: ElectricityBillMaxAggregateOutputType | null
  }

  export type ElectricityBillAvgAggregateOutputType = {
    contractedPowerKva: number | null
    billingPeriodMonths: number | null
    totalKwh: number | null
    solarDeductionKwh: number | null
    netKwh: number | null
    energyCostTnd: number | null
    fixedPowerFeeTnd: number | null
    vatTnd: number | null
    municipalTaxTnd: number | null
    energyTransitionTaxTnd: number | null
    rttTaxTnd: number | null
    totalTtcTnd: number | null
  }

  export type ElectricityBillSumAggregateOutputType = {
    contractedPowerKva: number | null
    billingPeriodMonths: number | null
    totalKwh: number | null
    solarDeductionKwh: number | null
    netKwh: number | null
    energyCostTnd: number | null
    fixedPowerFeeTnd: number | null
    vatTnd: number | null
    municipalTaxTnd: number | null
    energyTransitionTaxTnd: number | null
    rttTaxTnd: number | null
    totalTtcTnd: number | null
  }

  export type ElectricityBillMinAggregateOutputType = {
    id: string | null
    customerType: string | null
    contractedPowerKva: number | null
    billingPeriodMonths: number | null
    startPeriod: Date | null
    endPeriod: Date | null
    totalKwh: number | null
    solarDeductionKwh: number | null
    netKwh: number | null
    energyCostTnd: number | null
    fixedPowerFeeTnd: number | null
    vatTnd: number | null
    municipalTaxTnd: number | null
    energyTransitionTaxTnd: number | null
    rttTaxTnd: number | null
    totalTtcTnd: number | null
    isSimulated: boolean | null
    createdAt: Date | null
  }

  export type ElectricityBillMaxAggregateOutputType = {
    id: string | null
    customerType: string | null
    contractedPowerKva: number | null
    billingPeriodMonths: number | null
    startPeriod: Date | null
    endPeriod: Date | null
    totalKwh: number | null
    solarDeductionKwh: number | null
    netKwh: number | null
    energyCostTnd: number | null
    fixedPowerFeeTnd: number | null
    vatTnd: number | null
    municipalTaxTnd: number | null
    energyTransitionTaxTnd: number | null
    rttTaxTnd: number | null
    totalTtcTnd: number | null
    isSimulated: boolean | null
    createdAt: Date | null
  }

  export type ElectricityBillCountAggregateOutputType = {
    id: number
    customerType: number
    contractedPowerKva: number
    billingPeriodMonths: number
    startPeriod: number
    endPeriod: number
    totalKwh: number
    solarDeductionKwh: number
    netKwh: number
    energyCostTnd: number
    fixedPowerFeeTnd: number
    vatTnd: number
    municipalTaxTnd: number
    energyTransitionTaxTnd: number
    rttTaxTnd: number
    totalTtcTnd: number
    isSimulated: number
    createdAt: number
    _all: number
  }


  export type ElectricityBillAvgAggregateInputType = {
    contractedPowerKva?: true
    billingPeriodMonths?: true
    totalKwh?: true
    solarDeductionKwh?: true
    netKwh?: true
    energyCostTnd?: true
    fixedPowerFeeTnd?: true
    vatTnd?: true
    municipalTaxTnd?: true
    energyTransitionTaxTnd?: true
    rttTaxTnd?: true
    totalTtcTnd?: true
  }

  export type ElectricityBillSumAggregateInputType = {
    contractedPowerKva?: true
    billingPeriodMonths?: true
    totalKwh?: true
    solarDeductionKwh?: true
    netKwh?: true
    energyCostTnd?: true
    fixedPowerFeeTnd?: true
    vatTnd?: true
    municipalTaxTnd?: true
    energyTransitionTaxTnd?: true
    rttTaxTnd?: true
    totalTtcTnd?: true
  }

  export type ElectricityBillMinAggregateInputType = {
    id?: true
    customerType?: true
    contractedPowerKva?: true
    billingPeriodMonths?: true
    startPeriod?: true
    endPeriod?: true
    totalKwh?: true
    solarDeductionKwh?: true
    netKwh?: true
    energyCostTnd?: true
    fixedPowerFeeTnd?: true
    vatTnd?: true
    municipalTaxTnd?: true
    energyTransitionTaxTnd?: true
    rttTaxTnd?: true
    totalTtcTnd?: true
    isSimulated?: true
    createdAt?: true
  }

  export type ElectricityBillMaxAggregateInputType = {
    id?: true
    customerType?: true
    contractedPowerKva?: true
    billingPeriodMonths?: true
    startPeriod?: true
    endPeriod?: true
    totalKwh?: true
    solarDeductionKwh?: true
    netKwh?: true
    energyCostTnd?: true
    fixedPowerFeeTnd?: true
    vatTnd?: true
    municipalTaxTnd?: true
    energyTransitionTaxTnd?: true
    rttTaxTnd?: true
    totalTtcTnd?: true
    isSimulated?: true
    createdAt?: true
  }

  export type ElectricityBillCountAggregateInputType = {
    id?: true
    customerType?: true
    contractedPowerKva?: true
    billingPeriodMonths?: true
    startPeriod?: true
    endPeriod?: true
    totalKwh?: true
    solarDeductionKwh?: true
    netKwh?: true
    energyCostTnd?: true
    fixedPowerFeeTnd?: true
    vatTnd?: true
    municipalTaxTnd?: true
    energyTransitionTaxTnd?: true
    rttTaxTnd?: true
    totalTtcTnd?: true
    isSimulated?: true
    createdAt?: true
    _all?: true
  }

  export type ElectricityBillAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ElectricityBill to aggregate.
     */
    where?: ElectricityBillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ElectricityBills to fetch.
     */
    orderBy?: ElectricityBillOrderByWithRelationInput | ElectricityBillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ElectricityBillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ElectricityBills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ElectricityBills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ElectricityBills
    **/
    _count?: true | ElectricityBillCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ElectricityBillAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ElectricityBillSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ElectricityBillMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ElectricityBillMaxAggregateInputType
  }

  export type GetElectricityBillAggregateType<T extends ElectricityBillAggregateArgs> = {
        [P in keyof T & keyof AggregateElectricityBill]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateElectricityBill[P]>
      : GetScalarType<T[P], AggregateElectricityBill[P]>
  }




  export type ElectricityBillGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ElectricityBillWhereInput
    orderBy?: ElectricityBillOrderByWithAggregationInput | ElectricityBillOrderByWithAggregationInput[]
    by: ElectricityBillScalarFieldEnum[] | ElectricityBillScalarFieldEnum
    having?: ElectricityBillScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ElectricityBillCountAggregateInputType | true
    _avg?: ElectricityBillAvgAggregateInputType
    _sum?: ElectricityBillSumAggregateInputType
    _min?: ElectricityBillMinAggregateInputType
    _max?: ElectricityBillMaxAggregateInputType
  }

  export type ElectricityBillGroupByOutputType = {
    id: string
    customerType: string
    contractedPowerKva: number
    billingPeriodMonths: number
    startPeriod: Date
    endPeriod: Date
    totalKwh: number
    solarDeductionKwh: number
    netKwh: number
    energyCostTnd: number
    fixedPowerFeeTnd: number
    vatTnd: number
    municipalTaxTnd: number
    energyTransitionTaxTnd: number
    rttTaxTnd: number
    totalTtcTnd: number
    isSimulated: boolean
    createdAt: Date
    _count: ElectricityBillCountAggregateOutputType | null
    _avg: ElectricityBillAvgAggregateOutputType | null
    _sum: ElectricityBillSumAggregateOutputType | null
    _min: ElectricityBillMinAggregateOutputType | null
    _max: ElectricityBillMaxAggregateOutputType | null
  }

  type GetElectricityBillGroupByPayload<T extends ElectricityBillGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ElectricityBillGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ElectricityBillGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ElectricityBillGroupByOutputType[P]>
            : GetScalarType<T[P], ElectricityBillGroupByOutputType[P]>
        }
      >
    >


  export type ElectricityBillSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerType?: boolean
    contractedPowerKva?: boolean
    billingPeriodMonths?: boolean
    startPeriod?: boolean
    endPeriod?: boolean
    totalKwh?: boolean
    solarDeductionKwh?: boolean
    netKwh?: boolean
    energyCostTnd?: boolean
    fixedPowerFeeTnd?: boolean
    vatTnd?: boolean
    municipalTaxTnd?: boolean
    energyTransitionTaxTnd?: boolean
    rttTaxTnd?: boolean
    totalTtcTnd?: boolean
    isSimulated?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["electricityBill"]>

  export type ElectricityBillSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerType?: boolean
    contractedPowerKva?: boolean
    billingPeriodMonths?: boolean
    startPeriod?: boolean
    endPeriod?: boolean
    totalKwh?: boolean
    solarDeductionKwh?: boolean
    netKwh?: boolean
    energyCostTnd?: boolean
    fixedPowerFeeTnd?: boolean
    vatTnd?: boolean
    municipalTaxTnd?: boolean
    energyTransitionTaxTnd?: boolean
    rttTaxTnd?: boolean
    totalTtcTnd?: boolean
    isSimulated?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["electricityBill"]>

  export type ElectricityBillSelectScalar = {
    id?: boolean
    customerType?: boolean
    contractedPowerKva?: boolean
    billingPeriodMonths?: boolean
    startPeriod?: boolean
    endPeriod?: boolean
    totalKwh?: boolean
    solarDeductionKwh?: boolean
    netKwh?: boolean
    energyCostTnd?: boolean
    fixedPowerFeeTnd?: boolean
    vatTnd?: boolean
    municipalTaxTnd?: boolean
    energyTransitionTaxTnd?: boolean
    rttTaxTnd?: boolean
    totalTtcTnd?: boolean
    isSimulated?: boolean
    createdAt?: boolean
  }


  export type $ElectricityBillPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ElectricityBill"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      customerType: string
      contractedPowerKva: number
      billingPeriodMonths: number
      startPeriod: Date
      endPeriod: Date
      totalKwh: number
      solarDeductionKwh: number
      netKwh: number
      energyCostTnd: number
      fixedPowerFeeTnd: number
      vatTnd: number
      municipalTaxTnd: number
      energyTransitionTaxTnd: number
      rttTaxTnd: number
      totalTtcTnd: number
      isSimulated: boolean
      createdAt: Date
    }, ExtArgs["result"]["electricityBill"]>
    composites: {}
  }

  type ElectricityBillGetPayload<S extends boolean | null | undefined | ElectricityBillDefaultArgs> = $Result.GetResult<Prisma.$ElectricityBillPayload, S>

  type ElectricityBillCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ElectricityBillFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ElectricityBillCountAggregateInputType | true
    }

  export interface ElectricityBillDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ElectricityBill'], meta: { name: 'ElectricityBill' } }
    /**
     * Find zero or one ElectricityBill that matches the filter.
     * @param {ElectricityBillFindUniqueArgs} args - Arguments to find a ElectricityBill
     * @example
     * // Get one ElectricityBill
     * const electricityBill = await prisma.electricityBill.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ElectricityBillFindUniqueArgs>(args: SelectSubset<T, ElectricityBillFindUniqueArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ElectricityBill that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ElectricityBillFindUniqueOrThrowArgs} args - Arguments to find a ElectricityBill
     * @example
     * // Get one ElectricityBill
     * const electricityBill = await prisma.electricityBill.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ElectricityBillFindUniqueOrThrowArgs>(args: SelectSubset<T, ElectricityBillFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ElectricityBill that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillFindFirstArgs} args - Arguments to find a ElectricityBill
     * @example
     * // Get one ElectricityBill
     * const electricityBill = await prisma.electricityBill.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ElectricityBillFindFirstArgs>(args?: SelectSubset<T, ElectricityBillFindFirstArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ElectricityBill that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillFindFirstOrThrowArgs} args - Arguments to find a ElectricityBill
     * @example
     * // Get one ElectricityBill
     * const electricityBill = await prisma.electricityBill.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ElectricityBillFindFirstOrThrowArgs>(args?: SelectSubset<T, ElectricityBillFindFirstOrThrowArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ElectricityBills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ElectricityBills
     * const electricityBills = await prisma.electricityBill.findMany()
     * 
     * // Get first 10 ElectricityBills
     * const electricityBills = await prisma.electricityBill.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const electricityBillWithIdOnly = await prisma.electricityBill.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ElectricityBillFindManyArgs>(args?: SelectSubset<T, ElectricityBillFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ElectricityBill.
     * @param {ElectricityBillCreateArgs} args - Arguments to create a ElectricityBill.
     * @example
     * // Create one ElectricityBill
     * const ElectricityBill = await prisma.electricityBill.create({
     *   data: {
     *     // ... data to create a ElectricityBill
     *   }
     * })
     * 
     */
    create<T extends ElectricityBillCreateArgs>(args: SelectSubset<T, ElectricityBillCreateArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ElectricityBills.
     * @param {ElectricityBillCreateManyArgs} args - Arguments to create many ElectricityBills.
     * @example
     * // Create many ElectricityBills
     * const electricityBill = await prisma.electricityBill.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ElectricityBillCreateManyArgs>(args?: SelectSubset<T, ElectricityBillCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ElectricityBills and returns the data saved in the database.
     * @param {ElectricityBillCreateManyAndReturnArgs} args - Arguments to create many ElectricityBills.
     * @example
     * // Create many ElectricityBills
     * const electricityBill = await prisma.electricityBill.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ElectricityBills and only return the `id`
     * const electricityBillWithIdOnly = await prisma.electricityBill.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ElectricityBillCreateManyAndReturnArgs>(args?: SelectSubset<T, ElectricityBillCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ElectricityBill.
     * @param {ElectricityBillDeleteArgs} args - Arguments to delete one ElectricityBill.
     * @example
     * // Delete one ElectricityBill
     * const ElectricityBill = await prisma.electricityBill.delete({
     *   where: {
     *     // ... filter to delete one ElectricityBill
     *   }
     * })
     * 
     */
    delete<T extends ElectricityBillDeleteArgs>(args: SelectSubset<T, ElectricityBillDeleteArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ElectricityBill.
     * @param {ElectricityBillUpdateArgs} args - Arguments to update one ElectricityBill.
     * @example
     * // Update one ElectricityBill
     * const electricityBill = await prisma.electricityBill.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ElectricityBillUpdateArgs>(args: SelectSubset<T, ElectricityBillUpdateArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ElectricityBills.
     * @param {ElectricityBillDeleteManyArgs} args - Arguments to filter ElectricityBills to delete.
     * @example
     * // Delete a few ElectricityBills
     * const { count } = await prisma.electricityBill.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ElectricityBillDeleteManyArgs>(args?: SelectSubset<T, ElectricityBillDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ElectricityBills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ElectricityBills
     * const electricityBill = await prisma.electricityBill.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ElectricityBillUpdateManyArgs>(args: SelectSubset<T, ElectricityBillUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ElectricityBill.
     * @param {ElectricityBillUpsertArgs} args - Arguments to update or create a ElectricityBill.
     * @example
     * // Update or create a ElectricityBill
     * const electricityBill = await prisma.electricityBill.upsert({
     *   create: {
     *     // ... data to create a ElectricityBill
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ElectricityBill we want to update
     *   }
     * })
     */
    upsert<T extends ElectricityBillUpsertArgs>(args: SelectSubset<T, ElectricityBillUpsertArgs<ExtArgs>>): Prisma__ElectricityBillClient<$Result.GetResult<Prisma.$ElectricityBillPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ElectricityBills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillCountArgs} args - Arguments to filter ElectricityBills to count.
     * @example
     * // Count the number of ElectricityBills
     * const count = await prisma.electricityBill.count({
     *   where: {
     *     // ... the filter for the ElectricityBills we want to count
     *   }
     * })
    **/
    count<T extends ElectricityBillCountArgs>(
      args?: Subset<T, ElectricityBillCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ElectricityBillCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ElectricityBill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ElectricityBillAggregateArgs>(args: Subset<T, ElectricityBillAggregateArgs>): Prisma.PrismaPromise<GetElectricityBillAggregateType<T>>

    /**
     * Group by ElectricityBill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectricityBillGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ElectricityBillGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ElectricityBillGroupByArgs['orderBy'] }
        : { orderBy?: ElectricityBillGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ElectricityBillGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetElectricityBillGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ElectricityBill model
   */
  readonly fields: ElectricityBillFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ElectricityBill.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ElectricityBillClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ElectricityBill model
   */ 
  interface ElectricityBillFieldRefs {
    readonly id: FieldRef<"ElectricityBill", 'String'>
    readonly customerType: FieldRef<"ElectricityBill", 'String'>
    readonly contractedPowerKva: FieldRef<"ElectricityBill", 'Float'>
    readonly billingPeriodMonths: FieldRef<"ElectricityBill", 'Int'>
    readonly startPeriod: FieldRef<"ElectricityBill", 'DateTime'>
    readonly endPeriod: FieldRef<"ElectricityBill", 'DateTime'>
    readonly totalKwh: FieldRef<"ElectricityBill", 'Float'>
    readonly solarDeductionKwh: FieldRef<"ElectricityBill", 'Float'>
    readonly netKwh: FieldRef<"ElectricityBill", 'Float'>
    readonly energyCostTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly fixedPowerFeeTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly vatTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly municipalTaxTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly energyTransitionTaxTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly rttTaxTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly totalTtcTnd: FieldRef<"ElectricityBill", 'Float'>
    readonly isSimulated: FieldRef<"ElectricityBill", 'Boolean'>
    readonly createdAt: FieldRef<"ElectricityBill", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ElectricityBill findUnique
   */
  export type ElectricityBillFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * Filter, which ElectricityBill to fetch.
     */
    where: ElectricityBillWhereUniqueInput
  }

  /**
   * ElectricityBill findUniqueOrThrow
   */
  export type ElectricityBillFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * Filter, which ElectricityBill to fetch.
     */
    where: ElectricityBillWhereUniqueInput
  }

  /**
   * ElectricityBill findFirst
   */
  export type ElectricityBillFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * Filter, which ElectricityBill to fetch.
     */
    where?: ElectricityBillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ElectricityBills to fetch.
     */
    orderBy?: ElectricityBillOrderByWithRelationInput | ElectricityBillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ElectricityBills.
     */
    cursor?: ElectricityBillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ElectricityBills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ElectricityBills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ElectricityBills.
     */
    distinct?: ElectricityBillScalarFieldEnum | ElectricityBillScalarFieldEnum[]
  }

  /**
   * ElectricityBill findFirstOrThrow
   */
  export type ElectricityBillFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * Filter, which ElectricityBill to fetch.
     */
    where?: ElectricityBillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ElectricityBills to fetch.
     */
    orderBy?: ElectricityBillOrderByWithRelationInput | ElectricityBillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ElectricityBills.
     */
    cursor?: ElectricityBillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ElectricityBills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ElectricityBills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ElectricityBills.
     */
    distinct?: ElectricityBillScalarFieldEnum | ElectricityBillScalarFieldEnum[]
  }

  /**
   * ElectricityBill findMany
   */
  export type ElectricityBillFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * Filter, which ElectricityBills to fetch.
     */
    where?: ElectricityBillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ElectricityBills to fetch.
     */
    orderBy?: ElectricityBillOrderByWithRelationInput | ElectricityBillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ElectricityBills.
     */
    cursor?: ElectricityBillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ElectricityBills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ElectricityBills.
     */
    skip?: number
    distinct?: ElectricityBillScalarFieldEnum | ElectricityBillScalarFieldEnum[]
  }

  /**
   * ElectricityBill create
   */
  export type ElectricityBillCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * The data needed to create a ElectricityBill.
     */
    data: XOR<ElectricityBillCreateInput, ElectricityBillUncheckedCreateInput>
  }

  /**
   * ElectricityBill createMany
   */
  export type ElectricityBillCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ElectricityBills.
     */
    data: ElectricityBillCreateManyInput | ElectricityBillCreateManyInput[]
  }

  /**
   * ElectricityBill createManyAndReturn
   */
  export type ElectricityBillCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ElectricityBills.
     */
    data: ElectricityBillCreateManyInput | ElectricityBillCreateManyInput[]
  }

  /**
   * ElectricityBill update
   */
  export type ElectricityBillUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * The data needed to update a ElectricityBill.
     */
    data: XOR<ElectricityBillUpdateInput, ElectricityBillUncheckedUpdateInput>
    /**
     * Choose, which ElectricityBill to update.
     */
    where: ElectricityBillWhereUniqueInput
  }

  /**
   * ElectricityBill updateMany
   */
  export type ElectricityBillUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ElectricityBills.
     */
    data: XOR<ElectricityBillUpdateManyMutationInput, ElectricityBillUncheckedUpdateManyInput>
    /**
     * Filter which ElectricityBills to update
     */
    where?: ElectricityBillWhereInput
  }

  /**
   * ElectricityBill upsert
   */
  export type ElectricityBillUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * The filter to search for the ElectricityBill to update in case it exists.
     */
    where: ElectricityBillWhereUniqueInput
    /**
     * In case the ElectricityBill found by the `where` argument doesn't exist, create a new ElectricityBill with this data.
     */
    create: XOR<ElectricityBillCreateInput, ElectricityBillUncheckedCreateInput>
    /**
     * In case the ElectricityBill was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ElectricityBillUpdateInput, ElectricityBillUncheckedUpdateInput>
  }

  /**
   * ElectricityBill delete
   */
  export type ElectricityBillDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
    /**
     * Filter which ElectricityBill to delete.
     */
    where: ElectricityBillWhereUniqueInput
  }

  /**
   * ElectricityBill deleteMany
   */
  export type ElectricityBillDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ElectricityBills to delete
     */
    where?: ElectricityBillWhereInput
  }

  /**
   * ElectricityBill without action
   */
  export type ElectricityBillDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectricityBill
     */
    select?: ElectricityBillSelect<ExtArgs> | null
  }


  /**
   * Model MonthlyReport
   */

  export type AggregateMonthlyReport = {
    _count: MonthlyReportCountAggregateOutputType | null
    _avg: MonthlyReportAvgAggregateOutputType | null
    _sum: MonthlyReportSumAggregateOutputType | null
    _min: MonthlyReportMinAggregateOutputType | null
    _max: MonthlyReportMaxAggregateOutputType | null
  }

  export type MonthlyReportAvgAggregateOutputType = {
    month: number | null
    year: number | null
    totalSolarKwh: number | null
    totalConsumptionKwh: number | null
    selfConsumedKwh: number | null
    exportedKwh: number | null
    importedKwh: number | null
    estimatedBillTnd: number | null
    savingsTnd: number | null
    co2AvoidedKg: number | null
    peakDemandKw: number | null
  }

  export type MonthlyReportSumAggregateOutputType = {
    month: number | null
    year: number | null
    totalSolarKwh: number | null
    totalConsumptionKwh: number | null
    selfConsumedKwh: number | null
    exportedKwh: number | null
    importedKwh: number | null
    estimatedBillTnd: number | null
    savingsTnd: number | null
    co2AvoidedKg: number | null
    peakDemandKw: number | null
  }

  export type MonthlyReportMinAggregateOutputType = {
    id: string | null
    month: number | null
    year: number | null
    totalSolarKwh: number | null
    totalConsumptionKwh: number | null
    selfConsumedKwh: number | null
    exportedKwh: number | null
    importedKwh: number | null
    estimatedBillTnd: number | null
    savingsTnd: number | null
    co2AvoidedKg: number | null
    peakDemandKw: number | null
    createdAt: Date | null
  }

  export type MonthlyReportMaxAggregateOutputType = {
    id: string | null
    month: number | null
    year: number | null
    totalSolarKwh: number | null
    totalConsumptionKwh: number | null
    selfConsumedKwh: number | null
    exportedKwh: number | null
    importedKwh: number | null
    estimatedBillTnd: number | null
    savingsTnd: number | null
    co2AvoidedKg: number | null
    peakDemandKw: number | null
    createdAt: Date | null
  }

  export type MonthlyReportCountAggregateOutputType = {
    id: number
    month: number
    year: number
    totalSolarKwh: number
    totalConsumptionKwh: number
    selfConsumedKwh: number
    exportedKwh: number
    importedKwh: number
    estimatedBillTnd: number
    savingsTnd: number
    co2AvoidedKg: number
    peakDemandKw: number
    createdAt: number
    _all: number
  }


  export type MonthlyReportAvgAggregateInputType = {
    month?: true
    year?: true
    totalSolarKwh?: true
    totalConsumptionKwh?: true
    selfConsumedKwh?: true
    exportedKwh?: true
    importedKwh?: true
    estimatedBillTnd?: true
    savingsTnd?: true
    co2AvoidedKg?: true
    peakDemandKw?: true
  }

  export type MonthlyReportSumAggregateInputType = {
    month?: true
    year?: true
    totalSolarKwh?: true
    totalConsumptionKwh?: true
    selfConsumedKwh?: true
    exportedKwh?: true
    importedKwh?: true
    estimatedBillTnd?: true
    savingsTnd?: true
    co2AvoidedKg?: true
    peakDemandKw?: true
  }

  export type MonthlyReportMinAggregateInputType = {
    id?: true
    month?: true
    year?: true
    totalSolarKwh?: true
    totalConsumptionKwh?: true
    selfConsumedKwh?: true
    exportedKwh?: true
    importedKwh?: true
    estimatedBillTnd?: true
    savingsTnd?: true
    co2AvoidedKg?: true
    peakDemandKw?: true
    createdAt?: true
  }

  export type MonthlyReportMaxAggregateInputType = {
    id?: true
    month?: true
    year?: true
    totalSolarKwh?: true
    totalConsumptionKwh?: true
    selfConsumedKwh?: true
    exportedKwh?: true
    importedKwh?: true
    estimatedBillTnd?: true
    savingsTnd?: true
    co2AvoidedKg?: true
    peakDemandKw?: true
    createdAt?: true
  }

  export type MonthlyReportCountAggregateInputType = {
    id?: true
    month?: true
    year?: true
    totalSolarKwh?: true
    totalConsumptionKwh?: true
    selfConsumedKwh?: true
    exportedKwh?: true
    importedKwh?: true
    estimatedBillTnd?: true
    savingsTnd?: true
    co2AvoidedKg?: true
    peakDemandKw?: true
    createdAt?: true
    _all?: true
  }

  export type MonthlyReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MonthlyReport to aggregate.
     */
    where?: MonthlyReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyReports to fetch.
     */
    orderBy?: MonthlyReportOrderByWithRelationInput | MonthlyReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MonthlyReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MonthlyReports
    **/
    _count?: true | MonthlyReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MonthlyReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MonthlyReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MonthlyReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MonthlyReportMaxAggregateInputType
  }

  export type GetMonthlyReportAggregateType<T extends MonthlyReportAggregateArgs> = {
        [P in keyof T & keyof AggregateMonthlyReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMonthlyReport[P]>
      : GetScalarType<T[P], AggregateMonthlyReport[P]>
  }




  export type MonthlyReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MonthlyReportWhereInput
    orderBy?: MonthlyReportOrderByWithAggregationInput | MonthlyReportOrderByWithAggregationInput[]
    by: MonthlyReportScalarFieldEnum[] | MonthlyReportScalarFieldEnum
    having?: MonthlyReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MonthlyReportCountAggregateInputType | true
    _avg?: MonthlyReportAvgAggregateInputType
    _sum?: MonthlyReportSumAggregateInputType
    _min?: MonthlyReportMinAggregateInputType
    _max?: MonthlyReportMaxAggregateInputType
  }

  export type MonthlyReportGroupByOutputType = {
    id: string
    month: number
    year: number
    totalSolarKwh: number
    totalConsumptionKwh: number
    selfConsumedKwh: number
    exportedKwh: number
    importedKwh: number
    estimatedBillTnd: number
    savingsTnd: number
    co2AvoidedKg: number
    peakDemandKw: number
    createdAt: Date
    _count: MonthlyReportCountAggregateOutputType | null
    _avg: MonthlyReportAvgAggregateOutputType | null
    _sum: MonthlyReportSumAggregateOutputType | null
    _min: MonthlyReportMinAggregateOutputType | null
    _max: MonthlyReportMaxAggregateOutputType | null
  }

  type GetMonthlyReportGroupByPayload<T extends MonthlyReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MonthlyReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MonthlyReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MonthlyReportGroupByOutputType[P]>
            : GetScalarType<T[P], MonthlyReportGroupByOutputType[P]>
        }
      >
    >


  export type MonthlyReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    month?: boolean
    year?: boolean
    totalSolarKwh?: boolean
    totalConsumptionKwh?: boolean
    selfConsumedKwh?: boolean
    exportedKwh?: boolean
    importedKwh?: boolean
    estimatedBillTnd?: boolean
    savingsTnd?: boolean
    co2AvoidedKg?: boolean
    peakDemandKw?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["monthlyReport"]>

  export type MonthlyReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    month?: boolean
    year?: boolean
    totalSolarKwh?: boolean
    totalConsumptionKwh?: boolean
    selfConsumedKwh?: boolean
    exportedKwh?: boolean
    importedKwh?: boolean
    estimatedBillTnd?: boolean
    savingsTnd?: boolean
    co2AvoidedKg?: boolean
    peakDemandKw?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["monthlyReport"]>

  export type MonthlyReportSelectScalar = {
    id?: boolean
    month?: boolean
    year?: boolean
    totalSolarKwh?: boolean
    totalConsumptionKwh?: boolean
    selfConsumedKwh?: boolean
    exportedKwh?: boolean
    importedKwh?: boolean
    estimatedBillTnd?: boolean
    savingsTnd?: boolean
    co2AvoidedKg?: boolean
    peakDemandKw?: boolean
    createdAt?: boolean
  }


  export type $MonthlyReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MonthlyReport"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      month: number
      year: number
      totalSolarKwh: number
      totalConsumptionKwh: number
      selfConsumedKwh: number
      exportedKwh: number
      importedKwh: number
      estimatedBillTnd: number
      savingsTnd: number
      co2AvoidedKg: number
      peakDemandKw: number
      createdAt: Date
    }, ExtArgs["result"]["monthlyReport"]>
    composites: {}
  }

  type MonthlyReportGetPayload<S extends boolean | null | undefined | MonthlyReportDefaultArgs> = $Result.GetResult<Prisma.$MonthlyReportPayload, S>

  type MonthlyReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MonthlyReportFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MonthlyReportCountAggregateInputType | true
    }

  export interface MonthlyReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MonthlyReport'], meta: { name: 'MonthlyReport' } }
    /**
     * Find zero or one MonthlyReport that matches the filter.
     * @param {MonthlyReportFindUniqueArgs} args - Arguments to find a MonthlyReport
     * @example
     * // Get one MonthlyReport
     * const monthlyReport = await prisma.monthlyReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MonthlyReportFindUniqueArgs>(args: SelectSubset<T, MonthlyReportFindUniqueArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one MonthlyReport that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MonthlyReportFindUniqueOrThrowArgs} args - Arguments to find a MonthlyReport
     * @example
     * // Get one MonthlyReport
     * const monthlyReport = await prisma.monthlyReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MonthlyReportFindUniqueOrThrowArgs>(args: SelectSubset<T, MonthlyReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first MonthlyReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportFindFirstArgs} args - Arguments to find a MonthlyReport
     * @example
     * // Get one MonthlyReport
     * const monthlyReport = await prisma.monthlyReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MonthlyReportFindFirstArgs>(args?: SelectSubset<T, MonthlyReportFindFirstArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first MonthlyReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportFindFirstOrThrowArgs} args - Arguments to find a MonthlyReport
     * @example
     * // Get one MonthlyReport
     * const monthlyReport = await prisma.monthlyReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MonthlyReportFindFirstOrThrowArgs>(args?: SelectSubset<T, MonthlyReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more MonthlyReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MonthlyReports
     * const monthlyReports = await prisma.monthlyReport.findMany()
     * 
     * // Get first 10 MonthlyReports
     * const monthlyReports = await prisma.monthlyReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const monthlyReportWithIdOnly = await prisma.monthlyReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MonthlyReportFindManyArgs>(args?: SelectSubset<T, MonthlyReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a MonthlyReport.
     * @param {MonthlyReportCreateArgs} args - Arguments to create a MonthlyReport.
     * @example
     * // Create one MonthlyReport
     * const MonthlyReport = await prisma.monthlyReport.create({
     *   data: {
     *     // ... data to create a MonthlyReport
     *   }
     * })
     * 
     */
    create<T extends MonthlyReportCreateArgs>(args: SelectSubset<T, MonthlyReportCreateArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many MonthlyReports.
     * @param {MonthlyReportCreateManyArgs} args - Arguments to create many MonthlyReports.
     * @example
     * // Create many MonthlyReports
     * const monthlyReport = await prisma.monthlyReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MonthlyReportCreateManyArgs>(args?: SelectSubset<T, MonthlyReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MonthlyReports and returns the data saved in the database.
     * @param {MonthlyReportCreateManyAndReturnArgs} args - Arguments to create many MonthlyReports.
     * @example
     * // Create many MonthlyReports
     * const monthlyReport = await prisma.monthlyReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MonthlyReports and only return the `id`
     * const monthlyReportWithIdOnly = await prisma.monthlyReport.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MonthlyReportCreateManyAndReturnArgs>(args?: SelectSubset<T, MonthlyReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a MonthlyReport.
     * @param {MonthlyReportDeleteArgs} args - Arguments to delete one MonthlyReport.
     * @example
     * // Delete one MonthlyReport
     * const MonthlyReport = await prisma.monthlyReport.delete({
     *   where: {
     *     // ... filter to delete one MonthlyReport
     *   }
     * })
     * 
     */
    delete<T extends MonthlyReportDeleteArgs>(args: SelectSubset<T, MonthlyReportDeleteArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one MonthlyReport.
     * @param {MonthlyReportUpdateArgs} args - Arguments to update one MonthlyReport.
     * @example
     * // Update one MonthlyReport
     * const monthlyReport = await prisma.monthlyReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MonthlyReportUpdateArgs>(args: SelectSubset<T, MonthlyReportUpdateArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more MonthlyReports.
     * @param {MonthlyReportDeleteManyArgs} args - Arguments to filter MonthlyReports to delete.
     * @example
     * // Delete a few MonthlyReports
     * const { count } = await prisma.monthlyReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MonthlyReportDeleteManyArgs>(args?: SelectSubset<T, MonthlyReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MonthlyReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MonthlyReports
     * const monthlyReport = await prisma.monthlyReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MonthlyReportUpdateManyArgs>(args: SelectSubset<T, MonthlyReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one MonthlyReport.
     * @param {MonthlyReportUpsertArgs} args - Arguments to update or create a MonthlyReport.
     * @example
     * // Update or create a MonthlyReport
     * const monthlyReport = await prisma.monthlyReport.upsert({
     *   create: {
     *     // ... data to create a MonthlyReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MonthlyReport we want to update
     *   }
     * })
     */
    upsert<T extends MonthlyReportUpsertArgs>(args: SelectSubset<T, MonthlyReportUpsertArgs<ExtArgs>>): Prisma__MonthlyReportClient<$Result.GetResult<Prisma.$MonthlyReportPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of MonthlyReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportCountArgs} args - Arguments to filter MonthlyReports to count.
     * @example
     * // Count the number of MonthlyReports
     * const count = await prisma.monthlyReport.count({
     *   where: {
     *     // ... the filter for the MonthlyReports we want to count
     *   }
     * })
    **/
    count<T extends MonthlyReportCountArgs>(
      args?: Subset<T, MonthlyReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MonthlyReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MonthlyReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MonthlyReportAggregateArgs>(args: Subset<T, MonthlyReportAggregateArgs>): Prisma.PrismaPromise<GetMonthlyReportAggregateType<T>>

    /**
     * Group by MonthlyReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MonthlyReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MonthlyReportGroupByArgs['orderBy'] }
        : { orderBy?: MonthlyReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MonthlyReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMonthlyReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MonthlyReport model
   */
  readonly fields: MonthlyReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MonthlyReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MonthlyReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MonthlyReport model
   */ 
  interface MonthlyReportFieldRefs {
    readonly id: FieldRef<"MonthlyReport", 'String'>
    readonly month: FieldRef<"MonthlyReport", 'Int'>
    readonly year: FieldRef<"MonthlyReport", 'Int'>
    readonly totalSolarKwh: FieldRef<"MonthlyReport", 'Float'>
    readonly totalConsumptionKwh: FieldRef<"MonthlyReport", 'Float'>
    readonly selfConsumedKwh: FieldRef<"MonthlyReport", 'Float'>
    readonly exportedKwh: FieldRef<"MonthlyReport", 'Float'>
    readonly importedKwh: FieldRef<"MonthlyReport", 'Float'>
    readonly estimatedBillTnd: FieldRef<"MonthlyReport", 'Float'>
    readonly savingsTnd: FieldRef<"MonthlyReport", 'Float'>
    readonly co2AvoidedKg: FieldRef<"MonthlyReport", 'Float'>
    readonly peakDemandKw: FieldRef<"MonthlyReport", 'Float'>
    readonly createdAt: FieldRef<"MonthlyReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MonthlyReport findUnique
   */
  export type MonthlyReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyReport to fetch.
     */
    where: MonthlyReportWhereUniqueInput
  }

  /**
   * MonthlyReport findUniqueOrThrow
   */
  export type MonthlyReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyReport to fetch.
     */
    where: MonthlyReportWhereUniqueInput
  }

  /**
   * MonthlyReport findFirst
   */
  export type MonthlyReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyReport to fetch.
     */
    where?: MonthlyReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyReports to fetch.
     */
    orderBy?: MonthlyReportOrderByWithRelationInput | MonthlyReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MonthlyReports.
     */
    cursor?: MonthlyReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MonthlyReports.
     */
    distinct?: MonthlyReportScalarFieldEnum | MonthlyReportScalarFieldEnum[]
  }

  /**
   * MonthlyReport findFirstOrThrow
   */
  export type MonthlyReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyReport to fetch.
     */
    where?: MonthlyReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyReports to fetch.
     */
    orderBy?: MonthlyReportOrderByWithRelationInput | MonthlyReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MonthlyReports.
     */
    cursor?: MonthlyReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MonthlyReports.
     */
    distinct?: MonthlyReportScalarFieldEnum | MonthlyReportScalarFieldEnum[]
  }

  /**
   * MonthlyReport findMany
   */
  export type MonthlyReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyReports to fetch.
     */
    where?: MonthlyReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyReports to fetch.
     */
    orderBy?: MonthlyReportOrderByWithRelationInput | MonthlyReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MonthlyReports.
     */
    cursor?: MonthlyReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyReports.
     */
    skip?: number
    distinct?: MonthlyReportScalarFieldEnum | MonthlyReportScalarFieldEnum[]
  }

  /**
   * MonthlyReport create
   */
  export type MonthlyReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * The data needed to create a MonthlyReport.
     */
    data: XOR<MonthlyReportCreateInput, MonthlyReportUncheckedCreateInput>
  }

  /**
   * MonthlyReport createMany
   */
  export type MonthlyReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MonthlyReports.
     */
    data: MonthlyReportCreateManyInput | MonthlyReportCreateManyInput[]
  }

  /**
   * MonthlyReport createManyAndReturn
   */
  export type MonthlyReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many MonthlyReports.
     */
    data: MonthlyReportCreateManyInput | MonthlyReportCreateManyInput[]
  }

  /**
   * MonthlyReport update
   */
  export type MonthlyReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * The data needed to update a MonthlyReport.
     */
    data: XOR<MonthlyReportUpdateInput, MonthlyReportUncheckedUpdateInput>
    /**
     * Choose, which MonthlyReport to update.
     */
    where: MonthlyReportWhereUniqueInput
  }

  /**
   * MonthlyReport updateMany
   */
  export type MonthlyReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MonthlyReports.
     */
    data: XOR<MonthlyReportUpdateManyMutationInput, MonthlyReportUncheckedUpdateManyInput>
    /**
     * Filter which MonthlyReports to update
     */
    where?: MonthlyReportWhereInput
  }

  /**
   * MonthlyReport upsert
   */
  export type MonthlyReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * The filter to search for the MonthlyReport to update in case it exists.
     */
    where: MonthlyReportWhereUniqueInput
    /**
     * In case the MonthlyReport found by the `where` argument doesn't exist, create a new MonthlyReport with this data.
     */
    create: XOR<MonthlyReportCreateInput, MonthlyReportUncheckedCreateInput>
    /**
     * In case the MonthlyReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MonthlyReportUpdateInput, MonthlyReportUncheckedUpdateInput>
  }

  /**
   * MonthlyReport delete
   */
  export type MonthlyReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
    /**
     * Filter which MonthlyReport to delete.
     */
    where: MonthlyReportWhereUniqueInput
  }

  /**
   * MonthlyReport deleteMany
   */
  export type MonthlyReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MonthlyReports to delete
     */
    where?: MonthlyReportWhereInput
  }

  /**
   * MonthlyReport without action
   */
  export type MonthlyReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyReport
     */
    select?: MonthlyReportSelect<ExtArgs> | null
  }


  /**
   * Model SystemSettings
   */

  export type AggregateSystemSettings = {
    _count: SystemSettingsCountAggregateOutputType | null
    _avg: SystemSettingsAvgAggregateOutputType | null
    _sum: SystemSettingsSumAggregateOutputType | null
    _min: SystemSettingsMinAggregateOutputType | null
    _max: SystemSettingsMaxAggregateOutputType | null
  }

  export type SystemSettingsAvgAggregateOutputType = {
    sellPriceTnd: number | null
    minBatteryReservePct: number | null
    forecastLatitude: number | null
    forecastLongitude: number | null
    panelAreaM2: number | null
    panelEfficiency: number | null
    exportThresholdKw: number | null
    co2FactorKgPerKwh: number | null
    simulationSpeed: number | null
    defaultSolarCapacity: number | null
  }

  export type SystemSettingsSumAggregateOutputType = {
    sellPriceTnd: number | null
    minBatteryReservePct: number | null
    forecastLatitude: number | null
    forecastLongitude: number | null
    panelAreaM2: number | null
    panelEfficiency: number | null
    exportThresholdKw: number | null
    co2FactorKgPerKwh: number | null
    simulationSpeed: number | null
    defaultSolarCapacity: number | null
  }

  export type SystemSettingsMinAggregateOutputType = {
    id: string | null
    platformName: string | null
    currency: string | null
    language: string | null
    timezone: string | null
    operatingMode: string | null
    autoSellEnabled: boolean | null
    sellPriceTnd: number | null
    minBatteryReservePct: number | null
    forecastLatitude: number | null
    forecastLongitude: number | null
    panelAreaM2: number | null
    panelEfficiency: number | null
    exportThresholdKw: number | null
    co2FactorKgPerKwh: number | null
    simulationSpeed: number | null
    defaultSolarCapacity: number | null
    updatedAt: Date | null
  }

  export type SystemSettingsMaxAggregateOutputType = {
    id: string | null
    platformName: string | null
    currency: string | null
    language: string | null
    timezone: string | null
    operatingMode: string | null
    autoSellEnabled: boolean | null
    sellPriceTnd: number | null
    minBatteryReservePct: number | null
    forecastLatitude: number | null
    forecastLongitude: number | null
    panelAreaM2: number | null
    panelEfficiency: number | null
    exportThresholdKw: number | null
    co2FactorKgPerKwh: number | null
    simulationSpeed: number | null
    defaultSolarCapacity: number | null
    updatedAt: Date | null
  }

  export type SystemSettingsCountAggregateOutputType = {
    id: number
    platformName: number
    currency: number
    language: number
    timezone: number
    operatingMode: number
    autoSellEnabled: number
    sellPriceTnd: number
    minBatteryReservePct: number
    forecastLatitude: number
    forecastLongitude: number
    panelAreaM2: number
    panelEfficiency: number
    exportThresholdKw: number
    co2FactorKgPerKwh: number
    simulationSpeed: number
    defaultSolarCapacity: number
    updatedAt: number
    _all: number
  }


  export type SystemSettingsAvgAggregateInputType = {
    sellPriceTnd?: true
    minBatteryReservePct?: true
    forecastLatitude?: true
    forecastLongitude?: true
    panelAreaM2?: true
    panelEfficiency?: true
    exportThresholdKw?: true
    co2FactorKgPerKwh?: true
    simulationSpeed?: true
    defaultSolarCapacity?: true
  }

  export type SystemSettingsSumAggregateInputType = {
    sellPriceTnd?: true
    minBatteryReservePct?: true
    forecastLatitude?: true
    forecastLongitude?: true
    panelAreaM2?: true
    panelEfficiency?: true
    exportThresholdKw?: true
    co2FactorKgPerKwh?: true
    simulationSpeed?: true
    defaultSolarCapacity?: true
  }

  export type SystemSettingsMinAggregateInputType = {
    id?: true
    platformName?: true
    currency?: true
    language?: true
    timezone?: true
    operatingMode?: true
    autoSellEnabled?: true
    sellPriceTnd?: true
    minBatteryReservePct?: true
    forecastLatitude?: true
    forecastLongitude?: true
    panelAreaM2?: true
    panelEfficiency?: true
    exportThresholdKw?: true
    co2FactorKgPerKwh?: true
    simulationSpeed?: true
    defaultSolarCapacity?: true
    updatedAt?: true
  }

  export type SystemSettingsMaxAggregateInputType = {
    id?: true
    platformName?: true
    currency?: true
    language?: true
    timezone?: true
    operatingMode?: true
    autoSellEnabled?: true
    sellPriceTnd?: true
    minBatteryReservePct?: true
    forecastLatitude?: true
    forecastLongitude?: true
    panelAreaM2?: true
    panelEfficiency?: true
    exportThresholdKw?: true
    co2FactorKgPerKwh?: true
    simulationSpeed?: true
    defaultSolarCapacity?: true
    updatedAt?: true
  }

  export type SystemSettingsCountAggregateInputType = {
    id?: true
    platformName?: true
    currency?: true
    language?: true
    timezone?: true
    operatingMode?: true
    autoSellEnabled?: true
    sellPriceTnd?: true
    minBatteryReservePct?: true
    forecastLatitude?: true
    forecastLongitude?: true
    panelAreaM2?: true
    panelEfficiency?: true
    exportThresholdKw?: true
    co2FactorKgPerKwh?: true
    simulationSpeed?: true
    defaultSolarCapacity?: true
    updatedAt?: true
    _all?: true
  }

  export type SystemSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemSettings to aggregate.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SystemSettings
    **/
    _count?: true | SystemSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SystemSettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SystemSettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SystemSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SystemSettingsMaxAggregateInputType
  }

  export type GetSystemSettingsAggregateType<T extends SystemSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateSystemSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSystemSettings[P]>
      : GetScalarType<T[P], AggregateSystemSettings[P]>
  }




  export type SystemSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SystemSettingsWhereInput
    orderBy?: SystemSettingsOrderByWithAggregationInput | SystemSettingsOrderByWithAggregationInput[]
    by: SystemSettingsScalarFieldEnum[] | SystemSettingsScalarFieldEnum
    having?: SystemSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SystemSettingsCountAggregateInputType | true
    _avg?: SystemSettingsAvgAggregateInputType
    _sum?: SystemSettingsSumAggregateInputType
    _min?: SystemSettingsMinAggregateInputType
    _max?: SystemSettingsMaxAggregateInputType
  }

  export type SystemSettingsGroupByOutputType = {
    id: string
    platformName: string
    currency: string
    language: string
    timezone: string
    operatingMode: string
    autoSellEnabled: boolean
    sellPriceTnd: number
    minBatteryReservePct: number
    forecastLatitude: number
    forecastLongitude: number
    panelAreaM2: number
    panelEfficiency: number
    exportThresholdKw: number
    co2FactorKgPerKwh: number
    simulationSpeed: number
    defaultSolarCapacity: number
    updatedAt: Date
    _count: SystemSettingsCountAggregateOutputType | null
    _avg: SystemSettingsAvgAggregateOutputType | null
    _sum: SystemSettingsSumAggregateOutputType | null
    _min: SystemSettingsMinAggregateOutputType | null
    _max: SystemSettingsMaxAggregateOutputType | null
  }

  type GetSystemSettingsGroupByPayload<T extends SystemSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SystemSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SystemSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SystemSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], SystemSettingsGroupByOutputType[P]>
        }
      >
    >


  export type SystemSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platformName?: boolean
    currency?: boolean
    language?: boolean
    timezone?: boolean
    operatingMode?: boolean
    autoSellEnabled?: boolean
    sellPriceTnd?: boolean
    minBatteryReservePct?: boolean
    forecastLatitude?: boolean
    forecastLongitude?: boolean
    panelAreaM2?: boolean
    panelEfficiency?: boolean
    exportThresholdKw?: boolean
    co2FactorKgPerKwh?: boolean
    simulationSpeed?: boolean
    defaultSolarCapacity?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemSettings"]>

  export type SystemSettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    platformName?: boolean
    currency?: boolean
    language?: boolean
    timezone?: boolean
    operatingMode?: boolean
    autoSellEnabled?: boolean
    sellPriceTnd?: boolean
    minBatteryReservePct?: boolean
    forecastLatitude?: boolean
    forecastLongitude?: boolean
    panelAreaM2?: boolean
    panelEfficiency?: boolean
    exportThresholdKw?: boolean
    co2FactorKgPerKwh?: boolean
    simulationSpeed?: boolean
    defaultSolarCapacity?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["systemSettings"]>

  export type SystemSettingsSelectScalar = {
    id?: boolean
    platformName?: boolean
    currency?: boolean
    language?: boolean
    timezone?: boolean
    operatingMode?: boolean
    autoSellEnabled?: boolean
    sellPriceTnd?: boolean
    minBatteryReservePct?: boolean
    forecastLatitude?: boolean
    forecastLongitude?: boolean
    panelAreaM2?: boolean
    panelEfficiency?: boolean
    exportThresholdKw?: boolean
    co2FactorKgPerKwh?: boolean
    simulationSpeed?: boolean
    defaultSolarCapacity?: boolean
    updatedAt?: boolean
  }


  export type $SystemSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SystemSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      platformName: string
      currency: string
      language: string
      timezone: string
      operatingMode: string
      autoSellEnabled: boolean
      sellPriceTnd: number
      minBatteryReservePct: number
      forecastLatitude: number
      forecastLongitude: number
      panelAreaM2: number
      panelEfficiency: number
      exportThresholdKw: number
      co2FactorKgPerKwh: number
      simulationSpeed: number
      defaultSolarCapacity: number
      updatedAt: Date
    }, ExtArgs["result"]["systemSettings"]>
    composites: {}
  }

  type SystemSettingsGetPayload<S extends boolean | null | undefined | SystemSettingsDefaultArgs> = $Result.GetResult<Prisma.$SystemSettingsPayload, S>

  type SystemSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SystemSettingsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SystemSettingsCountAggregateInputType | true
    }

  export interface SystemSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SystemSettings'], meta: { name: 'SystemSettings' } }
    /**
     * Find zero or one SystemSettings that matches the filter.
     * @param {SystemSettingsFindUniqueArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SystemSettingsFindUniqueArgs>(args: SelectSubset<T, SystemSettingsFindUniqueArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SystemSettings that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SystemSettingsFindUniqueOrThrowArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SystemSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, SystemSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SystemSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsFindFirstArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SystemSettingsFindFirstArgs>(args?: SelectSubset<T, SystemSettingsFindFirstArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SystemSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsFindFirstOrThrowArgs} args - Arguments to find a SystemSettings
     * @example
     * // Get one SystemSettings
     * const systemSettings = await prisma.systemSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SystemSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, SystemSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SystemSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SystemSettings
     * const systemSettings = await prisma.systemSettings.findMany()
     * 
     * // Get first 10 SystemSettings
     * const systemSettings = await prisma.systemSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const systemSettingsWithIdOnly = await prisma.systemSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SystemSettingsFindManyArgs>(args?: SelectSubset<T, SystemSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SystemSettings.
     * @param {SystemSettingsCreateArgs} args - Arguments to create a SystemSettings.
     * @example
     * // Create one SystemSettings
     * const SystemSettings = await prisma.systemSettings.create({
     *   data: {
     *     // ... data to create a SystemSettings
     *   }
     * })
     * 
     */
    create<T extends SystemSettingsCreateArgs>(args: SelectSubset<T, SystemSettingsCreateArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SystemSettings.
     * @param {SystemSettingsCreateManyArgs} args - Arguments to create many SystemSettings.
     * @example
     * // Create many SystemSettings
     * const systemSettings = await prisma.systemSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SystemSettingsCreateManyArgs>(args?: SelectSubset<T, SystemSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SystemSettings and returns the data saved in the database.
     * @param {SystemSettingsCreateManyAndReturnArgs} args - Arguments to create many SystemSettings.
     * @example
     * // Create many SystemSettings
     * const systemSettings = await prisma.systemSettings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SystemSettings and only return the `id`
     * const systemSettingsWithIdOnly = await prisma.systemSettings.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SystemSettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, SystemSettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SystemSettings.
     * @param {SystemSettingsDeleteArgs} args - Arguments to delete one SystemSettings.
     * @example
     * // Delete one SystemSettings
     * const SystemSettings = await prisma.systemSettings.delete({
     *   where: {
     *     // ... filter to delete one SystemSettings
     *   }
     * })
     * 
     */
    delete<T extends SystemSettingsDeleteArgs>(args: SelectSubset<T, SystemSettingsDeleteArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SystemSettings.
     * @param {SystemSettingsUpdateArgs} args - Arguments to update one SystemSettings.
     * @example
     * // Update one SystemSettings
     * const systemSettings = await prisma.systemSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SystemSettingsUpdateArgs>(args: SelectSubset<T, SystemSettingsUpdateArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SystemSettings.
     * @param {SystemSettingsDeleteManyArgs} args - Arguments to filter SystemSettings to delete.
     * @example
     * // Delete a few SystemSettings
     * const { count } = await prisma.systemSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SystemSettingsDeleteManyArgs>(args?: SelectSubset<T, SystemSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SystemSettings
     * const systemSettings = await prisma.systemSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SystemSettingsUpdateManyArgs>(args: SelectSubset<T, SystemSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SystemSettings.
     * @param {SystemSettingsUpsertArgs} args - Arguments to update or create a SystemSettings.
     * @example
     * // Update or create a SystemSettings
     * const systemSettings = await prisma.systemSettings.upsert({
     *   create: {
     *     // ... data to create a SystemSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SystemSettings we want to update
     *   }
     * })
     */
    upsert<T extends SystemSettingsUpsertArgs>(args: SelectSubset<T, SystemSettingsUpsertArgs<ExtArgs>>): Prisma__SystemSettingsClient<$Result.GetResult<Prisma.$SystemSettingsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsCountArgs} args - Arguments to filter SystemSettings to count.
     * @example
     * // Count the number of SystemSettings
     * const count = await prisma.systemSettings.count({
     *   where: {
     *     // ... the filter for the SystemSettings we want to count
     *   }
     * })
    **/
    count<T extends SystemSettingsCountArgs>(
      args?: Subset<T, SystemSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SystemSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SystemSettingsAggregateArgs>(args: Subset<T, SystemSettingsAggregateArgs>): Prisma.PrismaPromise<GetSystemSettingsAggregateType<T>>

    /**
     * Group by SystemSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SystemSettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SystemSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SystemSettingsGroupByArgs['orderBy'] }
        : { orderBy?: SystemSettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SystemSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSystemSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SystemSettings model
   */
  readonly fields: SystemSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SystemSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SystemSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SystemSettings model
   */ 
  interface SystemSettingsFieldRefs {
    readonly id: FieldRef<"SystemSettings", 'String'>
    readonly platformName: FieldRef<"SystemSettings", 'String'>
    readonly currency: FieldRef<"SystemSettings", 'String'>
    readonly language: FieldRef<"SystemSettings", 'String'>
    readonly timezone: FieldRef<"SystemSettings", 'String'>
    readonly operatingMode: FieldRef<"SystemSettings", 'String'>
    readonly autoSellEnabled: FieldRef<"SystemSettings", 'Boolean'>
    readonly sellPriceTnd: FieldRef<"SystemSettings", 'Float'>
    readonly minBatteryReservePct: FieldRef<"SystemSettings", 'Float'>
    readonly forecastLatitude: FieldRef<"SystemSettings", 'Float'>
    readonly forecastLongitude: FieldRef<"SystemSettings", 'Float'>
    readonly panelAreaM2: FieldRef<"SystemSettings", 'Float'>
    readonly panelEfficiency: FieldRef<"SystemSettings", 'Float'>
    readonly exportThresholdKw: FieldRef<"SystemSettings", 'Float'>
    readonly co2FactorKgPerKwh: FieldRef<"SystemSettings", 'Float'>
    readonly simulationSpeed: FieldRef<"SystemSettings", 'Float'>
    readonly defaultSolarCapacity: FieldRef<"SystemSettings", 'Float'>
    readonly updatedAt: FieldRef<"SystemSettings", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SystemSettings findUnique
   */
  export type SystemSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings findUniqueOrThrow
   */
  export type SystemSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings findFirst
   */
  export type SystemSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemSettings.
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemSettings.
     */
    distinct?: SystemSettingsScalarFieldEnum | SystemSettingsScalarFieldEnum[]
  }

  /**
   * SystemSettings findFirstOrThrow
   */
  export type SystemSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SystemSettings.
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SystemSettings.
     */
    distinct?: SystemSettingsScalarFieldEnum | SystemSettingsScalarFieldEnum[]
  }

  /**
   * SystemSettings findMany
   */
  export type SystemSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SystemSettings to fetch.
     */
    where?: SystemSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SystemSettings to fetch.
     */
    orderBy?: SystemSettingsOrderByWithRelationInput | SystemSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SystemSettings.
     */
    cursor?: SystemSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SystemSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SystemSettings.
     */
    skip?: number
    distinct?: SystemSettingsScalarFieldEnum | SystemSettingsScalarFieldEnum[]
  }

  /**
   * SystemSettings create
   */
  export type SystemSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * The data needed to create a SystemSettings.
     */
    data: XOR<SystemSettingsCreateInput, SystemSettingsUncheckedCreateInput>
  }

  /**
   * SystemSettings createMany
   */
  export type SystemSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SystemSettings.
     */
    data: SystemSettingsCreateManyInput | SystemSettingsCreateManyInput[]
  }

  /**
   * SystemSettings createManyAndReturn
   */
  export type SystemSettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SystemSettings.
     */
    data: SystemSettingsCreateManyInput | SystemSettingsCreateManyInput[]
  }

  /**
   * SystemSettings update
   */
  export type SystemSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * The data needed to update a SystemSettings.
     */
    data: XOR<SystemSettingsUpdateInput, SystemSettingsUncheckedUpdateInput>
    /**
     * Choose, which SystemSettings to update.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings updateMany
   */
  export type SystemSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SystemSettings.
     */
    data: XOR<SystemSettingsUpdateManyMutationInput, SystemSettingsUncheckedUpdateManyInput>
    /**
     * Filter which SystemSettings to update
     */
    where?: SystemSettingsWhereInput
  }

  /**
   * SystemSettings upsert
   */
  export type SystemSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * The filter to search for the SystemSettings to update in case it exists.
     */
    where: SystemSettingsWhereUniqueInput
    /**
     * In case the SystemSettings found by the `where` argument doesn't exist, create a new SystemSettings with this data.
     */
    create: XOR<SystemSettingsCreateInput, SystemSettingsUncheckedCreateInput>
    /**
     * In case the SystemSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SystemSettingsUpdateInput, SystemSettingsUncheckedUpdateInput>
  }

  /**
   * SystemSettings delete
   */
  export type SystemSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
    /**
     * Filter which SystemSettings to delete.
     */
    where: SystemSettingsWhereUniqueInput
  }

  /**
   * SystemSettings deleteMany
   */
  export type SystemSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SystemSettings to delete
     */
    where?: SystemSettingsWhereInput
  }

  /**
   * SystemSettings without action
   */
  export type SystemSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SystemSettings
     */
    select?: SystemSettingsSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    name: 'name',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ZoneScalarFieldEnum: {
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

  export type ZoneScalarFieldEnum = (typeof ZoneScalarFieldEnum)[keyof typeof ZoneScalarFieldEnum]


  export const ApplianceScalarFieldEnum: {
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

  export type ApplianceScalarFieldEnum = (typeof ApplianceScalarFieldEnum)[keyof typeof ApplianceScalarFieldEnum]


  export const BatteryScalarFieldEnum: {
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

  export type BatteryScalarFieldEnum = (typeof BatteryScalarFieldEnum)[keyof typeof BatteryScalarFieldEnum]


  export const EnergyReadingScalarFieldEnum: {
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

  export type EnergyReadingScalarFieldEnum = (typeof EnergyReadingScalarFieldEnum)[keyof typeof EnergyReadingScalarFieldEnum]


  export const SolarProductionScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    powerKw: 'powerKw',
    irradiation: 'irradiation',
    temperature: 'temperature',
    weatherCondition: 'weatherCondition'
  };

  export type SolarProductionScalarFieldEnum = (typeof SolarProductionScalarFieldEnum)[keyof typeof SolarProductionScalarFieldEnum]


  export const EnergyTransactionScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    energyKwh: 'energyKwh',
    pricePerKwh: 'pricePerKwh',
    totalAmountTnd: 'totalAmountTnd',
    type: 'type',
    status: 'status'
  };

  export type EnergyTransactionScalarFieldEnum = (typeof EnergyTransactionScalarFieldEnum)[keyof typeof EnergyTransactionScalarFieldEnum]


  export const SimulationScenarioScalarFieldEnum: {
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

  export type SimulationScenarioScalarFieldEnum = (typeof SimulationScenarioScalarFieldEnum)[keyof typeof SimulationScenarioScalarFieldEnum]


  export const SimulationResultScalarFieldEnum: {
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

  export type SimulationResultScalarFieldEnum = (typeof SimulationResultScalarFieldEnum)[keyof typeof SimulationResultScalarFieldEnum]


  export const DistributionDecisionScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    reason: 'reason',
    situation: 'situation',
    action: 'action',
    affectedEntity: 'affectedEntity',
    mode: 'mode'
  };

  export type DistributionDecisionScalarFieldEnum = (typeof DistributionDecisionScalarFieldEnum)[keyof typeof DistributionDecisionScalarFieldEnum]


  export const NotificationScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    severity: 'severity',
    title: 'title',
    description: 'description',
    entityType: 'entityType',
    entityId: 'entityId',
    isRead: 'isRead'
  };

  export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum]


  export const TariffVersionScalarFieldEnum: {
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

  export type TariffVersionScalarFieldEnum = (typeof TariffVersionScalarFieldEnum)[keyof typeof TariffVersionScalarFieldEnum]


  export const TariffBracketScalarFieldEnum: {
    id: 'id',
    tariffVersionId: 'tariffVersionId',
    minKwh: 'minKwh',
    maxKwh: 'maxKwh',
    pricePerKwhTnd: 'pricePerKwhTnd',
    vatRate: 'vatRate'
  };

  export type TariffBracketScalarFieldEnum = (typeof TariffBracketScalarFieldEnum)[keyof typeof TariffBracketScalarFieldEnum]


  export const ElectricityBillScalarFieldEnum: {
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

  export type ElectricityBillScalarFieldEnum = (typeof ElectricityBillScalarFieldEnum)[keyof typeof ElectricityBillScalarFieldEnum]


  export const MonthlyReportScalarFieldEnum: {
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

  export type MonthlyReportScalarFieldEnum = (typeof MonthlyReportScalarFieldEnum)[keyof typeof MonthlyReportScalarFieldEnum]


  export const SystemSettingsScalarFieldEnum: {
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

  export type SystemSettingsScalarFieldEnum = (typeof SystemSettingsScalarFieldEnum)[keyof typeof SystemSettingsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    role?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ZoneWhereInput = {
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    id?: StringFilter<"Zone"> | string
    zoneNumber?: IntFilter<"Zone"> | number
    name?: StringFilter<"Zone"> | string
    priority?: StringFilter<"Zone"> | string
    priorityLevel?: IntFilter<"Zone"> | number
    defaultConsumption?: FloatFilter<"Zone"> | number
    currentConsumption?: FloatFilter<"Zone"> | number
    dailyConsumption?: FloatFilter<"Zone"> | number
    monthlyConsumption?: FloatFilter<"Zone"> | number
    maxLimit?: FloatFilter<"Zone"> | number
    isConnected?: BoolFilter<"Zone"> | boolean
    reductionPercent?: FloatFilter<"Zone"> | number
    color?: StringFilter<"Zone"> | string
    createdAt?: DateTimeFilter<"Zone"> | Date | string
    updatedAt?: DateTimeFilter<"Zone"> | Date | string
    appliances?: ApplianceListRelationFilter
  }

  export type ZoneOrderByWithRelationInput = {
    id?: SortOrder
    zoneNumber?: SortOrder
    name?: SortOrder
    priority?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    isConnected?: SortOrder
    reductionPercent?: SortOrder
    color?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    appliances?: ApplianceOrderByRelationAggregateInput
  }

  export type ZoneWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    zoneNumber?: number
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    name?: StringFilter<"Zone"> | string
    priority?: StringFilter<"Zone"> | string
    priorityLevel?: IntFilter<"Zone"> | number
    defaultConsumption?: FloatFilter<"Zone"> | number
    currentConsumption?: FloatFilter<"Zone"> | number
    dailyConsumption?: FloatFilter<"Zone"> | number
    monthlyConsumption?: FloatFilter<"Zone"> | number
    maxLimit?: FloatFilter<"Zone"> | number
    isConnected?: BoolFilter<"Zone"> | boolean
    reductionPercent?: FloatFilter<"Zone"> | number
    color?: StringFilter<"Zone"> | string
    createdAt?: DateTimeFilter<"Zone"> | Date | string
    updatedAt?: DateTimeFilter<"Zone"> | Date | string
    appliances?: ApplianceListRelationFilter
  }, "id" | "zoneNumber">

  export type ZoneOrderByWithAggregationInput = {
    id?: SortOrder
    zoneNumber?: SortOrder
    name?: SortOrder
    priority?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    isConnected?: SortOrder
    reductionPercent?: SortOrder
    color?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ZoneCountOrderByAggregateInput
    _avg?: ZoneAvgOrderByAggregateInput
    _max?: ZoneMaxOrderByAggregateInput
    _min?: ZoneMinOrderByAggregateInput
    _sum?: ZoneSumOrderByAggregateInput
  }

  export type ZoneScalarWhereWithAggregatesInput = {
    AND?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    OR?: ZoneScalarWhereWithAggregatesInput[]
    NOT?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Zone"> | string
    zoneNumber?: IntWithAggregatesFilter<"Zone"> | number
    name?: StringWithAggregatesFilter<"Zone"> | string
    priority?: StringWithAggregatesFilter<"Zone"> | string
    priorityLevel?: IntWithAggregatesFilter<"Zone"> | number
    defaultConsumption?: FloatWithAggregatesFilter<"Zone"> | number
    currentConsumption?: FloatWithAggregatesFilter<"Zone"> | number
    dailyConsumption?: FloatWithAggregatesFilter<"Zone"> | number
    monthlyConsumption?: FloatWithAggregatesFilter<"Zone"> | number
    maxLimit?: FloatWithAggregatesFilter<"Zone"> | number
    isConnected?: BoolWithAggregatesFilter<"Zone"> | boolean
    reductionPercent?: FloatWithAggregatesFilter<"Zone"> | number
    color?: StringWithAggregatesFilter<"Zone"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Zone"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Zone"> | Date | string
  }

  export type ApplianceWhereInput = {
    AND?: ApplianceWhereInput | ApplianceWhereInput[]
    OR?: ApplianceWhereInput[]
    NOT?: ApplianceWhereInput | ApplianceWhereInput[]
    id?: StringFilter<"Appliance"> | string
    name?: StringFilter<"Appliance"> | string
    category?: StringFilter<"Appliance"> | string
    zoneId?: StringFilter<"Appliance"> | string
    nominalPower?: FloatFilter<"Appliance"> | number
    dailyHours?: FloatFilter<"Appliance"> | number
    operatingFreq?: FloatFilter<"Appliance"> | number
    installationDate?: DateTimeFilter<"Appliance"> | Date | string
    ageYears?: FloatFilter<"Appliance"> | number
    efficiency?: FloatFilter<"Appliance"> | number
    status?: StringFilter<"Appliance"> | string
    energyClass?: StringFilter<"Appliance"> | string
    degradationRate?: FloatFilter<"Appliance"> | number
    maintenanceCondition?: StringFilter<"Appliance"> | string
    baselineKwh?: FloatFilter<"Appliance"> | number
    estimatedDailyKwh?: FloatFilter<"Appliance"> | number
    estimatedMonthlyKwh?: FloatFilter<"Appliance"> | number
    createdAt?: DateTimeFilter<"Appliance"> | Date | string
    updatedAt?: DateTimeFilter<"Appliance"> | Date | string
    zone?: XOR<ZoneRelationFilter, ZoneWhereInput>
  }

  export type ApplianceOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    zoneId?: SortOrder
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    installationDate?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    status?: SortOrder
    energyClass?: SortOrder
    degradationRate?: SortOrder
    maintenanceCondition?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    zone?: ZoneOrderByWithRelationInput
  }

  export type ApplianceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ApplianceWhereInput | ApplianceWhereInput[]
    OR?: ApplianceWhereInput[]
    NOT?: ApplianceWhereInput | ApplianceWhereInput[]
    name?: StringFilter<"Appliance"> | string
    category?: StringFilter<"Appliance"> | string
    zoneId?: StringFilter<"Appliance"> | string
    nominalPower?: FloatFilter<"Appliance"> | number
    dailyHours?: FloatFilter<"Appliance"> | number
    operatingFreq?: FloatFilter<"Appliance"> | number
    installationDate?: DateTimeFilter<"Appliance"> | Date | string
    ageYears?: FloatFilter<"Appliance"> | number
    efficiency?: FloatFilter<"Appliance"> | number
    status?: StringFilter<"Appliance"> | string
    energyClass?: StringFilter<"Appliance"> | string
    degradationRate?: FloatFilter<"Appliance"> | number
    maintenanceCondition?: StringFilter<"Appliance"> | string
    baselineKwh?: FloatFilter<"Appliance"> | number
    estimatedDailyKwh?: FloatFilter<"Appliance"> | number
    estimatedMonthlyKwh?: FloatFilter<"Appliance"> | number
    createdAt?: DateTimeFilter<"Appliance"> | Date | string
    updatedAt?: DateTimeFilter<"Appliance"> | Date | string
    zone?: XOR<ZoneRelationFilter, ZoneWhereInput>
  }, "id">

  export type ApplianceOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    zoneId?: SortOrder
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    installationDate?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    status?: SortOrder
    energyClass?: SortOrder
    degradationRate?: SortOrder
    maintenanceCondition?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ApplianceCountOrderByAggregateInput
    _avg?: ApplianceAvgOrderByAggregateInput
    _max?: ApplianceMaxOrderByAggregateInput
    _min?: ApplianceMinOrderByAggregateInput
    _sum?: ApplianceSumOrderByAggregateInput
  }

  export type ApplianceScalarWhereWithAggregatesInput = {
    AND?: ApplianceScalarWhereWithAggregatesInput | ApplianceScalarWhereWithAggregatesInput[]
    OR?: ApplianceScalarWhereWithAggregatesInput[]
    NOT?: ApplianceScalarWhereWithAggregatesInput | ApplianceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Appliance"> | string
    name?: StringWithAggregatesFilter<"Appliance"> | string
    category?: StringWithAggregatesFilter<"Appliance"> | string
    zoneId?: StringWithAggregatesFilter<"Appliance"> | string
    nominalPower?: FloatWithAggregatesFilter<"Appliance"> | number
    dailyHours?: FloatWithAggregatesFilter<"Appliance"> | number
    operatingFreq?: FloatWithAggregatesFilter<"Appliance"> | number
    installationDate?: DateTimeWithAggregatesFilter<"Appliance"> | Date | string
    ageYears?: FloatWithAggregatesFilter<"Appliance"> | number
    efficiency?: FloatWithAggregatesFilter<"Appliance"> | number
    status?: StringWithAggregatesFilter<"Appliance"> | string
    energyClass?: StringWithAggregatesFilter<"Appliance"> | string
    degradationRate?: FloatWithAggregatesFilter<"Appliance"> | number
    maintenanceCondition?: StringWithAggregatesFilter<"Appliance"> | string
    baselineKwh?: FloatWithAggregatesFilter<"Appliance"> | number
    estimatedDailyKwh?: FloatWithAggregatesFilter<"Appliance"> | number
    estimatedMonthlyKwh?: FloatWithAggregatesFilter<"Appliance"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Appliance"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Appliance"> | Date | string
  }

  export type BatteryWhereInput = {
    AND?: BatteryWhereInput | BatteryWhereInput[]
    OR?: BatteryWhereInput[]
    NOT?: BatteryWhereInput | BatteryWhereInput[]
    id?: StringFilter<"Battery"> | string
    batteryNumber?: IntFilter<"Battery"> | number
    name?: StringFilter<"Battery"> | string
    capacity?: FloatFilter<"Battery"> | number
    soc?: FloatFilter<"Battery"> | number
    soh?: FloatFilter<"Battery"> | number
    minSoc?: FloatFilter<"Battery"> | number
    maxSoc?: FloatFilter<"Battery"> | number
    maxChargeKw?: FloatFilter<"Battery"> | number
    maxDischargeKw?: FloatFilter<"Battery"> | number
    chargingStatus?: StringFilter<"Battery"> | string
    priority?: IntFilter<"Battery"> | number
    storedEnergy?: FloatFilter<"Battery"> | number
    availableEnergy?: FloatFilter<"Battery"> | number
    roundtripEff?: FloatFilter<"Battery"> | number
    createdAt?: DateTimeFilter<"Battery"> | Date | string
    updatedAt?: DateTimeFilter<"Battery"> | Date | string
  }

  export type BatteryOrderByWithRelationInput = {
    id?: SortOrder
    batteryNumber?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    chargingStatus?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BatteryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    batteryNumber?: number
    AND?: BatteryWhereInput | BatteryWhereInput[]
    OR?: BatteryWhereInput[]
    NOT?: BatteryWhereInput | BatteryWhereInput[]
    name?: StringFilter<"Battery"> | string
    capacity?: FloatFilter<"Battery"> | number
    soc?: FloatFilter<"Battery"> | number
    soh?: FloatFilter<"Battery"> | number
    minSoc?: FloatFilter<"Battery"> | number
    maxSoc?: FloatFilter<"Battery"> | number
    maxChargeKw?: FloatFilter<"Battery"> | number
    maxDischargeKw?: FloatFilter<"Battery"> | number
    chargingStatus?: StringFilter<"Battery"> | string
    priority?: IntFilter<"Battery"> | number
    storedEnergy?: FloatFilter<"Battery"> | number
    availableEnergy?: FloatFilter<"Battery"> | number
    roundtripEff?: FloatFilter<"Battery"> | number
    createdAt?: DateTimeFilter<"Battery"> | Date | string
    updatedAt?: DateTimeFilter<"Battery"> | Date | string
  }, "id" | "batteryNumber">

  export type BatteryOrderByWithAggregationInput = {
    id?: SortOrder
    batteryNumber?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    chargingStatus?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BatteryCountOrderByAggregateInput
    _avg?: BatteryAvgOrderByAggregateInput
    _max?: BatteryMaxOrderByAggregateInput
    _min?: BatteryMinOrderByAggregateInput
    _sum?: BatterySumOrderByAggregateInput
  }

  export type BatteryScalarWhereWithAggregatesInput = {
    AND?: BatteryScalarWhereWithAggregatesInput | BatteryScalarWhereWithAggregatesInput[]
    OR?: BatteryScalarWhereWithAggregatesInput[]
    NOT?: BatteryScalarWhereWithAggregatesInput | BatteryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Battery"> | string
    batteryNumber?: IntWithAggregatesFilter<"Battery"> | number
    name?: StringWithAggregatesFilter<"Battery"> | string
    capacity?: FloatWithAggregatesFilter<"Battery"> | number
    soc?: FloatWithAggregatesFilter<"Battery"> | number
    soh?: FloatWithAggregatesFilter<"Battery"> | number
    minSoc?: FloatWithAggregatesFilter<"Battery"> | number
    maxSoc?: FloatWithAggregatesFilter<"Battery"> | number
    maxChargeKw?: FloatWithAggregatesFilter<"Battery"> | number
    maxDischargeKw?: FloatWithAggregatesFilter<"Battery"> | number
    chargingStatus?: StringWithAggregatesFilter<"Battery"> | string
    priority?: IntWithAggregatesFilter<"Battery"> | number
    storedEnergy?: FloatWithAggregatesFilter<"Battery"> | number
    availableEnergy?: FloatWithAggregatesFilter<"Battery"> | number
    roundtripEff?: FloatWithAggregatesFilter<"Battery"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Battery"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Battery"> | Date | string
  }

  export type EnergyReadingWhereInput = {
    AND?: EnergyReadingWhereInput | EnergyReadingWhereInput[]
    OR?: EnergyReadingWhereInput[]
    NOT?: EnergyReadingWhereInput | EnergyReadingWhereInput[]
    id?: StringFilter<"EnergyReading"> | string
    timestamp?: DateTimeFilter<"EnergyReading"> | Date | string
    solarProduction?: FloatFilter<"EnergyReading"> | number
    totalConsumption?: FloatFilter<"EnergyReading"> | number
    batteryPower?: FloatFilter<"EnergyReading"> | number
    gridImport?: FloatFilter<"EnergyReading"> | number
    gridExport?: FloatFilter<"EnergyReading"> | number
    netBalance?: FloatFilter<"EnergyReading"> | number
    state?: StringFilter<"EnergyReading"> | string
    intervalType?: StringFilter<"EnergyReading"> | string
  }

  export type EnergyReadingOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
    state?: SortOrder
    intervalType?: SortOrder
  }

  export type EnergyReadingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EnergyReadingWhereInput | EnergyReadingWhereInput[]
    OR?: EnergyReadingWhereInput[]
    NOT?: EnergyReadingWhereInput | EnergyReadingWhereInput[]
    timestamp?: DateTimeFilter<"EnergyReading"> | Date | string
    solarProduction?: FloatFilter<"EnergyReading"> | number
    totalConsumption?: FloatFilter<"EnergyReading"> | number
    batteryPower?: FloatFilter<"EnergyReading"> | number
    gridImport?: FloatFilter<"EnergyReading"> | number
    gridExport?: FloatFilter<"EnergyReading"> | number
    netBalance?: FloatFilter<"EnergyReading"> | number
    state?: StringFilter<"EnergyReading"> | string
    intervalType?: StringFilter<"EnergyReading"> | string
  }, "id">

  export type EnergyReadingOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
    state?: SortOrder
    intervalType?: SortOrder
    _count?: EnergyReadingCountOrderByAggregateInput
    _avg?: EnergyReadingAvgOrderByAggregateInput
    _max?: EnergyReadingMaxOrderByAggregateInput
    _min?: EnergyReadingMinOrderByAggregateInput
    _sum?: EnergyReadingSumOrderByAggregateInput
  }

  export type EnergyReadingScalarWhereWithAggregatesInput = {
    AND?: EnergyReadingScalarWhereWithAggregatesInput | EnergyReadingScalarWhereWithAggregatesInput[]
    OR?: EnergyReadingScalarWhereWithAggregatesInput[]
    NOT?: EnergyReadingScalarWhereWithAggregatesInput | EnergyReadingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EnergyReading"> | string
    timestamp?: DateTimeWithAggregatesFilter<"EnergyReading"> | Date | string
    solarProduction?: FloatWithAggregatesFilter<"EnergyReading"> | number
    totalConsumption?: FloatWithAggregatesFilter<"EnergyReading"> | number
    batteryPower?: FloatWithAggregatesFilter<"EnergyReading"> | number
    gridImport?: FloatWithAggregatesFilter<"EnergyReading"> | number
    gridExport?: FloatWithAggregatesFilter<"EnergyReading"> | number
    netBalance?: FloatWithAggregatesFilter<"EnergyReading"> | number
    state?: StringWithAggregatesFilter<"EnergyReading"> | string
    intervalType?: StringWithAggregatesFilter<"EnergyReading"> | string
  }

  export type SolarProductionWhereInput = {
    AND?: SolarProductionWhereInput | SolarProductionWhereInput[]
    OR?: SolarProductionWhereInput[]
    NOT?: SolarProductionWhereInput | SolarProductionWhereInput[]
    id?: StringFilter<"SolarProduction"> | string
    timestamp?: DateTimeFilter<"SolarProduction"> | Date | string
    powerKw?: FloatFilter<"SolarProduction"> | number
    irradiation?: FloatFilter<"SolarProduction"> | number
    temperature?: FloatFilter<"SolarProduction"> | number
    weatherCondition?: StringFilter<"SolarProduction"> | string
  }

  export type SolarProductionOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
    weatherCondition?: SortOrder
  }

  export type SolarProductionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SolarProductionWhereInput | SolarProductionWhereInput[]
    OR?: SolarProductionWhereInput[]
    NOT?: SolarProductionWhereInput | SolarProductionWhereInput[]
    timestamp?: DateTimeFilter<"SolarProduction"> | Date | string
    powerKw?: FloatFilter<"SolarProduction"> | number
    irradiation?: FloatFilter<"SolarProduction"> | number
    temperature?: FloatFilter<"SolarProduction"> | number
    weatherCondition?: StringFilter<"SolarProduction"> | string
  }, "id">

  export type SolarProductionOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
    weatherCondition?: SortOrder
    _count?: SolarProductionCountOrderByAggregateInput
    _avg?: SolarProductionAvgOrderByAggregateInput
    _max?: SolarProductionMaxOrderByAggregateInput
    _min?: SolarProductionMinOrderByAggregateInput
    _sum?: SolarProductionSumOrderByAggregateInput
  }

  export type SolarProductionScalarWhereWithAggregatesInput = {
    AND?: SolarProductionScalarWhereWithAggregatesInput | SolarProductionScalarWhereWithAggregatesInput[]
    OR?: SolarProductionScalarWhereWithAggregatesInput[]
    NOT?: SolarProductionScalarWhereWithAggregatesInput | SolarProductionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SolarProduction"> | string
    timestamp?: DateTimeWithAggregatesFilter<"SolarProduction"> | Date | string
    powerKw?: FloatWithAggregatesFilter<"SolarProduction"> | number
    irradiation?: FloatWithAggregatesFilter<"SolarProduction"> | number
    temperature?: FloatWithAggregatesFilter<"SolarProduction"> | number
    weatherCondition?: StringWithAggregatesFilter<"SolarProduction"> | string
  }

  export type EnergyTransactionWhereInput = {
    AND?: EnergyTransactionWhereInput | EnergyTransactionWhereInput[]
    OR?: EnergyTransactionWhereInput[]
    NOT?: EnergyTransactionWhereInput | EnergyTransactionWhereInput[]
    id?: StringFilter<"EnergyTransaction"> | string
    timestamp?: DateTimeFilter<"EnergyTransaction"> | Date | string
    energyKwh?: FloatFilter<"EnergyTransaction"> | number
    pricePerKwh?: FloatFilter<"EnergyTransaction"> | number
    totalAmountTnd?: FloatFilter<"EnergyTransaction"> | number
    type?: StringFilter<"EnergyTransaction"> | string
    status?: StringFilter<"EnergyTransaction"> | string
  }

  export type EnergyTransactionOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
    type?: SortOrder
    status?: SortOrder
  }

  export type EnergyTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EnergyTransactionWhereInput | EnergyTransactionWhereInput[]
    OR?: EnergyTransactionWhereInput[]
    NOT?: EnergyTransactionWhereInput | EnergyTransactionWhereInput[]
    timestamp?: DateTimeFilter<"EnergyTransaction"> | Date | string
    energyKwh?: FloatFilter<"EnergyTransaction"> | number
    pricePerKwh?: FloatFilter<"EnergyTransaction"> | number
    totalAmountTnd?: FloatFilter<"EnergyTransaction"> | number
    type?: StringFilter<"EnergyTransaction"> | string
    status?: StringFilter<"EnergyTransaction"> | string
  }, "id">

  export type EnergyTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
    type?: SortOrder
    status?: SortOrder
    _count?: EnergyTransactionCountOrderByAggregateInput
    _avg?: EnergyTransactionAvgOrderByAggregateInput
    _max?: EnergyTransactionMaxOrderByAggregateInput
    _min?: EnergyTransactionMinOrderByAggregateInput
    _sum?: EnergyTransactionSumOrderByAggregateInput
  }

  export type EnergyTransactionScalarWhereWithAggregatesInput = {
    AND?: EnergyTransactionScalarWhereWithAggregatesInput | EnergyTransactionScalarWhereWithAggregatesInput[]
    OR?: EnergyTransactionScalarWhereWithAggregatesInput[]
    NOT?: EnergyTransactionScalarWhereWithAggregatesInput | EnergyTransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EnergyTransaction"> | string
    timestamp?: DateTimeWithAggregatesFilter<"EnergyTransaction"> | Date | string
    energyKwh?: FloatWithAggregatesFilter<"EnergyTransaction"> | number
    pricePerKwh?: FloatWithAggregatesFilter<"EnergyTransaction"> | number
    totalAmountTnd?: FloatWithAggregatesFilter<"EnergyTransaction"> | number
    type?: StringWithAggregatesFilter<"EnergyTransaction"> | string
    status?: StringWithAggregatesFilter<"EnergyTransaction"> | string
  }

  export type SimulationScenarioWhereInput = {
    AND?: SimulationScenarioWhereInput | SimulationScenarioWhereInput[]
    OR?: SimulationScenarioWhereInput[]
    NOT?: SimulationScenarioWhereInput | SimulationScenarioWhereInput[]
    id?: StringFilter<"SimulationScenario"> | string
    name?: StringFilter<"SimulationScenario"> | string
    description?: StringFilter<"SimulationScenario"> | string
    solarFactor?: FloatFilter<"SimulationScenario"> | number
    zone1Multiplier?: FloatFilter<"SimulationScenario"> | number
    zone2Multiplier?: FloatFilter<"SimulationScenario"> | number
    zone3Multiplier?: FloatFilter<"SimulationScenario"> | number
    zone4Multiplier?: FloatFilter<"SimulationScenario"> | number
    battery1Soc?: FloatFilter<"SimulationScenario"> | number
    battery2Soc?: FloatFilter<"SimulationScenario"> | number
    battery3Soc?: FloatFilter<"SimulationScenario"> | number
    isPreset?: BoolFilter<"SimulationScenario"> | boolean
    createdAt?: DateTimeFilter<"SimulationScenario"> | Date | string
  }

  export type SimulationScenarioOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
    isPreset?: SortOrder
    createdAt?: SortOrder
  }

  export type SimulationScenarioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SimulationScenarioWhereInput | SimulationScenarioWhereInput[]
    OR?: SimulationScenarioWhereInput[]
    NOT?: SimulationScenarioWhereInput | SimulationScenarioWhereInput[]
    name?: StringFilter<"SimulationScenario"> | string
    description?: StringFilter<"SimulationScenario"> | string
    solarFactor?: FloatFilter<"SimulationScenario"> | number
    zone1Multiplier?: FloatFilter<"SimulationScenario"> | number
    zone2Multiplier?: FloatFilter<"SimulationScenario"> | number
    zone3Multiplier?: FloatFilter<"SimulationScenario"> | number
    zone4Multiplier?: FloatFilter<"SimulationScenario"> | number
    battery1Soc?: FloatFilter<"SimulationScenario"> | number
    battery2Soc?: FloatFilter<"SimulationScenario"> | number
    battery3Soc?: FloatFilter<"SimulationScenario"> | number
    isPreset?: BoolFilter<"SimulationScenario"> | boolean
    createdAt?: DateTimeFilter<"SimulationScenario"> | Date | string
  }, "id">

  export type SimulationScenarioOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
    isPreset?: SortOrder
    createdAt?: SortOrder
    _count?: SimulationScenarioCountOrderByAggregateInput
    _avg?: SimulationScenarioAvgOrderByAggregateInput
    _max?: SimulationScenarioMaxOrderByAggregateInput
    _min?: SimulationScenarioMinOrderByAggregateInput
    _sum?: SimulationScenarioSumOrderByAggregateInput
  }

  export type SimulationScenarioScalarWhereWithAggregatesInput = {
    AND?: SimulationScenarioScalarWhereWithAggregatesInput | SimulationScenarioScalarWhereWithAggregatesInput[]
    OR?: SimulationScenarioScalarWhereWithAggregatesInput[]
    NOT?: SimulationScenarioScalarWhereWithAggregatesInput | SimulationScenarioScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SimulationScenario"> | string
    name?: StringWithAggregatesFilter<"SimulationScenario"> | string
    description?: StringWithAggregatesFilter<"SimulationScenario"> | string
    solarFactor?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    zone1Multiplier?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    zone2Multiplier?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    zone3Multiplier?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    zone4Multiplier?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    battery1Soc?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    battery2Soc?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    battery3Soc?: FloatWithAggregatesFilter<"SimulationScenario"> | number
    isPreset?: BoolWithAggregatesFilter<"SimulationScenario"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SimulationScenario"> | Date | string
  }

  export type SimulationResultWhereInput = {
    AND?: SimulationResultWhereInput | SimulationResultWhereInput[]
    OR?: SimulationResultWhereInput[]
    NOT?: SimulationResultWhereInput | SimulationResultWhereInput[]
    id?: StringFilter<"SimulationResult"> | string
    scenarioName?: StringFilter<"SimulationResult"> | string
    timestamp?: DateTimeFilter<"SimulationResult"> | Date | string
    initialDeficitSurplus?: FloatFilter<"SimulationResult"> | number
    finalDeficitSurplus?: FloatFilter<"SimulationResult"> | number
    zonesShed?: StringFilter<"SimulationResult"> | string
    batteriesUsed?: StringFilter<"SimulationResult"> | string
    energyExported?: FloatFilter<"SimulationResult"> | number
    financialImpactTnd?: FloatFilter<"SimulationResult"> | number
    decisionLogs?: StringFilter<"SimulationResult"> | string
  }

  export type SimulationResultOrderByWithRelationInput = {
    id?: SortOrder
    scenarioName?: SortOrder
    timestamp?: SortOrder
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    zonesShed?: SortOrder
    batteriesUsed?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
    decisionLogs?: SortOrder
  }

  export type SimulationResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SimulationResultWhereInput | SimulationResultWhereInput[]
    OR?: SimulationResultWhereInput[]
    NOT?: SimulationResultWhereInput | SimulationResultWhereInput[]
    scenarioName?: StringFilter<"SimulationResult"> | string
    timestamp?: DateTimeFilter<"SimulationResult"> | Date | string
    initialDeficitSurplus?: FloatFilter<"SimulationResult"> | number
    finalDeficitSurplus?: FloatFilter<"SimulationResult"> | number
    zonesShed?: StringFilter<"SimulationResult"> | string
    batteriesUsed?: StringFilter<"SimulationResult"> | string
    energyExported?: FloatFilter<"SimulationResult"> | number
    financialImpactTnd?: FloatFilter<"SimulationResult"> | number
    decisionLogs?: StringFilter<"SimulationResult"> | string
  }, "id">

  export type SimulationResultOrderByWithAggregationInput = {
    id?: SortOrder
    scenarioName?: SortOrder
    timestamp?: SortOrder
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    zonesShed?: SortOrder
    batteriesUsed?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
    decisionLogs?: SortOrder
    _count?: SimulationResultCountOrderByAggregateInput
    _avg?: SimulationResultAvgOrderByAggregateInput
    _max?: SimulationResultMaxOrderByAggregateInput
    _min?: SimulationResultMinOrderByAggregateInput
    _sum?: SimulationResultSumOrderByAggregateInput
  }

  export type SimulationResultScalarWhereWithAggregatesInput = {
    AND?: SimulationResultScalarWhereWithAggregatesInput | SimulationResultScalarWhereWithAggregatesInput[]
    OR?: SimulationResultScalarWhereWithAggregatesInput[]
    NOT?: SimulationResultScalarWhereWithAggregatesInput | SimulationResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SimulationResult"> | string
    scenarioName?: StringWithAggregatesFilter<"SimulationResult"> | string
    timestamp?: DateTimeWithAggregatesFilter<"SimulationResult"> | Date | string
    initialDeficitSurplus?: FloatWithAggregatesFilter<"SimulationResult"> | number
    finalDeficitSurplus?: FloatWithAggregatesFilter<"SimulationResult"> | number
    zonesShed?: StringWithAggregatesFilter<"SimulationResult"> | string
    batteriesUsed?: StringWithAggregatesFilter<"SimulationResult"> | string
    energyExported?: FloatWithAggregatesFilter<"SimulationResult"> | number
    financialImpactTnd?: FloatWithAggregatesFilter<"SimulationResult"> | number
    decisionLogs?: StringWithAggregatesFilter<"SimulationResult"> | string
  }

  export type DistributionDecisionWhereInput = {
    AND?: DistributionDecisionWhereInput | DistributionDecisionWhereInput[]
    OR?: DistributionDecisionWhereInput[]
    NOT?: DistributionDecisionWhereInput | DistributionDecisionWhereInput[]
    id?: StringFilter<"DistributionDecision"> | string
    timestamp?: DateTimeFilter<"DistributionDecision"> | Date | string
    reason?: StringFilter<"DistributionDecision"> | string
    situation?: StringFilter<"DistributionDecision"> | string
    action?: StringFilter<"DistributionDecision"> | string
    affectedEntity?: StringFilter<"DistributionDecision"> | string
    mode?: StringFilter<"DistributionDecision"> | string
  }

  export type DistributionDecisionOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    reason?: SortOrder
    situation?: SortOrder
    action?: SortOrder
    affectedEntity?: SortOrder
    mode?: SortOrder
  }

  export type DistributionDecisionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DistributionDecisionWhereInput | DistributionDecisionWhereInput[]
    OR?: DistributionDecisionWhereInput[]
    NOT?: DistributionDecisionWhereInput | DistributionDecisionWhereInput[]
    timestamp?: DateTimeFilter<"DistributionDecision"> | Date | string
    reason?: StringFilter<"DistributionDecision"> | string
    situation?: StringFilter<"DistributionDecision"> | string
    action?: StringFilter<"DistributionDecision"> | string
    affectedEntity?: StringFilter<"DistributionDecision"> | string
    mode?: StringFilter<"DistributionDecision"> | string
  }, "id">

  export type DistributionDecisionOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    reason?: SortOrder
    situation?: SortOrder
    action?: SortOrder
    affectedEntity?: SortOrder
    mode?: SortOrder
    _count?: DistributionDecisionCountOrderByAggregateInput
    _max?: DistributionDecisionMaxOrderByAggregateInput
    _min?: DistributionDecisionMinOrderByAggregateInput
  }

  export type DistributionDecisionScalarWhereWithAggregatesInput = {
    AND?: DistributionDecisionScalarWhereWithAggregatesInput | DistributionDecisionScalarWhereWithAggregatesInput[]
    OR?: DistributionDecisionScalarWhereWithAggregatesInput[]
    NOT?: DistributionDecisionScalarWhereWithAggregatesInput | DistributionDecisionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DistributionDecision"> | string
    timestamp?: DateTimeWithAggregatesFilter<"DistributionDecision"> | Date | string
    reason?: StringWithAggregatesFilter<"DistributionDecision"> | string
    situation?: StringWithAggregatesFilter<"DistributionDecision"> | string
    action?: StringWithAggregatesFilter<"DistributionDecision"> | string
    affectedEntity?: StringWithAggregatesFilter<"DistributionDecision"> | string
    mode?: StringWithAggregatesFilter<"DistributionDecision"> | string
  }

  export type NotificationWhereInput = {
    AND?: NotificationWhereInput | NotificationWhereInput[]
    OR?: NotificationWhereInput[]
    NOT?: NotificationWhereInput | NotificationWhereInput[]
    id?: StringFilter<"Notification"> | string
    timestamp?: DateTimeFilter<"Notification"> | Date | string
    severity?: StringFilter<"Notification"> | string
    title?: StringFilter<"Notification"> | string
    description?: StringFilter<"Notification"> | string
    entityType?: StringNullableFilter<"Notification"> | string | null
    entityId?: StringNullableFilter<"Notification"> | string | null
    isRead?: BoolFilter<"Notification"> | boolean
  }

  export type NotificationOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    entityType?: SortOrderInput | SortOrder
    entityId?: SortOrderInput | SortOrder
    isRead?: SortOrder
  }

  export type NotificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: NotificationWhereInput | NotificationWhereInput[]
    OR?: NotificationWhereInput[]
    NOT?: NotificationWhereInput | NotificationWhereInput[]
    timestamp?: DateTimeFilter<"Notification"> | Date | string
    severity?: StringFilter<"Notification"> | string
    title?: StringFilter<"Notification"> | string
    description?: StringFilter<"Notification"> | string
    entityType?: StringNullableFilter<"Notification"> | string | null
    entityId?: StringNullableFilter<"Notification"> | string | null
    isRead?: BoolFilter<"Notification"> | boolean
  }, "id">

  export type NotificationOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    entityType?: SortOrderInput | SortOrder
    entityId?: SortOrderInput | SortOrder
    isRead?: SortOrder
    _count?: NotificationCountOrderByAggregateInput
    _max?: NotificationMaxOrderByAggregateInput
    _min?: NotificationMinOrderByAggregateInput
  }

  export type NotificationScalarWhereWithAggregatesInput = {
    AND?: NotificationScalarWhereWithAggregatesInput | NotificationScalarWhereWithAggregatesInput[]
    OR?: NotificationScalarWhereWithAggregatesInput[]
    NOT?: NotificationScalarWhereWithAggregatesInput | NotificationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Notification"> | string
    timestamp?: DateTimeWithAggregatesFilter<"Notification"> | Date | string
    severity?: StringWithAggregatesFilter<"Notification"> | string
    title?: StringWithAggregatesFilter<"Notification"> | string
    description?: StringWithAggregatesFilter<"Notification"> | string
    entityType?: StringNullableWithAggregatesFilter<"Notification"> | string | null
    entityId?: StringNullableWithAggregatesFilter<"Notification"> | string | null
    isRead?: BoolWithAggregatesFilter<"Notification"> | boolean
  }

  export type TariffVersionWhereInput = {
    AND?: TariffVersionWhereInput | TariffVersionWhereInput[]
    OR?: TariffVersionWhereInput[]
    NOT?: TariffVersionWhereInput | TariffVersionWhereInput[]
    id?: StringFilter<"TariffVersion"> | string
    name?: StringFilter<"TariffVersion"> | string
    version?: StringFilter<"TariffVersion"> | string
    effectiveFrom?: DateTimeFilter<"TariffVersion"> | Date | string
    effectiveTo?: DateTimeNullableFilter<"TariffVersion"> | Date | string | null
    customerCategory?: StringFilter<"TariffVersion"> | string
    powerFeePerKva?: FloatFilter<"TariffVersion"> | number
    isActive?: BoolFilter<"TariffVersion"> | boolean
    createdAt?: DateTimeFilter<"TariffVersion"> | Date | string
    updatedAt?: DateTimeFilter<"TariffVersion"> | Date | string
    brackets?: TariffBracketListRelationFilter
  }

  export type TariffVersionOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    version?: SortOrder
    effectiveFrom?: SortOrder
    effectiveTo?: SortOrderInput | SortOrder
    customerCategory?: SortOrder
    powerFeePerKva?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    brackets?: TariffBracketOrderByRelationAggregateInput
  }

  export type TariffVersionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TariffVersionWhereInput | TariffVersionWhereInput[]
    OR?: TariffVersionWhereInput[]
    NOT?: TariffVersionWhereInput | TariffVersionWhereInput[]
    name?: StringFilter<"TariffVersion"> | string
    version?: StringFilter<"TariffVersion"> | string
    effectiveFrom?: DateTimeFilter<"TariffVersion"> | Date | string
    effectiveTo?: DateTimeNullableFilter<"TariffVersion"> | Date | string | null
    customerCategory?: StringFilter<"TariffVersion"> | string
    powerFeePerKva?: FloatFilter<"TariffVersion"> | number
    isActive?: BoolFilter<"TariffVersion"> | boolean
    createdAt?: DateTimeFilter<"TariffVersion"> | Date | string
    updatedAt?: DateTimeFilter<"TariffVersion"> | Date | string
    brackets?: TariffBracketListRelationFilter
  }, "id">

  export type TariffVersionOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    version?: SortOrder
    effectiveFrom?: SortOrder
    effectiveTo?: SortOrderInput | SortOrder
    customerCategory?: SortOrder
    powerFeePerKva?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TariffVersionCountOrderByAggregateInput
    _avg?: TariffVersionAvgOrderByAggregateInput
    _max?: TariffVersionMaxOrderByAggregateInput
    _min?: TariffVersionMinOrderByAggregateInput
    _sum?: TariffVersionSumOrderByAggregateInput
  }

  export type TariffVersionScalarWhereWithAggregatesInput = {
    AND?: TariffVersionScalarWhereWithAggregatesInput | TariffVersionScalarWhereWithAggregatesInput[]
    OR?: TariffVersionScalarWhereWithAggregatesInput[]
    NOT?: TariffVersionScalarWhereWithAggregatesInput | TariffVersionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TariffVersion"> | string
    name?: StringWithAggregatesFilter<"TariffVersion"> | string
    version?: StringWithAggregatesFilter<"TariffVersion"> | string
    effectiveFrom?: DateTimeWithAggregatesFilter<"TariffVersion"> | Date | string
    effectiveTo?: DateTimeNullableWithAggregatesFilter<"TariffVersion"> | Date | string | null
    customerCategory?: StringWithAggregatesFilter<"TariffVersion"> | string
    powerFeePerKva?: FloatWithAggregatesFilter<"TariffVersion"> | number
    isActive?: BoolWithAggregatesFilter<"TariffVersion"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"TariffVersion"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TariffVersion"> | Date | string
  }

  export type TariffBracketWhereInput = {
    AND?: TariffBracketWhereInput | TariffBracketWhereInput[]
    OR?: TariffBracketWhereInput[]
    NOT?: TariffBracketWhereInput | TariffBracketWhereInput[]
    id?: StringFilter<"TariffBracket"> | string
    tariffVersionId?: StringFilter<"TariffBracket"> | string
    minKwh?: FloatFilter<"TariffBracket"> | number
    maxKwh?: FloatFilter<"TariffBracket"> | number
    pricePerKwhTnd?: FloatFilter<"TariffBracket"> | number
    vatRate?: FloatFilter<"TariffBracket"> | number
    tariffVersion?: XOR<TariffVersionRelationFilter, TariffVersionWhereInput>
  }

  export type TariffBracketOrderByWithRelationInput = {
    id?: SortOrder
    tariffVersionId?: SortOrder
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
    tariffVersion?: TariffVersionOrderByWithRelationInput
  }

  export type TariffBracketWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TariffBracketWhereInput | TariffBracketWhereInput[]
    OR?: TariffBracketWhereInput[]
    NOT?: TariffBracketWhereInput | TariffBracketWhereInput[]
    tariffVersionId?: StringFilter<"TariffBracket"> | string
    minKwh?: FloatFilter<"TariffBracket"> | number
    maxKwh?: FloatFilter<"TariffBracket"> | number
    pricePerKwhTnd?: FloatFilter<"TariffBracket"> | number
    vatRate?: FloatFilter<"TariffBracket"> | number
    tariffVersion?: XOR<TariffVersionRelationFilter, TariffVersionWhereInput>
  }, "id">

  export type TariffBracketOrderByWithAggregationInput = {
    id?: SortOrder
    tariffVersionId?: SortOrder
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
    _count?: TariffBracketCountOrderByAggregateInput
    _avg?: TariffBracketAvgOrderByAggregateInput
    _max?: TariffBracketMaxOrderByAggregateInput
    _min?: TariffBracketMinOrderByAggregateInput
    _sum?: TariffBracketSumOrderByAggregateInput
  }

  export type TariffBracketScalarWhereWithAggregatesInput = {
    AND?: TariffBracketScalarWhereWithAggregatesInput | TariffBracketScalarWhereWithAggregatesInput[]
    OR?: TariffBracketScalarWhereWithAggregatesInput[]
    NOT?: TariffBracketScalarWhereWithAggregatesInput | TariffBracketScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TariffBracket"> | string
    tariffVersionId?: StringWithAggregatesFilter<"TariffBracket"> | string
    minKwh?: FloatWithAggregatesFilter<"TariffBracket"> | number
    maxKwh?: FloatWithAggregatesFilter<"TariffBracket"> | number
    pricePerKwhTnd?: FloatWithAggregatesFilter<"TariffBracket"> | number
    vatRate?: FloatWithAggregatesFilter<"TariffBracket"> | number
  }

  export type ElectricityBillWhereInput = {
    AND?: ElectricityBillWhereInput | ElectricityBillWhereInput[]
    OR?: ElectricityBillWhereInput[]
    NOT?: ElectricityBillWhereInput | ElectricityBillWhereInput[]
    id?: StringFilter<"ElectricityBill"> | string
    customerType?: StringFilter<"ElectricityBill"> | string
    contractedPowerKva?: FloatFilter<"ElectricityBill"> | number
    billingPeriodMonths?: IntFilter<"ElectricityBill"> | number
    startPeriod?: DateTimeFilter<"ElectricityBill"> | Date | string
    endPeriod?: DateTimeFilter<"ElectricityBill"> | Date | string
    totalKwh?: FloatFilter<"ElectricityBill"> | number
    solarDeductionKwh?: FloatFilter<"ElectricityBill"> | number
    netKwh?: FloatFilter<"ElectricityBill"> | number
    energyCostTnd?: FloatFilter<"ElectricityBill"> | number
    fixedPowerFeeTnd?: FloatFilter<"ElectricityBill"> | number
    vatTnd?: FloatFilter<"ElectricityBill"> | number
    municipalTaxTnd?: FloatFilter<"ElectricityBill"> | number
    energyTransitionTaxTnd?: FloatFilter<"ElectricityBill"> | number
    rttTaxTnd?: FloatFilter<"ElectricityBill"> | number
    totalTtcTnd?: FloatFilter<"ElectricityBill"> | number
    isSimulated?: BoolFilter<"ElectricityBill"> | boolean
    createdAt?: DateTimeFilter<"ElectricityBill"> | Date | string
  }

  export type ElectricityBillOrderByWithRelationInput = {
    id?: SortOrder
    customerType?: SortOrder
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    startPeriod?: SortOrder
    endPeriod?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
    isSimulated?: SortOrder
    createdAt?: SortOrder
  }

  export type ElectricityBillWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ElectricityBillWhereInput | ElectricityBillWhereInput[]
    OR?: ElectricityBillWhereInput[]
    NOT?: ElectricityBillWhereInput | ElectricityBillWhereInput[]
    customerType?: StringFilter<"ElectricityBill"> | string
    contractedPowerKva?: FloatFilter<"ElectricityBill"> | number
    billingPeriodMonths?: IntFilter<"ElectricityBill"> | number
    startPeriod?: DateTimeFilter<"ElectricityBill"> | Date | string
    endPeriod?: DateTimeFilter<"ElectricityBill"> | Date | string
    totalKwh?: FloatFilter<"ElectricityBill"> | number
    solarDeductionKwh?: FloatFilter<"ElectricityBill"> | number
    netKwh?: FloatFilter<"ElectricityBill"> | number
    energyCostTnd?: FloatFilter<"ElectricityBill"> | number
    fixedPowerFeeTnd?: FloatFilter<"ElectricityBill"> | number
    vatTnd?: FloatFilter<"ElectricityBill"> | number
    municipalTaxTnd?: FloatFilter<"ElectricityBill"> | number
    energyTransitionTaxTnd?: FloatFilter<"ElectricityBill"> | number
    rttTaxTnd?: FloatFilter<"ElectricityBill"> | number
    totalTtcTnd?: FloatFilter<"ElectricityBill"> | number
    isSimulated?: BoolFilter<"ElectricityBill"> | boolean
    createdAt?: DateTimeFilter<"ElectricityBill"> | Date | string
  }, "id">

  export type ElectricityBillOrderByWithAggregationInput = {
    id?: SortOrder
    customerType?: SortOrder
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    startPeriod?: SortOrder
    endPeriod?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
    isSimulated?: SortOrder
    createdAt?: SortOrder
    _count?: ElectricityBillCountOrderByAggregateInput
    _avg?: ElectricityBillAvgOrderByAggregateInput
    _max?: ElectricityBillMaxOrderByAggregateInput
    _min?: ElectricityBillMinOrderByAggregateInput
    _sum?: ElectricityBillSumOrderByAggregateInput
  }

  export type ElectricityBillScalarWhereWithAggregatesInput = {
    AND?: ElectricityBillScalarWhereWithAggregatesInput | ElectricityBillScalarWhereWithAggregatesInput[]
    OR?: ElectricityBillScalarWhereWithAggregatesInput[]
    NOT?: ElectricityBillScalarWhereWithAggregatesInput | ElectricityBillScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ElectricityBill"> | string
    customerType?: StringWithAggregatesFilter<"ElectricityBill"> | string
    contractedPowerKva?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    billingPeriodMonths?: IntWithAggregatesFilter<"ElectricityBill"> | number
    startPeriod?: DateTimeWithAggregatesFilter<"ElectricityBill"> | Date | string
    endPeriod?: DateTimeWithAggregatesFilter<"ElectricityBill"> | Date | string
    totalKwh?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    solarDeductionKwh?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    netKwh?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    energyCostTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    fixedPowerFeeTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    vatTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    municipalTaxTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    energyTransitionTaxTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    rttTaxTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    totalTtcTnd?: FloatWithAggregatesFilter<"ElectricityBill"> | number
    isSimulated?: BoolWithAggregatesFilter<"ElectricityBill"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"ElectricityBill"> | Date | string
  }

  export type MonthlyReportWhereInput = {
    AND?: MonthlyReportWhereInput | MonthlyReportWhereInput[]
    OR?: MonthlyReportWhereInput[]
    NOT?: MonthlyReportWhereInput | MonthlyReportWhereInput[]
    id?: StringFilter<"MonthlyReport"> | string
    month?: IntFilter<"MonthlyReport"> | number
    year?: IntFilter<"MonthlyReport"> | number
    totalSolarKwh?: FloatFilter<"MonthlyReport"> | number
    totalConsumptionKwh?: FloatFilter<"MonthlyReport"> | number
    selfConsumedKwh?: FloatFilter<"MonthlyReport"> | number
    exportedKwh?: FloatFilter<"MonthlyReport"> | number
    importedKwh?: FloatFilter<"MonthlyReport"> | number
    estimatedBillTnd?: FloatFilter<"MonthlyReport"> | number
    savingsTnd?: FloatFilter<"MonthlyReport"> | number
    co2AvoidedKg?: FloatFilter<"MonthlyReport"> | number
    peakDemandKw?: FloatFilter<"MonthlyReport"> | number
    createdAt?: DateTimeFilter<"MonthlyReport"> | Date | string
  }

  export type MonthlyReportOrderByWithRelationInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
    createdAt?: SortOrder
  }

  export type MonthlyReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MonthlyReportWhereInput | MonthlyReportWhereInput[]
    OR?: MonthlyReportWhereInput[]
    NOT?: MonthlyReportWhereInput | MonthlyReportWhereInput[]
    month?: IntFilter<"MonthlyReport"> | number
    year?: IntFilter<"MonthlyReport"> | number
    totalSolarKwh?: FloatFilter<"MonthlyReport"> | number
    totalConsumptionKwh?: FloatFilter<"MonthlyReport"> | number
    selfConsumedKwh?: FloatFilter<"MonthlyReport"> | number
    exportedKwh?: FloatFilter<"MonthlyReport"> | number
    importedKwh?: FloatFilter<"MonthlyReport"> | number
    estimatedBillTnd?: FloatFilter<"MonthlyReport"> | number
    savingsTnd?: FloatFilter<"MonthlyReport"> | number
    co2AvoidedKg?: FloatFilter<"MonthlyReport"> | number
    peakDemandKw?: FloatFilter<"MonthlyReport"> | number
    createdAt?: DateTimeFilter<"MonthlyReport"> | Date | string
  }, "id">

  export type MonthlyReportOrderByWithAggregationInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
    createdAt?: SortOrder
    _count?: MonthlyReportCountOrderByAggregateInput
    _avg?: MonthlyReportAvgOrderByAggregateInput
    _max?: MonthlyReportMaxOrderByAggregateInput
    _min?: MonthlyReportMinOrderByAggregateInput
    _sum?: MonthlyReportSumOrderByAggregateInput
  }

  export type MonthlyReportScalarWhereWithAggregatesInput = {
    AND?: MonthlyReportScalarWhereWithAggregatesInput | MonthlyReportScalarWhereWithAggregatesInput[]
    OR?: MonthlyReportScalarWhereWithAggregatesInput[]
    NOT?: MonthlyReportScalarWhereWithAggregatesInput | MonthlyReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MonthlyReport"> | string
    month?: IntWithAggregatesFilter<"MonthlyReport"> | number
    year?: IntWithAggregatesFilter<"MonthlyReport"> | number
    totalSolarKwh?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    totalConsumptionKwh?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    selfConsumedKwh?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    exportedKwh?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    importedKwh?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    estimatedBillTnd?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    savingsTnd?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    co2AvoidedKg?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    peakDemandKw?: FloatWithAggregatesFilter<"MonthlyReport"> | number
    createdAt?: DateTimeWithAggregatesFilter<"MonthlyReport"> | Date | string
  }

  export type SystemSettingsWhereInput = {
    AND?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    OR?: SystemSettingsWhereInput[]
    NOT?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    id?: StringFilter<"SystemSettings"> | string
    platformName?: StringFilter<"SystemSettings"> | string
    currency?: StringFilter<"SystemSettings"> | string
    language?: StringFilter<"SystemSettings"> | string
    timezone?: StringFilter<"SystemSettings"> | string
    operatingMode?: StringFilter<"SystemSettings"> | string
    autoSellEnabled?: BoolFilter<"SystemSettings"> | boolean
    sellPriceTnd?: FloatFilter<"SystemSettings"> | number
    minBatteryReservePct?: FloatFilter<"SystemSettings"> | number
    forecastLatitude?: FloatFilter<"SystemSettings"> | number
    forecastLongitude?: FloatFilter<"SystemSettings"> | number
    panelAreaM2?: FloatFilter<"SystemSettings"> | number
    panelEfficiency?: FloatFilter<"SystemSettings"> | number
    exportThresholdKw?: FloatFilter<"SystemSettings"> | number
    co2FactorKgPerKwh?: FloatFilter<"SystemSettings"> | number
    simulationSpeed?: FloatFilter<"SystemSettings"> | number
    defaultSolarCapacity?: FloatFilter<"SystemSettings"> | number
    updatedAt?: DateTimeFilter<"SystemSettings"> | Date | string
  }

  export type SystemSettingsOrderByWithRelationInput = {
    id?: SortOrder
    platformName?: SortOrder
    currency?: SortOrder
    language?: SortOrder
    timezone?: SortOrder
    operatingMode?: SortOrder
    autoSellEnabled?: SortOrder
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    OR?: SystemSettingsWhereInput[]
    NOT?: SystemSettingsWhereInput | SystemSettingsWhereInput[]
    platformName?: StringFilter<"SystemSettings"> | string
    currency?: StringFilter<"SystemSettings"> | string
    language?: StringFilter<"SystemSettings"> | string
    timezone?: StringFilter<"SystemSettings"> | string
    operatingMode?: StringFilter<"SystemSettings"> | string
    autoSellEnabled?: BoolFilter<"SystemSettings"> | boolean
    sellPriceTnd?: FloatFilter<"SystemSettings"> | number
    minBatteryReservePct?: FloatFilter<"SystemSettings"> | number
    forecastLatitude?: FloatFilter<"SystemSettings"> | number
    forecastLongitude?: FloatFilter<"SystemSettings"> | number
    panelAreaM2?: FloatFilter<"SystemSettings"> | number
    panelEfficiency?: FloatFilter<"SystemSettings"> | number
    exportThresholdKw?: FloatFilter<"SystemSettings"> | number
    co2FactorKgPerKwh?: FloatFilter<"SystemSettings"> | number
    simulationSpeed?: FloatFilter<"SystemSettings"> | number
    defaultSolarCapacity?: FloatFilter<"SystemSettings"> | number
    updatedAt?: DateTimeFilter<"SystemSettings"> | Date | string
  }, "id">

  export type SystemSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    platformName?: SortOrder
    currency?: SortOrder
    language?: SortOrder
    timezone?: SortOrder
    operatingMode?: SortOrder
    autoSellEnabled?: SortOrder
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
    updatedAt?: SortOrder
    _count?: SystemSettingsCountOrderByAggregateInput
    _avg?: SystemSettingsAvgOrderByAggregateInput
    _max?: SystemSettingsMaxOrderByAggregateInput
    _min?: SystemSettingsMinOrderByAggregateInput
    _sum?: SystemSettingsSumOrderByAggregateInput
  }

  export type SystemSettingsScalarWhereWithAggregatesInput = {
    AND?: SystemSettingsScalarWhereWithAggregatesInput | SystemSettingsScalarWhereWithAggregatesInput[]
    OR?: SystemSettingsScalarWhereWithAggregatesInput[]
    NOT?: SystemSettingsScalarWhereWithAggregatesInput | SystemSettingsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SystemSettings"> | string
    platformName?: StringWithAggregatesFilter<"SystemSettings"> | string
    currency?: StringWithAggregatesFilter<"SystemSettings"> | string
    language?: StringWithAggregatesFilter<"SystemSettings"> | string
    timezone?: StringWithAggregatesFilter<"SystemSettings"> | string
    operatingMode?: StringWithAggregatesFilter<"SystemSettings"> | string
    autoSellEnabled?: BoolWithAggregatesFilter<"SystemSettings"> | boolean
    sellPriceTnd?: FloatWithAggregatesFilter<"SystemSettings"> | number
    minBatteryReservePct?: FloatWithAggregatesFilter<"SystemSettings"> | number
    forecastLatitude?: FloatWithAggregatesFilter<"SystemSettings"> | number
    forecastLongitude?: FloatWithAggregatesFilter<"SystemSettings"> | number
    panelAreaM2?: FloatWithAggregatesFilter<"SystemSettings"> | number
    panelEfficiency?: FloatWithAggregatesFilter<"SystemSettings"> | number
    exportThresholdKw?: FloatWithAggregatesFilter<"SystemSettings"> | number
    co2FactorKgPerKwh?: FloatWithAggregatesFilter<"SystemSettings"> | number
    simulationSpeed?: FloatWithAggregatesFilter<"SystemSettings"> | number
    defaultSolarCapacity?: FloatWithAggregatesFilter<"SystemSettings"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"SystemSettings"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    name: string
    role?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    name: string
    role?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    name: string
    role?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneCreateInput = {
    id?: string
    zoneNumber: number
    name: string
    priority: string
    priorityLevel: number
    defaultConsumption: number
    currentConsumption?: number
    dailyConsumption?: number
    monthlyConsumption?: number
    maxLimit: number
    isConnected?: boolean
    reductionPercent?: number
    color: string
    createdAt?: Date | string
    updatedAt?: Date | string
    appliances?: ApplianceCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateInput = {
    id?: string
    zoneNumber: number
    name: string
    priority: string
    priorityLevel: number
    defaultConsumption: number
    currentConsumption?: number
    dailyConsumption?: number
    monthlyConsumption?: number
    maxLimit: number
    isConnected?: boolean
    reductionPercent?: number
    color: string
    createdAt?: Date | string
    updatedAt?: Date | string
    appliances?: ApplianceUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    priorityLevel?: IntFieldUpdateOperationsInput | number
    defaultConsumption?: FloatFieldUpdateOperationsInput | number
    currentConsumption?: FloatFieldUpdateOperationsInput | number
    dailyConsumption?: FloatFieldUpdateOperationsInput | number
    monthlyConsumption?: FloatFieldUpdateOperationsInput | number
    maxLimit?: FloatFieldUpdateOperationsInput | number
    isConnected?: BoolFieldUpdateOperationsInput | boolean
    reductionPercent?: FloatFieldUpdateOperationsInput | number
    color?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appliances?: ApplianceUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    priorityLevel?: IntFieldUpdateOperationsInput | number
    defaultConsumption?: FloatFieldUpdateOperationsInput | number
    currentConsumption?: FloatFieldUpdateOperationsInput | number
    dailyConsumption?: FloatFieldUpdateOperationsInput | number
    monthlyConsumption?: FloatFieldUpdateOperationsInput | number
    maxLimit?: FloatFieldUpdateOperationsInput | number
    isConnected?: BoolFieldUpdateOperationsInput | boolean
    reductionPercent?: FloatFieldUpdateOperationsInput | number
    color?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    appliances?: ApplianceUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type ZoneCreateManyInput = {
    id?: string
    zoneNumber: number
    name: string
    priority: string
    priorityLevel: number
    defaultConsumption: number
    currentConsumption?: number
    dailyConsumption?: number
    monthlyConsumption?: number
    maxLimit: number
    isConnected?: boolean
    reductionPercent?: number
    color: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    priorityLevel?: IntFieldUpdateOperationsInput | number
    defaultConsumption?: FloatFieldUpdateOperationsInput | number
    currentConsumption?: FloatFieldUpdateOperationsInput | number
    dailyConsumption?: FloatFieldUpdateOperationsInput | number
    monthlyConsumption?: FloatFieldUpdateOperationsInput | number
    maxLimit?: FloatFieldUpdateOperationsInput | number
    isConnected?: BoolFieldUpdateOperationsInput | boolean
    reductionPercent?: FloatFieldUpdateOperationsInput | number
    color?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    priorityLevel?: IntFieldUpdateOperationsInput | number
    defaultConsumption?: FloatFieldUpdateOperationsInput | number
    currentConsumption?: FloatFieldUpdateOperationsInput | number
    dailyConsumption?: FloatFieldUpdateOperationsInput | number
    monthlyConsumption?: FloatFieldUpdateOperationsInput | number
    maxLimit?: FloatFieldUpdateOperationsInput | number
    isConnected?: BoolFieldUpdateOperationsInput | boolean
    reductionPercent?: FloatFieldUpdateOperationsInput | number
    color?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplianceCreateInput = {
    id?: string
    name: string
    category: string
    nominalPower: number
    dailyHours: number
    operatingFreq?: number
    installationDate?: Date | string
    ageYears?: number
    efficiency?: number
    status?: string
    energyClass?: string
    degradationRate?: number
    maintenanceCondition?: string
    baselineKwh?: number
    estimatedDailyKwh?: number
    estimatedMonthlyKwh?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    zone: ZoneCreateNestedOneWithoutAppliancesInput
  }

  export type ApplianceUncheckedCreateInput = {
    id?: string
    name: string
    category: string
    zoneId: string
    nominalPower: number
    dailyHours: number
    operatingFreq?: number
    installationDate?: Date | string
    ageYears?: number
    efficiency?: number
    status?: string
    energyClass?: string
    degradationRate?: number
    maintenanceCondition?: string
    baselineKwh?: number
    estimatedDailyKwh?: number
    estimatedMonthlyKwh?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplianceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutAppliancesNestedInput
  }

  export type ApplianceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplianceCreateManyInput = {
    id?: string
    name: string
    category: string
    zoneId: string
    nominalPower: number
    dailyHours: number
    operatingFreq?: number
    installationDate?: Date | string
    ageYears?: number
    efficiency?: number
    status?: string
    energyClass?: string
    degradationRate?: number
    maintenanceCondition?: string
    baselineKwh?: number
    estimatedDailyKwh?: number
    estimatedMonthlyKwh?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplianceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplianceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatteryCreateInput = {
    id?: string
    batteryNumber: number
    name: string
    capacity: number
    soc: number
    soh?: number
    minSoc?: number
    maxSoc?: number
    maxChargeKw?: number
    maxDischargeKw?: number
    chargingStatus?: string
    priority?: number
    storedEnergy?: number
    availableEnergy?: number
    roundtripEff?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BatteryUncheckedCreateInput = {
    id?: string
    batteryNumber: number
    name: string
    capacity: number
    soc: number
    soh?: number
    minSoc?: number
    maxSoc?: number
    maxChargeKw?: number
    maxDischargeKw?: number
    chargingStatus?: string
    priority?: number
    storedEnergy?: number
    availableEnergy?: number
    roundtripEff?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BatteryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    batteryNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    capacity?: FloatFieldUpdateOperationsInput | number
    soc?: FloatFieldUpdateOperationsInput | number
    soh?: FloatFieldUpdateOperationsInput | number
    minSoc?: FloatFieldUpdateOperationsInput | number
    maxSoc?: FloatFieldUpdateOperationsInput | number
    maxChargeKw?: FloatFieldUpdateOperationsInput | number
    maxDischargeKw?: FloatFieldUpdateOperationsInput | number
    chargingStatus?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    storedEnergy?: FloatFieldUpdateOperationsInput | number
    availableEnergy?: FloatFieldUpdateOperationsInput | number
    roundtripEff?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatteryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    batteryNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    capacity?: FloatFieldUpdateOperationsInput | number
    soc?: FloatFieldUpdateOperationsInput | number
    soh?: FloatFieldUpdateOperationsInput | number
    minSoc?: FloatFieldUpdateOperationsInput | number
    maxSoc?: FloatFieldUpdateOperationsInput | number
    maxChargeKw?: FloatFieldUpdateOperationsInput | number
    maxDischargeKw?: FloatFieldUpdateOperationsInput | number
    chargingStatus?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    storedEnergy?: FloatFieldUpdateOperationsInput | number
    availableEnergy?: FloatFieldUpdateOperationsInput | number
    roundtripEff?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatteryCreateManyInput = {
    id?: string
    batteryNumber: number
    name: string
    capacity: number
    soc: number
    soh?: number
    minSoc?: number
    maxSoc?: number
    maxChargeKw?: number
    maxDischargeKw?: number
    chargingStatus?: string
    priority?: number
    storedEnergy?: number
    availableEnergy?: number
    roundtripEff?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BatteryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    batteryNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    capacity?: FloatFieldUpdateOperationsInput | number
    soc?: FloatFieldUpdateOperationsInput | number
    soh?: FloatFieldUpdateOperationsInput | number
    minSoc?: FloatFieldUpdateOperationsInput | number
    maxSoc?: FloatFieldUpdateOperationsInput | number
    maxChargeKw?: FloatFieldUpdateOperationsInput | number
    maxDischargeKw?: FloatFieldUpdateOperationsInput | number
    chargingStatus?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    storedEnergy?: FloatFieldUpdateOperationsInput | number
    availableEnergy?: FloatFieldUpdateOperationsInput | number
    roundtripEff?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatteryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    batteryNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    capacity?: FloatFieldUpdateOperationsInput | number
    soc?: FloatFieldUpdateOperationsInput | number
    soh?: FloatFieldUpdateOperationsInput | number
    minSoc?: FloatFieldUpdateOperationsInput | number
    maxSoc?: FloatFieldUpdateOperationsInput | number
    maxChargeKw?: FloatFieldUpdateOperationsInput | number
    maxDischargeKw?: FloatFieldUpdateOperationsInput | number
    chargingStatus?: StringFieldUpdateOperationsInput | string
    priority?: IntFieldUpdateOperationsInput | number
    storedEnergy?: FloatFieldUpdateOperationsInput | number
    availableEnergy?: FloatFieldUpdateOperationsInput | number
    roundtripEff?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EnergyReadingCreateInput = {
    id?: string
    timestamp?: Date | string
    solarProduction: number
    totalConsumption: number
    batteryPower: number
    gridImport?: number
    gridExport?: number
    netBalance: number
    state: string
    intervalType?: string
  }

  export type EnergyReadingUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    solarProduction: number
    totalConsumption: number
    batteryPower: number
    gridImport?: number
    gridExport?: number
    netBalance: number
    state: string
    intervalType?: string
  }

  export type EnergyReadingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    solarProduction?: FloatFieldUpdateOperationsInput | number
    totalConsumption?: FloatFieldUpdateOperationsInput | number
    batteryPower?: FloatFieldUpdateOperationsInput | number
    gridImport?: FloatFieldUpdateOperationsInput | number
    gridExport?: FloatFieldUpdateOperationsInput | number
    netBalance?: FloatFieldUpdateOperationsInput | number
    state?: StringFieldUpdateOperationsInput | string
    intervalType?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyReadingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    solarProduction?: FloatFieldUpdateOperationsInput | number
    totalConsumption?: FloatFieldUpdateOperationsInput | number
    batteryPower?: FloatFieldUpdateOperationsInput | number
    gridImport?: FloatFieldUpdateOperationsInput | number
    gridExport?: FloatFieldUpdateOperationsInput | number
    netBalance?: FloatFieldUpdateOperationsInput | number
    state?: StringFieldUpdateOperationsInput | string
    intervalType?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyReadingCreateManyInput = {
    id?: string
    timestamp?: Date | string
    solarProduction: number
    totalConsumption: number
    batteryPower: number
    gridImport?: number
    gridExport?: number
    netBalance: number
    state: string
    intervalType?: string
  }

  export type EnergyReadingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    solarProduction?: FloatFieldUpdateOperationsInput | number
    totalConsumption?: FloatFieldUpdateOperationsInput | number
    batteryPower?: FloatFieldUpdateOperationsInput | number
    gridImport?: FloatFieldUpdateOperationsInput | number
    gridExport?: FloatFieldUpdateOperationsInput | number
    netBalance?: FloatFieldUpdateOperationsInput | number
    state?: StringFieldUpdateOperationsInput | string
    intervalType?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyReadingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    solarProduction?: FloatFieldUpdateOperationsInput | number
    totalConsumption?: FloatFieldUpdateOperationsInput | number
    batteryPower?: FloatFieldUpdateOperationsInput | number
    gridImport?: FloatFieldUpdateOperationsInput | number
    gridExport?: FloatFieldUpdateOperationsInput | number
    netBalance?: FloatFieldUpdateOperationsInput | number
    state?: StringFieldUpdateOperationsInput | string
    intervalType?: StringFieldUpdateOperationsInput | string
  }

  export type SolarProductionCreateInput = {
    id?: string
    timestamp?: Date | string
    powerKw: number
    irradiation: number
    temperature: number
    weatherCondition?: string
  }

  export type SolarProductionUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    powerKw: number
    irradiation: number
    temperature: number
    weatherCondition?: string
  }

  export type SolarProductionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    powerKw?: FloatFieldUpdateOperationsInput | number
    irradiation?: FloatFieldUpdateOperationsInput | number
    temperature?: FloatFieldUpdateOperationsInput | number
    weatherCondition?: StringFieldUpdateOperationsInput | string
  }

  export type SolarProductionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    powerKw?: FloatFieldUpdateOperationsInput | number
    irradiation?: FloatFieldUpdateOperationsInput | number
    temperature?: FloatFieldUpdateOperationsInput | number
    weatherCondition?: StringFieldUpdateOperationsInput | string
  }

  export type SolarProductionCreateManyInput = {
    id?: string
    timestamp?: Date | string
    powerKw: number
    irradiation: number
    temperature: number
    weatherCondition?: string
  }

  export type SolarProductionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    powerKw?: FloatFieldUpdateOperationsInput | number
    irradiation?: FloatFieldUpdateOperationsInput | number
    temperature?: FloatFieldUpdateOperationsInput | number
    weatherCondition?: StringFieldUpdateOperationsInput | string
  }

  export type SolarProductionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    powerKw?: FloatFieldUpdateOperationsInput | number
    irradiation?: FloatFieldUpdateOperationsInput | number
    temperature?: FloatFieldUpdateOperationsInput | number
    weatherCondition?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyTransactionCreateInput = {
    id?: string
    timestamp?: Date | string
    energyKwh: number
    pricePerKwh: number
    totalAmountTnd: number
    type?: string
    status?: string
  }

  export type EnergyTransactionUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    energyKwh: number
    pricePerKwh: number
    totalAmountTnd: number
    type?: string
    status?: string
  }

  export type EnergyTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    energyKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwh?: FloatFieldUpdateOperationsInput | number
    totalAmountTnd?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    energyKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwh?: FloatFieldUpdateOperationsInput | number
    totalAmountTnd?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyTransactionCreateManyInput = {
    id?: string
    timestamp?: Date | string
    energyKwh: number
    pricePerKwh: number
    totalAmountTnd: number
    type?: string
    status?: string
  }

  export type EnergyTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    energyKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwh?: FloatFieldUpdateOperationsInput | number
    totalAmountTnd?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type EnergyTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    energyKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwh?: FloatFieldUpdateOperationsInput | number
    totalAmountTnd?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type SimulationScenarioCreateInput = {
    id?: string
    name: string
    description: string
    solarFactor?: number
    zone1Multiplier?: number
    zone2Multiplier?: number
    zone3Multiplier?: number
    zone4Multiplier?: number
    battery1Soc?: number
    battery2Soc?: number
    battery3Soc?: number
    isPreset?: boolean
    createdAt?: Date | string
  }

  export type SimulationScenarioUncheckedCreateInput = {
    id?: string
    name: string
    description: string
    solarFactor?: number
    zone1Multiplier?: number
    zone2Multiplier?: number
    zone3Multiplier?: number
    zone4Multiplier?: number
    battery1Soc?: number
    battery2Soc?: number
    battery3Soc?: number
    isPreset?: boolean
    createdAt?: Date | string
  }

  export type SimulationScenarioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    solarFactor?: FloatFieldUpdateOperationsInput | number
    zone1Multiplier?: FloatFieldUpdateOperationsInput | number
    zone2Multiplier?: FloatFieldUpdateOperationsInput | number
    zone3Multiplier?: FloatFieldUpdateOperationsInput | number
    zone4Multiplier?: FloatFieldUpdateOperationsInput | number
    battery1Soc?: FloatFieldUpdateOperationsInput | number
    battery2Soc?: FloatFieldUpdateOperationsInput | number
    battery3Soc?: FloatFieldUpdateOperationsInput | number
    isPreset?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SimulationScenarioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    solarFactor?: FloatFieldUpdateOperationsInput | number
    zone1Multiplier?: FloatFieldUpdateOperationsInput | number
    zone2Multiplier?: FloatFieldUpdateOperationsInput | number
    zone3Multiplier?: FloatFieldUpdateOperationsInput | number
    zone4Multiplier?: FloatFieldUpdateOperationsInput | number
    battery1Soc?: FloatFieldUpdateOperationsInput | number
    battery2Soc?: FloatFieldUpdateOperationsInput | number
    battery3Soc?: FloatFieldUpdateOperationsInput | number
    isPreset?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SimulationScenarioCreateManyInput = {
    id?: string
    name: string
    description: string
    solarFactor?: number
    zone1Multiplier?: number
    zone2Multiplier?: number
    zone3Multiplier?: number
    zone4Multiplier?: number
    battery1Soc?: number
    battery2Soc?: number
    battery3Soc?: number
    isPreset?: boolean
    createdAt?: Date | string
  }

  export type SimulationScenarioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    solarFactor?: FloatFieldUpdateOperationsInput | number
    zone1Multiplier?: FloatFieldUpdateOperationsInput | number
    zone2Multiplier?: FloatFieldUpdateOperationsInput | number
    zone3Multiplier?: FloatFieldUpdateOperationsInput | number
    zone4Multiplier?: FloatFieldUpdateOperationsInput | number
    battery1Soc?: FloatFieldUpdateOperationsInput | number
    battery2Soc?: FloatFieldUpdateOperationsInput | number
    battery3Soc?: FloatFieldUpdateOperationsInput | number
    isPreset?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SimulationScenarioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    solarFactor?: FloatFieldUpdateOperationsInput | number
    zone1Multiplier?: FloatFieldUpdateOperationsInput | number
    zone2Multiplier?: FloatFieldUpdateOperationsInput | number
    zone3Multiplier?: FloatFieldUpdateOperationsInput | number
    zone4Multiplier?: FloatFieldUpdateOperationsInput | number
    battery1Soc?: FloatFieldUpdateOperationsInput | number
    battery2Soc?: FloatFieldUpdateOperationsInput | number
    battery3Soc?: FloatFieldUpdateOperationsInput | number
    isPreset?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SimulationResultCreateInput = {
    id?: string
    scenarioName: string
    timestamp?: Date | string
    initialDeficitSurplus: number
    finalDeficitSurplus: number
    zonesShed: string
    batteriesUsed: string
    energyExported?: number
    financialImpactTnd?: number
    decisionLogs: string
  }

  export type SimulationResultUncheckedCreateInput = {
    id?: string
    scenarioName: string
    timestamp?: Date | string
    initialDeficitSurplus: number
    finalDeficitSurplus: number
    zonesShed: string
    batteriesUsed: string
    energyExported?: number
    financialImpactTnd?: number
    decisionLogs: string
  }

  export type SimulationResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scenarioName?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    initialDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    finalDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    zonesShed?: StringFieldUpdateOperationsInput | string
    batteriesUsed?: StringFieldUpdateOperationsInput | string
    energyExported?: FloatFieldUpdateOperationsInput | number
    financialImpactTnd?: FloatFieldUpdateOperationsInput | number
    decisionLogs?: StringFieldUpdateOperationsInput | string
  }

  export type SimulationResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scenarioName?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    initialDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    finalDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    zonesShed?: StringFieldUpdateOperationsInput | string
    batteriesUsed?: StringFieldUpdateOperationsInput | string
    energyExported?: FloatFieldUpdateOperationsInput | number
    financialImpactTnd?: FloatFieldUpdateOperationsInput | number
    decisionLogs?: StringFieldUpdateOperationsInput | string
  }

  export type SimulationResultCreateManyInput = {
    id?: string
    scenarioName: string
    timestamp?: Date | string
    initialDeficitSurplus: number
    finalDeficitSurplus: number
    zonesShed: string
    batteriesUsed: string
    energyExported?: number
    financialImpactTnd?: number
    decisionLogs: string
  }

  export type SimulationResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    scenarioName?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    initialDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    finalDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    zonesShed?: StringFieldUpdateOperationsInput | string
    batteriesUsed?: StringFieldUpdateOperationsInput | string
    energyExported?: FloatFieldUpdateOperationsInput | number
    financialImpactTnd?: FloatFieldUpdateOperationsInput | number
    decisionLogs?: StringFieldUpdateOperationsInput | string
  }

  export type SimulationResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scenarioName?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    initialDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    finalDeficitSurplus?: FloatFieldUpdateOperationsInput | number
    zonesShed?: StringFieldUpdateOperationsInput | string
    batteriesUsed?: StringFieldUpdateOperationsInput | string
    energyExported?: FloatFieldUpdateOperationsInput | number
    financialImpactTnd?: FloatFieldUpdateOperationsInput | number
    decisionLogs?: StringFieldUpdateOperationsInput | string
  }

  export type DistributionDecisionCreateInput = {
    id?: string
    timestamp?: Date | string
    reason: string
    situation: string
    action: string
    affectedEntity: string
    mode?: string
  }

  export type DistributionDecisionUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    reason: string
    situation: string
    action: string
    affectedEntity: string
    mode?: string
  }

  export type DistributionDecisionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    reason?: StringFieldUpdateOperationsInput | string
    situation?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    affectedEntity?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
  }

  export type DistributionDecisionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    reason?: StringFieldUpdateOperationsInput | string
    situation?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    affectedEntity?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
  }

  export type DistributionDecisionCreateManyInput = {
    id?: string
    timestamp?: Date | string
    reason: string
    situation: string
    action: string
    affectedEntity: string
    mode?: string
  }

  export type DistributionDecisionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    reason?: StringFieldUpdateOperationsInput | string
    situation?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    affectedEntity?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
  }

  export type DistributionDecisionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    reason?: StringFieldUpdateOperationsInput | string
    situation?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    affectedEntity?: StringFieldUpdateOperationsInput | string
    mode?: StringFieldUpdateOperationsInput | string
  }

  export type NotificationCreateInput = {
    id?: string
    timestamp?: Date | string
    severity: string
    title: string
    description: string
    entityType?: string | null
    entityId?: string | null
    isRead?: boolean
  }

  export type NotificationUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    severity: string
    title: string
    description: string
    entityType?: string | null
    entityId?: string | null
    isRead?: boolean
  }

  export type NotificationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    isRead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotificationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    isRead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotificationCreateManyInput = {
    id?: string
    timestamp?: Date | string
    severity: string
    title: string
    description: string
    entityType?: string | null
    entityId?: string | null
    isRead?: boolean
  }

  export type NotificationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    isRead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type NotificationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    severity?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    entityType?: NullableStringFieldUpdateOperationsInput | string | null
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    isRead?: BoolFieldUpdateOperationsInput | boolean
  }

  export type TariffVersionCreateInput = {
    id?: string
    name: string
    version: string
    effectiveFrom?: Date | string
    effectiveTo?: Date | string | null
    customerCategory?: string
    powerFeePerKva?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    brackets?: TariffBracketCreateNestedManyWithoutTariffVersionInput
  }

  export type TariffVersionUncheckedCreateInput = {
    id?: string
    name: string
    version: string
    effectiveFrom?: Date | string
    effectiveTo?: Date | string | null
    customerCategory?: string
    powerFeePerKva?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    brackets?: TariffBracketUncheckedCreateNestedManyWithoutTariffVersionInput
  }

  export type TariffVersionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customerCategory?: StringFieldUpdateOperationsInput | string
    powerFeePerKva?: FloatFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    brackets?: TariffBracketUpdateManyWithoutTariffVersionNestedInput
  }

  export type TariffVersionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customerCategory?: StringFieldUpdateOperationsInput | string
    powerFeePerKva?: FloatFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    brackets?: TariffBracketUncheckedUpdateManyWithoutTariffVersionNestedInput
  }

  export type TariffVersionCreateManyInput = {
    id?: string
    name: string
    version: string
    effectiveFrom?: Date | string
    effectiveTo?: Date | string | null
    customerCategory?: string
    powerFeePerKva?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TariffVersionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customerCategory?: StringFieldUpdateOperationsInput | string
    powerFeePerKva?: FloatFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TariffVersionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customerCategory?: StringFieldUpdateOperationsInput | string
    powerFeePerKva?: FloatFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TariffBracketCreateInput = {
    id?: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate?: number
    tariffVersion: TariffVersionCreateNestedOneWithoutBracketsInput
  }

  export type TariffBracketUncheckedCreateInput = {
    id?: string
    tariffVersionId: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate?: number
  }

  export type TariffBracketUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
    tariffVersion?: TariffVersionUpdateOneRequiredWithoutBracketsNestedInput
  }

  export type TariffBracketUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tariffVersionId?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
  }

  export type TariffBracketCreateManyInput = {
    id?: string
    tariffVersionId: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate?: number
  }

  export type TariffBracketUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
  }

  export type TariffBracketUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tariffVersionId?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
  }

  export type ElectricityBillCreateInput = {
    id?: string
    customerType?: string
    contractedPowerKva?: number
    billingPeriodMonths?: number
    startPeriod: Date | string
    endPeriod: Date | string
    totalKwh: number
    solarDeductionKwh?: number
    netKwh: number
    energyCostTnd: number
    fixedPowerFeeTnd: number
    vatTnd: number
    municipalTaxTnd?: number
    energyTransitionTaxTnd?: number
    rttTaxTnd?: number
    totalTtcTnd: number
    isSimulated?: boolean
    createdAt?: Date | string
  }

  export type ElectricityBillUncheckedCreateInput = {
    id?: string
    customerType?: string
    contractedPowerKva?: number
    billingPeriodMonths?: number
    startPeriod: Date | string
    endPeriod: Date | string
    totalKwh: number
    solarDeductionKwh?: number
    netKwh: number
    energyCostTnd: number
    fixedPowerFeeTnd: number
    vatTnd: number
    municipalTaxTnd?: number
    energyTransitionTaxTnd?: number
    rttTaxTnd?: number
    totalTtcTnd: number
    isSimulated?: boolean
    createdAt?: Date | string
  }

  export type ElectricityBillUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerType?: StringFieldUpdateOperationsInput | string
    contractedPowerKva?: FloatFieldUpdateOperationsInput | number
    billingPeriodMonths?: IntFieldUpdateOperationsInput | number
    startPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    endPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    totalKwh?: FloatFieldUpdateOperationsInput | number
    solarDeductionKwh?: FloatFieldUpdateOperationsInput | number
    netKwh?: FloatFieldUpdateOperationsInput | number
    energyCostTnd?: FloatFieldUpdateOperationsInput | number
    fixedPowerFeeTnd?: FloatFieldUpdateOperationsInput | number
    vatTnd?: FloatFieldUpdateOperationsInput | number
    municipalTaxTnd?: FloatFieldUpdateOperationsInput | number
    energyTransitionTaxTnd?: FloatFieldUpdateOperationsInput | number
    rttTaxTnd?: FloatFieldUpdateOperationsInput | number
    totalTtcTnd?: FloatFieldUpdateOperationsInput | number
    isSimulated?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ElectricityBillUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerType?: StringFieldUpdateOperationsInput | string
    contractedPowerKva?: FloatFieldUpdateOperationsInput | number
    billingPeriodMonths?: IntFieldUpdateOperationsInput | number
    startPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    endPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    totalKwh?: FloatFieldUpdateOperationsInput | number
    solarDeductionKwh?: FloatFieldUpdateOperationsInput | number
    netKwh?: FloatFieldUpdateOperationsInput | number
    energyCostTnd?: FloatFieldUpdateOperationsInput | number
    fixedPowerFeeTnd?: FloatFieldUpdateOperationsInput | number
    vatTnd?: FloatFieldUpdateOperationsInput | number
    municipalTaxTnd?: FloatFieldUpdateOperationsInput | number
    energyTransitionTaxTnd?: FloatFieldUpdateOperationsInput | number
    rttTaxTnd?: FloatFieldUpdateOperationsInput | number
    totalTtcTnd?: FloatFieldUpdateOperationsInput | number
    isSimulated?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ElectricityBillCreateManyInput = {
    id?: string
    customerType?: string
    contractedPowerKva?: number
    billingPeriodMonths?: number
    startPeriod: Date | string
    endPeriod: Date | string
    totalKwh: number
    solarDeductionKwh?: number
    netKwh: number
    energyCostTnd: number
    fixedPowerFeeTnd: number
    vatTnd: number
    municipalTaxTnd?: number
    energyTransitionTaxTnd?: number
    rttTaxTnd?: number
    totalTtcTnd: number
    isSimulated?: boolean
    createdAt?: Date | string
  }

  export type ElectricityBillUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerType?: StringFieldUpdateOperationsInput | string
    contractedPowerKva?: FloatFieldUpdateOperationsInput | number
    billingPeriodMonths?: IntFieldUpdateOperationsInput | number
    startPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    endPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    totalKwh?: FloatFieldUpdateOperationsInput | number
    solarDeductionKwh?: FloatFieldUpdateOperationsInput | number
    netKwh?: FloatFieldUpdateOperationsInput | number
    energyCostTnd?: FloatFieldUpdateOperationsInput | number
    fixedPowerFeeTnd?: FloatFieldUpdateOperationsInput | number
    vatTnd?: FloatFieldUpdateOperationsInput | number
    municipalTaxTnd?: FloatFieldUpdateOperationsInput | number
    energyTransitionTaxTnd?: FloatFieldUpdateOperationsInput | number
    rttTaxTnd?: FloatFieldUpdateOperationsInput | number
    totalTtcTnd?: FloatFieldUpdateOperationsInput | number
    isSimulated?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ElectricityBillUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerType?: StringFieldUpdateOperationsInput | string
    contractedPowerKva?: FloatFieldUpdateOperationsInput | number
    billingPeriodMonths?: IntFieldUpdateOperationsInput | number
    startPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    endPeriod?: DateTimeFieldUpdateOperationsInput | Date | string
    totalKwh?: FloatFieldUpdateOperationsInput | number
    solarDeductionKwh?: FloatFieldUpdateOperationsInput | number
    netKwh?: FloatFieldUpdateOperationsInput | number
    energyCostTnd?: FloatFieldUpdateOperationsInput | number
    fixedPowerFeeTnd?: FloatFieldUpdateOperationsInput | number
    vatTnd?: FloatFieldUpdateOperationsInput | number
    municipalTaxTnd?: FloatFieldUpdateOperationsInput | number
    energyTransitionTaxTnd?: FloatFieldUpdateOperationsInput | number
    rttTaxTnd?: FloatFieldUpdateOperationsInput | number
    totalTtcTnd?: FloatFieldUpdateOperationsInput | number
    isSimulated?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonthlyReportCreateInput = {
    id?: string
    month: number
    year: number
    totalSolarKwh: number
    totalConsumptionKwh: number
    selfConsumedKwh: number
    exportedKwh: number
    importedKwh: number
    estimatedBillTnd: number
    savingsTnd: number
    co2AvoidedKg: number
    peakDemandKw: number
    createdAt?: Date | string
  }

  export type MonthlyReportUncheckedCreateInput = {
    id?: string
    month: number
    year: number
    totalSolarKwh: number
    totalConsumptionKwh: number
    selfConsumedKwh: number
    exportedKwh: number
    importedKwh: number
    estimatedBillTnd: number
    savingsTnd: number
    co2AvoidedKg: number
    peakDemandKw: number
    createdAt?: Date | string
  }

  export type MonthlyReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    totalSolarKwh?: FloatFieldUpdateOperationsInput | number
    totalConsumptionKwh?: FloatFieldUpdateOperationsInput | number
    selfConsumedKwh?: FloatFieldUpdateOperationsInput | number
    exportedKwh?: FloatFieldUpdateOperationsInput | number
    importedKwh?: FloatFieldUpdateOperationsInput | number
    estimatedBillTnd?: FloatFieldUpdateOperationsInput | number
    savingsTnd?: FloatFieldUpdateOperationsInput | number
    co2AvoidedKg?: FloatFieldUpdateOperationsInput | number
    peakDemandKw?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonthlyReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    totalSolarKwh?: FloatFieldUpdateOperationsInput | number
    totalConsumptionKwh?: FloatFieldUpdateOperationsInput | number
    selfConsumedKwh?: FloatFieldUpdateOperationsInput | number
    exportedKwh?: FloatFieldUpdateOperationsInput | number
    importedKwh?: FloatFieldUpdateOperationsInput | number
    estimatedBillTnd?: FloatFieldUpdateOperationsInput | number
    savingsTnd?: FloatFieldUpdateOperationsInput | number
    co2AvoidedKg?: FloatFieldUpdateOperationsInput | number
    peakDemandKw?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonthlyReportCreateManyInput = {
    id?: string
    month: number
    year: number
    totalSolarKwh: number
    totalConsumptionKwh: number
    selfConsumedKwh: number
    exportedKwh: number
    importedKwh: number
    estimatedBillTnd: number
    savingsTnd: number
    co2AvoidedKg: number
    peakDemandKw: number
    createdAt?: Date | string
  }

  export type MonthlyReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    totalSolarKwh?: FloatFieldUpdateOperationsInput | number
    totalConsumptionKwh?: FloatFieldUpdateOperationsInput | number
    selfConsumedKwh?: FloatFieldUpdateOperationsInput | number
    exportedKwh?: FloatFieldUpdateOperationsInput | number
    importedKwh?: FloatFieldUpdateOperationsInput | number
    estimatedBillTnd?: FloatFieldUpdateOperationsInput | number
    savingsTnd?: FloatFieldUpdateOperationsInput | number
    co2AvoidedKg?: FloatFieldUpdateOperationsInput | number
    peakDemandKw?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MonthlyReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    month?: IntFieldUpdateOperationsInput | number
    year?: IntFieldUpdateOperationsInput | number
    totalSolarKwh?: FloatFieldUpdateOperationsInput | number
    totalConsumptionKwh?: FloatFieldUpdateOperationsInput | number
    selfConsumedKwh?: FloatFieldUpdateOperationsInput | number
    exportedKwh?: FloatFieldUpdateOperationsInput | number
    importedKwh?: FloatFieldUpdateOperationsInput | number
    estimatedBillTnd?: FloatFieldUpdateOperationsInput | number
    savingsTnd?: FloatFieldUpdateOperationsInput | number
    co2AvoidedKg?: FloatFieldUpdateOperationsInput | number
    peakDemandKw?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsCreateInput = {
    id?: string
    platformName?: string
    currency?: string
    language?: string
    timezone?: string
    operatingMode?: string
    autoSellEnabled?: boolean
    sellPriceTnd?: number
    minBatteryReservePct?: number
    forecastLatitude?: number
    forecastLongitude?: number
    panelAreaM2?: number
    panelEfficiency?: number
    exportThresholdKw?: number
    co2FactorKgPerKwh?: number
    simulationSpeed?: number
    defaultSolarCapacity?: number
    updatedAt?: Date | string
  }

  export type SystemSettingsUncheckedCreateInput = {
    id?: string
    platformName?: string
    currency?: string
    language?: string
    timezone?: string
    operatingMode?: string
    autoSellEnabled?: boolean
    sellPriceTnd?: number
    minBatteryReservePct?: number
    forecastLatitude?: number
    forecastLongitude?: number
    panelAreaM2?: number
    panelEfficiency?: number
    exportThresholdKw?: number
    co2FactorKgPerKwh?: number
    simulationSpeed?: number
    defaultSolarCapacity?: number
    updatedAt?: Date | string
  }

  export type SystemSettingsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    platformName?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    language?: StringFieldUpdateOperationsInput | string
    timezone?: StringFieldUpdateOperationsInput | string
    operatingMode?: StringFieldUpdateOperationsInput | string
    autoSellEnabled?: BoolFieldUpdateOperationsInput | boolean
    sellPriceTnd?: FloatFieldUpdateOperationsInput | number
    minBatteryReservePct?: FloatFieldUpdateOperationsInput | number
    forecastLatitude?: FloatFieldUpdateOperationsInput | number
    forecastLongitude?: FloatFieldUpdateOperationsInput | number
    panelAreaM2?: FloatFieldUpdateOperationsInput | number
    panelEfficiency?: FloatFieldUpdateOperationsInput | number
    exportThresholdKw?: FloatFieldUpdateOperationsInput | number
    co2FactorKgPerKwh?: FloatFieldUpdateOperationsInput | number
    simulationSpeed?: FloatFieldUpdateOperationsInput | number
    defaultSolarCapacity?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    platformName?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    language?: StringFieldUpdateOperationsInput | string
    timezone?: StringFieldUpdateOperationsInput | string
    operatingMode?: StringFieldUpdateOperationsInput | string
    autoSellEnabled?: BoolFieldUpdateOperationsInput | boolean
    sellPriceTnd?: FloatFieldUpdateOperationsInput | number
    minBatteryReservePct?: FloatFieldUpdateOperationsInput | number
    forecastLatitude?: FloatFieldUpdateOperationsInput | number
    forecastLongitude?: FloatFieldUpdateOperationsInput | number
    panelAreaM2?: FloatFieldUpdateOperationsInput | number
    panelEfficiency?: FloatFieldUpdateOperationsInput | number
    exportThresholdKw?: FloatFieldUpdateOperationsInput | number
    co2FactorKgPerKwh?: FloatFieldUpdateOperationsInput | number
    simulationSpeed?: FloatFieldUpdateOperationsInput | number
    defaultSolarCapacity?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsCreateManyInput = {
    id?: string
    platformName?: string
    currency?: string
    language?: string
    timezone?: string
    operatingMode?: string
    autoSellEnabled?: boolean
    sellPriceTnd?: number
    minBatteryReservePct?: number
    forecastLatitude?: number
    forecastLongitude?: number
    panelAreaM2?: number
    panelEfficiency?: number
    exportThresholdKw?: number
    co2FactorKgPerKwh?: number
    simulationSpeed?: number
    defaultSolarCapacity?: number
    updatedAt?: Date | string
  }

  export type SystemSettingsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    platformName?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    language?: StringFieldUpdateOperationsInput | string
    timezone?: StringFieldUpdateOperationsInput | string
    operatingMode?: StringFieldUpdateOperationsInput | string
    autoSellEnabled?: BoolFieldUpdateOperationsInput | boolean
    sellPriceTnd?: FloatFieldUpdateOperationsInput | number
    minBatteryReservePct?: FloatFieldUpdateOperationsInput | number
    forecastLatitude?: FloatFieldUpdateOperationsInput | number
    forecastLongitude?: FloatFieldUpdateOperationsInput | number
    panelAreaM2?: FloatFieldUpdateOperationsInput | number
    panelEfficiency?: FloatFieldUpdateOperationsInput | number
    exportThresholdKw?: FloatFieldUpdateOperationsInput | number
    co2FactorKgPerKwh?: FloatFieldUpdateOperationsInput | number
    simulationSpeed?: FloatFieldUpdateOperationsInput | number
    defaultSolarCapacity?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SystemSettingsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    platformName?: StringFieldUpdateOperationsInput | string
    currency?: StringFieldUpdateOperationsInput | string
    language?: StringFieldUpdateOperationsInput | string
    timezone?: StringFieldUpdateOperationsInput | string
    operatingMode?: StringFieldUpdateOperationsInput | string
    autoSellEnabled?: BoolFieldUpdateOperationsInput | boolean
    sellPriceTnd?: FloatFieldUpdateOperationsInput | number
    minBatteryReservePct?: FloatFieldUpdateOperationsInput | number
    forecastLatitude?: FloatFieldUpdateOperationsInput | number
    forecastLongitude?: FloatFieldUpdateOperationsInput | number
    panelAreaM2?: FloatFieldUpdateOperationsInput | number
    panelEfficiency?: FloatFieldUpdateOperationsInput | number
    exportThresholdKw?: FloatFieldUpdateOperationsInput | number
    co2FactorKgPerKwh?: FloatFieldUpdateOperationsInput | number
    simulationSpeed?: FloatFieldUpdateOperationsInput | number
    defaultSolarCapacity?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ApplianceListRelationFilter = {
    every?: ApplianceWhereInput
    some?: ApplianceWhereInput
    none?: ApplianceWhereInput
  }

  export type ApplianceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ZoneCountOrderByAggregateInput = {
    id?: SortOrder
    zoneNumber?: SortOrder
    name?: SortOrder
    priority?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    isConnected?: SortOrder
    reductionPercent?: SortOrder
    color?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneAvgOrderByAggregateInput = {
    zoneNumber?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    reductionPercent?: SortOrder
  }

  export type ZoneMaxOrderByAggregateInput = {
    id?: SortOrder
    zoneNumber?: SortOrder
    name?: SortOrder
    priority?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    isConnected?: SortOrder
    reductionPercent?: SortOrder
    color?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneMinOrderByAggregateInput = {
    id?: SortOrder
    zoneNumber?: SortOrder
    name?: SortOrder
    priority?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    isConnected?: SortOrder
    reductionPercent?: SortOrder
    color?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneSumOrderByAggregateInput = {
    zoneNumber?: SortOrder
    priorityLevel?: SortOrder
    defaultConsumption?: SortOrder
    currentConsumption?: SortOrder
    dailyConsumption?: SortOrder
    monthlyConsumption?: SortOrder
    maxLimit?: SortOrder
    reductionPercent?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ZoneRelationFilter = {
    is?: ZoneWhereInput
    isNot?: ZoneWhereInput
  }

  export type ApplianceCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    zoneId?: SortOrder
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    installationDate?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    status?: SortOrder
    energyClass?: SortOrder
    degradationRate?: SortOrder
    maintenanceCondition?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplianceAvgOrderByAggregateInput = {
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    degradationRate?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
  }

  export type ApplianceMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    zoneId?: SortOrder
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    installationDate?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    status?: SortOrder
    energyClass?: SortOrder
    degradationRate?: SortOrder
    maintenanceCondition?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplianceMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    zoneId?: SortOrder
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    installationDate?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    status?: SortOrder
    energyClass?: SortOrder
    degradationRate?: SortOrder
    maintenanceCondition?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ApplianceSumOrderByAggregateInput = {
    nominalPower?: SortOrder
    dailyHours?: SortOrder
    operatingFreq?: SortOrder
    ageYears?: SortOrder
    efficiency?: SortOrder
    degradationRate?: SortOrder
    baselineKwh?: SortOrder
    estimatedDailyKwh?: SortOrder
    estimatedMonthlyKwh?: SortOrder
  }

  export type BatteryCountOrderByAggregateInput = {
    id?: SortOrder
    batteryNumber?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    chargingStatus?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BatteryAvgOrderByAggregateInput = {
    batteryNumber?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
  }

  export type BatteryMaxOrderByAggregateInput = {
    id?: SortOrder
    batteryNumber?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    chargingStatus?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BatteryMinOrderByAggregateInput = {
    id?: SortOrder
    batteryNumber?: SortOrder
    name?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    chargingStatus?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BatterySumOrderByAggregateInput = {
    batteryNumber?: SortOrder
    capacity?: SortOrder
    soc?: SortOrder
    soh?: SortOrder
    minSoc?: SortOrder
    maxSoc?: SortOrder
    maxChargeKw?: SortOrder
    maxDischargeKw?: SortOrder
    priority?: SortOrder
    storedEnergy?: SortOrder
    availableEnergy?: SortOrder
    roundtripEff?: SortOrder
  }

  export type EnergyReadingCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
    state?: SortOrder
    intervalType?: SortOrder
  }

  export type EnergyReadingAvgOrderByAggregateInput = {
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
  }

  export type EnergyReadingMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
    state?: SortOrder
    intervalType?: SortOrder
  }

  export type EnergyReadingMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
    state?: SortOrder
    intervalType?: SortOrder
  }

  export type EnergyReadingSumOrderByAggregateInput = {
    solarProduction?: SortOrder
    totalConsumption?: SortOrder
    batteryPower?: SortOrder
    gridImport?: SortOrder
    gridExport?: SortOrder
    netBalance?: SortOrder
  }

  export type SolarProductionCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
    weatherCondition?: SortOrder
  }

  export type SolarProductionAvgOrderByAggregateInput = {
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
  }

  export type SolarProductionMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
    weatherCondition?: SortOrder
  }

  export type SolarProductionMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
    weatherCondition?: SortOrder
  }

  export type SolarProductionSumOrderByAggregateInput = {
    powerKw?: SortOrder
    irradiation?: SortOrder
    temperature?: SortOrder
  }

  export type EnergyTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
    type?: SortOrder
    status?: SortOrder
  }

  export type EnergyTransactionAvgOrderByAggregateInput = {
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
  }

  export type EnergyTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
    type?: SortOrder
    status?: SortOrder
  }

  export type EnergyTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
    type?: SortOrder
    status?: SortOrder
  }

  export type EnergyTransactionSumOrderByAggregateInput = {
    energyKwh?: SortOrder
    pricePerKwh?: SortOrder
    totalAmountTnd?: SortOrder
  }

  export type SimulationScenarioCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
    isPreset?: SortOrder
    createdAt?: SortOrder
  }

  export type SimulationScenarioAvgOrderByAggregateInput = {
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
  }

  export type SimulationScenarioMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
    isPreset?: SortOrder
    createdAt?: SortOrder
  }

  export type SimulationScenarioMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
    isPreset?: SortOrder
    createdAt?: SortOrder
  }

  export type SimulationScenarioSumOrderByAggregateInput = {
    solarFactor?: SortOrder
    zone1Multiplier?: SortOrder
    zone2Multiplier?: SortOrder
    zone3Multiplier?: SortOrder
    zone4Multiplier?: SortOrder
    battery1Soc?: SortOrder
    battery2Soc?: SortOrder
    battery3Soc?: SortOrder
  }

  export type SimulationResultCountOrderByAggregateInput = {
    id?: SortOrder
    scenarioName?: SortOrder
    timestamp?: SortOrder
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    zonesShed?: SortOrder
    batteriesUsed?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
    decisionLogs?: SortOrder
  }

  export type SimulationResultAvgOrderByAggregateInput = {
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
  }

  export type SimulationResultMaxOrderByAggregateInput = {
    id?: SortOrder
    scenarioName?: SortOrder
    timestamp?: SortOrder
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    zonesShed?: SortOrder
    batteriesUsed?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
    decisionLogs?: SortOrder
  }

  export type SimulationResultMinOrderByAggregateInput = {
    id?: SortOrder
    scenarioName?: SortOrder
    timestamp?: SortOrder
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    zonesShed?: SortOrder
    batteriesUsed?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
    decisionLogs?: SortOrder
  }

  export type SimulationResultSumOrderByAggregateInput = {
    initialDeficitSurplus?: SortOrder
    finalDeficitSurplus?: SortOrder
    energyExported?: SortOrder
    financialImpactTnd?: SortOrder
  }

  export type DistributionDecisionCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    reason?: SortOrder
    situation?: SortOrder
    action?: SortOrder
    affectedEntity?: SortOrder
    mode?: SortOrder
  }

  export type DistributionDecisionMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    reason?: SortOrder
    situation?: SortOrder
    action?: SortOrder
    affectedEntity?: SortOrder
    mode?: SortOrder
  }

  export type DistributionDecisionMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    reason?: SortOrder
    situation?: SortOrder
    action?: SortOrder
    affectedEntity?: SortOrder
    mode?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type NotificationCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    isRead?: SortOrder
  }

  export type NotificationMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    isRead?: SortOrder
  }

  export type NotificationMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    severity?: SortOrder
    title?: SortOrder
    description?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    isRead?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type TariffBracketListRelationFilter = {
    every?: TariffBracketWhereInput
    some?: TariffBracketWhereInput
    none?: TariffBracketWhereInput
  }

  export type TariffBracketOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TariffVersionCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    version?: SortOrder
    effectiveFrom?: SortOrder
    effectiveTo?: SortOrder
    customerCategory?: SortOrder
    powerFeePerKva?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TariffVersionAvgOrderByAggregateInput = {
    powerFeePerKva?: SortOrder
  }

  export type TariffVersionMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    version?: SortOrder
    effectiveFrom?: SortOrder
    effectiveTo?: SortOrder
    customerCategory?: SortOrder
    powerFeePerKva?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TariffVersionMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    version?: SortOrder
    effectiveFrom?: SortOrder
    effectiveTo?: SortOrder
    customerCategory?: SortOrder
    powerFeePerKva?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TariffVersionSumOrderByAggregateInput = {
    powerFeePerKva?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type TariffVersionRelationFilter = {
    is?: TariffVersionWhereInput
    isNot?: TariffVersionWhereInput
  }

  export type TariffBracketCountOrderByAggregateInput = {
    id?: SortOrder
    tariffVersionId?: SortOrder
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
  }

  export type TariffBracketAvgOrderByAggregateInput = {
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
  }

  export type TariffBracketMaxOrderByAggregateInput = {
    id?: SortOrder
    tariffVersionId?: SortOrder
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
  }

  export type TariffBracketMinOrderByAggregateInput = {
    id?: SortOrder
    tariffVersionId?: SortOrder
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
  }

  export type TariffBracketSumOrderByAggregateInput = {
    minKwh?: SortOrder
    maxKwh?: SortOrder
    pricePerKwhTnd?: SortOrder
    vatRate?: SortOrder
  }

  export type ElectricityBillCountOrderByAggregateInput = {
    id?: SortOrder
    customerType?: SortOrder
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    startPeriod?: SortOrder
    endPeriod?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
    isSimulated?: SortOrder
    createdAt?: SortOrder
  }

  export type ElectricityBillAvgOrderByAggregateInput = {
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
  }

  export type ElectricityBillMaxOrderByAggregateInput = {
    id?: SortOrder
    customerType?: SortOrder
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    startPeriod?: SortOrder
    endPeriod?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
    isSimulated?: SortOrder
    createdAt?: SortOrder
  }

  export type ElectricityBillMinOrderByAggregateInput = {
    id?: SortOrder
    customerType?: SortOrder
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    startPeriod?: SortOrder
    endPeriod?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
    isSimulated?: SortOrder
    createdAt?: SortOrder
  }

  export type ElectricityBillSumOrderByAggregateInput = {
    contractedPowerKva?: SortOrder
    billingPeriodMonths?: SortOrder
    totalKwh?: SortOrder
    solarDeductionKwh?: SortOrder
    netKwh?: SortOrder
    energyCostTnd?: SortOrder
    fixedPowerFeeTnd?: SortOrder
    vatTnd?: SortOrder
    municipalTaxTnd?: SortOrder
    energyTransitionTaxTnd?: SortOrder
    rttTaxTnd?: SortOrder
    totalTtcTnd?: SortOrder
  }

  export type MonthlyReportCountOrderByAggregateInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
    createdAt?: SortOrder
  }

  export type MonthlyReportAvgOrderByAggregateInput = {
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
  }

  export type MonthlyReportMaxOrderByAggregateInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
    createdAt?: SortOrder
  }

  export type MonthlyReportMinOrderByAggregateInput = {
    id?: SortOrder
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
    createdAt?: SortOrder
  }

  export type MonthlyReportSumOrderByAggregateInput = {
    month?: SortOrder
    year?: SortOrder
    totalSolarKwh?: SortOrder
    totalConsumptionKwh?: SortOrder
    selfConsumedKwh?: SortOrder
    exportedKwh?: SortOrder
    importedKwh?: SortOrder
    estimatedBillTnd?: SortOrder
    savingsTnd?: SortOrder
    co2AvoidedKg?: SortOrder
    peakDemandKw?: SortOrder
  }

  export type SystemSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    platformName?: SortOrder
    currency?: SortOrder
    language?: SortOrder
    timezone?: SortOrder
    operatingMode?: SortOrder
    autoSellEnabled?: SortOrder
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsAvgOrderByAggregateInput = {
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
  }

  export type SystemSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    platformName?: SortOrder
    currency?: SortOrder
    language?: SortOrder
    timezone?: SortOrder
    operatingMode?: SortOrder
    autoSellEnabled?: SortOrder
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    platformName?: SortOrder
    currency?: SortOrder
    language?: SortOrder
    timezone?: SortOrder
    operatingMode?: SortOrder
    autoSellEnabled?: SortOrder
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
    updatedAt?: SortOrder
  }

  export type SystemSettingsSumOrderByAggregateInput = {
    sellPriceTnd?: SortOrder
    minBatteryReservePct?: SortOrder
    forecastLatitude?: SortOrder
    forecastLongitude?: SortOrder
    panelAreaM2?: SortOrder
    panelEfficiency?: SortOrder
    exportThresholdKw?: SortOrder
    co2FactorKgPerKwh?: SortOrder
    simulationSpeed?: SortOrder
    defaultSolarCapacity?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ApplianceCreateNestedManyWithoutZoneInput = {
    create?: XOR<ApplianceCreateWithoutZoneInput, ApplianceUncheckedCreateWithoutZoneInput> | ApplianceCreateWithoutZoneInput[] | ApplianceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ApplianceCreateOrConnectWithoutZoneInput | ApplianceCreateOrConnectWithoutZoneInput[]
    createMany?: ApplianceCreateManyZoneInputEnvelope
    connect?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
  }

  export type ApplianceUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<ApplianceCreateWithoutZoneInput, ApplianceUncheckedCreateWithoutZoneInput> | ApplianceCreateWithoutZoneInput[] | ApplianceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ApplianceCreateOrConnectWithoutZoneInput | ApplianceCreateOrConnectWithoutZoneInput[]
    createMany?: ApplianceCreateManyZoneInputEnvelope
    connect?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ApplianceUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ApplianceCreateWithoutZoneInput, ApplianceUncheckedCreateWithoutZoneInput> | ApplianceCreateWithoutZoneInput[] | ApplianceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ApplianceCreateOrConnectWithoutZoneInput | ApplianceCreateOrConnectWithoutZoneInput[]
    upsert?: ApplianceUpsertWithWhereUniqueWithoutZoneInput | ApplianceUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ApplianceCreateManyZoneInputEnvelope
    set?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    disconnect?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    delete?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    connect?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    update?: ApplianceUpdateWithWhereUniqueWithoutZoneInput | ApplianceUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ApplianceUpdateManyWithWhereWithoutZoneInput | ApplianceUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ApplianceScalarWhereInput | ApplianceScalarWhereInput[]
  }

  export type ApplianceUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<ApplianceCreateWithoutZoneInput, ApplianceUncheckedCreateWithoutZoneInput> | ApplianceCreateWithoutZoneInput[] | ApplianceUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: ApplianceCreateOrConnectWithoutZoneInput | ApplianceCreateOrConnectWithoutZoneInput[]
    upsert?: ApplianceUpsertWithWhereUniqueWithoutZoneInput | ApplianceUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: ApplianceCreateManyZoneInputEnvelope
    set?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    disconnect?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    delete?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    connect?: ApplianceWhereUniqueInput | ApplianceWhereUniqueInput[]
    update?: ApplianceUpdateWithWhereUniqueWithoutZoneInput | ApplianceUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: ApplianceUpdateManyWithWhereWithoutZoneInput | ApplianceUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: ApplianceScalarWhereInput | ApplianceScalarWhereInput[]
  }

  export type ZoneCreateNestedOneWithoutAppliancesInput = {
    create?: XOR<ZoneCreateWithoutAppliancesInput, ZoneUncheckedCreateWithoutAppliancesInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutAppliancesInput
    connect?: ZoneWhereUniqueInput
  }

  export type ZoneUpdateOneRequiredWithoutAppliancesNestedInput = {
    create?: XOR<ZoneCreateWithoutAppliancesInput, ZoneUncheckedCreateWithoutAppliancesInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutAppliancesInput
    upsert?: ZoneUpsertWithoutAppliancesInput
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutAppliancesInput, ZoneUpdateWithoutAppliancesInput>, ZoneUncheckedUpdateWithoutAppliancesInput>
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type TariffBracketCreateNestedManyWithoutTariffVersionInput = {
    create?: XOR<TariffBracketCreateWithoutTariffVersionInput, TariffBracketUncheckedCreateWithoutTariffVersionInput> | TariffBracketCreateWithoutTariffVersionInput[] | TariffBracketUncheckedCreateWithoutTariffVersionInput[]
    connectOrCreate?: TariffBracketCreateOrConnectWithoutTariffVersionInput | TariffBracketCreateOrConnectWithoutTariffVersionInput[]
    createMany?: TariffBracketCreateManyTariffVersionInputEnvelope
    connect?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
  }

  export type TariffBracketUncheckedCreateNestedManyWithoutTariffVersionInput = {
    create?: XOR<TariffBracketCreateWithoutTariffVersionInput, TariffBracketUncheckedCreateWithoutTariffVersionInput> | TariffBracketCreateWithoutTariffVersionInput[] | TariffBracketUncheckedCreateWithoutTariffVersionInput[]
    connectOrCreate?: TariffBracketCreateOrConnectWithoutTariffVersionInput | TariffBracketCreateOrConnectWithoutTariffVersionInput[]
    createMany?: TariffBracketCreateManyTariffVersionInputEnvelope
    connect?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TariffBracketUpdateManyWithoutTariffVersionNestedInput = {
    create?: XOR<TariffBracketCreateWithoutTariffVersionInput, TariffBracketUncheckedCreateWithoutTariffVersionInput> | TariffBracketCreateWithoutTariffVersionInput[] | TariffBracketUncheckedCreateWithoutTariffVersionInput[]
    connectOrCreate?: TariffBracketCreateOrConnectWithoutTariffVersionInput | TariffBracketCreateOrConnectWithoutTariffVersionInput[]
    upsert?: TariffBracketUpsertWithWhereUniqueWithoutTariffVersionInput | TariffBracketUpsertWithWhereUniqueWithoutTariffVersionInput[]
    createMany?: TariffBracketCreateManyTariffVersionInputEnvelope
    set?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    disconnect?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    delete?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    connect?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    update?: TariffBracketUpdateWithWhereUniqueWithoutTariffVersionInput | TariffBracketUpdateWithWhereUniqueWithoutTariffVersionInput[]
    updateMany?: TariffBracketUpdateManyWithWhereWithoutTariffVersionInput | TariffBracketUpdateManyWithWhereWithoutTariffVersionInput[]
    deleteMany?: TariffBracketScalarWhereInput | TariffBracketScalarWhereInput[]
  }

  export type TariffBracketUncheckedUpdateManyWithoutTariffVersionNestedInput = {
    create?: XOR<TariffBracketCreateWithoutTariffVersionInput, TariffBracketUncheckedCreateWithoutTariffVersionInput> | TariffBracketCreateWithoutTariffVersionInput[] | TariffBracketUncheckedCreateWithoutTariffVersionInput[]
    connectOrCreate?: TariffBracketCreateOrConnectWithoutTariffVersionInput | TariffBracketCreateOrConnectWithoutTariffVersionInput[]
    upsert?: TariffBracketUpsertWithWhereUniqueWithoutTariffVersionInput | TariffBracketUpsertWithWhereUniqueWithoutTariffVersionInput[]
    createMany?: TariffBracketCreateManyTariffVersionInputEnvelope
    set?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    disconnect?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    delete?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    connect?: TariffBracketWhereUniqueInput | TariffBracketWhereUniqueInput[]
    update?: TariffBracketUpdateWithWhereUniqueWithoutTariffVersionInput | TariffBracketUpdateWithWhereUniqueWithoutTariffVersionInput[]
    updateMany?: TariffBracketUpdateManyWithWhereWithoutTariffVersionInput | TariffBracketUpdateManyWithWhereWithoutTariffVersionInput[]
    deleteMany?: TariffBracketScalarWhereInput | TariffBracketScalarWhereInput[]
  }

  export type TariffVersionCreateNestedOneWithoutBracketsInput = {
    create?: XOR<TariffVersionCreateWithoutBracketsInput, TariffVersionUncheckedCreateWithoutBracketsInput>
    connectOrCreate?: TariffVersionCreateOrConnectWithoutBracketsInput
    connect?: TariffVersionWhereUniqueInput
  }

  export type TariffVersionUpdateOneRequiredWithoutBracketsNestedInput = {
    create?: XOR<TariffVersionCreateWithoutBracketsInput, TariffVersionUncheckedCreateWithoutBracketsInput>
    connectOrCreate?: TariffVersionCreateOrConnectWithoutBracketsInput
    upsert?: TariffVersionUpsertWithoutBracketsInput
    connect?: TariffVersionWhereUniqueInput
    update?: XOR<XOR<TariffVersionUpdateToOneWithWhereWithoutBracketsInput, TariffVersionUpdateWithoutBracketsInput>, TariffVersionUncheckedUpdateWithoutBracketsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ApplianceCreateWithoutZoneInput = {
    id?: string
    name: string
    category: string
    nominalPower: number
    dailyHours: number
    operatingFreq?: number
    installationDate?: Date | string
    ageYears?: number
    efficiency?: number
    status?: string
    energyClass?: string
    degradationRate?: number
    maintenanceCondition?: string
    baselineKwh?: number
    estimatedDailyKwh?: number
    estimatedMonthlyKwh?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplianceUncheckedCreateWithoutZoneInput = {
    id?: string
    name: string
    category: string
    nominalPower: number
    dailyHours: number
    operatingFreq?: number
    installationDate?: Date | string
    ageYears?: number
    efficiency?: number
    status?: string
    energyClass?: string
    degradationRate?: number
    maintenanceCondition?: string
    baselineKwh?: number
    estimatedDailyKwh?: number
    estimatedMonthlyKwh?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplianceCreateOrConnectWithoutZoneInput = {
    where: ApplianceWhereUniqueInput
    create: XOR<ApplianceCreateWithoutZoneInput, ApplianceUncheckedCreateWithoutZoneInput>
  }

  export type ApplianceCreateManyZoneInputEnvelope = {
    data: ApplianceCreateManyZoneInput | ApplianceCreateManyZoneInput[]
  }

  export type ApplianceUpsertWithWhereUniqueWithoutZoneInput = {
    where: ApplianceWhereUniqueInput
    update: XOR<ApplianceUpdateWithoutZoneInput, ApplianceUncheckedUpdateWithoutZoneInput>
    create: XOR<ApplianceCreateWithoutZoneInput, ApplianceUncheckedCreateWithoutZoneInput>
  }

  export type ApplianceUpdateWithWhereUniqueWithoutZoneInput = {
    where: ApplianceWhereUniqueInput
    data: XOR<ApplianceUpdateWithoutZoneInput, ApplianceUncheckedUpdateWithoutZoneInput>
  }

  export type ApplianceUpdateManyWithWhereWithoutZoneInput = {
    where: ApplianceScalarWhereInput
    data: XOR<ApplianceUpdateManyMutationInput, ApplianceUncheckedUpdateManyWithoutZoneInput>
  }

  export type ApplianceScalarWhereInput = {
    AND?: ApplianceScalarWhereInput | ApplianceScalarWhereInput[]
    OR?: ApplianceScalarWhereInput[]
    NOT?: ApplianceScalarWhereInput | ApplianceScalarWhereInput[]
    id?: StringFilter<"Appliance"> | string
    name?: StringFilter<"Appliance"> | string
    category?: StringFilter<"Appliance"> | string
    zoneId?: StringFilter<"Appliance"> | string
    nominalPower?: FloatFilter<"Appliance"> | number
    dailyHours?: FloatFilter<"Appliance"> | number
    operatingFreq?: FloatFilter<"Appliance"> | number
    installationDate?: DateTimeFilter<"Appliance"> | Date | string
    ageYears?: FloatFilter<"Appliance"> | number
    efficiency?: FloatFilter<"Appliance"> | number
    status?: StringFilter<"Appliance"> | string
    energyClass?: StringFilter<"Appliance"> | string
    degradationRate?: FloatFilter<"Appliance"> | number
    maintenanceCondition?: StringFilter<"Appliance"> | string
    baselineKwh?: FloatFilter<"Appliance"> | number
    estimatedDailyKwh?: FloatFilter<"Appliance"> | number
    estimatedMonthlyKwh?: FloatFilter<"Appliance"> | number
    createdAt?: DateTimeFilter<"Appliance"> | Date | string
    updatedAt?: DateTimeFilter<"Appliance"> | Date | string
  }

  export type ZoneCreateWithoutAppliancesInput = {
    id?: string
    zoneNumber: number
    name: string
    priority: string
    priorityLevel: number
    defaultConsumption: number
    currentConsumption?: number
    dailyConsumption?: number
    monthlyConsumption?: number
    maxLimit: number
    isConnected?: boolean
    reductionPercent?: number
    color: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneUncheckedCreateWithoutAppliancesInput = {
    id?: string
    zoneNumber: number
    name: string
    priority: string
    priorityLevel: number
    defaultConsumption: number
    currentConsumption?: number
    dailyConsumption?: number
    monthlyConsumption?: number
    maxLimit: number
    isConnected?: boolean
    reductionPercent?: number
    color: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneCreateOrConnectWithoutAppliancesInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutAppliancesInput, ZoneUncheckedCreateWithoutAppliancesInput>
  }

  export type ZoneUpsertWithoutAppliancesInput = {
    update: XOR<ZoneUpdateWithoutAppliancesInput, ZoneUncheckedUpdateWithoutAppliancesInput>
    create: XOR<ZoneCreateWithoutAppliancesInput, ZoneUncheckedCreateWithoutAppliancesInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutAppliancesInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutAppliancesInput, ZoneUncheckedUpdateWithoutAppliancesInput>
  }

  export type ZoneUpdateWithoutAppliancesInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    priorityLevel?: IntFieldUpdateOperationsInput | number
    defaultConsumption?: FloatFieldUpdateOperationsInput | number
    currentConsumption?: FloatFieldUpdateOperationsInput | number
    dailyConsumption?: FloatFieldUpdateOperationsInput | number
    monthlyConsumption?: FloatFieldUpdateOperationsInput | number
    maxLimit?: FloatFieldUpdateOperationsInput | number
    isConnected?: BoolFieldUpdateOperationsInput | boolean
    reductionPercent?: FloatFieldUpdateOperationsInput | number
    color?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneUncheckedUpdateWithoutAppliancesInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneNumber?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    priority?: StringFieldUpdateOperationsInput | string
    priorityLevel?: IntFieldUpdateOperationsInput | number
    defaultConsumption?: FloatFieldUpdateOperationsInput | number
    currentConsumption?: FloatFieldUpdateOperationsInput | number
    dailyConsumption?: FloatFieldUpdateOperationsInput | number
    monthlyConsumption?: FloatFieldUpdateOperationsInput | number
    maxLimit?: FloatFieldUpdateOperationsInput | number
    isConnected?: BoolFieldUpdateOperationsInput | boolean
    reductionPercent?: FloatFieldUpdateOperationsInput | number
    color?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TariffBracketCreateWithoutTariffVersionInput = {
    id?: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate?: number
  }

  export type TariffBracketUncheckedCreateWithoutTariffVersionInput = {
    id?: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate?: number
  }

  export type TariffBracketCreateOrConnectWithoutTariffVersionInput = {
    where: TariffBracketWhereUniqueInput
    create: XOR<TariffBracketCreateWithoutTariffVersionInput, TariffBracketUncheckedCreateWithoutTariffVersionInput>
  }

  export type TariffBracketCreateManyTariffVersionInputEnvelope = {
    data: TariffBracketCreateManyTariffVersionInput | TariffBracketCreateManyTariffVersionInput[]
  }

  export type TariffBracketUpsertWithWhereUniqueWithoutTariffVersionInput = {
    where: TariffBracketWhereUniqueInput
    update: XOR<TariffBracketUpdateWithoutTariffVersionInput, TariffBracketUncheckedUpdateWithoutTariffVersionInput>
    create: XOR<TariffBracketCreateWithoutTariffVersionInput, TariffBracketUncheckedCreateWithoutTariffVersionInput>
  }

  export type TariffBracketUpdateWithWhereUniqueWithoutTariffVersionInput = {
    where: TariffBracketWhereUniqueInput
    data: XOR<TariffBracketUpdateWithoutTariffVersionInput, TariffBracketUncheckedUpdateWithoutTariffVersionInput>
  }

  export type TariffBracketUpdateManyWithWhereWithoutTariffVersionInput = {
    where: TariffBracketScalarWhereInput
    data: XOR<TariffBracketUpdateManyMutationInput, TariffBracketUncheckedUpdateManyWithoutTariffVersionInput>
  }

  export type TariffBracketScalarWhereInput = {
    AND?: TariffBracketScalarWhereInput | TariffBracketScalarWhereInput[]
    OR?: TariffBracketScalarWhereInput[]
    NOT?: TariffBracketScalarWhereInput | TariffBracketScalarWhereInput[]
    id?: StringFilter<"TariffBracket"> | string
    tariffVersionId?: StringFilter<"TariffBracket"> | string
    minKwh?: FloatFilter<"TariffBracket"> | number
    maxKwh?: FloatFilter<"TariffBracket"> | number
    pricePerKwhTnd?: FloatFilter<"TariffBracket"> | number
    vatRate?: FloatFilter<"TariffBracket"> | number
  }

  export type TariffVersionCreateWithoutBracketsInput = {
    id?: string
    name: string
    version: string
    effectiveFrom?: Date | string
    effectiveTo?: Date | string | null
    customerCategory?: string
    powerFeePerKva?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TariffVersionUncheckedCreateWithoutBracketsInput = {
    id?: string
    name: string
    version: string
    effectiveFrom?: Date | string
    effectiveTo?: Date | string | null
    customerCategory?: string
    powerFeePerKva?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TariffVersionCreateOrConnectWithoutBracketsInput = {
    where: TariffVersionWhereUniqueInput
    create: XOR<TariffVersionCreateWithoutBracketsInput, TariffVersionUncheckedCreateWithoutBracketsInput>
  }

  export type TariffVersionUpsertWithoutBracketsInput = {
    update: XOR<TariffVersionUpdateWithoutBracketsInput, TariffVersionUncheckedUpdateWithoutBracketsInput>
    create: XOR<TariffVersionCreateWithoutBracketsInput, TariffVersionUncheckedCreateWithoutBracketsInput>
    where?: TariffVersionWhereInput
  }

  export type TariffVersionUpdateToOneWithWhereWithoutBracketsInput = {
    where?: TariffVersionWhereInput
    data: XOR<TariffVersionUpdateWithoutBracketsInput, TariffVersionUncheckedUpdateWithoutBracketsInput>
  }

  export type TariffVersionUpdateWithoutBracketsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customerCategory?: StringFieldUpdateOperationsInput | string
    powerFeePerKva?: FloatFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TariffVersionUncheckedUpdateWithoutBracketsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    version?: StringFieldUpdateOperationsInput | string
    effectiveFrom?: DateTimeFieldUpdateOperationsInput | Date | string
    effectiveTo?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customerCategory?: StringFieldUpdateOperationsInput | string
    powerFeePerKva?: FloatFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplianceCreateManyZoneInput = {
    id?: string
    name: string
    category: string
    nominalPower: number
    dailyHours: number
    operatingFreq?: number
    installationDate?: Date | string
    ageYears?: number
    efficiency?: number
    status?: string
    energyClass?: string
    degradationRate?: number
    maintenanceCondition?: string
    baselineKwh?: number
    estimatedDailyKwh?: number
    estimatedMonthlyKwh?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ApplianceUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplianceUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApplianceUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    nominalPower?: FloatFieldUpdateOperationsInput | number
    dailyHours?: FloatFieldUpdateOperationsInput | number
    operatingFreq?: FloatFieldUpdateOperationsInput | number
    installationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    ageYears?: FloatFieldUpdateOperationsInput | number
    efficiency?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    energyClass?: StringFieldUpdateOperationsInput | string
    degradationRate?: FloatFieldUpdateOperationsInput | number
    maintenanceCondition?: StringFieldUpdateOperationsInput | string
    baselineKwh?: FloatFieldUpdateOperationsInput | number
    estimatedDailyKwh?: FloatFieldUpdateOperationsInput | number
    estimatedMonthlyKwh?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TariffBracketCreateManyTariffVersionInput = {
    id?: string
    minKwh: number
    maxKwh: number
    pricePerKwhTnd: number
    vatRate?: number
  }

  export type TariffBracketUpdateWithoutTariffVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
  }

  export type TariffBracketUncheckedUpdateWithoutTariffVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
  }

  export type TariffBracketUncheckedUpdateManyWithoutTariffVersionInput = {
    id?: StringFieldUpdateOperationsInput | string
    minKwh?: FloatFieldUpdateOperationsInput | number
    maxKwh?: FloatFieldUpdateOperationsInput | number
    pricePerKwhTnd?: FloatFieldUpdateOperationsInput | number
    vatRate?: FloatFieldUpdateOperationsInput | number
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use ZoneCountOutputTypeDefaultArgs instead
     */
    export type ZoneCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ZoneCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TariffVersionCountOutputTypeDefaultArgs instead
     */
    export type TariffVersionCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TariffVersionCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ZoneDefaultArgs instead
     */
    export type ZoneArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ZoneDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ApplianceDefaultArgs instead
     */
    export type ApplianceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ApplianceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BatteryDefaultArgs instead
     */
    export type BatteryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BatteryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use EnergyReadingDefaultArgs instead
     */
    export type EnergyReadingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = EnergyReadingDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SolarProductionDefaultArgs instead
     */
    export type SolarProductionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SolarProductionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use EnergyTransactionDefaultArgs instead
     */
    export type EnergyTransactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = EnergyTransactionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SimulationScenarioDefaultArgs instead
     */
    export type SimulationScenarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SimulationScenarioDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SimulationResultDefaultArgs instead
     */
    export type SimulationResultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SimulationResultDefaultArgs<ExtArgs>
    /**
     * @deprecated Use DistributionDecisionDefaultArgs instead
     */
    export type DistributionDecisionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DistributionDecisionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use NotificationDefaultArgs instead
     */
    export type NotificationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = NotificationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TariffVersionDefaultArgs instead
     */
    export type TariffVersionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TariffVersionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TariffBracketDefaultArgs instead
     */
    export type TariffBracketArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TariffBracketDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ElectricityBillDefaultArgs instead
     */
    export type ElectricityBillArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ElectricityBillDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MonthlyReportDefaultArgs instead
     */
    export type MonthlyReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MonthlyReportDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SystemSettingsDefaultArgs instead
     */
    export type SystemSettingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SystemSettingsDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}