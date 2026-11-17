import React, { useState, useEffect, useMemo } from 'react';
import {
  BatteryCharging,
  BatteryMedium,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Edit2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { api } from '../services/api';
import { Battery } from '../types';
import { Modal } from '../components/ui/Modal';
import { useLanguage } from '../context/LanguageContext';
import { localizedEntityName } from '../i18n/localize';

interface BatteryMetric {
  bank: Battery;
  capacity: number;
  storedEnergy: number;
  soc: number;
  minSoc: number;
  maxSoc: number;
  reserveKwh: number;
  maxEnergyKwh: number;
  availableKwh: number;
  availablePct: number;
  dataKey: string;
  color: string;
}

const BATTERY_CHART_COLORS = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B'];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Derive every chart value from the live battery bank record. */
function deriveBatteryMetric(bank: Battery, index: number): BatteryMetric {
  const capacity = Math.max(0, Number(bank.capacity) || 0);
  const reportedStored = Number(bank.storedEnergy);
  const storedEnergy = clamp(
    Number.isFinite(reportedStored) ? reportedStored : (capacity * Number(bank.soc || 0)) / 100,
    0,
    capacity,
  );
  const soc = capacity > 0 ? (storedEnergy / capacity) * 100 : 0;
  const minSoc = clamp(Number(bank.minSoc) || 0, 0, 100);
  const maxSoc = clamp(Number(bank.maxSoc) || 100, minSoc, 100);
  const reserveKwh = (capacity * minSoc) / 100;
  const maxEnergyKwh = (capacity * maxSoc) / 100;
  const availableKwh = Math.max(0, Math.min(storedEnergy, maxEnergyKwh) - reserveKwh);
  const availablePct = capacity > 0 ? (availableKwh / capacity) * 100 : 0;

  return {
    bank,
    capacity,
    storedEnergy,
    soc,
    minSoc,
    maxSoc,
    reserveKwh,
    maxEnergyKwh,
    availableKwh,
    availablePct,
    dataKey: `B${bank.batteryNumber || index + 1}`,
    color: BATTERY_CHART_COLORS[index % BATTERY_CHART_COLORS.length],
  };
}

const CapacityTooltip = ({ active, payload, label, metrics, t }: any) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900/95 border border-slate-700 rounded-xl shadow-2xl px-3 py-2 text-xs text-white pointer-events-none">
      <p className="font-bold mb-1.5">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry: any) => {
          const metric: BatteryMetric | undefined = metrics.find(
            (item: BatteryMetric) => item.dataKey === entry.dataKey,
          );
          let detail = `${Number(entry.value || 0).toFixed(1)} kWh`;
          if (metric && entry.dataKey === 'stored') {
            detail = `${metric.storedEnergy.toFixed(1)} kWh · SOC ${metric.soc.toFixed(1)}%`;
          } else if (metric && entry.dataKey === 'reserve') {
            detail = `${metric.reserveKwh.toFixed(1)} kWh · ${t('battery_min')} ${metric.minSoc}%`;
          } else if (metric && entry.dataKey === 'available') {
            detail = `${metric.availableKwh.toFixed(1)} kWh · ${metric.availablePct.toFixed(1)}%`;
          }

          return (
            <div key={entry.dataKey} className="space-y-0.5">
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  {entry.name}
                </span>
                <span className="font-bold font-mono">{detail}</span>
              </div>
              {metric && (
                <p className="pl-3.5 text-[10px] text-slate-400 font-mono">
                  {t('battery_min')} {metric.minSoc}% · {metric.reserveKwh.toFixed(1)} kWh |{' '}
                  {t('battery_max_label')} {metric.maxSoc}% · {metric.maxEnergyKwh.toFixed(1)} kWh
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SocTooltip = ({ active, payload, label, metrics, t }: any) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900/95 border border-slate-700 rounded-xl shadow-2xl px-3 py-2 text-xs text-white pointer-events-none">
      <p className="font-bold mb-1.5">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry: any) => {
          const metric: BatteryMetric | undefined = metrics.find(
            (item: BatteryMetric) => item.dataKey === entry.dataKey,
          );
          const socValue = Number(entry.value || 0);
          const storedKwh = metric ? (metric.capacity * socValue) / 100 : 0;
          return (
            <div key={entry.dataKey} className="space-y-0.5">
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  {entry.name}
                </span>
                <span className="font-bold font-mono">
                  {socValue.toFixed(1)}% · {storedKwh.toFixed(1)} kWh
                </span>
              </div>
              {metric && (
                <p className="pl-3.5 text-[10px] text-slate-400 font-mono">
                  {t('battery_min')} {metric.minSoc}% · {metric.reserveKwh.toFixed(1)} kWh |{' '}
                  {t('battery_max_label')} {metric.maxSoc}% · {metric.maxEnergyKwh.toFixed(1)} kWh
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const BatteryPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [batteries, setBatteries] = useState<Battery[]>([]);
  const [selectedBattery, setSelectedBattery] = useState<Battery | null>(null);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);

  // Simulation test amount
  const [simAmountKw, setSimAmountKw] = useState(2.5);

  // Edit config state
  const [editCapacity, setEditCapacity] = useState(20);
  const [editMinSoc, setEditMinSoc] = useState(20);
  const [editMaxSoc, setEditMaxSoc] = useState(98);
  const [editPriority, setEditPriority] = useState(1);
  const [editMaxChargeRate, setEditMaxChargeRate] = useState(6);
  const [editMaxDischargeRate, setEditMaxDischargeRate] = useState(6);

  const fetchBatteries = async () => {
    try {
      const res = await api.getBatteries();
      setBatteries(res);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBatteries();
    const interval = setInterval(fetchBatteries, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSimulateAction = async (b: Battery, action: 'CHARGE' | 'DISCHARGE') => {
    try {
      const updated = await api.simulateBatteryAction(b.id, action, simAmountKw);
      setBatteries(prev => prev.map(item => item.id === b.id ? updated : item));
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenConfig = (b: Battery) => {
    setSelectedBattery(b);
    setEditCapacity(b.capacity);
    setEditMinSoc(b.minSoc);
    setEditMaxSoc(b.maxSoc);
    setEditPriority(b.priority);
    setEditMaxChargeRate(b.maxChargeKw);
    setEditMaxDischargeRate(b.maxDischargeKw);
    setIsConfigModalOpen(true);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBattery) return;
    try {
      const updated = await api.updateBattery(selectedBattery.id, {
        capacity: Number(editCapacity),
        minSoc: Number(editMinSoc),
        maxSoc: Number(editMaxSoc),
        priority: Number(editPriority),
        maxChargeKw: Number(editMaxChargeRate),
        maxDischargeKw: Number(editMaxDischargeRate),
      });
      setBatteries(prev => prev.map(item => item.id === selectedBattery.id ? updated : item));
      setIsConfigModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  // Every chart value is derived from the live bank records: nominal capacity,
  // stored kWh, min/max SOC cutoffs and the configured charge/discharge rates.
  const batteryMetrics = useMemo(
    () => batteries.map(deriveBatteryMetric),
    [batteries],
  );

  const locale = language === 'fr' ? 'fr-FR' : 'en-US';

  const socHistory = useMemo(() => {
    if (batteryMetrics.length === 0) return [];
    const now = Date.now();

    return Array.from({ length: 24 }, (_, index) => {
      const hoursAgo = 23 - index;
      const pointTime = new Date(now - hoursAgo * 3600 * 1000);
      const hour = pointTime.getHours();
      // Deterministic solar-shaped variation, peaking around midday.
      const solarShape = Math.sin(((hour - 6) / 12) * Math.PI);
      const point: Record<string, string | number> = {
        time: pointTime.toLocaleTimeString(locale, {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      };

      batteryMetrics.forEach((metric) => {
        let value = metric.soc;
        if (metric.bank.chargingStatus === 'CHARGING' && metric.capacity > 0) {
          value = metric.soc - (metric.bank.maxChargeKw * hoursAgo * 100) / metric.capacity;
        } else if (metric.bank.chargingStatus === 'DISCHARGING' && metric.capacity > 0) {
          value = metric.soc + (metric.bank.maxDischargeKw * hoursAgo * 100) / metric.capacity;
        } else {
          value = metric.soc + solarShape * 4;
        }

        value = clamp(value, metric.minSoc, metric.maxSoc);
        if (hoursAgo === 0) value = metric.soc;
        point[metric.dataKey] = Number(value.toFixed(1));
      });

      return point;
    });
  }, [batteryMetrics, locale]);

  const comparisonData = useMemo(() => batteryMetrics.map((metric) => ({
    name: `${t('battery_bank')} ${metric.bank.batteryNumber}`,
    capacity: Number(metric.capacity.toFixed(2)),
    stored: Number(metric.storedEnergy.toFixed(2)),
    reserve: Number(metric.reserveKwh.toFixed(2)),
    available: Number(metric.availableKwh.toFixed(2)),
    socPct: Number(metric.soc.toFixed(1)),
    minSoc: metric.minSoc,
    maxSoc: metric.maxSoc,
    maxKwh: Number(metric.maxEnergyKwh.toFixed(2)),
    availablePct: Number(metric.availablePct.toFixed(1)),
  })), [batteryMetrics, t]);

  const totals = useMemo(() => {
    const totalCapacity = batteryMetrics.reduce((sum, metric) => sum + metric.capacity, 0);
    const totalStored = batteryMetrics.reduce((sum, metric) => sum + metric.storedEnergy, 0);
    const totalReserve = batteryMetrics.reduce((sum, metric) => sum + metric.reserveKwh, 0);
    const totalAvailable = batteryMetrics.reduce((sum, metric) => sum + metric.availableKwh, 0);
    return {
      totalCapacity,
      totalStored,
      totalReserve,
      totalAvailable,
      totalSocPct: totalCapacity > 0 ? (totalStored / totalCapacity) * 100 : 0,
      totalReservePct: totalCapacity > 0 ? (totalReserve / totalCapacity) * 100 : 0,
      totalAvailablePct: totalCapacity > 0 ? (totalAvailable / totalCapacity) * 100 : 0,
    };
  }, [batteryMetrics]);

  const { totalCapacity, totalStored, totalReserve, totalAvailable } = totals;

  const capacityLegend = `${t('battery_capacity')} · ${totalCapacity.toFixed(1)} kWh`;
  const storedLegend = `${t('stored_energy')} · ${totalStored.toFixed(1)} kWh (${totals.totalSocPct.toFixed(1)}%)`;
  const reserveLegend = `${t('battery_min')} ${totals.totalReservePct.toFixed(0)}% · ${totalReserve.toFixed(1)} kWh`;
  const availableLegend = `${t('usable_energy')} · ${totalAvailable.toFixed(1)} kWh (${totals.totalAvailablePct.toFixed(1)}%)`;

  const getStatusLabel = (status: string) => {
    if (status === 'CHARGING') return t('status_charging');
    if (status === 'DISCHARGING') return t('status_discharging');
    return t('status_idle');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <BatteryCharging className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            {t('batteries_title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('batteries_subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/50 text-purple-600 dark:text-purple-300">
            {t('stored_energy')}: {totalStored.toFixed(1)} / {totalCapacity} kWh
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-300">
            {t('usable_energy')}: {totalAvailable.toFixed(1)} kWh
          </div>
        </div>
      </div>

      {/* 3 Distinct Battery Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {batteryMetrics.map((metric) => {
          const b = metric.bank;
          const stored = Number(metric.storedEnergy.toFixed(2));
          const available = Number(metric.availableKwh.toFixed(2));

          return (
            <div
              key={b.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between hover:border-purple-500/50 transition-all duration-200"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-500 border border-purple-500/20 uppercase tracking-wider">
                      {t('priority_critical').split(' ')[0]} P{b.priority}
                    </span>
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-1.5">
                      {localizedEntityName(b.name, t)}
                    </h3>
                  </div>

                  <span
                    className={`px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                      b.chargingStatus === 'CHARGING'
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30'
                        : b.chargingStatus === 'DISCHARGING'
                        ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    }`}
                  >
                    ● {getStatusLabel(b.chargingStatus)}
                  </span>
                </div>

                {/* Big SOC Gauge */}
                <div className="mt-5 flex items-baseline justify-between">
                  <div>
                    <span className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">
                      {metric.soc.toFixed(1)}%
                    </span>
                    <span className="text-xs text-slate-400 ml-1.5 font-semibold">SOC</span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-500">
                    SOH: {b.soh}%
                  </span>
                </div>

                {/* Visual SOC Progress bar with reserve cutoff markers */}
                <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 mt-2 relative overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 transition-all duration-500"
                    style={{ width: `${metric.soc}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                  <span>{t('battery_min')} {b.minSoc}%</span>
                  <span>{t('battery_max_label')} {b.maxSoc}%</span>
                </div>

                {/* Mathematical Formula breakdown table */}
                <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <span className="text-slate-400">{t('battery_capacity')}</span>
                    <p className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {b.capacity} kWh
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <span className="text-slate-400">{t('stored_energy')}</span>
                    <p className="text-base font-extrabold text-purple-500 mt-0.5">
                      {stored} kWh
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <span className="text-slate-400">{t('usable_energy')}</span>
                    <p className="text-base font-extrabold text-emerald-500 mt-0.5">
                      {available} kWh
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                    <span className="text-slate-400">{t('battery_max_charge')}</span>
                    <p className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {b.maxChargeKw} kW
                    </p>
                  </div>
                </div>
              </div>

              {/* Simulation Testing Actions */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleSimulateAction(b, 'CHARGE')}
                    className="flex-1 py-1.5 px-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold transition-all border border-emerald-500/20 flex items-center justify-center gap-1"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    {t('sim_charge')}
                  </button>
                  <button
                    onClick={() => handleSimulateAction(b, 'DISCHARGE')}
                    className="flex-1 py-1.5 px-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 text-xs font-bold transition-all border border-amber-500/20 flex items-center justify-center gap-1"
                  >
                    <ArrowDownRight className="w-3.5 h-3.5" />
                    {t('sim_discharge')}
                  </button>
                </div>

                <button
                  onClick={() => handleOpenConfig(b)}
                  className="w-full py-1.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  {t('configure_battery')}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Battery Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SOC Evolution Chart */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {t('chart_2_title')}
              </h3>
              <p className="text-xs text-slate-400">{t('battery_soc_desc')}</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={socHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="time" stroke="#94A3B8" fontSize={11} interval={3} />
                <YAxis stroke="#94A3B8" fontSize={11} unit="%" domain={[0, 100]} />
                <Tooltip
                  content={(props) => (
                    <SocTooltip {...props} metrics={batteryMetrics} t={t} />
                  )}
                  cursor={{ stroke: '#94A3B8', strokeDasharray: '3 3' }}
                />
                <Legend />
                {batteryMetrics.map((metric) => (
                  <Line
                    key={metric.dataKey}
                    type="monotone"
                    dataKey={metric.dataKey}
                    stroke={metric.color}
                    strokeWidth={2.5}
                    dot={false}
                    name={`${t('battery_bank')} ${metric.bank.batteryNumber} · ${metric.capacity.toFixed(0)} kWh · ${t('battery_min')} ${metric.minSoc}% / ${t('battery_max_label')} ${metric.maxSoc}%`}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Battery Capacity & Usable Reserve Comparison */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {t('stored_energy')} vs {t('usable_energy')}
              </h3>
              <p className="text-xs text-slate-400">{t('battery_compare_desc')}</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} unit=" kWh" />
                <Tooltip
                  content={(props) => (
                    <CapacityTooltip {...props} metrics={batteryMetrics} t={t} />
                  )}
                  cursor={false}
                  position={{ y: 8 }}
                  wrapperStyle={{ zIndex: 100, outline: 'none' }}
                />
                <Legend />
                <Bar dataKey="capacity" fill="#475569" radius={[4, 4, 0, 0]} name={capacityLegend} />
                <Bar dataKey="stored" fill="#8B5CF6" radius={[4, 4, 0, 0]} name={storedLegend} />
                <Bar dataKey="reserve" fill="#F59E0B" radius={[4, 4, 0, 0]} name={reserveLegend} />
                <Bar dataKey="available" fill="#10B981" radius={[4, 4, 0, 0]} name={availableLegend} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Battery Config Modal */}
      <Modal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        title={`${t('configure_battery')}: ${localizedEntityName(selectedBattery?.name, t)}`}
        subtitle={t('batteries_subtitle')}
      >
        <form onSubmit={handleSaveConfig} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('battery_capacity')} (kWh)
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                value={editCapacity}
                onChange={(e) => setEditCapacity(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('priority_critical').split(' ')[0]} (1-3)
              </label>
              <input
                type="number"
                min="1"
                max="3"
                value={editPriority}
                onChange={(e) => setEditPriority(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('setting_battery_min_soc')}
              </label>
              <input
                type="number"
                min="10"
                max="50"
                value={editMinSoc}
                onChange={(e) => setEditMinSoc(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('battery_max_cutoff_soc')}
              </label>
              <input
                type="number"
                min="80"
                max="100"
                value={editMaxSoc}
                onChange={(e) => setEditMaxSoc(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('battery_max_charge')}
              </label>
              <input
                type="number"
                step="0.5"
                value={editMaxChargeRate}
                onChange={(e) => setEditMaxChargeRate(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('battery_max_discharge')}
              </label>
              <input
                type="number"
                step="0.5"
                value={editMaxDischargeRate}
                onChange={(e) => setEditMaxDischargeRate(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsConfigModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30"
            >
              {t('save')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
