/**
 * 构建后预渲染脚本
 *
 * 背景：站点是纯前端 SPA，构建产物只有一个 index.html。
 * 结果 /blog、/blog/<slug> 这些 URL 要么 404（无 SPA fallback），要么返回
 * 同一份通用 meta，导致 5 篇 SEO 文章对搜索引擎完全不可见。
 *
 * 做法：以 dist/index.html 为模板，为每个路由生成目录化的静态 HTML
 * （dist/blog/index.html、dist/blog/<slug>/index.html），注入独立的
 * title / description / canonical / hreflang / Open Graph / JSON-LD。
 * 页面加载后仍由 React 接管，用户看到的是完整应用。
 *
 * 运行：npm run build 会自动调用（见 package.json 的 build 脚本）
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as lucideIcons from 'lucide-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const SITE_URL = 'https://vidtill.com';
const DEFAULT_LANG = 'en';
const LANGS = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'fr', 'de', 'es', 'pt', 'it'];
const OG_IMAGE = `${SITE_URL}/og-image.png`;

/** 隐私政策最后更新日期：与前端共用同一数据源，避免与页面显示不一致 */
const PRIVACY_LAST_UPDATED = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/privacyMeta.json'), 'utf8')
).lastUpdated;

const blogMeta = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/blogMeta.json'), 'utf8')
);
const articles = blogMeta.articles;

/* ------------------------------------------------------------------ */
/* 工具函数                                                            */
/* ------------------------------------------------------------------ */

