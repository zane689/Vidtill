import { translations } from './translations';
import type { Language } from './translations';

/**
 * 博客组件的文案解析器。
 *
 * BlogPage / BlogArticle 使用「短键」访问文案（如 t('subtitle') 表示 blog.subtitle），
 * 但它们同时需要访问根级键（如 footer.privacy、footer.feedback）。
 * 之前的实现只在 blog.* 里查找，导致根级键直接返回键名本身（页面上出现 "footer.privacy" 这样的字面量）。
 *
 * 解析顺序：
 *   1. blog 作用域按点号路径查找（'subtitle' → blog.subtitle；'footer' → blog.footer）
 *   2. 根级按点号路径查找（'footer.privacy' → footer.privacy）
 *   3. 回退到英文
 *   4. 仍找不到则返回键名
 */

function walk(obj: unknown, path: string[]): unknown {
  let cur: unknown = obj;
  for (const segment of path) {
    if (cur && typeof cur === 'object' && segment in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }
  return cur;
}

function resolve(lang: Language, key: string): string | undefined {
  const root = (translations as Record<string, unknown>)[lang] as
    | Record<string, unknown>
    | undefined;
  if (!root) return undefined;

  const path = key.split('.');

  // 1) blog 作用域优先（保留短键语义，以及 blog.footer 这类同名不同值的键）
  const inBlog = walk(root.blog, path);
  if (typeof inBlog === 'string') return inBlog;

  // 2) 回退到根级（footer.privacy / footer.about / footer.feedback 等）
  const inRoot = walk(root, path);
  if (typeof inRoot === 'string') return inRoot;

  return undefined;
}

/** 创建当前语言的博客文案函数 */
export function createBlogT(lang: Language): (key: string, params?: Record<string, string | number>) => string {
  return (key, params) => {
    const value = resolve(lang, key) ?? resolve('en' as Language, key) ?? key;
    if (!params) return value;
    return value.replace(/\{(\w+)\}/g, (match, k) =>
      params[k] !== undefined ? String(params[k]) : match
    );
  };
}
