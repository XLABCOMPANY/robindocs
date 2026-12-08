/**
 * @file Zero-dependency static site builder for xlabcompany.github.io/robindocs/.
 * 💡 WHY: Generates all active languages from `src/i18n/<lang>.mjs` into `docs/` with
 *    consistent JSON-LD graphs, bidirectional hreflang tags, sitemap.xml, llms.txt,
 *    and Google Play safe referrer links.
 * Run: `node src/build.mjs`
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadActiveLocales } from './i18n/index.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const DOCS = join(ROOT, 'docs');

const SITE_URL = 'https://xlabcompany.github.io/robindocs/';
const REPO_URL = 'https://github.com/XLABCOMPANY/robindocs';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.xlab.robindocs';
const INDEXNOW_KEY = '17c4744ca1a32169f5c82fedf310da5d';

const ORG_ID = 'https://robindocs.com/#org';
const WEBSITE_ID = `${SITE_URL}#website`;
const ANDROID_APP_ID = 'https://robindocs.com/#android-app';

const PAGE_SLUGS = ['', 'architecture/', 'changelog/', 'licenses/', 'faq/'];

const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  arrow:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  globe:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/></svg>',
  theme:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  play:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.2a1 1 0 0 1 1.5-.86l12 7.8a1 1 0 0 1 0 1.72l-12 7.8A1 1 0 0 1 6.5 19.8V4.2z"/></svg>',
};

/** Escapes HTML special characters safely. */
function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** Joins locale prefix and page slug into a relative path from `docs/` (e.g. `vi/architecture/`). */
function pagePath(prefix, slug) {
  const cleanPrefix = String(prefix || '').replace(/^\/+|\/+$/g, '');
  return cleanPrefix ? `${cleanPrefix}/${slug}` : slug;
}

/** Computes relative path back to `docs/` root (e.g. `../../`). */
function relRoot(path) {
  const depth = path ? path.split('/').filter(Boolean).length : 0;
  return '../'.repeat(depth);
}

/**
 * Builds a Google Play referrer link matching Android `ReferrerParser.SAFE` ([A-Za-z0-9._-], no `/`).
 * @param {string} pageKey
 * @param {string} position
 * @returns {string}
 */
function playUrlFor(pageKey, position) {
  const clean = (v) => String(v).replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+|_+$/g, '') || 'home';
  const campaign = clean(pageKey).slice(0, 100);
  const content = clean(position);
  const referrer = `utm_source=xlabcompany.github.io&utm_medium=web&utm_campaign=${campaign}&utm_content=${content}`;
  return `${PLAY_URL}&referrer=${encodeURIComponent(referrer)}`;
}

/** Shared Organization node referencing XLAB's canonical Entity Home `@id`. */
function orgNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'XLAB Technology and Solutions Company Limited',
    alternateName: 'XLAB CO.,LTD',
    url: 'https://xlabcompany.com',
    email: 'contact@xlabcompany.com',
    sameAs: ['https://xlabcompany.com/'],
  };
}

/** Shared WebSite node for this developer documentation site. */
function websiteNode(activeLocales) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Robindocs Developer Docs',
    url: SITE_URL,
    inLanguage: activeLocales.map((l) => l.spec.hreflang),
    publisher: { '@id': ORG_ID },
  };
}

/** Shared Android MobileApplication node using bare PLAY_URL and verified specs only. */
function androidAppNode() {
  return {
    '@type': 'MobileApplication',
    '@id': ANDROID_APP_ID,
    name: 'Robindocs: PDF Editor',
    operatingSystem: 'Android 7.0+',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'PDF Software',
    url: 'https://robindocs.com/download',
    downloadUrl: PLAY_URL,
    image: `${SITE_URL}assets/icon-512.png`,
    sameAs: [PLAY_URL, REPO_URL],
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };
}

