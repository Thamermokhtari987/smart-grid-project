import { NotificationItem } from '../types';

type Translate = (key: string, options?: any) => string;

export interface TranslatedNotification {
  title: string;
  description: string;
  severityLabel: string;
  componentLabel: string | null;
}

interface TranslationRule {
  match: (alert: NotificationItem) => boolean;
  titleKey: string;
  descriptionKey: string;
  params?: (alert: NotificationItem, t: Translate) => Record<string, string | number>;
}

function isWeatherAlert(alert: NotificationItem): boolean {
  return (
    alert.entityType === 'WEATHER' ||
    Boolean(alert.entityId?.startsWith('weather-reserve-')) ||
    (/météo|weather/i.test(alert.title) && /réserve|reserve/i.test(alert.title))
  );
}

function weatherParams(alert: NotificationItem, t: Translate): Record<string, string | number> {
  const reserveMatch = /([\d]+(?:[.,]\d+)?)\s*%/.exec(alert.description);
  const reserve = reserveMatch ? Number(reserveMatch[1].replace(',', '.')) : 0;

  const reasonMatch = /(?:Prévisions sur 24 h\s*:\s*|24-hour outlook:\s*)(.+?)(?:\.\s*(?:La réserve minimale passe à|The minimum reserve is now|Minimum reserve))/i
    .exec(alert.description);
  const rawReason = reasonMatch?.[1]?.trim() || '';
  const isKnownReason = /défavorable|unfavourable|unfavorable|nuageux|cloud|faible soleil|low solar/i.test(rawReason);

  return {
    reserve,
    reason: isKnownReason ? t('weather_cloud_alert_reason') : rawReason || t('weather_cloud_alert_reason'),
  };
}

/**
 * Notification text is stored in the database in whichever language was active
 * when the event fired. Resolve it to translation keys at render time so the
 * bell dropdown and the log page always follow the active UI language.
 */
const TRANSLATION_RULES: TranslationRule[] = [
  {
    match: isWeatherAlert,
    titleKey: 'weather_alert_title',
    descriptionKey: 'weather_alert_desc',
    params: weatherParams,
  },
  {
    match: (alert) => alert.entityType === 'Solar' || /solar generation peak/i.test(alert.title),
    titleKey: 'notification_solar_peak_title',
    descriptionKey: 'notification_solar_peak_desc',
  },
  {
    match: (alert) => alert.entityType === 'Zone' && alert.entityId === '2',
    titleKey: 'notification_zone2_ac_title',
    descriptionKey: 'notification_zone2_ac_desc',
  },
  {
    match: (alert) => alert.entityType === 'Battery' && alert.entityId === '3',
    titleKey: 'notification_battery3_reserve_title',
    descriptionKey: 'notification_battery3_reserve_desc',
  },
  {
    match: (alert) => alert.entityType === 'Trading' || /energy export milestone/i.test(alert.title),
    titleKey: 'notification_export_title',
    descriptionKey: 'notification_export_desc',
  },
];

export function translateNotification(alert: NotificationItem, t: Translate): TranslatedNotification {
  const rule = TRANSLATION_RULES.find((candidate) => candidate.match(alert));

  if (rule) {
    const params = rule.params?.(alert, t);
    return {
      title: t(rule.titleKey, params),
      description: t(rule.descriptionKey, params),
      severityLabel: translateSeverity(alert.severity, t),
      componentLabel: translateComponent(alert.entityType, t),
    };
  }

  return {
    title: alert.title,
    description: alert.description,
    severityLabel: translateSeverity(alert.severity, t),
    componentLabel: translateComponent(alert.entityType, t),
  };
}

export function translateSeverity(severity: NotificationItem['severity'], t: Translate): string {
  if (severity === 'CRITICAL') return t('severity_critical');
  if (severity === 'WARNING') return t('severity_warning');
  return t('severity_info');
}

export function translateComponent(entityType: string | undefined, t: Translate): string | null {
  if (!entityType) return null;

  const componentKeys: Record<string, string> = {
    WEATHER: 'component_weather',
    Solar: 'component_solar',
    Zone: 'component_zone',
    Battery: 'component_battery',
    Trading: 'component_trading',
  };

  return componentKeys[entityType] ? t(componentKeys[entityType]) : entityType;
}
