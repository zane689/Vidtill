import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowLeft, Camera, Mail } from 'lucide-react';
import { LanguageSwitcher } from '../i18n/LanguageSwitcher';

export interface DocSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface StaticDocLayoutProps {
  /** 顶部徽章图标 */
  badgeIcon: ReactNode;
  badgeText: string;
  title: string;
  intro: string;
  /** 标题下方的小字元信息（如「最后更新: 2026-09-10」） */
  metaLine?: ReactNode;
  sections: DocSection[];
  contactLabel: string;
  contactText: string;
  contactEmail: string;
  nav: {
    home: string;
    blog: string;
    privacy: string;
    about: string;
  };
  /** 当前页标识，用于在 footer 里隐藏指向自身的链接 */
  current: 'privacy' | 'about';
  onNavigate: (page: string, slug?: string) => void;
}

/**
 * 静态内容页（隐私政策 / 关于我们）共用的版式。
 * 两个页面只需各自准备文案与 SEO，版式保持一致。
 */
export function StaticDocLayout({
  badgeIcon,
  badgeText,
  title,
  intro,
  metaLine,
  sections,
  contactLabel,
  contactText,
  contactEmail,
  nav,
  current,
  onNavigate,
}: StaticDocLayoutProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  const linkClick = (page: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* 背景光晕 */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      {/* 导航 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
            <a
              href="/"
              onClick={linkClick('app')}
              className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 transition-colors group shrink-0"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium hidden sm:inline">{nav.home}</span>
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

      {/* 标题区 */}
      <header className="relative pt-24 sm:pt-32 pb-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-amber-400/40 mb-6">
              {badgeIcon}
              <span className="text-sm font-bold text-amber-200">{badgeText}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-5 leading-tight">
              <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed mb-5">{intro}</p>

            {metaLine && (
              <div className="flex items-center gap-2 text-xs text-zinc-500">{metaLine}</div>
            )}
          </div>
        </div>
      </header>

      {/* 正文 */}
      <main className="relative pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg sm:text-xl font-bold text-white mb-3 flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>{section.heading}</span>
                </h2>

                {section.paragraphs?.map((p, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-3 last:mb-0"
                  >
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2 mt-3">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-400 leading-relaxed"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-zinc-600 shrink-0" />
                        <span className="break-words">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* 联系方式 */}
          <section className="mt-12 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/25">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Mail className="w-5 h-5 text-amber-400" />
              {contactLabel}
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">{contactText}</p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-sm font-semibold transition-all cursor-pointer shadow-lg shadow-orange-500/20"
            >
              <Mail className="w-4 h-4" />
              <span className="break-all">{contactEmail}</span>
            </a>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg border border-amber-400/40">
                <Camera className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-lg font-bold">
                <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Vid</span>
                <span className="text-zinc-500">till</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a href="/" onClick={linkClick('app')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                {nav.home}
              </a>
              <a href="/blog" onClick={linkClick('blog')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                {nav.blog}
              </a>
              {current !== 'about' && (
                <a href="/about" onClick={linkClick('about')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                  {nav.about}
                </a>
              )}
              {current !== 'privacy' && (
                <a href="/privacy" onClick={linkClick('privacy')} className="text-sm text-zinc-400 hover:text-amber-400 transition-colors">
                  {nav.privacy}
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