/** 拼接某语言下的绝对 URL（默认语言不带参数） */
function urlFor(pathname, lang) {
  const clean = pathname === '/' ? '' : pathname.replace(/\/+$/, '');
  return lang === DEFAULT_LANG ? `${SITE_URL}${clean}` : `${SITE_URL}${clean}?lang=${lang}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 替换单个 meta 标签的 content（不存在则插入到 </head> 前） */
function setMeta(html, selectorRegex, value, buildTag) {
  if (selectorRegex.test(html)) {
    return html.replace(selectorRegex, (match) =>
      match.replace(/content="[^"]*"/, `content="${escapeHtml(value)}"`)
    );
  }
  return html.replace('</head>', `    ${buildTag(value)}\n  </head>`);
}

/** 生成 hreflang 链接块 */
function hreflangBlock(pathname) {
  return LANGS.map(
    (lang) => `    <link rel="alternate" hreflang="${lang}" href="${urlFor(pathname, lang)}" />`
  )
    .concat([`    <link rel="alternate" hreflang="x-default" href="${urlFor(pathname, DEFAULT_LANG)}" />`])
    .join('\n');
}

/** 生成 noscript 兜底内容（给不执行 JS 的爬虫看） */
function noscriptBlock({ heading, body, extra }, fullHtml) {
  return `      <!-- PRERENDER_BODY_START -->
      <noscript>
        <div style="max-width:48rem;margin:0 auto;padding:2rem 1rem;font-family:system-ui,sans-serif;color:#e4e4e7">
          <h1 style="font-size:1.5rem;margin-bottom:.75rem">${escapeHtml(heading)}</h1>
          ${fullHtml || `<p style="line-height:1.7;margin-bottom:1rem">${escapeHtml(body)}</p>`}
          ${extra || ''}
          <p style="margin-top:1.5rem">
            <a href="${SITE_URL}" style="color:#f59e0b">Vidtill</a> —
            free online video frame extractor, 100% local processing, no upload, no watermark.
          </p>
        </div>
      </noscript>
      <!-- PRERENDER_BODY_END -->`;
}

/**
 * 把 BlogArticle.tsx 中的 13 篇真实正文（JSX）渲染为静态 HTML。
 * 与前端共用同一份正文数据，避免维护两份内容。
 * AdSense / 搜索引擎爬虫抓取静态 HTML 时能看到完整文章，而不是 292 字符的 SPA 骨架。
 */
function renderArticleBodies() {
  const src = fs.readFileSync(path.join(ROOT, 'src/components/BlogArticle.tsx'), 'utf8');
  const keys = [...src.matchAll(/^  '([a-z0-9-]+)': \{/gm)];
  const result = {};
  for (let i = 0; i < keys.length; i++) {
    const slug = keys[i][1];
    const start = keys[i].index;
    const end = i + 1 < keys.length ? keys[i + 1].index : src.indexOf('\n};', start);
    const match = src
      .slice(start, end)
      .match(/\n    content: \(\n([\s\S]*?)\n    \)\n  \},?\s*$/);
    if (!match) {
      console.warn(`[prerender] cannot extract article body: ${slug}`);
      continue;
    }
    const jsx = match[1];
    const js = ts.transpileModule(`const __node = (\n${jsx}\n);`, {
      compilerOptions: {
        jsx: ts.JsxEmit.React,
        target: ts.ScriptTarget.ES2020,
        module: ts.ModuleKind.None,
      },
    }).outputText;
    const iconNames = [
      ...new Set([...jsx.matchAll(/<([A-Z][A-Za-z0-9]*)(?:\s|\/|>)/g)].map((m) => m[1])),
    ];
    const render = new Function('React', ...iconNames, `${js}\nreturn __node;`);
    result[slug] = renderToStaticMarkup(render(React, ...iconNames.map((n) => lucideIcons[n])));
  }
  return result;
}

const ARTICLE_BODIES = renderArticleBodies();

/* ------------------------------------------------------------------ */
/* 单页 HTML 渲染                                                      */
/* ------------------------------------------------------------------ */

function renderPage(template, page) {
  // 以 dist/index.html 为模板；若尚未重新 build（模板已被上一轮预渲染改写），
  // 先清除上一次注入的兜底块，保证脚本可重复运行且各路由不会串内容。
  let html = template.replace(
    /[ \t]*<!-- PRERENDER_BODY_START -->[\s\S]*?<!-- PRERENDER_BODY_END -->\n?/,
    ''
  );
  // 归一化 root 节点：单跑本脚本时模板可能已被上一轮预渲染改写为多行空 div，
  // 若不还原成单行，下方 replace('<div id="root"></div>') 会静默失配，导致静态正文丢失。
  html = html.replace(/<div id="root">\s*<\/div>/, '<div id="root"></div>');
  const {
    pathname,
    title,
    description,
    ogType = 'website',
    jsonLd = [],
    noscript,
    noindex = false,
  } = page;

  // title
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);

  // description
  html = setMeta(
    html,
    /<meta\s+name="description"[^>]*>/,
    description,
    (v) => `<meta name="description" content="${escapeHtml(v)}" />`
  );

  if (noindex) {
    // 非索引页（如 404）：设为 noindex 并移除 canonical，避免与首页构成重复内容
    html = html.replace(
      /<meta\s+name="robots"[^>]*>/,
      '<meta name="robots" content="noindex, follow" />'
    );
    html = html.replace(/[ \t]*<link\s+rel="canonical"[^>]*>\s*\n/, '');
  } else {
    // canonical
    html = html.replace(
      /<link\s+rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${urlFor(pathname, DEFAULT_LANG)}" />`
    );
  }

  // hreflang：先删掉模板里所有已有条目，再在锚点注释后插入，避免重复
  html = html.replace(/[ \t]*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\s*\n/g, '');
  if (!noindex) {
    html = html.replace(
      /([ \t]*<!--\s*Hreflang for multilingual SEO\s*-->)/,
      `$1\n${hreflangBlock(pathname)}`
    );
  }

  // Open Graph
  html = setMeta(html, /<meta\s+property="og:title"[^>]*>/, title, (v) => `<meta property="og:title" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+property="og:description"[^>]*>/, description, (v) => `<meta property="og:description" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+property="og:url"[^>]*>/, urlFor(pathname, DEFAULT_LANG), (v) => `<meta property="og:url" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+property="og:type"[^>]*>/, ogType, (v) => `<meta property="og:type" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+property="og:image"[^>]*>/, OG_IMAGE, (v) => `<meta property="og:image" content="${escapeHtml(v)}" />`);

  // Twitter
  html = setMeta(html, /<meta\s+name="twitter:title"[^>]*>/, title, (v) => `<meta name="twitter:title" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+name="twitter:description"[^>]*>/, description, (v) => `<meta name="twitter:description" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+name="twitter:url"[^>]*>/, urlFor(pathname, DEFAULT_LANG), (v) => `<meta name="twitter:url" content="${escapeHtml(v)}" />`);
  html = setMeta(html, /<meta\s+name="twitter:image"[^>]*>/, OG_IMAGE, (v) => `<meta name="twitter:image" content="${escapeHtml(v)}" />`);

  // 页面级 JSON-LD
  if (jsonLd.length) {
    const blocks = jsonLd
      .map(
        (data) =>
          `    <script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n    </script>`
      )
      .join('\n');
    html = html.replace('</head>', `${blocks}\n  </head>`);
  }

  // noscript 兜底内容（文章页注入完整正文，避免爬虫只看到 SPA 骨架）
  if (noscript) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">\n${noscriptBlock(noscript, page.staticBody)}\n    </div>`
    );
  }

  return html;
}

