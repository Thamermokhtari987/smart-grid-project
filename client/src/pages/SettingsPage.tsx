import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  Globe,
  Zap,
  Battery,
  FlaskConical,
  CheckCircle2,
  Sun,
} from 'lucide-react';
import { api } from '../services/api';
import { SystemSettings } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from '../components/ui/LanguageSelector';

export const SettingsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form states
  const [platformName, setPlatformName] = useState('');
  const [currency, setCurrency] = useState('TND');
  const [timezone, setTimezone] = useState('Africa/Tunis');
  const [operatingMode, setOperatingMode] = useState<'AUTOMATIC' | 'MANUAL' | 'ECO'>('AUTOMATIC');
  const [defaultSolarCapacity, setDefaultSolarCapacity] = useState(18.0);
  const [sellPriceTnd, setSellPriceTnd] = useState(0.250);
  const [minBatteryReservePct, setMinBatteryReservePct] = useState(30.0);
  const [exportThresholdKw, setExportThresholdKw] = useState(1.0);
  const [co2Factor, setCo2Factor] = useState(0.580);
  const [simulationSpeed, setSimulationSpeed] = useState(1.0);
  const [forecastLatitude, setForecastLatitude] = useState(34.74);
  const [forecastLongitude, setForecastLongitude] = useState(10.76);
  const [panelAreaM2, setPanelAreaM2] = useState(90);
  const [panelEfficiency, setPanelEfficiency] = useState(0.2);

  const fetchSettings = async () => {
    try {
      const res = await api.getSettings();
      setSettings(res);
      setPlatformName(res.platformName);
      setCurrency(res.currency);
      setTimezone(res.timezone);
      setOperatingMode(res.operatingMode);
      setDefaultSolarCapacity(res.defaultSolarCapacity);
      setSellPriceTnd(res.sellPriceTnd);
      setMinBatteryReservePct(res.minBatteryReservePct);
      setExportThresholdKw(res.exportThresholdKw);
      setCo2Factor(res.co2FactorKgPerKwh);
      setSimulationSpeed(res.simulationSpeed);
      setForecastLatitude(res.forecastLatitude ?? 34.74);
      setForecastLongitude(res.forecastLongitude ?? 10.76);
      setPanelAreaM2(res.panelAreaM2 ?? 90);
      setPanelEfficiency(res.panelEfficiency ?? 0.2);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = await api.updateSettings({
        platformName,
        currency,
        language,
        timezone,
        operatingMode,
        defaultSolarCapacity: Number(defaultSolarCapacity),
        sellPriceTnd: Number(sellPriceTnd),
        minBatteryReservePct: Number(minBatteryReservePct),
        exportThresholdKw: Number(exportThresholdKw),
        co2FactorKgPerKwh: Number(co2Factor),
        simulationSpeed: Number(simulationSpeed),
        forecastLatitude: Number(forecastLatitude),
        forecastLongitude: Number(forecastLongitude),
        panelAreaM2: Number(panelAreaM2),
        panelEfficiency: Number(panelEfficiency),
      });
      setSettings(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Settings className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
            {t('settings_title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('settings_subtitle')}
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-bold animate-pulse">
            <CheckCircle2 className="w-4 h-4" />
            {t('settings_saved_success')}
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: General Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Globe className="w-4 h-4 text-blue-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t('set_general_title')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_platform_name')}
              </label>
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_currency')}
              </label>
              <input
                type="text"
                value={currency}
                disabled
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 font-mono text-slate-500 cursor-not-allowed"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-2">
                {t('set_interface_language')}
              </label>
              <LanguageSelector variant="settings" />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_timezone')}
              </label>
              <input
                type="text"
                value={timezone}
                disabled
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 font-mono text-slate-500 cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Energy & Smart Distribution Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Zap className="w-4 h-4 text-amber-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t('set_energy_title')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_solar_capacity')}
              </label>
              <input
                type="number"
                step="0.5"
                value={defaultSolarCapacity}
                onChange={(e) => setDefaultSolarCapacity(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_operating_mode')}
              </label>
              <select
                value={operatingMode}
                onChange={(e) => setOperatingMode(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              >
                <option value="AUTOMATIC">{t('mode_automatic_option')}</option>
                <option value="ECO">{t('mode_eco_option')}</option>
                <option value="MANUAL">{t('mode_manual_option')}</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_co2_factor')}
              </label>
              <input
                type="number"
                step="0.01"
                value={co2Factor}
                onChange={(e) => setCo2Factor(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Open-Meteo Forecast Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Sun className="w-4 h-4 text-sky-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t('set_forecast_title')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_forecast_lat')}
              </label>
              <input
                type="number"
                step="0.01"
                value={forecastLatitude}
                onChange={(e) => setForecastLatitude(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_forecast_lon')}
              </label>
              <input
                type="number"
                step="0.01"
                value={forecastLongitude}
                onChange={(e) => setForecastLongitude(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_panel_area')}
              </label>
              <input
                type="number"
                step="1"
                value={panelAreaM2}
                onChange={(e) => setPanelAreaM2(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_panel_efficiency')}
              </label>
              <input
                type="number"
                step="0.01"
                min="0.05"
                max="0.6"
                value={panelEfficiency}
                onChange={(e) => setPanelEfficiency(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-4 p-3 rounded-xl bg-sky-500/5 border border-sky-500/20 text-sky-600 dark:text-sky-300">
              {t('set_forecast_note')}
            </div>
          </div>
        </div>

        {/* Section 4: Battery & Trading Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Battery className="w-4 h-4 text-purple-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t('set_battery_title')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_reserve_pct')}
              </label>
              <input
                type="number"
                min="10"
                max="60"
                value={minBatteryReservePct}
                onChange={(e) => setMinBatteryReservePct(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_sell_price')}
              </label>
              <input
                type="number"
                step="0.01"
                value={sellPriceTnd}
                onChange={(e) => setSellPriceTnd(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_export_threshold')}
              </label>
              <input
                type="number"
                step="0.5"
                value={exportThresholdKw}
                onChange={(e) => setExportThresholdKw(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Section 5: Simulation Engine Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <FlaskConical className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">{t('set_sim_title')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {t('set_sim_speed')}: {simulationSpeed}x
              </label>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.5"
                value={simulationSpeed}
                onChange={(e) => setSimulationSpeed(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400">
              {t('set_random_note')}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all"
          >
            <Save className="w-4 h-4" />
            {t('btn_save_settings')}
          </button>
        </div>
      </form>

      {loading && <p className="sr-only">{t('loading_data')}</p>}
      {settings && <span className="sr-only">{settings.id}</span>}
    </div>
  );
};
