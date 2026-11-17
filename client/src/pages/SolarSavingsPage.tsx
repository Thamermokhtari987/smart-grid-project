import React, { useState, useEffect } from 'react';
import {
  PiggyBank,
  TrendingUp,
  Sun,
  Sliders,
  Zap,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

export const SolarSavingsPage: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const { t } = useLanguage();
  const [monthlyCons, setMonthlyCons] = useState<number>(1250);
  const [monthlySolar, setMonthlySolar] = useState<number>(1800);
  const [systemCost, setSystemCost] = useState<number>(29500);
  const [contractedPower, setContractedPower] = useState<number>(6.0);

  const [comparison, setComparison] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchComparison = async () => {
    setLoading(true);
    try {
      const res = await api.getSolarSavingsComparison({
        monthlyConsumptionKwh: monthlyCons,
        monthlySolarProductionKwh: monthlySolar,
        systemCostTnd: systemCost,
        powerKva: contractedPower,
      });
      setComparison(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComparison();
  }, [monthlyCons, monthlySolar, systemCost, contractedPower]);

  const chartData = comparison ? [
    {
      name: t('saving_grid_bar'),
      billTnd: comparison.scenarioGridOnly.totalBillTtcTnd,
      annualCost: comparison.scenarioGridOnly.annualBillTtcTnd,
    },
    {
      name: t('saving_solar_bar'),
      billTnd: comparison.scenarioWithSolar.totalBillTtcTnd,
      annualCost: comparison.scenarioWithSolar.netAnnualCostTnd,
    },
  ] : [];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Header */}
      {!embedded && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-[#101B2D] to-slate-900 border border-emerald-900/40 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                <PiggyBank className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">{t('savings_title')}</h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{t('savings_subtitle')}</p>
              </div>
            </div>
          </div>

          {comparison && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
              <span className="text-[11px] uppercase font-bold text-slate-400">{t('savings_bill_reduction')}</span>
              <p className="text-3xl font-extrabold text-emerald-400 mt-0.5">{comparison.billReductionPercent}%</p>
            </div>
          )}
        </div>
      )}

      {embedded && comparison && (
        <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
          <span className="text-xs font-semibold">{t('savings_bill_reduction')}</span>
          <strong className="text-xl font-extrabold">{comparison.billReductionPercent}%</strong>
        </div>
      )}

      {/* Interactive Controls & Scenario Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 print:hidden">
          <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Sliders className="w-4 h-4 text-emerald-500" />
            {t('savings_inputs_title')}
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1 text-slate-700 dark:text-slate-300">
                <span>{t('saving_monthly_demand')}</span>
                <strong className="text-rose-500">{monthlyCons} {t('unit_kwh')}/{t('per_month')}</strong>
              </div>
              <input
                type="range"
                min="300"
                max="3000"
                step="50"
                value={monthlyCons}
                onChange={(e) => setMonthlyCons(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1 text-slate-700 dark:text-slate-300">
                <span>{t('saving_monthly_gen')}</span>
                <strong className="text-amber-500">{monthlySolar} {t('unit_kwh')}/{t('per_month')}</strong>
              </div>
              <input
                type="range"
                min="500"
                max="3500"
                step="50"
                value={monthlySolar}
                onChange={(e) => setMonthlySolar(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1 text-slate-700 dark:text-slate-300">
                <span>{t('saving_system_cost')}</span>
                <strong className="text-blue-500">{systemCost} {t('unit_dt')}</strong>
              </div>
              <input
                type="range"
                min="10000"
                max="60000"
                step="1000"
                value={systemCost}
                onChange={(e) => setSystemCost(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1 text-slate-700 dark:text-slate-300">
                {t('saving_power_subscribed')}
              </label>
              <select
                value={contractedPower}
                onChange={(e) => setContractedPower(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white"
              >
                <option value={4}>4 kVA ({t('saving_standard')})</option>
                <option value={6}>6 kVA ({t('saving_residential_pro')})</option>
                <option value={10}>10 kVA ({t('saving_heavy_domestic')})</option>
              </select>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison Columns */}
        <div className="lg:col-span-8 space-y-6 print:col-span-12">
          {comparison && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 print:grid-cols-2">
              {/* Scenario 1: Grid Only */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-rose-200 dark:border-rose-950 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">
                    {t('saving_scenario_1_tag')}
                  </span>
                  <Zap className="w-4 h-4 text-rose-500" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{t('saving_grid_dependency')}</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>{t('saving_billed_energy')}</span>
                    <strong className="text-slate-900 dark:text-white">{comparison.scenarioGridOnly.billedKwh} {t('unit_kwh')}</strong>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t('saving_est_monthly_bill')}</span>
                    <strong className="text-rose-500 font-mono text-base">{comparison.scenarioGridOnly.totalBillTtcTnd} {t('unit_dt')}</strong>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t('saving_annual_expenditure')}</span>
                    <strong className="text-rose-500 font-mono text-base">{comparison.scenarioGridOnly.annualBillTtcTnd} {t('unit_dt')}</strong>
                  </div>
                </div>
              </div>

              {/* Scenario 2: Solar + Storage */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-emerald-500/40 shadow-md space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">
                    {t('saving_scenario_2_tag')}
                  </span>
                  <Sun className="w-4 h-4 text-emerald-500" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{t('saving_microgrid_powered')}</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>{t('saving_net_grid_billed')}</span>
                    <strong className="text-emerald-500">{comparison.scenarioWithSolar.billedKwh} {t('unit_kwh')}</strong>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t('saving_residual_bill')}</span>
                    <strong className="text-slate-900 dark:text-white font-mono text-base">{comparison.scenarioWithSolar.totalBillTtcTnd} {t('unit_dt')}</strong>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>{t('saving_feedin_credit')}</span>
                    <strong className="text-emerald-400 font-mono text-base">+{comparison.scenarioWithSolar.annualExportRevenueTnd} {t('unit_dt')}</strong>
                  </div>
                  <div className="flex justify-between text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span>{t('saving_net_annual_cost')}</span>
                    <strong className="text-emerald-500 font-mono text-base">{comparison.scenarioWithSolar.netAnnualCostTnd} {t('unit_dt')}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ROI Metric Cards */}
          {comparison && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs print:grid-cols-3">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40">
                <span className="text-slate-500">{t('saving_net_monthly')}</span>
                <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  +{comparison.monthlySavingsTnd} {t('unit_dt')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40">
                <span className="text-slate-500">{t('saving_net_annual')}</span>
                <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  +{comparison.annualSavingsTnd} {t('unit_dt')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40">
                <span className="text-slate-500">{t('saving_payback')}</span>
                <p className="text-2xl font-extrabold text-blue-600 dark:text-cyan-400 mt-1">
                  {comparison.paybackPeriodYears} {t('saving_years')}
                </p>
              </div>
            </div>
          )}

          {/* Visual Bar Comparison Chart */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              {t('saving_annual_compare')}
            </h4>
            <div className="h-64 min-h-[256px] w-full min-w-0">
              <ResponsiveContainer width="100%" height={256}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} />
                  <YAxis stroke="#94A3B8" fontSize={11} unit={` ${t('unit_dt')}`} />
                  <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }} />
                  <Bar dataKey="annualCost" fill="#10B981" radius={[6, 6, 0, 0]} name={t('saving_annual_cost_bar')} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {loading && <p className="text-[11px] text-slate-400">{t('loading_data')}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
