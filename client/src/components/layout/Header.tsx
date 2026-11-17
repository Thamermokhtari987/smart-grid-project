import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  Sun,
  Moon,
  Bell,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldAlert,
  SlidersHorizontal,
  ZapOff,
  Cloud,
} from 'lucide-react';
import { useSystem } from '../../context/SystemContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSelector } from '../ui/LanguageSelector';
import { formatCountdown } from '../../services/survivalService';
import { translateNotification } from '../../services/notificationI18n';

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export const Header: React.FC<HeaderProps> = ({ sidebarCollapsed }) => {
  const {
    mode,
    updateOperatingMode,
    unreadAlertsCount,
    recentAlerts,
    markAlertRead,
    isBlackout,
    blackoutStartedAt,
    survival,
    toggleBlackout,
  } = useSystem();
  const { theme, toggleTheme } = useTheme();
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [showModeDropdown, setShowModeDropdown] = useState(false);

  // Live ticking clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const locale = language === 'fr' ? 'fr-FR' : 'en-US';

  const formattedDate = currentTime.toLocaleDateString(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Africa/Tunis',
  });

  const formattedTime = currentTime.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Africa/Tunis',
  });

  const emergencyDeadline = isBlackout ? survival?.zone2ShedAt ?? null : null;
  const emergencySeconds = emergencyDeadline
    ? Math.max(0, (emergencyDeadline.getTime() - currentTime.getTime()) / 1000)
    : 0;

  const openNotificationsPage = () => {
    setShowNotifications(false);
    setShowModeDropdown(false);
    navigate('/notifications');
  };

  return (
    <header
      className={`fixed top-0 z-20 h-16 border-b transition-all duration-300 ease-in-out bg-white/80 dark:bg-[#101B2D]/90 backdrop-blur-md border-slate-200 dark:border-slate-800 ${
        sidebarCollapsed ? 'left-20 right-0' : 'left-64 right-0'
      }`}
    >
      <div className="flex items-center justify-between h-full px-6">
        {/* Left: Time & Simulation Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-xs">
            <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
            <span className="font-semibold text-slate-800 dark:text-slate-200">{formattedDate}</span>
            <span className="font-mono text-slate-600 dark:text-slate-400">{formattedTime} ({t('tunis_time')})</span>
          </div>

          {isBlackout ? (
            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-500 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              {t('blackout_grid_cut')} · {t('blackout_active')}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {t('system_live')}
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Operating Mode Dropdown stays first so the blackout toggle sits beside it */}
          <div className="relative">
            <button
              onClick={() => {
                setShowModeDropdown(!showModeDropdown);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors text-slate-800 dark:text-slate-200"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-500" />
              <span>{t('mode_label')}</span>
              <span
                className={`px-2 py-0.5 rounded-md font-bold uppercase tracking-wider text-[10px] ${
                  mode === 'AUTOMATIC'
                    ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                    : mode === 'ECO'
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                }`}
              >
                {mode === 'AUTOMATIC' ? t('mode_automatic') : mode === 'ECO' ? t('mode_eco') : t('mode_manual')}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showModeDropdown && (
              <div className="absolute right-0 mt-2 w-52 py-1 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50">
                {(['AUTOMATIC', 'MANUAL', 'ECO'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      updateOperatingMode(m);
                      setShowModeDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-700/50 ${
                      mode === m ? 'font-bold text-blue-600 dark:text-cyan-400' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{m === 'AUTOMATIC' ? t('mode_automatic') : m === 'ECO' ? t('mode_eco') : t('mode_manual')}</span>
                    {mode === m && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Prominent island-mode simulator toggle */}
          <button
            onClick={toggleBlackout}
            title={isBlackout ? t('blackout_restore_grid') : t('blackout_toggle_hint')}
            className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-xl border text-xs font-extrabold transition-all ${
              isBlackout
                ? 'bg-rose-500/20 border-rose-500/60 text-rose-500 shadow-lg shadow-rose-500/20 animate-pulse'
                : 'bg-rose-500/10 dark:bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-300 hover:bg-rose-500/20 hover:border-rose-500'
            }`}
          >
            <ZapOff className="w-4 h-4" />
            <span className="hidden sm:inline">
              {isBlackout ? t('blackout_exit') : t('blackout_toggle')}
            </span>
            {isBlackout && (
              <span className="font-mono text-[11px] tabular-nums">
                {emergencyDeadline ? formatCountdown(emergencySeconds) : '--:--:--'}
              </span>
            )}
          </button>

          <LanguageSelector />

          {/* Routine notifications stay in the bell; critical states use the global banner */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowModeDropdown(false);
              }}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={t('notifications_title')}
            >
              <Bell className="w-5 h-5" />
              {unreadAlertsCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm">
                  {unreadAlertsCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{t('notifications_title')}</h4>
                    {unreadAlertsCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-500 text-xs font-bold">
                        {unreadAlertsCount} {t('unread')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800/60 max-h-72 overflow-y-auto my-2">
                  {recentAlerts.length === 0 ? (
                    <div className="py-6 text-center text-xs text-slate-400">{t('alert_empty')}</div>
                  ) : (
                    recentAlerts.slice(0, 5).map((a) => {
                      const translated = translateNotification(a, t);
                      return (
                        <div
                          key={a.id}
                          role="button"
                          tabIndex={0}
                          onClick={openNotificationsPage}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              openNotificationsPage();
                            }
                          }}
                          className={`p-2.5 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                            !a.isRead ? 'bg-blue-50/50 dark:bg-slate-800/50' : ''
                          }`}
                        >
                          {a.entityType === 'WEATHER' ? (
                            <Cloud className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                          ) : a.severity === 'CRITICAL' ? (
                            <ShieldAlert className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                          ) : a.severity === 'WARNING' ? (
                            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                          ) : (
                            <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                              {translated.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                              {translated.description}
                            </p>
                          </div>
                          {!a.isRead && (
                            <button
                              onClick={(event) => {
                                event.stopPropagation();
                                markAlertRead(a.id);
                              }}
                              className="text-[10px] text-blue-500 hover:underline flex-shrink-0"
                            >
                              {t('mark_read')}
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                <button
                  type="button"
                  onClick={openNotificationsPage}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 py-2 text-xs font-bold text-blue-600 dark:text-cyan-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  {t('view_all')}
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={`Mode ${theme === 'dark' ? 'Clair' : 'Sombre'}`}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Operator Profile */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
              SG
            </div>
            <div className="hidden lg:block">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-200 leading-tight">{t('operator_profile')}</p>
              <p className="text-[10px] text-slate-500 font-mono">{t('steg_tier')}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
