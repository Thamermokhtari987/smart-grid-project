import React, { useEffect, useState } from 'react';
import { AlertTriangle, Clock, ShieldAlert, Zap } from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatCountdown,
  formatHoursMinutes,
} from '../../services/survivalService';

interface SurvivalHorizonWidgetProps {
  compact?: boolean;
}

export const SurvivalHorizonWidget: React.FC<SurvivalHorizonWidgetProps> = ({ compact = false }) => {
  const {
    survival,
    effectiveMinSocReservePct,
    isBlackout,
    blackoutStage,
    shedZones,
    zoneBoost,
  } = useSystem();
  const { t, language } = useLanguage();
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const locale = language === 'fr' ? 'fr-FR' : 'en-US';
  const formatClock = (date: Date | string | null | undefined) => {
    if (!date) return '--:--';
    const value = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(value.getTime())) return '--:--';
    return value.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  };

  const emergencyDeadline = isBlackout ? survival?.zone2ShedAt ?? null : null;
  const emergencySeconds = emergencyDeadline
    ? Math.max(0, (new Date(emergencyDeadline).getTime() - now.getTime()) / 1000)
    : 0;

  const summary = isBlackout
    ? t('survival_summary_blackout', {
        countdown: formatCountdown(emergencySeconds),
        time: formatClock(emergencyDeadline),
      })
    : t('survival_summary', {
        hours: survival ? formatHoursMinutes(survival.criticalHours) : '--',
        time: formatClock(survival?.zone3ShedAt ?? null),
      });

  const zone1BoostRisk = Boolean(
    zoneBoost?.active && survival && survival.zone1OnlyHours < 8,
  );

  return (
    <section className={`p-5 rounded-2xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm ${compact ? '' : 'space-y-3'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className={`p-2.5 rounded-xl border ${
            isBlackout || zone1BoostRisk
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
          }`}>
            {isBlackout ? <ShieldAlert className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {t('survival_title')}
            </h2>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
              {summary}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              {t('survival_detail', {
                energy: survival?.usableEnergyKwh.toFixed(1) ?? '--',
                load: survival?.criticalLoadKw.toFixed(1) ?? '--',
                reserve: effectiveMinSocReservePct,
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
            {survival ? formatHoursMinutes(survival.criticalHours) : '--'} {t('survival_hours_short')}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
            {survival?.usableEnergyKwh.toFixed(1) ?? '--'} kWh
          </span>
        </div>
      </div>

      {isBlackout && (
        <p className="text-[11px] font-semibold text-rose-500 dark:text-rose-400">
          {t('survival_blackout_stage', {
            stage: blackoutStage,
            zones: shedZones.length ? `Z${shedZones.join(', Z')}` : '--',
          })}
        </p>
      )}

      {zoneBoost?.active && (
        <div className={`flex items-start gap-2 p-3 rounded-xl border text-xs ${
          zone1BoostRisk
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-500 dark:text-rose-300'
            : 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-300'
        }`}>
          {zone1BoostRisk ? <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <Zap className="w-4 h-4 flex-shrink-0 mt-0.5" />}
          <span>
            {zone1BoostRisk
              ? t('survival_boost_warning', {
                  zone: zoneBoost.zoneNumber,
                  hours: survival ? formatHoursMinutes(survival.zone1OnlyHours) : '--',
                })
              : t('survival_boost_active', {
                  zone: zoneBoost.zoneNumber,
                  minutes: zoneBoost.remainingMinutes,
                })}
          </span>
        </div>
      )}
    </section>
  );
};
