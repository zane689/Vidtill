import { useEffect } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Download,
  FileImage,
  Film,
  Layers,
  MousePointerClick,
  ScanLine,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from '../i18n/LanguageSwitcher';
import { getVideoToImagesContent } from '../data/videoToImagesContent';

interface VideoToImagesPageProps {
  onNavigate: (page: string, slug?: string) => void;
}

const PATH = '/video-to-images';
const SITE_URL = 'https://vidtill.com';

/** SEO 落地页：承接 video to images / video screenshot / mp4 to jpg|png 等 A 级关键词 */
export function VideoToImagesPage({ onNavigate }: VideoToImagesPageProps) {
  const { currentLanguage, applyPageSEO } = useLanguage();
  const c = getVideoToImagesContent(currentLanguage);

  useEffect(() => {
    applyPageSEO({
      path: PATH,
      title: c.title,
      description: c.description,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: c.title,
          url: `${SITE_URL}${PATH}`,
          inLanguage: currentLanguage,
          description: c.description,
          isPartOf: { '@type': 'WebSite', name: 'Vidtill', url: SITE_URL },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Video to Images', item: `${SITE_URL}${PATH}` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: c.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    });
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLanguage, applyPageSEO, c.title, c.description]);

  const navClick = (page: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  const proofIcons = [ShieldCheck, FileImage, Layers, ScanLine];
  const formatIcons = [FileImage, FileImage, FileImage, Download];
  const useIcons = [Camera, ScanLine, Film, Layers, FileImage];
  const stepIcons = [Film, MousePointerClick, Download];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[32rem] h-[32rem] bg-amber-500/[0.07] rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[28rem] h-[28rem] bg-orange-500/[0.06] rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
            <a href="/" onClick={navClick('landing')} className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 transition-colors shrink-0">
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span className="text-sm font-medium hidden sm:inline">{c.nav.home}</span>
            </a>
            <div className="flex items-center gap-2 min-w-0">
              <div className="relative p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-xl font-bold whitespace-nowrap">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
              </span>
            </div>
            <div className="shrink-0">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero */}
        <section className="pt-28 sm:pt-36 pb-16 sm:pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 text-amber-300 text-xs sm:text-sm font-medium mb-7">
              <Zap className="w-3.5 h-3.5" />
              {c.badge}
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              {c.h1}
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-3xl mx-auto mb-9">
              {c.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href="/app"
                onClick={navClick('app')}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-zinc-950 font-semibold hover:from-amber-300 hover:to-orange-300 transition-all shadow-lg shadow-amber-500/20"
              >
                {c.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl border border-zinc-700 text-zinc-300 font-medium hover:border-amber-400/50 hover:text-amber-300 transition-colors"
              >
                {c.ctaSecondary}
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {c.proof.map((item, i) => {
                const Icon = proofIcons[i];
                return (
                  <div key={item.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5">
                    <Icon className="w-5 h-5 text-amber-400 mb-3" />
                    <h3 className="text-sm sm:text-base font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="py-14 sm:py-20 border-t border-zinc-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6">{c.introHeading}</h2>
            <div className="space-y-5 text-zinc-400 leading-relaxed text-sm sm:text-base">
              {c.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* Formats */}
        <section id="formats" className="py-14 sm:py-20 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">{c.formatsHeading}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {c.formats.map((item, i) => {
                const Icon = formatIcons[i];
                return (
                  <div key={item.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-amber-400/30 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-400/20">
                        <Icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-14 sm:py-20 border-t border-zinc-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">{c.usesHeading}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {c.uses.map((item, i) => {
                const Icon = useIcons[i];
                return (
                  <div key={item.title} className="flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5">
                    <Icon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-white mb-1.5">{item.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section id="how-it-works" className="py-14 sm:py-20 border-t border-zinc-900 scroll-mt-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">{c.stepsHeading}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {c.steps.map((item, i) => {
                const Icon = stepIcons[i];
                return (
                  <div key={item.title} className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900/60 to-zinc-900/20 p-6">
                    <Icon className="w-6 h-6 text-amber-400 mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 sm:py-20 border-t border-zinc-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">{c.faqHeading}</h2>
            <div className="space-y-3">
              {c.faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-zinc-800 bg-zinc-900/30 open:border-amber-400/30">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 text-sm sm:text-base font-medium text-zinc-200 hover:text-amber-300 transition-colors">
                    {f.q}
                    <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 sm:py-24 border-t border-zinc-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-8 sm:p-12">
              <CheckCircle2 className="w-8 h-8 text-amber-400 mx-auto mb-5" />
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">{c.finalHeading}</h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">{c.finalText}</p>
              <a
                href="/app"
                onClick={navClick('app')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-zinc-950 font-semibold hover:from-amber-300 hover:to-orange-300 transition-all"
              >
                {c.finalCta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer：全部使用真实 href，修饰键点击保留浏览器原生行为 */}
      <footer className="py-10 border-t border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <a href="/" onClick={navClick('landing')} className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-lg font-bold">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
              </span>
            </a>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a href="/" onClick={navClick('landing')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{c.nav.home}</a>
              <a href="/app" onClick={navClick('app')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{c.nav.app}</a>
              <a href="/blog" onClick={navClick('blog')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{c.nav.blog}</a>
              <a href="/about" onClick={navClick('about')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{c.nav.about}</a>
              <a href="/privacy" onClick={navClick('privacy')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">{c.nav.privacy}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
