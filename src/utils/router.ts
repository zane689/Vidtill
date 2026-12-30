/**
 * 极简路径路由
 *
 * 站点是纯前端 SPA，原先用 useState 模拟路由导致 /blog、/blog/<slug>
 * 这些 URL 完全不可达（爬虫和直接访问都拿到落地页）。
 * 这里提供路径 ↔ 路由状态的互转，配合 history API 让每个页面都有真实 URL。
 */

export type PageType = 'landing' | 'app' | 'blog' | 'article' | 'privacy' | 'about' | 'videoToImages';

export interface Route {
  page: PageType;
  slug?: string;
}

/** 所有博客文章 slug（需与 BlogPage 的 articles、sitemap.xml 保持一致） */
export const BLOG_SLUGS = [
  'how-to-extract-frames-from-video-free-2025',
  'best-free-video-frame-extractor-tools',
  'how-to-use-vidtill-for-video-screenshots',
  'why-local-processing-better-for-privacy',
  'frame-extraction-for-ai-datasets-design',
  'how-to-convert-video-to-gif',
  'mp4-to-jpg-convert-video-frames-to-images',
  'how-to-create-a-video-storyboard',
  'jpeg-vs-png-vs-webp-video-frames',
  'why-video-to-gif-files-get-huge',
  'browser-local-video-frame-extraction-architecture',
  'ffmpeg-extract-frames-exact-timestamp',
  'video-screenshot-vs-frame-extraction',
] as const;

export function isKnownSlug(slug: string): boolean {
  return (BLOG_SLUGS as readonly string[]).includes(slug);
}

/** 把 location.pathname 解析成路由状态 */
export function parsePath(pathname: string): Route {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';

  if (clean === '/blog') return { page: 'blog' };

  const articleMatch = clean.match(/^\/blog\/([^/]+)$/);
  if (articleMatch) {
    const slug = decodeURIComponent(articleMatch[1]);
    if (isKnownSlug(slug)) return { page: 'article', slug };
    // 未知 slug 退回博客列表，避免出现空白页
    return { page: 'blog' };
  }

  if (clean === '/app') return { page: 'app' };

  if (clean === '/privacy') return { page: 'privacy' };

  if (clean === '/about') return { page: 'about' };

  if (clean === '/video-to-images') return { page: 'videoToImages' };

  return { page: 'landing' };
}

/** 把路由状态转成路径 */
export function buildPath(page: PageType, slug?: string): string {
  switch (page) {
    case 'blog':
      return '/blog';
    case 'article':
      return slug ? `/blog/${slug}` : '/blog';
    case 'app':
      return '/app';
    case 'privacy':
      return '/privacy';
    case 'about':
      return '/about';
    case 'videoToImages':
      return '/video-to-images';
    default:
      return '/';
  }
}

/**
 * 跨域隔离边界：只有 /app 需要 COOP/COEP（FFmpeg.wasm 依赖 SharedArrayBuffer）。
 * 其他页面必须不带 COEP，否则 Google AdSense 等广告的跨域 iframe 会被浏览器拦截。
 *
 * 注意：文档是否处于隔离状态由「本次 HTML 请求」的响应头决定，SPA 的 pushState
 * 不会重新请求 HTML，因此整个文档生命周期内这个值不变。整页导航后模块重新求值。
 */
const documentIsolated = parsePath(
  typeof window === 'undefined' ? '/' : window.location.pathname
).page === 'app';

/** 当前 HTML 文档是否处于跨域隔离（决定广告能否加载） */
export function isDocumentIsolated(): boolean {
  return documentIsolated;
}

/** 目标页面与当前文档的隔离状态是否冲突，冲突则必须整页导航 */
export function needsFullReload(targetPage: PageType): boolean {
  if (typeof window === 'undefined') return false;
  return (targetPage === 'app') !== documentIsolated;
}

/** 推送一条历史记录（切换页面时用），保留当前 lang 参数 */
export function pushRoute(page: PageType, slug?: string): void {
  if (typeof window === 'undefined' || !window.history?.pushState) return;
  const url = new URL(window.location.href);
  const query = url.searchParams.toString();
  const path = buildPath(page, slug);
  window.history.pushState({ page, slug }, '', `${path}${query ? `?${query}` : ''}`);
}

/**
 * 统一导航入口：跨越 /app 隔离边界时整页跳转，让浏览器重新请求 HTML 并切换响应头；
 * 同一隔离域内走 SPA pushState，保持无刷新体验。
 * 返回 true 表示已触发整页跳转，调用方不应再做 SPA 状态更新。
 */
export function navigateTo(page: PageType, slug?: string): boolean {
  if (typeof window === 'undefined') return false;
  const url = new URL(window.location.href);
  const target = `${buildPath(page, slug)}${url.search}`;
  if (needsFullReload(page)) {
    window.location.assign(target);
    return true;
  }
  window.history.pushState({ page, slug }, '', target);
  return false;
}

/** 读取当前生效的路由（用于初始化） */
export function getCurrentRoute(): Route {
  if (typeof window === 'undefined') return { page: 'landing' };
  return parsePath(window.location.pathname);
}
