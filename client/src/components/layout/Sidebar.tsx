import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  BatteryCharging,
  Coins,
  PiggyBank,
  Newspaper,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

interface NavItem {
  labelKey: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { t } = useLanguage();

  // Seven clean, homeowner-friendly core pages.
  const navItems: NavItem[] = [
    { labelKey: 'nav_overview', path: '/', icon: LayoutDashboard },
    { labelKey: 'nav_zones_devices', path: '/zones', icon: Layers },
    { labelKey: 'nav_batteries', path: '/batteries', icon: BatteryCharging },
    { labelKey: 'nav_market', path: '/market', icon: Coins, badge: 'P2P' },
    { labelKey: 'nav_impact', path: '/impact', icon: PiggyBank },
    { labelKey: 'nav_news', path: '/news', icon: Newspaper },
    { labelKey: 'nav_settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 z-30 h-screen transition-all duration-300 ease-in-out flex flex-col bg-[#101B2D] border-slate-800 text-slate-300 border-r ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-slate-800/80">
        <div className="flex items-center gap-3 overflow-hidden min-w-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white shadow-glow-blue flex-shrink-0">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold tracking-wider text-white text-base leading-none truncate">
                {t('platform_name')}<span className="text-cyan-400">.TN</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-1 truncate">
                {t('platform_subtitle')}
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
          title={collapsed ? t('sidebar_expand') : t('sidebar_collapse')}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label={t('nav_main_menu')}>
        {!collapsed && (
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            {t('nav_main_menu')}
          </p>
        )}
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const label = t(item.labelKey);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`
                }
                title={collapsed ? label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110" />
                {!collapsed && (
                  <div className="flex items-center gap-2 w-full min-w-0">
                    {/* min-w-0 + flex-1 lets the label truncate before the pill instead of colliding with it */}
                    <span className="truncate min-w-0 flex-1">{label}</span>
                    {item.badge && (
                      <span className="flex-shrink-0 ml-auto whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Footer Info */}
      <div className="p-3 border-t border-slate-800/80">
        {!collapsed ? (
          <div className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <div className="flex items-center justify-between text-slate-400 font-medium">
              <span className="truncate">{t('sidebar_steg_simulation')}</span>
              <span className="flex items-center gap-1 text-emerald-400 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {t('sidebar_steg_period')}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          </div>
        )}
      </div>
    </aside>
  );
};
