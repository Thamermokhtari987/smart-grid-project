import React from 'react';
import {
  SystemKPIs,
  Zone,
  Battery as BatteryType,
  ZoneNumber,
  ZonePowerState,
} from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface EnergyFlowProps {
  kpis: SystemKPIs | null;
  zones?: Zone[];
  batteries?: BatteryType[];
  isBlackout?: boolean;
  shedZones?: number[];
  boostedZone?: ZoneNumber | null;
  zoneStates?: ZonePowerState[];
  batteryDischargeKw?: number;
}

export const EnergyFlowDiagram: React.FC<EnergyFlowProps> = ({
  kpis,
  zones = [],
  batteries = [],
  isBlackout = false,
  shedZones = [],
  boostedZone = null,
  zoneStates = [],
  batteryDischargeKw = 0,
}) => {
  const { t } = useLanguage();

  const solarKw = kpis?.solarProductionKw || 0;
  const loadKw = kpis?.totalConsumptionKw || 0;
  const gridImportKw = kpis?.gridImportKw || 0;
  const gridExportKw = kpis?.gridExportKw || 0;
  const netBalance = kpis?.netPowerBalanceKw || 0;

  // Battery aggregated flow
  const b1Soc = batteries[0]?.soc ?? 95;
  const b2Soc = batteries[1]?.soc ?? 70;
  const b3Soc = batteries[2]?.soc ?? 45;

  // Determine active flow directions
  const isSolarFlowing = solarKw > 0.1;
  const isCharging = netBalance > 0.2;
  const isDischarging = batteryDischargeKw > 0.05 || (netBalance < -0.2 && gridImportKw < loadKw);
  const isExporting = gridExportKw > 0.1;
  const isImporting = gridImportKw > 0.1;

  const batteryNodes = [
    { key: 'flow_battery_1', soc: b1Soc, y: 105 },
    { key: 'flow_battery_2', soc: b2Soc, y: 205 },
    { key: 'flow_battery_3', soc: b3Soc, y: 305 },
  ];

  const stateFor = (zoneNumber: number): ZonePowerState | undefined =>
    zoneStates.find((state) => state.zoneNumber === zoneNumber);

  const boostedValue = (zoneNumber: ZoneNumber, fallback: number): number => {
    const raw = zones[zoneNumber - 1]?.currentConsumption || fallback;
    return boostedZone === zoneNumber ? Number((raw * 1.25).toFixed(1)) : raw;
  };

  const zoneNodes = [
    {
      name: t('flow_zone_1'), priority: t('priority_critical'),
      fallback: 4.8, color: '#F87171', stroke: '#EF4444', y: 70,
    },
    {
      name: t('flow_zone_2'), priority: t('priority_high'),
      fallback: 3.6, color: '#FDBA74', stroke: '#F97316', y: 160,
    },
    {
      name: t('flow_zone_3'), priority: t('priority_medium'),
      fallback: 5.2, color: '#93C5FD', stroke: '#3B82F6', y: 260,
    },
    {
      name: t('flow_zone_4'), priority: t('priority_low'),
      fallback: 2.4, color: '#6EE7B7', stroke: '#10B981', y: 350,
    },
  ].map((node, index) => {
    const zoneNumber = (index + 1) as ZoneNumber;
    const state = stateFor(zoneNumber);
    const active = state
      ? state.active
      : !shedZones.includes(zoneNumber) && zones[index]?.isConnected !== false;
    const value = state
      ? state.activeKw
      : boostedValue(zoneNumber, node.fallback);
    return {
      ...node,
      zoneNumber,
      value,
      active,
      connected: active,
      locked: isBlackout && zoneNumber === 1,
      boosted: state?.boosted ?? boostedZone === zoneNumber,
      shedReason: state?.shedReason ?? null,
    };
  });

  return (
    <div className="relative w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-hidden shadow-2xl">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Flow Status Badges */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 z-10 relative">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <h3 className="text-lg font-bold text-white tracking-wide">{t('flow_title')}</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{t('flow_subtitle')}</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            {t('legend_solar')}: {solarKw} kW
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            {t('legend_battery')}: {((b1Soc + b2Soc + b3Soc) / 3).toFixed(0)}% {t('flow_avg')}
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
            {t('legend_consumption')}: {loadKw} kW
          </div>
        </div>
      </div>

      {/* SVG Diagram Canvas */}
      <div className="relative w-full max-w-5xl mx-auto overflow-x-auto py-4">
        <svg viewBox="0 0 1000 520" className="w-full h-auto min-w-[750px]" role="img" aria-label={t('flow_title')}>
          <defs>
            <filter id="glowGold" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowPurple" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowRed" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. Solar Panels -> Central EMS */}
          <line x1="500" y1="80" x2="500" y2="180" stroke="#334155" strokeWidth="4" />
          {isSolarFlowing && (
            <line x1="500" y1="80" x2="500" y2="180" stroke="#F59E0B" strokeWidth="4" className="animate-flow" filter="url(#glowGold)" />
          )}

          {/* 2. Central EMS -> Battery banks */}
          <line x1="420" y1="240" x2="260" y2="240" stroke="#334155" strokeWidth="3" />
          <path d="M 260 240 L 260 137 L 200 137" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 260 240 L 200 240" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 260 240 L 260 337 L 200 337" fill="none" stroke="#334155" strokeWidth="3" />
          {(isCharging || isDischarging) && (
            <>
              <line x1="420" y1="240" x2="260" y2="240" stroke="#A855F7" strokeWidth="3" className={isCharging ? 'animate-flow-reverse' : 'animate-flow'} filter="url(#glowPurple)" />
              <path d="M 260 240 L 260 137 L 200 137" fill="none" stroke="#A855F7" strokeWidth="3" className={isCharging ? 'animate-flow-reverse' : 'animate-flow'} />
              <path d="M 260 240 L 200 240" fill="none" stroke="#A855F7" strokeWidth="3" className={isCharging ? 'animate-flow-reverse' : 'animate-flow'} />
              <path d="M 260 240 L 260 337 L 200 337" fill="none" stroke="#A855F7" strokeWidth="3" className={isCharging ? 'animate-flow-reverse' : 'animate-flow'} />
            </>
          )}

          {/* 3. Central EMS -> Priority zones */}
          <line x1="580" y1="240" x2="740" y2="240" stroke="#334155" strokeWidth="3" />
          <path d="M 740 240 L 740 100 L 780 100" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 740 240 L 740 190 L 780 190" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 740 240 L 740 290 L 780 290" fill="none" stroke="#334155" strokeWidth="3" />
          <path d="M 740 240 L 740 380 L 780 380" fill="none" stroke="#334155" strokeWidth="3" />
          {loadKw > 0.1 && (
            <>
              <line x1="580" y1="240" x2="740" y2="240" stroke="#EF4444" strokeWidth="3" className="animate-flow" filter="url(#glowRed)" />
              {zoneNodes.map((zone, index) => {
                if (!zone.connected) return null;
                const paths = [
                  'M 740 240 L 740 100 L 780 100',
                  'M 740 240 L 740 190 L 780 190',
                  'M 740 240 L 740 290 L 780 290',
                  'M 740 240 L 740 380 L 780 380',
                ];
                return (
                  <path
                    key={`active-zone-${index}`}
                    d={paths[index]}
                    fill="none"
                    stroke={zone.stroke}
                    strokeWidth="3"
                    className="animate-flow"
                  />
                );
              })}
            </>
          )}

          {/* 4. Central EMS -> Grid connection */}
          <line x1="500" y1="300" x2="500" y2="400" stroke="#334155" strokeWidth="4" />
          {isExporting && (
            <line x1="500" y1="300" x2="500" y2="400" stroke="#10B981" strokeWidth="4" className="animate-flow" filter="url(#glowGreen)" />
          )}
          {isImporting && (
            <line x1="500" y1="300" x2="500" y2="400" stroke="#3B82F6" strokeWidth="4" className="animate-flow-reverse" />
          )}

          {/* Flow value labels (centered on their connector) */}
          <g transform="translate(500, 130)">
            <rect x="-42" y="-12" width="84" height="24" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" />
            <text x="0" y="4" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="bold">{solarKw} kW</text>
          </g>
          <g transform="translate(340, 218)">
            <rect x="-50" y="-12" width="100" height="24" rx="6" fill="#1E293B" stroke="#A855F7" strokeWidth="1" />
            <text x="0" y="4" textAnchor="middle" fill="#C084FC" fontSize="11" fontWeight="bold">
              {isCharging
                ? `+${Math.min(6, netBalance).toFixed(1)} kW`
                : isDischarging
                  ? `-${Math.min(6, batteryDischargeKw || Math.abs(netBalance)).toFixed(1)} kW`
                  : '0.0 kW'}
            </text>
          </g>
          <g transform="translate(660, 218)">
            <rect x="-45" y="-12" width="90" height="24" rx="6" fill="#1E293B" stroke="#EF4444" strokeWidth="1" />
            <text x="0" y="4" textAnchor="middle" fill="#F87171" fontSize="11" fontWeight="bold">{loadKw} kW</text>
          </g>

          {/* Solar node */}
          <g transform="translate(420, 10)">
            <rect width="160" height="70" rx="12" fill="#172A45" stroke="#F59E0B" strokeWidth="2" />
            <text x="80" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">{t('node_solar')}</text>
            <text x="80" y="52" textAnchor="middle" fill="#FBBF24" fontSize="14" fontWeight="extrabold">{solarKw} kW</text>
          </g>

          {/* Smart EMS node */}
          <g transform="translate(420, 180)">
            <rect width="160" height="120" rx="16" fill="#101B2D" stroke="#3B82F6" strokeWidth="3" />
            <circle cx="80" cy="40" r="22" fill="#2563EB" fillOpacity="0.2" />
            <path d="M 80 26 L 73 41 L 80 41 L 78 52 L 88 37 L 81 37 Z" fill="#60A5FA" />
            <text x="80" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">{t('node_ems')}</text>
            <text x="80" y="96" textAnchor="middle" fill="#94A3B8" fontSize="10">{t('node_ems_desc')}</text>
            <text
              x="80" y="112" textAnchor="middle"
              fill={kpis?.systemState === 'SURPLUS' ? '#34D399' : kpis?.systemState === 'DEFICIT' ? '#F87171' : '#60A5FA'}
              fontSize="11" fontWeight="extrabold"
            >
              {kpis?.systemState || 'BALANCED'}
            </text>
          </g>

          {/* Battery nodes */}
          {batteryNodes.map((node) => (
            <g key={node.key} transform={`translate(30, ${node.y})`}>
              <rect width="170" height="65" rx="10" fill="#172A45" stroke="#8B5CF6" strokeWidth="1.5" />
              <text x="85" y="25" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="bold">{t(node.key)}</text>
              <text x="85" y="43" textAnchor="middle" fill="#C084FC" fontSize="13" fontWeight="bold">SOC: {node.soc.toFixed(0)}%</text>
              <rect x="20" y="50" width="130" height="6" rx="3" fill="#334155" />
              <rect x="20" y="50" width={(130 * Math.min(100, node.soc)) / 100} height="6" rx="3" fill="#8B5CF6" />
            </g>
          ))}

          {/* Zone nodes — shed zones are dimmed with no animated feeder */}
          {zoneNodes.map((zone, index) => (
            <g
              key={index}
              transform={`translate(780, ${zone.y})`}
              opacity={zone.active ? 1 : 0.4}
            >
              <rect
                width="190"
                height="60"
                rx="10"
                fill={zone.active ? '#172A45' : '#111827'}
                stroke={zone.active ? zone.stroke : '#475569'}
                strokeWidth="1.5"
              />
              <text
                x="95"
                y="25"
                textAnchor="middle"
                fill={zone.active ? zone.color : '#64748B'}
                fontSize="11"
                fontWeight="bold"
              >
                {zone.name} · {zone.priority}
              </text>
              <text
                x="95"
                y="45"
                textAnchor="middle"
                fill={zone.active ? '#FFFFFF' : '#94A3B8'}
                fontSize="13"
                fontWeight="extrabold"
              >
                {zone.locked
                  ? t('blackout_locked_on')
                  : !zone.active
                    ? t('flow_shed_power')
                    : zone.boosted
                      ? `${zone.value} kW ⚡`
                      : `${zone.value} kW`}
              </text>
            </g>
          ))}

          {/* Grid node */}
          <g transform="translate(420, 400)">
            <rect
              width="160"
              height="75"
              rx="12"
              fill="#172A45"
              stroke={isBlackout ? '#F43F5E' : isExporting ? '#10B981' : isImporting ? '#3B82F6' : '#64748B'}
              strokeWidth="2"
            />
            <text x="80" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">{t('node_grid')}</text>
            <text
              x="80" y="52" textAnchor="middle"
              fill={isBlackout ? '#FB7185' : isExporting ? '#34D399' : isImporting ? '#60A5FA' : '#94A3B8'}
              fontSize="12" fontWeight="bold"
            >
              {isBlackout
                ? t('blackout_grid_cut')
                : isExporting
                  ? `${t('flow_export')} ${gridExportKw} kW`
                  : isImporting
                    ? `${t('flow_import')} ${gridImportKw} kW`
                    : t('flow_synchronized')}
            </text>
          </g>
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            {t('legend_solar')}
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-500" />
            {t('legend_battery')}
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            {t('legend_consumption')}
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            {t('legend_export')}
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            {t('legend_grid')}
          </span>
        </div>

        <div className="text-slate-400 font-mono text-[11px]">{t('flow_hierarchy')}</div>
      </div>
    </div>
  );
};