/* ------------------------------------------------------------------ */
/* 路由表                                                              */
/* ------------------------------------------------------------------ */

const routes = [
  {
    outPath: '/',
    pathname: '/',
    title: 'Vidtill | Free Online Video Frame Extractor — No Upload, Local Processing',
    description:
      'Extract frames from video online for free. 100% local browser processing — no upload, no registration, no watermark. Batch extraction, custom intervals, PNG/JPG/WebP export, storyboards, GIF/WebP animation and smart crop.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        ],
      },
    ],
    noscript: {
      heading: 'Vidtill — Extract Frames from Video Online Free',
      body:
        'Extract frames from video online for free, directly in your browser. Video frame extraction happens locally on your device, so there is no upload, no registration and no watermark. Support for MP4, MOV, AVI and WebM, with batch extraction, custom time intervals, PNG/JPG/WebP export, long-image stitching, storyboards, GIF/WebP animation and smart cropping to social media aspect ratios.',
    },
  },
  {
    outPath: '/app',
    pathname: '/app',
    title: 'Vidtill Studio — Extract Video Frames Locally | Vidtill',
    description:
      'The Vidtill workbench: upload a video and extract frames locally in your browser. Batch extraction, long-image stitching, storyboards, GIF/WebP animation and smart crop — nothing is ever uploaded.',
    noscript: {
      heading: 'Vidtill Studio',
      body:
        'The Vidtill workbench runs entirely in your browser and requires JavaScript. Open this page in a modern browser (Chrome, Edge, Firefox or Safari) to extract frames from your video locally, with no upload and no watermark.',
    },
  },
  {
    outPath: '/privacy',
    pathname: '/privacy',
    title: 'Privacy Policy | Vidtill',
    description:
      'Vidtill privacy policy: no uploads, local-only processing, no own analytics; ads on content pages may use third-party cookies. Learn how we handle — and how we do not handle — your data.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy',
        url: `${SITE_URL}/privacy`,
        inLanguage: DEFAULT_LANG,
        dateModified: PRIVACY_LAST_UPDATED,
        isPartOf: { '@type': 'WebSite', name: 'Vidtill', url: SITE_URL },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy` },
        ],
      },
    ],
    noscript: {
      heading: 'Vidtill Privacy Policy',
      body:
        'Vidtill runs entirely in your browser. Your videos are never uploaded and never leave your device. We do not run our own analytics, and we do not collect or store your videos, images or extracted frames. Advertising on content pages may use third-party cookies set by Google AdSense. The only other data we keep is a few preferences in your browser localStorage, plus any feedback message you voluntarily send us.',
    },
  },
  {
    outPath: '/about',
    pathname: '/about',
    title: 'About Vidtill — Free, Private, Browser-Based Frame Extraction',
    description:
      'Vidtill is a free, browser-based video frame extractor: no uploads, local processing, no watermark, no account. Learn why we built it and how it works.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Vidtill',
        url: `${SITE_URL}/about`,
        inLanguage: DEFAULT_LANG,
        isPartOf: { '@type': 'WebSite', name: 'Vidtill', url: SITE_URL },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
        ],
      },
    ],
    noscript: {
      heading: 'About Vidtill',
      body:
        'Vidtill is a free, browser-based video frame extractor built on a simple belief: your files are yours. It extracts frames directly in your browser, with no upload, no account and no watermark. For GIF and animated WebP export it runs an FFmpeg WebAssembly module locally on your device.',
      extra:
        '<p style="line-height:1.7">Designed and maintained by Zeng Xianbo (曾宪波), an independent developer. Contact: <a href="mailto:tongboh@163.com" style="color:#f59e0b">tongboh@163.com</a>.</p>',
    },
  },
  {
    // 与 src/data/videoToImagesContent.ts 的 en 文案保持一致
    outPath: '/video-to-images',
    pathname: '/video-to-images',
    title: 'Video to Images Converter — Extract JPG, PNG & Screenshots | Vidtill',
    description:
      'Convert video to JPG, PNG or WebP images in your browser. Extract frames, take screenshots from video, and download stills or a ZIP — no upload, no watermark, no registration.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Video to Images Converter — Extract JPG, PNG & Screenshots | Vidtill',
        url: `${SITE_URL}/video-to-images`,
        inLanguage: DEFAULT_LANG,
        isPartOf: { '@type': 'WebSite', name: 'Vidtill', url: SITE_URL },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Video to Images', item: `${SITE_URL}/video-to-images` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I convert video to JPG or PNG for free?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Open Vidtill, load your video, choose an extraction mode and pick JPG or PNG in the download dialog. There is no sign-up, and the images are generated locally in your browser.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I take a screenshot from a video at an exact time?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Use the Precise mode to enter a timestamp or frame number. That exact frame is captured and can be saved as an image.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does my video get uploaded to a server?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Decoding, extraction and export all happen in your browser. Your video never leaves your device, and there is no watermark on the output.',
            },
          },
          {
            '@type': 'Question',
            name: 'Will converting video to images reduce quality?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'PNG keeps the frame lossless. JPG and WebP are adjustable, so you can raise the quality slider when details matter more than file size.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I extract multiple frames at once?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Choose a time interval, every Nth frame or a fixed FPS, then select the frames you want and download them as a ZIP.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which video formats are supported?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'MP4, MOV, AVI and WebM. For the most reliable results in the browser, use H.264 MP4 or WebM.',
            },
          },
        ],
      },
    ],
    noscript: {
      heading: 'Video to Images Converter | Vidtill',
      body:
        'Convert video to JPG, PNG or WebP directly in your browser. Extract frames from MP4, MOV, AVI or WebM, take a screenshot at an exact timestamp, and download single images or a numbered ZIP. No upload, no registration, no watermark — all processing stays on your device.',
    },
  },
  {
    outPath: '/blog',
    pathname: '/blog',
    title: 'Video Frame Extraction Guides & Tool Reviews | Vidtill Blog',
    description:
      'Tutorials on extracting frames from video, comparisons of free frame extractor tools, privacy explainers on local processing, and frame extraction workflows for AI datasets and design.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Vidtill Blog',
        url: `${SITE_URL}/blog`,
        inLanguage: DEFAULT_LANG,
        blogPost: articles.map((a) => ({
          '@type': 'BlogPosting',
          headline: a.en.title,
          description: a.en.excerpt,
          url: `${SITE_URL}/blog/${a.slug}`,
          datePublished: a.date,
          dateModified: a.updated || a.date,
          author: { '@type': 'Person', name: 'Zeng Xianbo', url: `${SITE_URL}/about` },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        ],
      },
    ],
    noscript: {
      heading: 'Vidtill Blog — Video Frame Extraction Guides',
      body: 'Tutorials, tool comparisons and technical explainers about extracting frames from video.',
      extra: `<ul>${articles
        .map(
          (a) =>
            `<li><a href="${SITE_URL}/blog/${a.slug}" style="color:#f59e0b">${escapeHtml(
              a.en.title
            )}</a> — ${escapeHtml(a.en.excerpt)}</li>`
        )
        .join('')}</ul>`,
    },
  },
  ...articles.map((a) => ({
    outPath: `/blog/${a.slug}`,
    pathname: `/blog/${a.slug}`,
    title: `${a.en.title} | Vidtill`,
    description: a.en.excerpt,
    ogType: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: a.en.title,
        description: a.en.excerpt,
        url: `${SITE_URL}/blog/${a.slug}`,
        datePublished: a.date,
        dateModified: a.updated || a.date,
        inLanguage: DEFAULT_LANG,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${a.slug}` },
        author: { '@type': 'Person', name: 'Zeng Xianbo', url: `${SITE_URL}/about` },
        publisher: {
          '@type': 'Organization',
          name: 'Vidtill',
          logo: { '@type': 'ImageObject', url: OG_IMAGE },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          {
            '@type': 'ListItem',
            position: 3,
            name: a.en.title,
            item: `${SITE_URL}/blog/${a.slug}`,
          },
        ],
      },
    ],
    noscript: {
      heading: a.en.title,
      body: a.en.excerpt,
      extra: `<p style="font-size:.875rem;color:#a1a1aa">By Zeng Xianbo · Published ${a.date}${a.updated && a.updated !== a.date ? ` · Updated ${a.updated}` : ''}</p>`,
    },
    staticBody: ARTICLE_BODIES[a.slug],
  })),
];

