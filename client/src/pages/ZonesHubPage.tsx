import React, { useState } from 'react';
import { Layers, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ZonesPage } from './ZonesPage';
import { AppliancePage } from './AppliancePage';

type ZoneTab = 'zones' | 'appliances';

export const ZonesHubPage: React.FC = () => {
  const { t } = useLanguage();
  const [tab, setTab] = useState<ZoneTab>('zones');

  const tabs: { id: ZoneTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'zones', label: t('zonehub_tab_zones'), icon: Layers },
    { id: 'appliances', label: t('zonehub_tab_appliances'), icon: Cpu },
  ];

  return (
    <div className="space-y-4 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-[#101B2D] to-slate-900 border border-blue-900/40 text-white shadow-xl">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">{t('zonehub_title')}</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">{t('zonehub_subtitle')}</p>
        </div>
        <span className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs font-semibold text-cyan-400">
          {t('zonehub_badge_zones')}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              tab === id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'zones' ? <ZonesPage embedded /> : <AppliancePage embedded />}
    </div>
  );
};
