import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, X, ZapOff } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatHoursMinutes } from '../../services/survivalService';

export type EmergencyReason = 'blackout' | 'low-autonomy' | null;

interface EmergencyBannerProps {
  sidebarCollapsed: boolean;
  reason: EmergencyReason;
  zone1Hours: number | null;
  onDismiss: () => void;
}

/** Slim global alert shown only for island mode or a <4 h Zone 1 reserve. */
export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({
  sidebarCollapsed,
  reason,
  zone1Hours,
  onDismiss,
}) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!reason) return null;

  const isBlackout = reason === 'blackout';
  const Icon = isBlackout ? ZapOff : ShieldAlert;
  const title = isBlackout ? t('blackout_banner_title') : t('emergency_low_autonomy_title');
  const description = isBlackout
    ? t('blackout_banner_desc')
    : t('emergency_low_autonomy_desc', { hours: formatHoursMinutes(zone1Hours ?? 0) });

  return (
    <div
      role="alert"
      className={`fixed top-16 z-20 right-0 border-b border-rose-400/40 bg-rose-600/95 text-white shadow-lg shadow-rose-950/20 backdrop-blur-sm transition-all duration-300 ${
        sidebarCollapsed ? 'left-20' : 'left-64'
      }`}
    >
      <div className="flex min-h-10 items-center gap-2.5 px-4 py-1.5 sm:px-6">
        <Icon className="w-4 h-4 flex-shrink-0 text-rose-100" />
        <div className="flex min-w-0 flex-1 items-center gap-2 text-xs">
          <span className="font-extrabold uppercase tracking-wider flex-shrink-0">{title}</span>
          <span className="hidden text-rose-200 sm:inline">·</span>
          <span className="truncate text-rose-50/90">{description}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            onDismiss();
            navigate('/notifications');
          }}
          className="hidden flex-shrink-0 rounded-lg border border-rose-300/40 px-2.5 py-1 text-[11px] font-bold text-rose-50 transition-colors hover:bg-rose-500/60 sm:inline-flex"
        >
          {t('emergency_view_notifications')}
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t('emergency_dismiss')}
          title={t('emergency_dismiss')}
          className="flex-shrink-0 rounded-lg p-1 text-rose-100 transition-colors hover:bg-rose-500/60 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
