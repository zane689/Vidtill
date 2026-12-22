import { useEffect } from 'react';
import { ShieldCheck, Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { StaticDocLayout } from './StaticDocLayout';
import {
  getPrivacyPolicy,
  POLICY_LAST_UPDATED,
  POLICY_CONTACT_EMAIL,
} from '../data/privacyPolicy';

interface PrivacyPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const { currentLanguage, applyPageSEO, t } = useLanguage();
  const doc = getPrivacyPolicy(currentLanguage);

  const isZh = currentLanguage.startsWith('zh');
  const path = '/privacy';

  // 页面级 SEO：独立 title/description/canonical/hreflang + WebPage / BreadcrumbList
  useEffect(() => {
    applyPageSEO({
      path,
      title: `${doc.title} | Vidtill`,
      description: isZh
        ? 'Vidtill 隐私政策：视频不上传、本地处理、无自有分析工具；内容页广告可能使用第三方 Cookie。了解我们如何处理（以及不处理）你的数据。'
        : 'Vidtill privacy policy: no uploads, local-only processing, no own analytics; ads on content pages may use third-party cookies. Learn how we handle — and how we do not handle — your data.',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: doc.title,
          url: 'https://vidtill.com/privacy',
          inLanguage: currentLanguage,
          dateModified: POLICY_LAST_UPDATED,
          isPartOf: { '@type': 'WebSite', name: 'Vidtill', url: 'https://vidtill.com' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vidtill.com' },
            {
              '@type': 'ListItem',
              position: 2,
              name: doc.title,
              item: 'https://vidtill.com/privacy',
            },
          ],
        },
      ],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLanguage, applyPageSEO, doc.title, isZh]);

  return (
    <StaticDocLayout
      badgeIcon={<ShieldCheck className="w-4 h-4 text-amber-400" />}
      badgeText="Vidtill"
      title={doc.title}
      intro={doc.intro}
      metaLine={
        <>
          <Calendar className="w-3.5 h-3.5" />
          <span>
            {doc.lastUpdatedLabel}: {POLICY_LAST_UPDATED}
          </span>
        </>
      }
      sections={doc.sections}
      contactLabel={doc.contactLabel}
      contactText={doc.contactText}
      contactEmail={POLICY_CONTACT_EMAIL}
      nav={{
        home: doc.backHome,
        blog: doc.backBlog,
        privacy: t('footer.privacy'),
        about: t('footer.about'),
      }}
      current="privacy"
      onNavigate={onNavigate}
    />
  );
}