/* ------------------------------------------------------------------ */
/* Sitemap 生成（与 blogMeta.json 保持单一数据源，避免手工维护漂移）      */
/* ------------------------------------------------------------------ */

function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);

  const alternates = (pathname) =>
    LANGS.map(
      (lang) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${urlFor(pathname, lang)}"/>`
    )
      .concat([
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(pathname, DEFAULT_LANG)}"/>`,
      ])
      .join('\n');

  const entry = ({ pathname, lastmod, changefreq, priority }) => `  <url>
    <loc>${urlFor(pathname, DEFAULT_LANG)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${alternates(pathname)}
  </url>`;

  const urls = [
    entry({ pathname: '/', lastmod: today, changefreq: 'weekly', priority: '1.0' }),
    entry({ pathname: '/app', lastmod: today, changefreq: 'weekly', priority: '0.9' }),
    entry({ pathname: '/video-to-images', lastmod: today, changefreq: 'monthly', priority: '0.8' }),
    entry({ pathname: '/blog', lastmod: today, changefreq: 'weekly', priority: '0.8' }),
    entry({ pathname: '/about', lastmod: today, changefreq: 'monthly', priority: '0.5' }),
    entry({ pathname: '/privacy', lastmod: PRIVACY_LAST_UPDATED, changefreq: 'yearly', priority: '0.3' }),
    ...articles.map((a) =>
      entry({
        pathname: `/blog/${a.slug}`,
        lastmod: a.updated || a.date,
        changefreq: 'monthly',
        priority: '0.7',
      })
    ),
  ].join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

