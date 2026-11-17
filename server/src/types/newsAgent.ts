export interface NewsArticle {
  id: string;
  title: string;
  summary_bullets: string[];
  prosumer_tip: string;
  topic: 'solar' | 'storage' | 'grid';
  source_name: string;
  source_url: string;
  publishedAt: string | null;
}

export interface NewsAgentResponse {
  articles: NewsArticle[];
  source: 'groq' | 'mock';
  model: string | null;
  generatedAt: string;
}
