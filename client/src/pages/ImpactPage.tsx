import React, { useState } from 'react';
import { Download, Receipt, PiggyBank, Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { StegBillSimulatorPage } from './StegBillSimulatorPage';
import { SolarSavingsPage } from './SolarSavingsPage';
import { CarbonFootprintPage } from './CarbonFootprintPage';

type ImpactTab = 'bill' | 'savings' | 'carbon';

export const ImpactPage: React.FC = () => {
  const { t } = useLanguage();
  const [tab, setTab] = useState<ImpactTab>('savings');

  const tabs: { id: ImpactTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'bill', label: t('impact_tab_bill'), icon: Receipt },
    { id: 'savings', label: t('impact_tab_savings'), icon: PiggyBank },
    { id: 'carbon', label: t('impact_tab_carbon'), icon: Leaf },
  ];

  return (
    <div className="impact-print-page space-y-6 pb-12" data-print-root>
      <div className="impact-report-header p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-[#101B2D] to-slate-900 border border-emerald-900/40 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{t('impact_title')}</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">{t('impact_subtitle')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="impact-report-tabs flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 print:hidden">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    tab === id
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="impact-print-button flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/25 text-white text-xs font-bold hover:bg-white/20 transition-colors print:hidden"
              title={t('impact_download_pdf')}
            >
              <Download className="w-4 h-4" />
              {t('impact_download_pdf')}
            </button>
          </div>
        </div>
      </div>

      <div className="impact-report-content">
        {tab === 'bill' && <StegBillSimulatorPage embedded />}
        {tab === 'savings' && <SolarSavingsPage embedded />}
        {tab === 'carbon' && <CarbonFootprintPage embedded />}
      </div>
    </div>
  );
};
