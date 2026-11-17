import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun,
  Zap,
  BatteryCharging,
  Layers,
  Coins,
  RefreshCw,
  Sparkles,
  Cloud,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useSystem } from '../context/SystemContext';
import { useLanguage } from '../context/LanguageContext';
import { localizedEntityName } from '../i18n/localize';
import { api } from '../services/api';
import { formatCountdown, formatHoursMinutes } from '../services/survivalService';
import { StatCard } from '../components/ui/StatCard';
import { SurvivalHorizonWidget } from '../components/ui/SurvivalHorizonWidget';
import { EnergyFlowDiagram } from '../components/energy-flow/EnergyFlowDiagram';
import { Zone } from '../types';

const TOOLTIP_STYLE = {
  backgroundColor: '#0F172A',
  borderColor: '#334155',
  borderRadius: '12px',
  color: '#fff',
};

/** Deterministic clear-sky curve used only when historical telemetry is empty. */
function clearSkySolarKw(hour: number): number {
  if (hour < 6 || hour > 18.5) return 0;
  return Number((16.5 * Math.sin(((hour - 6) / 12.5) * Math.PI)).toFixed(2));
}

export const OverviewPage: React.FC = () => {
  const {
    kpis,
    refreshSystem,
    zones: contextZones,
    batteries,
    forecast,
    survival,
    weather,
    effectiveMinSocReservePct,
    isBlackout,
    shedZones,
    zoneBoost,
  } = useSystem();
  const { t, language } = useLanguage();

  const [historyData, setHistoryData] = useState<any[]>([]);
  const [dateRange, setDateRange] = useState<string>('7d');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchData = async () => {
    try {
      const histRes = await api.getHistoricalAnalytics({ dateRange });
      setHistoryData(histRes.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [dateRange]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([refreshSystem(), fetchData()]);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  // Island mode only changes the UI/API view of zones; seeded operator data stays intact.
  // Shedding is staged: Zone 4 first, Zone 3 second. A temporary boost may
  // restore Zone 3 for one hour.
  const zones: Zone[] = contextZones.map((zone) => {
    const shed = shedZones.includes(zone.zoneNumber) && zoneBoost?.zoneNumber !== zone.zoneNumber;
    if (!shed) {
      return zoneBoost?.zoneNumber === zone.zoneNumber
        ? { ...zone, currentConsumption: Number((zone.currentConsumption * 1.25).toFixed(2)) }
        : zone;
    }
    return { ...zone, currentConsumption: 0, isConnected: false, reductionPercent: 100 };
  });

  const zonePieData = zones.map((z) => ({
    name: localizedEntityName(z.name, t),
    value: z.currentConsumption,
    color: z.color,
  }));

  const fallbackHistory = useMemo(() => {
    const startHour = new Date().getHours();
    return Array.from({ length: 24 }, (_, index) => {
      const hour = (startHour - 23 + index + 24) % 24;
      const predicted = clearSkySolarKw(hour);
      const actual = Number((predicted * 0.88).toFixed(2));
      const consumption = Number((14 + 2.5 * Math.sin(((hour - 6) / 12) * Math.PI) + (hour >= 18 ? 1.5 : 0)).toFixed(2));
      return {
        formattedTime: `${String(hour).padStart(2, '0')}:00`,
        solarProduction: actual,
        clearSkySolar: predicted,
        consumption,
        batteryPower: Number(((actual - consumption) * 0.6).toFixed(2)),
        netBalance: Number((actual - consumption).toFixed(2)),
      };
    });
  }, [historyData, forecast]);

  const chartRows = historyData.slice(-24).length ? historyData.slice(-24) : fallbackHistory;
  const chartData = chartRows.map((row, index) => ({
    ...row,
    predictedSolar: forecast[index]?.predictedSolarKw ?? row.clearSkySolar ?? null,
  }));

  const stateColor = isBlackout
    ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
    : kpis?.systemState === 'SURPLUS'
      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
      : kpis?.systemState === 'DEFICIT'
      ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
      : 'bg-blue-500/20 text-blue-400 border-blue-500/40';

  const locale = language === 'fr' ? 'fr-FR' : 'en-US';
  const formatClock = (date: Date | null) => date
    ? date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
    : '--:--';

  const emergencyDeadline = survival?.zone2ShedAt ?? null;
  const emergencySeconds = emergencyDeadline
    ? Math.max(0, (emergencyDeadline.getTime() - now.getTime()) / 1000)
    : 0;

  const survivalSummary = isBlackout
    ? t('survival_summary_blackout', {
        countdown: formatCountdown(emergencySeconds),
        time: formatClock(emergencyDeadline),
      })
    : t('survival_summary', {
        hours: survival ? formatHoursMinutes(survival.criticalHours) : '--',
        time: formatClock(survival?.zone3ShedAt ?? null),
      });

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner / Hero Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-[#101B2D] to-slate-900 border border-slate-800 text-white shadow-xl">
        <div className="min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
              {t('nav_overview')}
            </h1>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${stateColor}`}>
              ● {isBlackout ? t('blackout_active') : kpis?.systemState ? t(kpis.systemState.toLowerCase()) : t('balanced')}
            </span>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {t('overview_subtitle')}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300">
              <Cloud className="w-3.5 h-3.5 text-sky-400" />
              {t('weather_cloud_cover')}: {weather?.cloudCoverPct ?? '--'}%
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300">
              <BatteryCharging className="w-3.5 h-3.5 text-purple-400" />
              {t('weather_dynamic_reserve')}: {effectiveMinSocReservePct}%
            </span>
            {weather?.heavyCloud && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-semibold">
                <ShieldAlert className="w-3.5 h-3.5" />
                {t('weather_cloud_alert')}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Date range selector */}
          <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700 text-xs">
            {[
              { id: 'today', label: t('filter_today') },
              { id: '7d', label: t('filter_7d') },
              { id: '30d', label: t('filter_30d') },
            ].map((r) => (
              <button
                key={r.id}
                onClick={() => setDateRange(r.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  dateRange === r.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
            title={t('refresh')}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title={t('kpi_solar_production')}
          value={kpis?.solarProductionKw ?? 14.8}
          unit="kW"
          trend="up"
          trendValue="+12.4%"
          comparison={t('comparison_vs_yesterday')}
          icon={Sun}
          iconColor="text-amber-500"
          glowColor="solar"
        />

        <StatCard
          title={t('kpi_total_consumption')}
          value={kpis?.totalConsumptionKw ?? 16.0}
          unit="kW"
          trend={kpis?.netPowerBalanceKw && kpis.netPowerBalanceKw < 0 ? 'down' : 'up'}
          trendValue={kpis?.netPowerBalanceKw && kpis.netPowerBalanceKw < 0 ? t('deficit') : t('surplus')}
          comparison={`${t('comparison_demand')}: ${kpis?.requestedConsumptionKw ?? 16.0} kW`}
          icon={Zap}
          iconColor="text-rose-500"
        />

        <StatCard
          title={t('kpi_battery_energy')}
          value={kpis?.availableBatteryEnergyKwh ?? 32.5}
          unit="kWh"
          trend="neutral"
          trendValue={t('badge_3_banks')}
          comparison={`${t('comparison_nominal')}: 45 kWh`}
          icon={BatteryCharging}
          iconColor="text-purple-500"
          glowColor="battery"
        />

        <StatCard
          title={t('kpi_avg_battery_soc')}
          value={kpis?.avgBatteryChargePct ?? 70.0}
          unit="%"
          trend="up"
          trendValue="B1: 95%"
          comparison={t('comparison_healthy_reserve')}
          icon={BatteryCharging}
          iconColor="text-purple-400"
          glowColor="battery"
        />

        <StatCard
          title={t('kpi_active_zones')}
          value={`${kpis?.activeZonesCount ?? 4} / 4`}
          unit="Zones"
          trend="neutral"
          trendValue={isBlackout ? t('blackout_active') : t('comparison_online')}
          comparison={isBlackout ? t('blackout_zone_filter') : `Z1 - Z4 ${t('comparison_connected')}`}
          icon={Layers}
          iconColor="text-blue-500"
          glowColor="blue"
        />

        <StatCard
          title={t('kpi_total_sold')}
          value={kpis?.totalEnergySoldKwh ?? 124.6}
          unit="kWh"
          trend="up"
          trendValue={`+${kpis?.totalRevenueSoldTnd ?? 31.15} TND`}
          comparison="@ 0.250 TND/kWh"
          icon={Coins}
          iconColor="text-emerald-500"
          glowColor="green"
        />
      </div>

      {/* Survival Horizon Autonomy Widget (shared with /zones) */}
      <SurvivalHorizonWidget />

      {/* Energy Flow Visualization Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 min-w-0">
            <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <span className="truncate">{t('flow_title')}</span>
          </h2>
          <span className={`text-xs text-right flex-shrink-0 ${isBlackout ? 'text-rose-500 font-semibold' : 'text-slate-500 dark:text-slate-400'}`}>
            {isBlackout ? t('blackout_zone_filter') : t('flow_auto_balance_active')}
          </span>
        </div>
        <EnergyFlowDiagram
          kpis={kpis}
          zones={zones}
          batteries={batteries}
          isBlackout={isBlackout}
          shedZones={shedZones}
          boostedZone={zoneBoost?.active ? zoneBoost.zoneNumber : null}
        />
      </section>

      {/* Overview Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Solar Production vs Electricity Consumption */}
        <div className="flex flex-col min-w-0 overflow-hidden p-6 rounded-2xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="min-w-0">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {t('chart_solar_vs_load')}
              </h3>
              <p className="text-xs text-slate-400">{t('chart_solar_vs_load_desc')}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-amber-500">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                {t('series_solar')}
              </span>
              <span className="flex items-center gap-1.5 text-rose-500">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                {t('series_load')}
              </span>
              <span className="flex items-center gap-1.5 text-sky-400">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-sky-400" />
                {t('series_predicted_solar')}
              </span>
            </div>
          </div>

          <div className="relative h-80 min-h-[320px] w-full min-w-0 rounded-xl bg-white dark:bg-[#101B2D]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="solarColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="consColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="formattedTime" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} unit=" kW" />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Area
                  type="monotone"
                  dataKey="solarProduction"
                  stroke="#F59E0B"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#solarColor)"
                  name={t('series_solar')}
                />
                <Area
                  type="monotone"
                  dataKey="predictedSolar"
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                  fill="none"
                  connectNulls
                  name={t('series_predicted_solar')}
                />
                <Area
                  type="monotone"
                  dataKey="consumption"
                  stroke="#EF4444"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#consColor)"
                  name={t('series_load')}
                />
              </AreaChart>
            </ResponsiveContainer>
            {chartData.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                {t('chart_no_data')}
              </div>
            )}
          </div>
        </div>

        {/* Chart 2: Battery Charge & Storage History */}
        <div className="flex flex-col min-w-0 overflow-hidden p-6 rounded-2xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4 gap-3">
            <div className="min-w-0">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {t('chart_battery_charge_history')}
              </h3>
              <p className="text-xs text-slate-400">{t('chart_battery_charge_desc')}</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/30 shrink-0">
              {t('badge_3_banks')}
            </span>
          </div>

          <div className="relative h-80 min-h-[320px] w-full min-w-0 rounded-xl bg-white dark:bg-[#101B2D]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="batteryFlowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="formattedTime" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} unit=" kW" />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Area
                  type="monotone"
                  dataKey="batteryPower"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  fill="url(#batteryFlowGrad)"
                  name={t('series_batteries')}
                />
              </AreaChart>
            </ResponsiveContainer>
            {chartData.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                {t('chart_no_data')}
              </div>
            )}
          </div>
        </div>

        {/* Chart 3: Energy Distribution by Zone */}
        <div className="flex flex-col min-w-0 overflow-hidden p-6 rounded-2xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('chart_zone_breakdown')}
            </h3>
            <p className="text-xs text-slate-400">{t('chart_zone_breakdown_desc')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 items-stretch gap-4 h-80 min-h-[320px] min-w-0">
            <div className="h-80 min-h-[320px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={zonePieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {zonePieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 self-center min-w-0">
              {zones.map((z) => (
                <div key={z.id} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-3 h-3 rounded-md flex-shrink-0" style={{ backgroundColor: z.color }} />
                    <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                      {localizedEntityName(z.name, t)}
                    </span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white shrink-0">
                    {isBlackout && z.zoneNumber > 2 ? t('status_shed') : `${z.currentConsumption} kW (P${z.priorityLevel})`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 4: Daily Energy Balance */}
        <div className="flex flex-col min-w-0 overflow-hidden p-6 rounded-2xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('chart_net_power_balance')}
            </h3>
            <p className="text-xs text-slate-400">{t('chart_net_power_desc')}</p>
          </div>

          <div className="relative h-80 min-h-[320px] w-full min-w-0 rounded-xl bg-white dark:bg-[#101B2D]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.slice(-16)} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="formattedTime" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} unit=" kW" />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar
                  dataKey="netBalance"
                  fill="#2563EB"
                  radius={[4, 4, 0, 0]}
                  name={t('series_net_balance')}
                />
              </BarChart>
            </ResponsiveContainer>
            {chartData.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                {t('chart_no_data')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
