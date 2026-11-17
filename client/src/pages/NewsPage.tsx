import React, { useEffect, useMemo, useState } from 'react';
import {
  Newspaper,
  Sun,
  BatteryCharging,
  Network,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Bot,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { NewsArticle, NewsAgentResponse } from '../types';

type TopicFilter = 'ALL' | NewsArticle['topic'];

export const NewsPage: React.FC = () => {
  const { t, language } = useLanguage();

  const [data, setData] = useState<NewsAgentResponse | null>(null);
  const [activeTopic, setActiveTopic] = useState<TopicFilter>('ALL');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [now, setNow] = useState<number>(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const loadBrief = async () => {
      try {
        let res = await api.getNewsAgent(language, refreshKey > 0);
        const generatedAt = Date.parse(res.generatedAt);
        const isStale = !Number.isFinite(generatedAt) || Date.now() - generatedAt > 24 * 60 * 60 * 1000;
        // A page visit with a stale cache triggers the same live RSS + Groq path
        // as the explicit refresh button.
        if (refreshKey === 0 && isStale) {
          res = await api.getNewsAgent(language, true);
        }
        if (!cancelled) setData(res);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'News agent unavailable');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadBrief();
    return () => { cancelled = true; };
  }, [language, refreshKey]);

  const topicMeta = {
    solar: { key: 'news_topic_solar', icon: Sun, color: 'text-amber-500', border: 'border-amber-500/30', bg: 'bg-amber-500/10' },
    storage: { key: 'news_topic_storage', icon: BatteryCharging, color: 'text-purple-500', border: 'border-purple-500/30', bg: 'bg-purple-500/10' },
    grid: { key: 'news_topic_grid', icon: Network, color: 'text-blue-500', border: 'border-blue-500/30', bg: 'bg-blue-500/10' },
  } as const;

  const locale = language === 'fr' ? 'fr-FR' : 'en-US';

  const filteredArticles = useMemo(() => {
    const articles = [...(data?.articles || [])].sort((a, b) => {
      const aTime = a.publishedAt ? Date.parse(a.publishedAt) : 0;
      const bTime = b.publishedAt ? Date.parse(b.publishedAt) : 0;
      return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
    });
    return activeTopic === 'ALL' ? articles : articles.filter((article) => article.topic === activeTopic);
  }, [data, activeTopic]);

  const formatPublishedAt = (publishedAt: string | null): string => {
    if (!publishedAt) return '';
    const published = new Date(publishedAt);
    if (Number.isNaN(published.getTime())) return '';

    const relative = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
    const today = new Date(now);
    const publishedDay = new Date(published);
    today.setHours(0, 0, 0, 0);
    publishedDay.setHours(0, 0, 0, 0);
    const dayDiff = Math.round(
      (publishedDay.getTime() - today.getTime()) / (24 * 3600 * 1000),
    );

    // Keep a stable day-based label ("aujourd'hui", "hier", "il y a 2 jours")
    // that stays in sync with the live application clock.
    return relative.format(dayDiff, 'day');
  };

  const generatedAt = data?.generatedAt
    ? new Date(data.generatedAt).toLocaleString(locale, {
        day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
      })
    : '--';

  return (
    <div className="space-y-6 pb-12">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-950 via-[#101B2D] to-slate-900 border border-sky-900/40 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-2xl bg-sky-500/20 border border-sky-500/40 text-sky-400 flex-shrink-0">
              <Newspaper className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold tracking-tight">{t('news_title')}</h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{t('news_subtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-[11px] font-bold uppercase tracking-wider">
              <Bot className="w-3.5 h-3.5" />
              {data?.source === 'groq' ? t('news_ai_generated') : t('news_mock_data')}
            </span>
            <button
              onClick={() => setRefreshKey((value) => value + 1)}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-200 text-xs font-bold transition-colors disabled:opacity-60"
              title={t('news_refresh_hint')}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-sky-400' : ''}`} />
              <span>{t('news_refresh')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Topic Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveTopic('ALL')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
            activeTopic === 'ALL'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
              : 'bg-white dark:bg-[#101B2D] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
          }`}
        >
          {t('news_all_topics')}
        </button>
        {(Object.keys(topicMeta) as NewsArticle['topic'][]).map((topic) => {
          const meta = topicMeta[topic];
          const Icon = meta.icon;
          const active = activeTopic === topic;
          return (
            <button
              key={topic}
              onClick={() => setActiveTopic(active ? 'ALL' : topic)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                active
                  ? `${meta.bg} ${meta.border} ${meta.color}`
                  : 'bg-white dark:bg-[#101B2D] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t(meta.key)}
            </button>
          );
        })}
        <span className="ml-auto text-[11px] text-slate-400">{t('news_generated_at')}: {generatedAt}</span>
      </div>

      {loading && (
        <div className="p-10 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
          <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-3 text-sky-500" />
          {t('news_loading')}
        </div>
      )}

      {error && !loading && (
        <div className="p-8 rounded-3xl bg-rose-500/10 border border-rose-500/30 text-center space-y-3">
          <p className="text-sm font-semibold text-rose-500">{t('news_error')}</p>
          <p className="text-xs text-rose-300/80">{error}</p>
          <button
            onClick={() => setRefreshKey((value) => value + 1)}
            className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-bold"
          >
            {t('news_refresh')}
          </button>
        </div>
      )}

      {!loading && !error && filteredArticles.length === 0 && (
        <div className="p-10 rounded-3xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('news_no_articles')}
        </div>
      )}

      {!loading && !error && filteredArticles.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredArticles.map((article) => {
            const meta = topicMeta[article.topic];
            const Icon = meta.icon;
            return (
              <article
                key={article.id}
                className="flex flex-col p-6 rounded-2xl bg-white dark:bg-[#101B2D] border border-slate-200 dark:border-slate-800 shadow-sm hover:border-sky-500/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${meta.bg} ${meta.border} ${meta.color}`}>
                    <Icon className="w-3 h-3" />
                    {t(meta.key)}
                  </span>
                  <span className="text-[10px] text-slate-400 text-right">
                    {article.source_name}
                    {article.publishedAt && formatPublishedAt(article.publishedAt) && (
                      <> · {formatPublishedAt(article.publishedAt)}</>
                    )}
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  {article.title}
                </h2>

                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    {t('news_key_takeaways')}
                  </p>
                  <ul className="space-y-2">
                    {article.summary_bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">
                      {t('news_pro_tip')}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{article.prosumer_tip}</p>
                  </div>
                </div>

                {article.source_url && (
                  <a
                    href={article.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-500 hover:text-sky-400"
                  >
                    {t('news_read_source')}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
