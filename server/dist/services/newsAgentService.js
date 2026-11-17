"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNewsBrief = getNewsBrief;
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const RSS_FEEDS = [
    { url: 'https://cleantechnica.com/feed/', source: 'CleanTechnica' },
    { url: 'https://www.pv-magazine.com/feed/', source: 'PV Magazine' },
];
// Cache is refreshed on a 24-hour cadence, or immediately on an explicit
// "refresh via AI agent" request.
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const cache = new Map();
function decodeEntities(value) {
    return value
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
function tagValue(block, tags) {
    for (const tag of tags) {
        const match = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i').exec(block);
        if (match?.[1])
            return decodeEntities(match[1]);
    }
    return '';
}
function linkValue(block) {
    const rssLink = /<link(?:\s[^>]*)?>([\s\S]*?)<\/link>/i.exec(block);
    if (!rssLink?.[1])
        return '';
    // Keep the RSS <link> value itself; only unwrap XML CDATA/entities so the URL
    // is usable. Groq never receives or rewrites this value.
    return rssLink[1]
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;|&apos;/g, "'")
        .replace(/&#0?38;/g, '&')
        .replace(/&amp;/g, '&')
        .trim();
}
function classifyTopic(text) {
    const value = text.toLowerCase();
    if (/batter|storage|lithium|bess|accumulat|stockage/.test(value))
        return 'storage';
    if (/smart grid|grid|network|transmission|demand response|réseau|microgrid|outage/.test(value))
        return 'grid';
    return 'solar';
}
async function fetchFeed(feed) {
    const response = await fetch(feed.url, {
        headers: { 'User-Agent': 'SMARTGRID-NewsAgent/1.0' },
        signal: AbortSignal.timeout(8000),
    });
    if (!response.ok)
        throw new Error(`${feed.source} returned ${response.status}`);
    const xml = await response.text();
    // RSS items only: no Atom <entry> fallback and no feed-homepage URL fallback.
    const blocks = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
    return blocks
        .map((block) => {
        const title = tagValue(block, ['title']) || 'Untitled clean-energy story';
        const description = tagValue(block, ['description']) || title;
        const published = tagValue(block, ['pubDate']);
        const parsedDate = published ? new Date(published) : null;
        return {
            title: title.slice(0, 220),
            description: description.slice(0, 700),
            url: linkValue(block),
            source: feed.source,
            publishedAt: parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : null,
        };
    })
        .filter((item) => /^https?:\/\//i.test(item.url));
}
function localDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
function publishedTime(item) {
    if (!item.publishedAt)
        return Number.NEGATIVE_INFINITY;
    const value = Date.parse(item.publishedAt);
    return Number.isNaN(value) ? Number.NEGATIVE_INFINITY : value;
}
function publicationRank(item) {
    if (!item.publishedAt || publishedTime(item) === Number.NEGATIVE_INFINITY)
        return 0;
    const today = localDateKey(new Date());
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const key = localDateKey(new Date(item.publishedAt));
    return key === today || key === localDateKey(yesterday) ? 2 : 1;
}
async function fetchFeedItems() {
    const results = await Promise.allSettled(RSS_FEEDS.map(fetchFeed));
    const items = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
    const unique = new Map();
    for (const item of items) {
        if (!unique.has(item.title))
            unique.set(item.title, item);
    }
    // Today/yesterday stories always outrank older items, then sort by pubDate.
    return [...unique.values()]
        .sort((a, b) => publicationRank(b) - publicationRank(a) || publishedTime(b) - publishedTime(a))
        .slice(0, 8);
}
/** Rotate mock stories over time and keep their ages relative to the live clock. */
function withRotatedFallbackTimes(items, now) {
    if (items.length === 0)
        return items;
    const cycle = Math.floor(now / (6 * 60 * 60 * 1000)) % items.length;
    const rotated = [...items.slice(cycle), ...items.slice(0, cycle)];
    return rotated.map((item, index) => ({
        ...item,
        publishedAt: new Date(now - index * 24 * 3600 * 1000).toISOString(),
    }));
}
function fallbackArticles(language) {
    const now = Date.now();
    const daysAgo = (days) => new Date(now - days * 24 * 3600 * 1000).toISOString();
    if (language === 'fr') {
        return withRotatedFallbackTimes([
            {
                id: 'mock-solar-1',
                title: 'Les modules bifaciaux gagnent du terrain sur les toits résidentiels',
                summary_bullets: [
                    'Ils captent la lumière réfléchie par le sol et gagnent jusqu’à 10 % de rendement.',
                    'Leur gain est maximal sur une toiture claire et bien ventilée.',
                    'Ils restent pertinents même avec un espace de toit limité.',
                ],
                prosumer_tip: 'Peignez ou couvrez la zone sous les panneaux en clair pour augmenter l’albédo et la production.',
                topic: 'solar',
                source_name: 'Mock Feed · Solaire',
                source_url: 'https://cleantechnica.com',
                publishedAt: daysAgo(0),
            },
            {
                id: 'mock-storage-1',
                title: 'Batteries LFP : la sécurité thermique devient un critère d’achat clé',
                summary_bullets: [
                    'La chimie LFP supporte mieux les cycles quotidiens que les cellules NMC.',
                    'Un bon BMS est déterminant pour protéger la santé des batteries.',
                    'La réserve minimale doit monter quand le soleil est incertain.',
                ],
                prosumer_tip: 'Réglez la réserve SOC à 45 % les jours très nuageux pour garder le réfrigérateur et les appareils médicaux alimentés.',
                topic: 'storage',
                source_name: 'Mock Feed · Stockage',
                source_url: 'https://www.pv-magazine.com',
                publishedAt: daysAgo(1),
            },
            {
                id: 'mock-grid-1',
                title: 'Les micro-réseaux domestiques se préparent aux coupures fréquentes',
                summary_bullets: [
                    'Le mode îlot isolé automatiquement la maison du réseau en cas de coupure.',
                    'Les charges critiques doivent être identifiées à l’avance.',
                    'Le délestage progressif évite une extinction brutale de toute la maison.',
                ],
                prosumer_tip: 'Testez une fois par mois le mode îlot et vérifiez que la Zone 1 reste alimentée avant de rebrancher le réseau.',
                topic: 'grid',
                source_name: 'Mock Feed · Réseaux intelligents',
                source_url: 'https://cleantechnica.com',
                publishedAt: daysAgo(2),
            },
            {
                id: 'mock-solar-2',
                title: 'Prévisions solaires : la température des cellules compte autant que l’ensoleillement',
                summary_bullets: [
                    'Un module chaud perd environ 0,4 % de puissance par degré au-dessus de 25 °C.',
                    'La ventilation arrière réduit sensiblement cette perte.',
                    'Les prévisions horaires améliorent le pilotage du stockage.',
                ],
                prosumer_tip: 'Gardez 10 cm d’espace sous les panneaux pour améliorer la ventilation et limiter la perte thermique.',
                topic: 'solar',
                source_name: 'Mock Feed · Solaire',
                source_url: 'https://www.pv-magazine.com',
                publishedAt: daysAgo(3),
            },
            {
                id: 'mock-storage-2',
                title: 'Suivi de l’autonomie : anticiper le délestage plutôt que le subir',
                summary_bullets: [
                    'Une estimation d’autonomie croise SOC, charge critique et prévisions solaires.',
                    'Elle indique l’heure probable de délestage des zones secondaires.',
                    'Elle sécurise la planification des usages médicaux et de la réfrigération.',
                ],
                prosumer_tip: 'Chargez entièrement les batteries avant une nuit nuageuse et réduisez les charges non prioritaires dès le soir.',
                topic: 'storage',
                source_name: 'Mock Feed · Stockage',
                source_url: 'https://www.pv-magazine.com',
                publishedAt: daysAgo(4),
            },
            {
                id: 'mock-grid-2',
                title: 'Délestage progressif : sauver la zone critique avant les zones secondaires',
                summary_bullets: [
                    'Une coupure doit d’abord retirer les charges les moins prioritaires.',
                    'Zone 4 est coupée avant Zone 3, tandis que Zone 1 reste protégée.',
                    'Un compte à rebours d’urgence rend la décision lisible pour le foyer.',
                ],
                prosumer_tip: 'Testez le simulateur de coupure en début de soirée : vous verrez combien de temps Zone 1 reste alimentée après le délestage.',
                topic: 'grid',
                source_name: 'Mock Feed · Réseaux intelligents',
                source_url: 'https://cleantechnica.com',
                publishedAt: daysAgo(5),
            },
        ], now);
    }
    return withRotatedFallbackTimes([
        {
            id: 'mock-solar-1',
            title: 'Bifacial modules are moving into residential rooftops',
            summary_bullets: [
                'They capture reflected ground light and can gain up to 10% yield.',
                'The gain is highest over a bright, well-ventilated roof surface.',
                'They still make sense when roof space is limited.',
            ],
            prosumer_tip: 'Use a light-coloured roof surface under the array to raise albedo and daily production.',
            topic: 'solar',
            source_name: 'Mock Feed · Solar',
            source_url: 'https://cleantechnica.com',
            publishedAt: daysAgo(0),
        },
        {
            id: 'mock-storage-1',
            title: 'LFP batteries make thermal safety a top buying criterion',
            summary_bullets: [
                'LFP chemistry tolerates daily cycling better than NMC cells.',
                'A quality BMS is decisive for long-term battery health.',
                'Minimum reserve should rise when sunshine is uncertain.',
            ],
            prosumer_tip: 'Raise the SOC reserve to 45% on heavily cloudy days to keep the fridge and medical devices supplied.',
            topic: 'storage',
            source_name: 'Mock Feed · Storage',
            source_url: 'https://www.pv-magazine.com',
            publishedAt: daysAgo(1),
        },
        {
            id: 'mock-grid-1',
            title: 'Home microgrids are preparing for more frequent outages',
            summary_bullets: [
                'Island mode automatically disconnects the home from the utility grid.',
                'Critical loads should be identified before an outage happens.',
                'Progressive shedding avoids a sudden whole-home shutdown.',
            ],
            prosumer_tip: 'Test island mode once a month and confirm Zone 1 stays powered before reconnecting to the grid.',
            topic: 'grid',
            source_name: 'Mock Feed · Smart Grid',
            source_url: 'https://cleantechnica.com',
            publishedAt: daysAgo(2),
        },
        {
            id: 'mock-solar-2',
            title: 'Solar forecasting: cell temperature matters as much as irradiance',
            summary_bullets: [
                'A hot module loses about 0.4% of power per degree above 25 °C.',
                'Rear ventilation noticeably reduces this loss.',
                'Hourly forecasts improve storage dispatch decisions.',
            ],
            prosumer_tip: 'Leave a 10 cm air gap under the panels to improve ventilation and limit thermal losses.',
            topic: 'solar',
            source_name: 'Mock Feed · Solar',
            source_url: 'https://www.pv-magazine.com',
            publishedAt: daysAgo(3),
        },
        {
            id: 'mock-storage-2',
            title: 'Autonomy tracking: anticipate shedding instead of reacting to it',
            summary_bullets: [
                'An autonomy estimate combines SOC, critical load and solar forecasts.',
                'It shows the likely time when secondary zones will be shed.',
                'It supports planning for medical loads and refrigeration.',
            ],
            prosumer_tip: 'Fully charge the batteries before a cloudy night and cut non-priority loads early in the evening.',
            topic: 'storage',
            source_name: 'Mock Feed · Storage',
            source_url: 'https://www.pv-magazine.com',
            publishedAt: daysAgo(4),
        },
        {
            id: 'mock-grid-2',
            title: 'Progressive shedding: protect the critical zone first',
            summary_bullets: [
                'An outage should first remove the least important loads.',
                'Zone 4 is shed before Zone 3 while Zone 1 stays protected.',
                'An emergency countdown makes the trade-off clear for the household.',
            ],
            prosumer_tip: 'Run the blackout simulator in the early evening to see how long Zone 1 remains supplied after shedding.',
            topic: 'grid',
            source_name: 'Mock Feed · Smart Grid',
            source_url: 'https://cleantechnica.com',
            publishedAt: daysAgo(5),
        },
    ], now);
}
function normalizeArticles(parsed, feedItems, language) {
    const rawArticles = Array.isArray(parsed?.articles) ? parsed.articles : null;
    if (!rawArticles || rawArticles.length === 0)
        return null;
    const fallbackBullets = language === 'fr'
        ? [
            'Consultez l’article source pour le détail complet.',
            'Comparez cette information avec votre propre production et consommation.',
        ]
        : [
            'Read the source article for the full details.',
            'Compare the story with your own production and consumption.',
        ];
    const defaultTip = language === 'fr'
        ? 'Vérifiez votre propre consommation avant de tirer une conclusion de cette actualité.'
        : 'Review your own consumption before acting on this news.';
    const articles = rawArticles
        .slice(0, feedItems.length)
        .map((item, index) => {
        const feedItem = feedItems[index];
        if (!feedItem?.url)
            return null;
        const bullets = Array.isArray(item.summary_bullets)
            ? item.summary_bullets.map(String).filter(Boolean)
            : [];
        const summarySource = bullets.length
            ? bullets
            : [feedItem.description.slice(0, 320), ...fallbackBullets];
        return {
            id: `rss-${index + 1}`,
            title: feedItem.title,
            summary_bullets: [...summarySource, ...fallbackBullets].slice(0, 3).map((bullet) => bullet.slice(0, 320)),
            prosumer_tip: String(item.prosumer_tip || item.tip || defaultTip).slice(0, 400),
            topic: classifyTopic(`${feedItem.title} ${feedItem.description}`),
            // Source metadata comes only from the parsed RSS <item>, never from Groq.
            source_name: feedItem.source,
            source_url: feedItem.url,
            publishedAt: feedItem.publishedAt,
        };
    })
        .filter((article) => article !== null);
    return articles.length ? articles : null;
}
async function summarizeWithGroq(items, language) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey || items.length === 0)
        return null;
    const languageInstruction = language === 'fr'
        ? 'Write all bullets and tips in clear, jargon-free French.'
        : 'Write all bullets and tips in clear, jargon-free English.';
    // Groq receives only the article title and description. URLs and source
    // metadata are attached afterwards from the parsed RSS <item>.
    const articleInput = items.map(({ title, description }) => ({ title, description }));
    const response = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
            model: GROQ_MODEL,
            temperature: 0.3,
            max_tokens: 2600,
            response_format: { type: 'json_object' },
            messages: [
                {
                    role: 'system',
                    content: 'You are a clean-energy news editor for homeowners and solar prosumers. ' +
                        'Return JSON only, with a single "articles" array. Return one entry for every input article, ' +
                        'in the same order. Each entry must contain exactly these two keys: ' +
                        'summary_bullets (exactly 3 concise strings) and prosumer_tip (one actionable tip linking ' +
                        'the story to home solar or battery optimization). ' +
                        'Keep every claim grounded in the provided title and description. No markdown. No extra keys.',
                },
                {
                    role: 'user',
                    content: `${languageInstruction}\n\nArticles:\n${JSON.stringify(articleInput)}`,
                },
            ],
        }),
    });
    if (!response.ok)
        return null;
    const payload = await response.json();
    const content = payload.choices?.[0]?.message?.content;
    if (!content)
        return null;
    try {
        return normalizeArticles(JSON.parse(content), items, language);
    }
    catch {
        const cleaned = content.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
        try {
            return normalizeArticles(JSON.parse(cleaned), items, language);
        }
        catch {
            return null;
        }
    }
}
async function getNewsBrief(languageParam, force = false) {
    const language = languageParam === 'en' ? 'en' : 'fr';
    const cached = cache.get(language);
    if (!force && cached && cached.expiresAt > Date.now())
        return cached.value;
    let articles = null;
    let source = 'mock';
    let model = null;
    try {
        const feedItems = await fetchFeedItems();
        articles = await summarizeWithGroq(feedItems, language);
        if (articles && articles.length) {
            source = 'groq';
            model = GROQ_MODEL;
        }
    }
    catch (error) {
        console.warn('News agent feed error:', error instanceof Error ? error.message : error);
    }
    if (!articles || articles.length === 0) {
        articles = fallbackArticles(language);
    }
    const value = {
        articles,
        source,
        model,
        generatedAt: new Date().toISOString(),
    };
    cache.set(language, { expiresAt: Date.now() + CACHE_TTL_MS, value });
    return value;
}
