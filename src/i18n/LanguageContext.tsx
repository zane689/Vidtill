import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { translations } from './translations';
import type { Language } from './translations';
import { updateSEO, DEFAULT_LANGUAGE, type PageSEO } from '../utils/seo';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  availableLanguages: { code: Language; name: string }[];
  /** 页面级 SEO 覆盖（博客/文章页调用），会重写 title/description/canonical/hreflang */
  applyPageSEO: (page: PageSEO) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const availableLanguages = [
  { code: 'zh-CN' as Language, name: '中文简体' },
  { code: 'zh-TW' as Language, name: '中文繁體' },
  { code: 'en' as Language, name: 'English' },
  { code: 'ja' as Language, name: '日本語' },
  { code: 'ko' as Language, name: '한국어' },
  { code: 'fr' as Language, name: 'Français' },
  { code: 'de' as Language, name: 'Deutsch' },
  { code: 'es' as Language, name: 'Español' },
  { code: 'pt' as Language, name: 'Português' },
  { code: 'it' as Language, name: 'Italiano' },
];

// Map of language codes to our supported languages
const languageCodeMap: Record<string, Language> = {
  'zh': 'zh-CN', 'zh-CN': 'zh-CN', 'zh-SG': 'zh-CN', 'zh-MY': 'zh-CN',
  'zh-TW': 'zh-TW', 'zh-HK': 'zh-TW', 'zh-MO': 'zh-TW',
  'ja': 'ja', 'ja-JP': 'ja',
  'ko': 'ko', 'ko-KR': 'ko', 'ko-KP': 'ko',
  'en': 'en', 'en-US': 'en', 'en-GB': 'en', 'en-CA': 'en', 'en-AU': 'en',
  'en-NZ': 'en', 'en-IE': 'en', 'en-ZA': 'en', 'en-IN': 'en',
  'fr': 'fr', 'fr-FR': 'fr', 'fr-CA': 'fr', 'fr-BE': 'fr', 'fr-CH': 'fr',
  'de': 'de', 'de-DE': 'de', 'de-AT': 'de', 'de-CH': 'de',
  'es': 'es', 'es-ES': 'es', 'es-MX': 'es', 'es-AR': 'es', 'es-CO': 'es',
  'pt': 'pt', 'pt-BR': 'pt', 'pt-PT': 'pt',
  'it': 'it', 'it-IT': 'it', 'it-CH': 'it',
};

// Get initial language from URL (?lang=) > localStorage > browser
const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    // 1. URL 参数优先级最高 —— hreflang / sitemap 里的 ?lang=xx 靠这一步才真正生效
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang && (translations as Record<string, unknown>)[urlLang]) {
        return urlLang as Language;
      }
    } catch {
      // 忽略解析异常
    }

    // 2. 本地记忆
    const saved = localStorage.getItem('vidtill-language') as Language;
    if (saved && translations[saved]) {
      return saved;
    }

    // Try to get language from browser
    const browserLang = navigator.language;

    // First check exact language code match
    if (languageCodeMap[browserLang]) {
      return languageCodeMap[browserLang];
    }

    // Check base language code (e.g., 'en-US' -> 'en')
    const baseLang = browserLang.split('-')[0];
    if (languageCodeMap[baseLang]) {
      return languageCodeMap[baseLang];
    }

    // Try to infer from timezone for Chinese variants
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (timezone.includes('Taipei') || timezone.includes('Hong_Kong') || timezone.includes('Macau')) {
        return 'zh-TW';
      }
      if (timezone.includes('Shanghai') || timezone.includes('Beijing') || timezone.includes('Singapore')) {
        return 'zh-CN';
      }
      if (timezone.includes('Tokyo')) {
        return 'ja';
      }
      if (timezone.includes('Seoul')) {
        return 'ko';
      }
    } catch {
      // Ignore timezone errors
    }

    // Default to English for all other languages
    return 'en';
  }
  return 'en';
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(getInitialLanguage());

  /**
   * 把语言写回 URL：默认语言（en）不带参数，其余写 ?lang=xx。
   * 用 replaceState 而非 pushState，避免每次切语言都往历史里塞一条记录。
   */
  const syncLanguageToUrl = useCallback((lang: Language) => {
    if (typeof window === 'undefined' || !window.history?.replaceState) return;
    try {
      const url = new URL(window.location.href);
      if (lang === DEFAULT_LANGUAGE) {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', lang);
      }
      const query = url.searchParams.toString();
      window.history.replaceState(null, '', `${url.pathname}${query ? `?${query}` : ''}${url.hash}`);
    } catch {
      // 忽略 URL 操作异常
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem('vidtill-language', lang);
    document.documentElement.lang = lang;
    syncLanguageToUrl(lang);

    // Update SEO meta tags
    const seoConfig = translations[lang].seo;
    if (seoConfig) {
      updateSEO(lang, seoConfig);
    }
  }, [syncLanguageToUrl]);

  /** 页面级 SEO（博客列表 / 文章详情），在页面组件内调用 */
  const applyPageSEO = useCallback((page: PageSEO) => {
    const seoConfig = translations[currentLanguage].seo;
    if (seoConfig) {
      updateSEO(currentLanguage, seoConfig, page);
    }
  }, [currentLanguage]);

  // Update SEO on initial load, and whenever language changes
  useEffect(() => {
    const seoConfig = translations[currentLanguage].seo;
    if (seoConfig) {
      updateSEO(currentLanguage, seoConfig);
    }
  }, [currentLanguage]);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const keys = key.split('.');
      let value: unknown = translations[currentLanguage];

      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = (value as Record<string, unknown>)[k];
        } else {
          // Fallback to zh-CN if key not found
          let fallback: unknown = translations['zh-CN'];
          for (const fk of keys) {
            if (fallback && typeof fallback === 'object' && fk in fallback) {
              fallback = (fallback as Record<string, unknown>)[fk];
            } else {
              return key;
            }
          }
          value = fallback;
          break;
        }
      }

      // If value is not a string, return the key
      if (typeof value !== 'string') {
        return key;
      }

      // Replace parameters in the string
      if (params) {
        return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
          const paramValue = params[paramKey];
          return paramValue !== undefined ? String(paramValue) : match;
        });
      }

      return value;
    },
    [currentLanguage]
  );

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        setLanguage,
        t,
        availableLanguages,
        applyPageSEO,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export type { Language };