/* ------------------------------------------------------------------ */
/* 执行                                                                */
/* ------------------------------------------------------------------ */

function main() {
  const templatePath = path.join(DIST, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('[prerender] dist/index.html not found. Run vite build first.');
    process.exit(1);
  }
  const template = fs.readFileSync(templatePath, 'utf8');
  const written = [];

  routes.forEach((route) => {
    const html = renderPage(template, route);
    const isRoot = route.outPath === '/';
    const outFile = isRoot
      ? path.join(DIST, 'index.html')
      : path.join(DIST, route.outPath.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    written.push(path.relative(DIST, outFile));
  });

  // 404 兜底页：必须是 noindex，否则会和首页构成重复内容
  const notFoundHtml = renderPage(template, {
    pathname: '/404.html',
    title: 'Page not found | Vidtill',
    description: 'The page you are looking for does not exist.',
    noindex: true,
    noscript: {
      heading: 'Page not found',
      body: 'The page you were looking for does not exist. Head back to Vidtill to extract frames from your video.',
    },
  });
  fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml);

  // sitemap：同时写 dist（本次构建）与 public（保持仓库内文件同步、dev 可访问）
  const sitemap = buildSitemap();
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemap);

  console.log(`[prerender] generated ${written.length} pages:`);
  written.forEach((f) => console.log(`  - ${f}`));
  console.log('  - 404.html');
  console.log('  - sitemap.xml (dist + public)');
}

main();