function breadcrumbNode(absUrl, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function renderJsonLd(graph) {
  const payload = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
  return `<script type="application/ld+json">\n${payload}\n</script>`;
}

/** Tiny synchronous theme initializer to avoid FOUC when the user toggled theme. */
const THEME_HEAD_SCRIPT = `<script>(function(){try{var t=localStorage.getItem('robindocs-gh-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();</script>`;

/** Client script for theme toggle, language menu dismissal, and architecture TOC highlight. */
const BODY_SCRIPT = `<script>(function(){
  var btn=document.querySelector('[data-theme-toggle]');
  if(btn){
    var sync=function(){
      var cur=document.documentElement.getAttribute('data-theme');
      var dark=cur==='dark'||(!cur&&window.matchMedia('(prefers-color-scheme: dark)').matches);
      btn.setAttribute('aria-pressed',dark?'true':'false');
      var lbl=btn.querySelector('[data-theme-text]');
      if(lbl)lbl.textContent=dark?btn.getAttribute('data-dark-label'):btn.getAttribute('data-light-label');
    };
    sync();
    btn.addEventListener('click',function(){
      var cur=document.documentElement.getAttribute('data-theme');
      var dark=cur==='dark'||(!cur&&window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next=dark?'light':'dark';
      document.documentElement.classList.add('no-trans');
      document.documentElement.setAttribute('data-theme',next);
      void document.documentElement.offsetHeight;
      document.documentElement.classList.remove('no-trans');
      try{localStorage.setItem('robindocs-gh-theme',next);}catch(e){}
      sync();
    });
  }
  var langMenu=document.querySelector('.lang-menu');
  if(langMenu){
    document.addEventListener('click',function(e){if(!langMenu.contains(e.target))langMenu.removeAttribute('open');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')langMenu.removeAttribute('open');});
  }
  var tocLinks=[].slice.call(document.querySelectorAll('.toc a'));
  if(tocLinks.length&&'IntersectionObserver' in window){
    var map={};tocLinks.forEach(function(a){map[a.hash.slice(1)]=a;});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          tocLinks.forEach(function(a){a.classList.remove('active');});
          var link=map[e.target.id];
          if(link)link.classList.add('active');
        }
      });
    },{rootMargin:'-18% 0px -70% 0px'});
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el);});
  }
})();</script>`;

function renderHeader({ spec, copy, activeLocales, currentSlug, rel }) {
  const navItems = [
    { slug: '', label: copy.nav.home },
    { slug: 'architecture/', label: copy.nav.architecture },
    { slug: 'changelog/', label: copy.nav.changelog },
    { slug: 'licenses/', label: copy.nav.licenses },
    { slug: 'faq/', label: copy.nav.faq },
  ];
  const homeHref = `${rel}${pagePath(spec.prefix, '') || './'}`;
  const navHtml = navItems
    .map((item) => {
      const target = `${rel}${pagePath(spec.prefix, item.slug) || './'}`;
      const currentAttr = item.slug === currentSlug ? ' aria-current="page"' : '';
      return `<a href="${esc(target)}"${currentAttr}>${esc(item.label)}</a>`;
    })
    .join('');

  const langLinks = activeLocales
    .map((loc) => {
      const target = `${rel}${pagePath(loc.spec.prefix, currentSlug) || './'}`;
      const currentAttr = loc.spec.code === spec.code ? ' aria-current="true"' : '';
      return `<li><a href="${esc(target)}" hreflang="${esc(loc.spec.hreflang)}"${currentAttr}><span>${esc(loc.spec.label)}</span><span class="lang-code">${esc(loc.spec.code)}</span></a></li>`;
    })
    .join('');

  return `<a class="skip" href="#main">${esc(copy.meta.skipToContent)}</a>
<header class="site-head">
  <div class="wrap head-row">
    <a class="brand" href="${esc(homeHref)}">
      <img class="brand-icon" src="${esc(rel)}assets/icon.svg" width="32" height="32" alt="">
      <span class="brand-text"><strong>${esc(copy.meta.brandName)}</strong><span>${esc(copy.meta.brandTag)}</span></span>
    </a>
    <nav class="nav" aria-label="${esc(copy.nav.ariaLabel)}">
      ${navHtml}
      <a href="${REPO_URL}">${ICONS.github}<span>${esc(copy.nav.github)}</span></a>
    </nav>
    <div class="head-controls">
      <button class="ctrl-btn" type="button" data-theme-toggle aria-pressed="false" data-light-label="${esc(copy.meta.themeLight)}" data-dark-label="${esc(copy.meta.themeDark)}">
        ${ICONS.theme}
        <span class="sr-only">${esc(copy.meta.themeToggleLabel)}: </span><span class="theme-label" data-theme-text>${esc(copy.meta.themeLight)}</span>
      </button>
      <details class="lang-menu">
        <summary class="ctrl-btn">${ICONS.globe}<span class="sr-only">${esc(copy.meta.langLabel)}: </span><span>${esc(spec.code.toUpperCase())}</span></summary>
        <ul class="lang-list">${langLinks}</ul>
      </details>
    </div>
  </div>
</header>`;
}

function renderFooter({ spec, copy, rel }) {
  const p = (slug) => `${rel}${pagePath(spec.prefix, slug)}`;
  return `<footer class="site-foot">
  <div class="wrap foot-row">
    <p class="foot-note">${esc(copy.footer.note)}</p>
    <nav class="foot-nav" aria-label="${esc(copy.footer.ariaLabel)}">
      <a href="${esc(p('architecture/'))}">${esc(copy.footer.links.architecture)}</a>
      <a href="${esc(p('changelog/'))}">${esc(copy.footer.links.changelog)}</a>
      <a href="${esc(p('licenses/'))}">${esc(copy.footer.links.licenses)}</a>
      <a href="${esc(p('faq/'))}">${esc(copy.footer.links.faq)}</a>
      <a href="${REPO_URL}">${esc(copy.footer.links.github)}</a>
      <a href="https://xlabcompany.com/">${esc(copy.footer.links.xlab)}</a>
    </nav>
  </div>
</footer>`;
}

function renderBreadcrumbs({ spec, copy, rel, currentTitle }) {
  const homeHref = `${rel}${pagePath(spec.prefix, '') || './'}`;
  return `<nav class="crumbs" aria-label="${esc(copy.meta.breadcrumbLabel)}">
  <ol>
    <li><a href="${esc(homeHref)}">${esc(copy.nav.home)}</a></li>
    <li aria-current="page">${esc(currentTitle)}</li>
  </ol>
</nav>`;
}

/** Renders the shared HTML shell with optional CJK font-preload skip and hreflang tags. */
function renderDocument({
  spec,
  copy,
  activeLocales,
  currentSlug,
  rel,
  absUrl,
  title,
  description,
  graph,
  bodyHtml,
  inlineCss,
  isNotFound = false,
}) {
  const assetPrefix = isNotFound ? `${SITE_URL}assets/` : `${rel}assets/`;
  const ogImage = `${SITE_URL}og.png`;
  const scopedCss = inlineCss.replaceAll("url('fonts/", `url('${assetPrefix}fonts/`);

  // Skip preloading Latin woff2 fonts on CJK pages (ja, ko, zh-cn).
  const preloadFonts =
    spec.isCjk || isNotFound
      ? ''
      : `\n<link rel="preload" href="${esc(assetPrefix)}fonts/bricolage-grotesque-700.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="${esc(assetPrefix)}fonts/be-vietnam-pro-400.woff2" as="font" type="font/woff2" crossorigin>`;

  const hreflangs = isNotFound
    ? ''
    : '\n' +
      activeLocales
        .map((loc) => {
          const href = `${SITE_URL}${pagePath(loc.spec.prefix, currentSlug)}`;
          return `<link rel="alternate" hreflang="${esc(loc.spec.hreflang)}" href="${esc(href)}">`;
        })
        .concat([`<link rel="alternate" hreflang="x-default" href="${esc(`${SITE_URL}${currentSlug}`)}">`])
        .join('\n');

  const canonicalTag = isNotFound ? '' : `\n<link rel="canonical" href="${esc(absUrl)}">`;
  const robotsTag = isNotFound ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">';

  return `<!doctype html>
<html lang="${esc(copy.meta.htmlLang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${canonicalTag}${hreflangs}
${robotsTag}
<meta name="theme-color" content="#FFFFFF">
<meta name="author" content="XLAB Technology and Solutions Company Limited">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(copy.meta.siteName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(isNotFound ? SITE_URL : absUrl)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${esc(copy.meta.ogLocale)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<link rel="icon" type="image/svg+xml" href="${esc(assetPrefix)}icon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="${esc(assetPrefix)}icon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="${esc(assetPrefix)}icon-180.png">${preloadFonts}
<style>${scopedCss}</style>
<link rel="sitemap" type="application/xml" href="${SITE_URL}sitemap.xml">
${THEME_HEAD_SCRIPT}
${renderJsonLd(graph)}
</head>
<body>
${renderHeader({ spec, copy, activeLocales, currentSlug, rel: isNotFound ? SITE_URL : rel })}
<main id="main">
${bodyHtml}
</main>
${renderFooter({ spec, copy, rel: isNotFound ? SITE_URL : rel })}
${BODY_SCRIPT}
</body>
</html>
`;
}

function renderHomeBody({ spec, copy, rel }) {
  const h = copy.home;
  const u = copy.robindocsUrls;
  const p = (slug) => `${rel}${pagePath(spec.prefix, slug)}`;
  const playCampaign = spec.prefix ? `${spec.prefix}_home` : 'home';

  const metricsHtml = h.metrics
    .map(
      (m) => `<div class="spec-cell">
  <p class="spec-val num">${esc(m.value)}</p>
  <p class="spec-lbl">${esc(m.label)}</p>
  <p class="spec-detail">${esc(m.detail)}</p>
</div>`
    )
    .join('\n');

  const releaseBullets = h.latestRelease.bullets.map((b) => `<li>${esc(b)}</li>`).join('');

  const platformRows = h.platformSection.rows
    .map(
      (r) => `<tr>
  <td><strong>${esc(r.surface)}</strong></td>
  <td>${esc(r.stack)}</td>
  <td>${esc(r.execution)}</td>
  <td>${esc(r.status)}</td>
</tr>`
    )
    .join('\n');

  const docCards = h.docsSection.items
    .map(
      (item) => `<article class="doc-link-item">
  <div>
    <h3>${esc(item.title)}</h3>
    <p>${esc(item.summary)}</p>
  </div>
  <a class="doc-link-cta" href="${esc(p(item.href))}"><span>${esc(item.cta)}</span>${ICONS.arrow}</a>
</article>`
    )
    .join('\n');

  return `<section class="page-hero">
  <div class="wrap">
    <h1>${esc(h.h1)}</h1>
    <p class="lead">${esc(h.lead)}</p>
    <div class="action-row">
      <a class="btn btn-primary" href="${esc(p('architecture/'))}">${esc(h.actions.architecture)}${ICONS.arrow}</a>
      <a class="btn btn-secondary" href="${esc(playUrlFor(playCampaign, 'hero'))}">${ICONS.play}<span>${esc(copy.common.playCtaHome)}</span></a>
    </div>
  </div>
</section>

<section aria-label="${esc(h.metricsAriaLabel)}">
  <div class="wrap">
    <div class="spec-strip">
      ${metricsHtml}
    </div>
  </div>
</section>

<section class="doc-section" aria-labelledby="latest-release-h">
  <div class="wrap">
    <h2 id="latest-release-h">${esc(h.latestRelease.heading)}</h2>
    <div class="release-panel">
      <div>
        <p class="release-meta-ver">${esc(h.latestRelease.version)}</p>
        <p class="release-meta-date"><time datetime="${esc(h.latestRelease.date)}">${esc(h.latestRelease.date)}</time></p>
        <a class="doc-link-cta" href="${esc(p('changelog/'))}"><span>${esc(copy.common.allChangesLink)}</span>${ICONS.arrow}</a>
      </div>
      <div>
        <p>${esc(h.latestRelease.summary)}</p>
        <ul>${releaseBullets}</ul>
      </div>
    </div>
  </div>
</section>

<section class="doc-section" aria-labelledby="platforms-h">
  <div class="wrap">
    <h2 id="platforms-h">${esc(h.platformSection.heading)}</h2>
    <p class="section-intro">${esc(h.platformSection.intro)}<a href="${esc(u.home)}">${esc(h.platformSection.introLinkHome)}</a>${esc(h.platformSection.introMid)}<a href="${esc(u.security)}">${esc(h.platformSection.introLinkSecurity)}</a>${esc(h.platformSection.introMid2)}<a href="${esc(u.download)}">${esc(h.platformSection.introLinkDownload)}</a>${esc(h.platformSection.introEnd)}</p>
    <div class="table-wrap">
      <table>
        <caption>${esc(h.platformSection.tableCaption)}</caption>
        <thead>
          <tr>
            ${h.platformSection.tableHeaders.map((th) => `<th>${esc(th)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${platformRows}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="doc-section" aria-labelledby="docs-index-h">
  <div class="wrap">
    <h2 id="docs-index-h">${esc(h.docsSection.heading)}</h2>
    <p class="section-intro">${esc(h.docsSection.intro)}<a href="${esc(u.converter)}">${esc(h.docsSection.introLinkConverter)}</a>${esc(h.docsSection.introMid)}<a href="${esc(u.guide)}">${esc(h.docsSection.introLinkGuide)}</a>${esc(h.docsSection.introEnd)}</p>
    <div class="doc-links-grid">
      ${docCards}
    </div>
  </div>
</section>

<section class="doc-section" aria-labelledby="repo-scope-h">
  <div class="wrap">
    <div class="notice-box">
      <h2 id="repo-scope-h">${esc(h.safetyBanner.heading)}</h2>
      <p>${esc(h.safetyBanner.body)}</p>
    </div>
  </div>
</section>`;
}

/** Renders the localized hand-authored architectural flow SVG diagram. */
function renderArchitectureSvg(d) {
  return `<figure class="diagram-figure">
  <svg viewBox="0 0 880 410" role="img" aria-label="${esc(d.ariaLabel)}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .svg-card { fill: var(--bg); stroke: var(--hairline); stroke-width: 1.5; }
      .svg-panel-local { fill: var(--accent-soft); stroke: var(--accent); stroke-width: 1.5; }
      .svg-panel-server { fill: var(--surface); stroke: var(--line); stroke-width: 1.5; }
      .svg-title { font: 700 15px/1.3 var(--font-display); fill: var(--text); }
      .svg-sub { font: 500 12.5px/1.3 var(--font-body); fill: var(--text-muted); }
      .svg-step { font: 700 13.5px/1.3 var(--font-body); fill: var(--text); }
      .svg-detail { font: 400 12px/1.3 var(--font-body); fill: var(--text-muted); }
      .svg-arrow { stroke: var(--accent); stroke-width: 2; fill: none; }
      .svg-arrow-muted { stroke: var(--line); stroke-width: 2; fill: none; }
    </style>
    <defs>
      <marker id="arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)"/>
      </marker>
      <marker id="arr-line" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--line)"/>
      </marker>
    </defs>

    <!-- Left Path: Local Device & Browser -->
    <rect x="16" y="16" width="408" height="378" rx="12" class="svg-panel-local"/>
    <text x="36" y="48" class="svg-title">${esc(d.localTitle)}</text>
    <text x="36" y="70" class="svg-sub">${esc(d.localSub)}</text>

    <rect x="36" y="96" width="368" height="68" rx="8" class="svg-card"/>
    <text x="54" y="124" class="svg-step">${esc(d.localStep1)}</text>
    <text x="54" y="146" class="svg-detail">${esc(d.localStep1Detail)}</text>

    <path d="M 220 164 L 220 194" class="svg-arrow" marker-end="url(#arr-teal)"/>

    <rect x="36" y="198" width="368" height="72" rx="8" class="svg-card"/>
    <text x="54" y="226" class="svg-step">${esc(d.localStep2)}</text>
    <text x="54" y="248" class="svg-detail">${esc(d.localStep2Detail)}</text>

    <path d="M 220 270 L 220 300" class="svg-arrow" marker-end="url(#arr-teal)"/>

    <rect x="36" y="304" width="368" height="68" rx="8" class="svg-card"/>
    <text x="54" y="332" class="svg-step">${esc(d.localStep3)}</text>
    <text x="54" y="354" class="svg-detail">${esc(d.localStep3Detail)}</text>

    <!-- Right Path: Server RAM Pipeline -->
    <rect x="456" y="16" width="408" height="378" rx="12" class="svg-panel-server"/>
    <text x="476" y="48" class="svg-title">${esc(d.serverTitle)}</text>
    <text x="476" y="70" class="svg-sub">${esc(d.serverSub)}</text>

    <rect x="476" y="96" width="368" height="68" rx="8" class="svg-card"/>
    <text x="494" y="124" class="svg-step">${esc(d.serverStep1)}</text>
    <text x="494" y="146" class="svg-detail">${esc(d.serverStep1Detail)}</text>

    <path d="M 660 164 L 660 194" class="svg-arrow-muted" marker-end="url(#arr-line)"/>

    <rect x="476" y="198" width="368" height="72" rx="8" class="svg-card"/>
    <text x="494" y="226" class="svg-step">${esc(d.serverStep2)}</text>
    <text x="494" y="248" class="svg-detail">${esc(d.serverStep2Detail)}</text>

    <path d="M 660 270 L 660 300" class="svg-arrow-muted" marker-end="url(#arr-line)"/>

    <rect x="476" y="304" width="368" height="68" rx="8" class="svg-card"/>
    <text x="494" y="332" class="svg-step">${esc(d.serverStep3)}</text>
    <text x="494" y="354" class="svg-detail">${esc(d.serverStep3Detail)}</text>
  </svg>
  <figcaption>${esc(d.caption)}</figcaption>
</figure>`;
}

function renderArchitectureBody({ spec, copy, rel }) {
  const a = copy.architecture;
  const u = copy.robindocsUrls;
  const tocItems = [{ id: 'diagram', h2: a.diagram.heading }, ...a.sections.map((s) => ({ id: s.id, h2: s.h2 }))];
  const tocHtml = tocItems.map((it) => `<li><a href="#${esc(it.id)}">${esc(it.h2)}</a></li>`).join('');

  const s0 = a.sections[0];
  const s1 = a.sections[1];
  const s2 = a.sections[2];
  const s3 = a.sections[3];

  return `<section class="page-hero">
  <div class="wrap">
    ${renderBreadcrumbs({ spec, copy, rel, currentTitle: copy.nav.architecture })}
    <h1>${esc(a.h1)}</h1>
    <p class="lead">${esc(a.lead)}</p>
  </div>
</section>

<div class="wrap art-layout">
  <nav class="toc" aria-label="${esc(copy.meta.onThisPage)}">
    <p class="toc-title">${esc(copy.meta.onThisPage)}</p>
    <ol>${tocHtml}</ol>
  </nav>

  <article class="prose">
    <section id="diagram">
      <h2>${esc(a.diagram.heading)}</h2>
      ${renderArchitectureSvg(a.diagram)}
    </section>

    <section id="${esc(s0.id)}">
      <h2>${esc(s0.h2)}</h2>
      <p>${esc(s0.l0)}</p>
      <ul>${s0.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </section>

    <section id="${esc(s1.id)}">
      <h2>${esc(s1.h2)}</h2>
      <p>${esc(s1.l0)}</p>
      <div class="table-wrap" style="margin-top:16px">
        <table>
          <caption>${esc(s1.tableCaption)}</caption>
          <thead>
            <tr>${s1.tableHead.map((th) => `<th>${esc(th)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${s1.tableRows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section id="${esc(s2.id)}">
      <h2>${esc(s2.h2)}</h2>
      <p>${esc(s2.l0)}</p>
      <ul>
        ${s2.bullets.slice(0, -1).map((b) => `<li>${esc(b)}</li>`).join('')}
        <li>${esc(s2.bullets[s2.bullets.length - 1])}<a href="${esc(u[s2.linkAfterBullet.key])}">${esc(s2.linkAfterBullet.text)}</a>${esc(s2.linkAfterBullet.tail)}</li>
      </ul>
    </section>

    <section id="${esc(s3.id)}">
      <h2>${esc(s3.h2)}</h2>
      <p>${esc(s3.l0)}</p>
      <ol>${s3.steps.map((st) => `<li>${esc(st)}</li>`).join('')}</ol>
      <h3 style="margin-top:24px">${esc(s3.limitsTitle)}</h3>
      <div class="table-wrap" style="margin-top:12px">
        <table>
          <tbody>
            ${s3.limitsRows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p style="margin-top:16px">${esc(s3.footerNotePrefix)}<a href="${esc(u[s3.footerNoteLinkKey])}">${esc(s3.footerNoteLinkText)}</a>${esc(s3.footerNoteSuffix)}</p>
    </section>
  </article>
</div>`;
}

function renderChangelogBody({ spec, copy, rel }) {
  const c = copy.changelog;
  const u = copy.robindocsUrls;
  const playCampaign = spec.prefix ? `${spec.prefix}_changelog` : 'changelog';

  const releasesHtml = c.releases
    .map(
      (r) => `<section class="release-entry" id="${esc(r.id)}" aria-labelledby="${esc(r.id)}-h">
  <div class="release-side">
    <span class="release-platform">${esc(r.platform)}</span>
    <span class="release-date"><time datetime="${esc(r.date)}">${esc(r.date)}</time></span>
    <span class="release-status">${esc(r.status)}</span>
  </div>
  <div>
    <h2 id="${esc(r.id)}-h">${esc(r.version)}</h2>
    <ul>${r.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>${r.link ? `\n    <p style="margin-top:12px">${esc(r.link.prefix)}<a href="${esc(u[r.link.key])}">${esc(r.link.text)}</a>${esc(r.link.suffix)}</p>` : ''}
  </div>
</section>`
    )
    .join('\n');

  return `<section class="page-hero">
  <div class="wrap">
    ${renderBreadcrumbs({ spec, copy, rel, currentTitle: copy.nav.changelog })}
    <h1>${esc(c.h1)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <p style="margin-top:14px;color:var(--text-muted)">${esc(c.introLinkPrefix)}<a href="${esc(u[c.introLinkKey])}">${esc(c.introLinkText)}</a>${esc(c.introLinkSuffix)}</p>
    <div class="action-row">
      <a class="btn btn-primary" href="${esc(playUrlFor(playCampaign, 'changelog_top'))}">${ICONS.play}<span>${esc(copy.common.playCtaChangelog)}</span></a>
    </div>
  </div>
</section>

<section class="doc-section">
  <div class="wrap">
    <div class="release-list">
      ${releasesHtml}
    </div>
  </div>
</section>`;
}

function renderLicensesBody({ spec, copy, rel }) {
  const l = copy.licenses;
  const u = copy.robindocsUrls;

  const groupsHtml = l.groups
    .map(
      (g) => `<section class="doc-section" id="${esc(g.id)}" aria-labelledby="${esc(g.id)}-h">
  <div class="wrap">
    <h2 id="${esc(g.id)}-h">${esc(g.h2)}</h2>
    <p class="section-intro">${esc(g.intro)}</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            ${l.tableHeaders.map((th) => `<th>${esc(th)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${g.rows.map(([name, lic, role]) => `<tr><td><strong>${esc(name)}</strong></td><td>${esc(lic)}</td><td>${esc(role)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>
</section>`
    )
    .join('\n');

  return `<section class="page-hero">
  <div class="wrap">
    ${renderBreadcrumbs({ spec, copy, rel, currentTitle: copy.nav.licenses })}
    <h1>${esc(l.h1)}</h1>
    <p class="lead">${esc(l.lead)}</p>
  </div>
</section>

<section class="doc-section" aria-labelledby="policy-h">
  <div class="wrap">
    <div class="notice-box">
      <h2 id="policy-h">${esc(l.policyHeading)}</h2>
      <p>${esc(l.policyText)}<a href="${esc(u[l.policyLinkKey])}">${esc(l.policyLinkText)}</a>${esc(l.policyTail)}</p>
    </div>
  </div>
</section>

${groupsHtml}`;
}

function renderFaqBody({ spec, copy, rel }) {
  const f = copy.faq;
  const u = copy.robindocsUrls;

  const itemsHtml = f.items
    .map(
      (item) => `<article class="faq-item" id="${esc(item.id)}">
  <h2>${esc(item.q)}</h2>
  <p>${esc(item.a)}</p>
</article>`
    )
    .join('\n');

  return `<section class="page-hero">
  <div class="wrap">
    ${renderBreadcrumbs({ spec, copy, rel, currentTitle: copy.nav.faq })}
    <h1>${esc(f.h1)}</h1>
    <p class="lead">${esc(f.lead)}</p>
    <p style="margin-top:14px;color:var(--text-muted)">${esc(f.morePrefix)}<a href="${esc(u[f.moreLinkFaqKey])}">${esc(f.moreLinkFaqText)}</a>${esc(f.moreMid)}<a href="${esc(u[f.moreLinkGuideKey])}">${esc(f.moreLinkGuideText)}</a>${esc(f.moreSuffix)}</p>
  </div>
</section>

<section class="doc-section">
  <div class="wrap">
    <div class="faq-list">
      ${itemsHtml}
    </div>
  </div>
</section>`;
}

/**
 * Returns the true last-modified date (YYYY-MM-DD) for a specific page slug.
 * 💡 WHY: Prevents date-spoofing untouched pages in JSON-LD `dateModified` and
 *    `sitemap.xml` `<lastmod>` when only specific routes (such as `changelog/`) changed.
 * @param {object} copy - Locale copy dictionary
 * @param {string} slug - Relative page slug ('' | 'architecture/' | 'changelog/' | ...)
 * @returns {string}
 */
function pageUpdatedDate(copy, slug) {
  return copy.meta.pageUpdatedDates?.[slug] || copy.meta.lastUpdatedDate || '2026-12-05';
}

function buildSitemap(activeLocales) {
  const urls = [];
  for (const loc of activeLocales) {
    for (const slug of PAGE_SLUGS) {
      const lastmod = pageUpdatedDate(loc.copy, slug);
      const locUrl = `${SITE_URL}${pagePath(loc.spec.prefix, slug)}`;
      const altLinks = activeLocales
        .map((alt) => `    <xhtml:link rel="alternate" hreflang="${esc(alt.spec.hreflang)}" href="${esc(`${SITE_URL}${pagePath(alt.spec.prefix, slug)}`)}"/>`)
        .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(`${SITE_URL}${slug}`)}"/>`])
        .join('\n');
      urls.push(`  <url>\n    <loc>${esc(locUrl)}</loc>\n    <lastmod>${esc(lastmod)}</lastmod>\n${altLinks}\n  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

function buildLlmsTxt(builtPages) {
  const lines = [
    '# Robindocs Developer Documentation',
    '',
    '> Public technical documentation, architecture diagrams, release changelog, open-source licenses, and IT FAQ for Robindocs by XLAB Technology and Solutions Company Limited.',
    '',
    `- Google Play (Android): ${PLAY_URL}`,
    `- GitHub Repository: ${REPO_URL}`,
    '- Official Web App: https://robindocs.com/',
    '- User Guides: https://robindocs.pages.dev/',
    '',
    '## Documentation Pages',
    '',
  ];
  for (const entry of builtPages) {
    lines.push(`- [${entry.title}](${entry.url}): ${entry.description}`);
  }
  lines.push('');
  return lines.join('\n');
}

function writeOut(relPath, content) {
  const fullPath = join(DOCS, relPath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, content, 'utf8');
}

/** Minifies CSS by removing comments and unnecessary whitespace while keeping `calc()`/`clamp()` operators and descendant selectors valid. */
function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .replace(/@media\(/g, '@media (')
    .trim();
}

async function build() {
  const activeLocales = await loadActiveLocales();
  const minCss = minifyCss(readFileSync(join(HERE, 'styles.css'), 'utf8'));
  writeOut('assets/style.css', minCss);

  const sharedOrg = orgNode();
  const sharedSite = websiteNode(activeLocales);
  const sharedApp = androidAppNode();

  const builtPages = [];

  for (const { spec, copy } of activeLocales) {
    const pagesConfig = [
      {
        slug: '',
        type: 'WebPage',
        title: copy.home.title,
        description: copy.home.description,
        breadcrumbLabel: copy.nav.home,
        renderBody: renderHomeBody,
      },
      {
        slug: 'architecture/',
        type: 'TechArticle',
        title: copy.architecture.title,
        description: copy.architecture.description,
        breadcrumbLabel: copy.nav.architecture,
        renderBody: renderArchitectureBody,
      },
      {
        slug: 'changelog/',
        type: 'WebPage',
        title: copy.changelog.title,
        description: copy.changelog.description,
        breadcrumbLabel: copy.nav.changelog,
        renderBody: renderChangelogBody,
      },
      {
        slug: 'licenses/',
        type: 'WebPage',
        title: copy.licenses.title,
        description: copy.licenses.description,
        breadcrumbLabel: copy.nav.licenses,
        renderBody: renderLicensesBody,
      },
      {
        slug: 'faq/',
        type: 'FAQPage',
        title: copy.faq.title,
        description: copy.faq.description,
        breadcrumbLabel: copy.nav.faq,
        renderBody: renderFaqBody,
      },
    ];

    for (const cfg of pagesConfig) {
      const path = pagePath(spec.prefix, cfg.slug);
      const rel = relRoot(path);
      const absUrl = `${SITE_URL}${path}`;
      const homeAbs = `${SITE_URL}${pagePath(spec.prefix, '')}`;

      const pageNode = {
        '@type': cfg.type,
        '@id': `${absUrl}#webpage`,
        url: absUrl,
        name: cfg.title,
        description: cfg.description,
        inLanguage: spec.hreflang,
        dateModified: pageUpdatedDate(copy, cfg.slug),
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ANDROID_APP_ID },
        publisher: { '@id': ORG_ID },
      };

      if (cfg.type === 'TechArticle') {
        pageNode.headline = copy.architecture.h1;
        pageNode.author = { '@id': ORG_ID };
        pageNode.image = `${SITE_URL}og.png`;
      }

      const graph = [sharedOrg, sharedSite, sharedApp, pageNode];

      if (cfg.slug !== '') {
        const crumb = breadcrumbNode(absUrl, [
          { name: copy.nav.home, url: homeAbs },
          { name: cfg.breadcrumbLabel, url: absUrl },
        ]);
        pageNode.breadcrumb = { '@id': crumb['@id'] };
        graph.push(crumb);
      }

      if (cfg.type === 'FAQPage') {
        pageNode.mainEntity = copy.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        }));
      }

      const bodyHtml = cfg.renderBody({ spec, copy, rel });
      const html = renderDocument({
        spec,
        copy,
        activeLocales,
        currentSlug: cfg.slug,
        rel,
        absUrl,
        title: cfg.title,
        description: cfg.description,
        graph,
        bodyHtml,
        inlineCss: minCss,
      });

      writeOut(join(path, 'index.html'), html);
      builtPages.push({ locale: spec.code, slug: cfg.slug, url: absUrl, title: cfg.title, description: cfg.description });
    }
  }

  // 404 page (English shell, noindex, no canonical)
  const en = activeLocales[0];
  const nfBody = `<section class="page-hero">
  <div class="wrap">
    <h1>${esc(en.copy.common.notFoundH1)}</h1>
    <p class="lead">${esc(en.copy.common.notFoundBody)}</p>
    <div class="action-row">
      <a class="btn btn-primary" href="${SITE_URL}">${esc(en.copy.common.notFoundBackHome)}</a>
      <a class="btn btn-secondary" href="${SITE_URL}architecture/">${esc(en.copy.common.notFoundBackArch)}</a>
    </div>
  </div>
</section>`;
  const nfHtml = renderDocument({
    spec: en.spec,
    copy: en.copy,
    activeLocales,
    currentSlug: '',
    rel: SITE_URL,
    absUrl: `${SITE_URL}404.html`,
    title: en.copy.common.notFoundTitle,
    description: en.copy.common.notFoundDesc,
    graph: [sharedOrg, sharedSite],
    bodyHtml: nfBody,
    inlineCss: minCss,
    isNotFound: true,
  });
  writeOut('404.html', nfHtml);

  // Root static artifacts
  writeOut('.nojekyll', '');
  writeOut('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
  writeOut('sitemap.xml', buildSitemap(activeLocales));
  writeOut('llms.txt', buildLlmsTxt(builtPages));
  writeOut(`${INDEXNOW_KEY}.txt`, `${INDEXNOW_KEY}\n`);

  console.log(`Built ${builtPages.length} HTML pages across ${activeLocales.length} locale(s) into docs/`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
