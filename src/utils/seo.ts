import type { Language } from '../i18n/translations';

/**
 * 站点级 SEO 工具
 *
 * 关键约束：
 * - 站点是纯前端 SPA，所有语言/页面共用同一个 HTML 文件，因此 canonical 与
 *   hreflang 必须在运行时按「当前路径 + 当前语言」精确重写。
 * - 默认语言（en）不带 lang 参数，直接占用根路径；其余语言用 ?lang=xx。
 *   LanguageContext 会真正读取该参数，所以 hreflang 指向的 URL 内容是真实的。
 */

/** 站点正式域名。必须与 index.html / sitemap.xml / robots.txt 保持一致。 */
export const SITE_URL = 'https://vidtill.com';

/** 默认语言：根路径直接承载该语言，不带 lang 参数 */
export const DEFAULT_LANGUAGE: Language = 'en';

export const ALL_LANGUAGES: Language[] = [
  'zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'es', 'pt', 'it',
];

/** Open Graph 要求 locale 为 language_TERRITORY 格式 */
const OG_LOCALE: Record<string, string> = {
  'zh-CN': 'zh_CN',
  'zh-TW': 'zh_TW',
  en: 'en_US',
  ja: 'ja_JP',
  ko: 'ko_KR',
  fr: 'fr_FR',
  de: 'de_DE',
  es: 'es_ES',
  pt: 'pt_BR',
  it: 'it_IT',
};

interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
}

export interface PageSEO {
  /** 站点内路径，需以 / 开头。默认 '/' */
  path?: string;
  /** 覆盖 <title> */
  title?: string;
  /** 覆盖 meta description */
  description?: string;
  /** 覆盖 og:image（绝对 URL） */
  ogImage?: string;
  /** og:type，文章页传 'article' */
  ogType?: string;
  /** 需要注入/替换的 JSON-LD 块（会打上 data-seo-dynamic 便于替换） */
  jsonLd?: Record<string, unknown>[];
}

/** 规范化路径：去掉结尾多余的 /，根路径返回空串 */
function normalizePath(path?: string): string {
  if (!path || path === '/') return '';
  const trimmed = path.replace(/\/+$/, '');
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

/** 构造某个语言下某个路径的绝对 URL */
export function buildUrl(path: string | undefined, lang: Language): string {
  const p = normalizePath(path);
  if (lang === DEFAULT_LANGUAGE) return `${SITE_URL}${p}`;
  return `${SITE_URL}${p}?lang=${lang}`;
}

/** 从当前 location 解析出站点内路径（去掉 lang 参数和 hash） */
export function getCurrentPath(): string {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function setMetaContent(selector: string, value: string) {
  setMeta(selector, 'content', value);
}

export function updateSEO(language: Language, seoConfig: SEOConfig, page: PageSEO = {}) {
  const path = page.path ?? getCurrentPath();

  // 文档语言
  document.documentElement.lang = language;

  // 标题与描述
  document.title = page.title || seoConfig.title;
  const desc = page.description || seoConfig.description;

  setMetaContent('meta[name="description"]', desc);
  setMetaContent('meta[name="keywords"]', seoConfig.keywords);

  // Open Graph
  setMetaContent('meta[property="og:title"]', page.title || seoConfig.ogTitle);
  setMetaContent('meta[property="og:description"]', desc);
  setMetaContent('meta[property="og:url"]', buildUrl(path, language));
  setMetaContent('meta[property="og:locale"]', OG_LOCALE[language] || 'en_US');
  setMetaContent('meta[property="og:type"]', page.ogType || 'website');
  if (page.ogImage) {
    setMetaContent('meta[property="og:image"]', page.ogImage);
    setMetaContent('meta[name="twitter:image"]', page.ogImage);
  }

  // Twitter
  setMetaContent('meta[name="twitter:title"]', page.title || seoConfig.ogTitle);
  setMetaContent('meta[name="twitter:description"]', desc);
  setMetaContent('meta[name="twitter:url"]', buildUrl(path, language));

  updateHreflangLinks(path, language);
  updateStructuredData(page.jsonLd);
}

function updateHreflangLinks(path: string, currentLanguage: Language) {
  // 清掉旧的 hreflang，避免残留矛盾信号
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

  ALL_LANGUAGES.forEach((lang) => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', lang);
    link.setAttribute('href', buildUrl(path, lang));
    document.head.appendChild(link);
  });

  const xDefault = document.createElement('link');
  xDefault.setAttribute('rel', 'alternate');
  xDefault.setAttribute('hreflang', 'x-default');
  xDefault.setAttribute('href', buildUrl(path, DEFAULT_LANGUAGE));
  document.head.appendChild(xDefault);

  // canonical 必须自指当前语言的当前路径
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', buildUrl(path, currentLanguage));
}

/** 替换运行时注入的 JSON-LD（页面级结构化数据） */
function updateStructuredData(jsonLd?: Record<string, unknown>[]) {
  document.querySelectorAll('script[data-seo-dynamic="true"]').forEach((el) => el.remove());
  if (!jsonLd || jsonLd.length === 0) return;

  jsonLd.forEach((data) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-dynamic', 'true');
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  });
}
