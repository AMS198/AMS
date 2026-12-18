// src/app/robots.ts
// Robots.txt configuration — allows search engine + AI crawlers while blocking commercial SEO tools
import { MetadataRoute } from 'next';

export const revalidate = false;

// ── Third-Party SEO Tools, Site Auditors, Backlink Checkers & Commercial Harvesters ──
const BLOCKED_SEO_AND_SCRAPER_BOTS = [
  // Ahrefs
  'AhrefsBot',
  'AhrefsSiteAudit',
  // Semrush
  'SemrushBot',
  'SemrushBot-SI',
  'SemrushBot-BA',
  'SemrushBot-CT',
  'SemrushBot-BM',
  'SemrushBot-SWA',
  'SemrushBot-COUB',
  'SiteAuditBot',
  // Moz
  'DotBot',
  'rogerbot',
  // Majestic
  'MJ12bot',
  // Serpstat & Sistrix & SpyFu
  'serpstatbot',
  'SISTRIX Crawler',
  'sistrix',
  'SpyFu',
  // Technical SEO Auditors & Desktop Spiders
  'Screaming Frog SEO Spider',
  'Sitebulb',
  'NetpeakSpiderBot',
  'Xenu Link Sleuth',
  'SeobilityBot',
  'RyteBot',
  'Oncrawl',
  'Botify',
  'Lumar',
  'Deepcrawl',
  // Backlink, Rank & Keyword Data Harvesters
  'DataForSeoBot',
  'SearchmetricsBot',
  'SEOkicks',
  'SEOkicks-Robot',
  'spbot',
  'BLEXBot',
  'Barkrowler',
  'AwarioRssBot',
  'AwarioSmartBot',
  'linkdexbot',
  'MegaIndex.ru',
  'SenutoBot',
  // Non-Target Harvesters & Scrapers
  'PetalBot',
  'Baiduspider',
  'YandexBot',
  'Sogou web spider',
  'ZoominfoBot',
  'CCBot',
  'Bytespider',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Verified Search Engines & AI Search Engines (Google, Bing, ChatGPT, Perplexity, Claude, Apple AI, DuckDuckGo)
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'anthropic-ai',
          'Applebot',
          'Applebot-Extended',
          'Google-Extended',
          'DuckAssistBot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/feed.xml'],
        disallow: ['/admin', '/api/', '/*?*'],
      },
      // Standard search crawlers
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/', '/*?*'],
      },
      // Block each SEO tool & scraper individually for universal parser compatibility
      ...BLOCKED_SEO_AND_SCRAPER_BOTS.map((userAgent) => ({
        userAgent,
        disallow: '/',
      })),
    ],
    sitemap: 'https://www.amscivilwork.in/sitemap.xml',
    host: 'https://www.amscivilwork.in',
  };
}
