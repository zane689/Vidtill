import { useEffect } from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { StaticDocLayout } from './StaticDocLayout';
import { getAboutContent, ABOUT_CONTACT_EMAIL } from '../data/aboutContent';

interface AboutPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { currentLanguage, applyPageSEO, t } = useLanguage();
  const doc = getAboutContent(currentLanguage);

  const isZh = currentLanguage.startsWith('zh');
  const path = '/about';

  useEffect(() => {
    // 标题里已含品牌名时不再重复追加，避免出现「关于 Vidtill | Vidtill」
    const seoTitle = doc.title.includes('Vidtill') ? doc.title : `${doc.title} | Vidtill`;

    applyPageSEO({
      path,
      title: seoTitle,
      description: isZh
        ? 'Vidtill 是一个免费的浏览器端视频抽帧工具：视频不上传、本地处理、无水印、无账号、无广告。了解我们为什么做它，以及它是如何工作的。'
        : 'Vidtill is a free, browser-based video frame extractor: no uploads, local processing, no watermark, no account, no ads. Learn why we built it and how it works.',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: doc.title,
          url: 'https://vidtill.com/about',
          inLanguage: currentLanguage,
          isPartOf: { '@type': 'WebSite', name: 'Vidtill', url: 'https://vidtill.com' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vidtill.com' },
            { '@type': 'ListItem', position: 2, name: doc.title, item: 'https://vidtill.com/about' },
          ],
        },
      ],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLanguage, applyPageSEO, doc.title, isZh]);
  return (
    <StaticDocLayout
      badgeIcon={<Info className="w-4 h-4 text-amber-400" />}
      badgeText="Vidtill"
      title={doc.title}
      intro={doc.intro}
      sections={doc.sections}
      contactLabel={doc.contactLabel}
      contactText={doc.contactText}
      contactEmail={ABOUT_CONTACT_EMAIL}
      nav={{
        home: doc.backHome,
        blog: doc.backBlog,
        privacy: t('footer.privacy'),
        about: t('footer.about'),
      }}
      current="about"
      onNavigate={onNavigate}
    />
  );
}
