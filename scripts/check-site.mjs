/**
 * @file Zero-dependency static validator for the built Robindocs GitHub Pages site in `docs/`.
 * 💡 WHY: Catches broken internal links/fragments, SEO/GEO regressions, malformed JSON-LD,
 *    mismatched hreflang/sitemap symmetry, bad Google Play referrer strings, and duplicate
 *    external anchor texts before publishing to a public repository.
 * Run: `node scripts/check-site.mjs`
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const DOCS = join(ROOT, 'docs');

const SITE_URL = 'https://xlabcompany.github.io/robindocs/';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.xlab.robindocs';
const INDEXNOW_KEY = '17c4744ca1a32169f5c82fedf310da5d';
const CJK_PREFIXES = new Set(['ja', 'ko', 'zh-cn']);

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeEntities(str) {
  return str
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");
}

function extractAttr(tag, attr) {
  const re = new RegExp(`\\b${attr}=(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = tag.match(re);
  return m ? decodeEntities(m[1] ?? m[2] ?? '') : null;
}

// 1. Required root files
for (const reqFile of ['.nojekyll', '404.html', 'robots.txt', 'sitemap.xml', 'llms.txt', 'og.png', `${INDEXNOW_KEY}.txt`, 'assets/style.css', 'assets/icon.svg']) {
  if (!existsSync(join(DOCS, reqFile))) {
    fail(`Missing required artifact in docs/: ${reqFile}`);
  }
}

if (existsSync(join(DOCS, `${INDEXNOW_KEY}.txt`))) {
  const keyVal = readFileSync(join(DOCS, `${INDEXNOW_KEY}.txt`), 'utf8').trim();
  if (keyVal !== INDEXNOW_KEY) fail(`IndexNow key file mismatch: got "${keyVal}"`);
}

if (existsSync(join(DOCS, 'robots.txt'))) {
  const robots = readFileSync(join(DOCS, 'robots.txt'), 'utf8');
  if (!robots.includes('Allow: /')) fail('robots.txt missing Allow: /');
  if (!robots.includes(`Sitemap: ${SITE_URL}sitemap.xml`)) fail(`robots.txt missing Sitemap: ${SITE_URL}sitemap.xml`);
}

// 2. Parse HTML files
const htmlFiles = walkHtml(DOCS).sort();
const idIndex = new Map(); // relHtmlPath -> Set of ids
const pageInfo = new Map(); // canonicalUrl -> { relPath, alternates: Map<hreflang, href>, lang }
const externalAnchors = new Map(); // normalizedAnchor -> Array<{ url, page }>

for (const file of htmlFiles) {
  const relPath = relative(DOCS, file).replaceAll('\\', '/');
  const html = readFileSync(file, 'utf8');
  const ids = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    ids.add(m[1]);
  }
  idIndex.set(relPath, ids);
}

for (const file of htmlFiles) {
  const relPath = relative(DOCS, file).replaceAll('\\', '/');
  const is404 = relPath === '404.html';
  const html = readFileSync(file, 'utf8');
  const firstSegment = relPath.split('/')[0];
  const isCjk = CJK_PREFIXES.has(firstSegment);

  // H1 count
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    fail(`${relPath}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // Title & meta description
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : '';
  if (!title) {
    fail(`${relPath}: missing <title>`);
  } else if (!isCjk && title.length > 60) {
    fail(`${relPath}: title too long (${title.length} > 60 chars): "${title}"`);
  }

  const descTag = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descTag ? decodeEntities(descTag[1].trim()) : '';
  if (!desc) {
    fail(`${relPath}: missing meta description`);
  } else if (!isCjk && !is404 && (desc.length < 110 || desc.length > 158)) {
    fail(`${relPath}: meta description length ${desc.length} outside 110–158 range`);
  }

  // CJK Latin font preload check
  if (isCjk && /<link[^>]+rel="preload"[^>]+fonts\/(?:be-vietnam-pro|bricolage-grotesque)[^"]*"/i.test(html)) {
    fail(`${relPath}: CJK page must not preload Latin .woff2 fonts`);
  }

  // 404 vs indexable checks
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (is404) {
    if (canonicalMatch) fail('404.html must NOT have <link rel="canonical">');
    if (!/<meta\s+name="robots"\s+content="noindex"/i.test(html)) fail('404.html must have <meta name="robots" content="noindex">');
  } else {
    if (!canonicalMatch) {
      fail(`${relPath}: missing <link rel="canonical">`);
    } else {
      const canonical = canonicalMatch[1];
      const alternates = new Map();
      for (const m of html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)) {
        alternates.set(m[1], m[2]);
      }
      if (!alternates.has('x-default')) {
        fail(`${relPath}: missing hreflang="x-default"`);
      }
      const htmlLangMatch = html.match(/<html\s+lang="([^"]+)"/i);
      const htmlLang = htmlLangMatch ? htmlLangMatch[1] : '';
      if (htmlLang && !alternates.has(htmlLang)) {
        fail(`${relPath}: missing self-referencing hreflang="${htmlLang}"`);
      }
      if (alternates.get(htmlLang) !== canonical) {
        fail(`${relPath}: self-referencing hreflang (${alternates.get(htmlLang)}) !== canonical (${canonical})`);
      }
      pageInfo.set(canonical, { relPath, alternates, htmlLang });
    }
  }

  // JSON-LD checks
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    fail(`${relPath}: missing JSON-LD`);
  }
  for (const m of ldMatches) {
    let parsed;
    try {
      parsed = JSON.parse(m[1]);
    } catch (e) {
      fail(`${relPath}: invalid JSON-LD (${e.message})`);
      continue;
    }
    const graph = parsed['@graph'];
    if (!Array.isArray(graph)) {
      fail(`${relPath}: JSON-LD missing @graph array`);
      continue;
    }
    const org = graph.find((n) => n['@type'] === 'Organization');
    if (!org || org['@id'] !== 'https://robindocs.com/#org') {
      fail(`${relPath}: JSON-LD Organization must use @id https://robindocs.com/#org`);
    } else if (org.email !== 'contact@xlabcompany.com') {
      fail(`${relPath}: JSON-LD Organization missing canonical email contact@xlabcompany.com`);
    }
    const ws = graph.find((n) => n['@type'] === 'WebSite');
    if (!ws || ws['@id'] !== `${SITE_URL}#website`) {
      fail(`${relPath}: JSON-LD WebSite must use @id ${SITE_URL}#website`);
    }
    const app = graph.find((n) => n['@type'] === 'MobileApplication');
    if (app) {
      if (app['@id'] !== 'https://robindocs.com/#android-app') {
        fail(`${relPath}: JSON-LD MobileApplication must use @id https://robindocs.com/#android-app`);
      }
      if (app.aggregateRating || app.review) {
        fail(`${relPath}: JSON-LD MobileApplication must NOT invent ratings/reviews`);
      }
      if (app.offers && app.offers.description) {
        fail(`${relPath}: JSON-LD MobileApplication offers must NOT emit unprinted offers.description`);
      }
      if (Array.isArray(app.sameAs) && !app.sameAs.includes(PLAY_URL)) {
        fail(`${relPath}: JSON-LD MobileApplication sameAs must contain bare PLAY_URL`);
      }
      if (app.downloadUrl && app.downloadUrl !== PLAY_URL) {
        fail(`${relPath}: JSON-LD MobileApplication downloadUrl must be bare PLAY_URL`);
      }
    }
  }

  // Internal links, fragments, Play referrer, and external anchor uniqueness
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1];
    const inner = stripTags(decodeEntities(m[2]));
    const href = extractAttr(`<a ${attrs}>`, 'href');
    if (!href) continue;

    if (href.startsWith('mailto:') || href.startsWith('tel:')) continue;

    // External link checks
    if (href.startsWith('https://') || href.startsWith('http://')) {
      if (href.startsWith(PLAY_URL)) {
        let u;
        try {
          u = new URL(href);
        } catch {
          fail(`${relPath}: malformed Play URL: ${href}`);
          continue;
        }
        const refParam = u.searchParams.get('referrer');
        if (!refParam) {
          fail(`${relPath}: Play CTA missing referrer param: ${href}`);
        } else {
          const refParams = new URLSearchParams(refParam);
          const camp = refParams.get('utm_campaign') || '';
          const src = refParams.get('utm_source') || '';
          if (src !== 'xlabcompany.github.io') {
            fail(`${relPath}: Play referrer utm_source must be xlabcompany.github.io (got ${src})`);
          }
          if (!camp || !/^[A-Za-z0-9._-]+$/.test(camp)) {
            fail(`${relPath}: Play referrer utm_campaign "${camp}" violates [A-Za-z0-9._-] (no /)`);
          }
        }
      } else if (href.startsWith('https://robindocs.com') || href.startsWith('https://robindocs.pages.dev')) {
        if (href.startsWith('https://robindocs.com/') && href !== 'https://robindocs.com/' && href.endsWith('/')) {
          fail(`${relPath}: robindocs.com subpage/locale URL must NOT have trailing slash: ${href}`);
        }
        if (!inner) {
          fail(`${relPath}: empty anchor text for external link ${href}`);
        } else {
          const key = inner.toLowerCase();
          if (!externalAnchors.has(key)) externalAnchors.set(key, []);
          externalAnchors.get(key).push({ url: href, page: relPath });
        }
      } else if (href.startsWith(SITE_URL)) {
        // Absolute internal URL (e.g. inside 404.html)
        const sub = href.slice(SITE_URL.length).split('#')[0];
        const targetRel = sub === '' ? 'index.html' : sub.endsWith('/') ? `${sub}index.html` : sub;
        if (!existsSync(join(DOCS, targetRel))) {
          fail(`${relPath}: broken internal link ${href} -> missing ${targetRel}`);
        }
      }
      continue;
    }

    // Fragment-only link
    if (href.startsWith('#')) {
      const frag = href.slice(1);
      const ids = idIndex.get(relPath);
      if (!ids || !ids.has(frag)) {
        fail(`${relPath}: broken fragment link #${frag}`);
      }
      continue;
    }

    // Relative internal link
    const [pathPart, frag] = href.split('#');
    const baseDir = dirname(relPath);
    let resolved = normalize(baseDir === '.' ? pathPart : join(baseDir, pathPart)).replaceAll('\\', '/');
    if (resolved === '.' || resolved === '') resolved = 'index.html';
    else if (resolved.endsWith('/')) resolved = `${resolved}index.html`;
    else if (!resolved.includes('.')) resolved = `${resolved}/index.html`;

    if (!existsSync(join(DOCS, resolved))) {
      fail(`${relPath}: broken relative link "${href}" -> missing ${resolved}`);
    } else if (frag) {
      const ids = idIndex.get(resolved);
      if (!ids || !ids.has(frag)) {
        fail(`${relPath}: broken fragment "${href}" in ${resolved}`);
      }
    }
  }

  // Asset src check
  for (const m of html.matchAll(/<(?:img|link)\b([^>]*)>/gi)) {
    const tag = `<tag ${m[1]}>`;
    const relAttr = extractAttr(tag, 'rel');
    if (relAttr && !['stylesheet', 'preload', 'icon', 'apple-touch-icon'].includes(relAttr)) continue;
    const src = extractAttr(tag, 'src') || extractAttr(tag, 'href');
    if (!src || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) continue;
    const baseDir = dirname(relPath);
    const resolved = normalize(baseDir === '.' ? src : join(baseDir, src)).replaceAll('\\', '/');
    if (!existsSync(join(DOCS, resolved))) {
      fail(`${relPath}: missing asset "${src}" -> ${resolved}`);
    }
  }
}

// 3. Bidirectional hreflang check across pages
for (const [url, info] of pageInfo.entries()) {
  for (const [lang, altUrl] of info.alternates.entries()) {
    if (lang === 'x-default') {
      if (!pageInfo.has(altUrl)) fail(`${info.relPath}: x-default target ${altUrl} does not exist`);
      continue;
    }
    const target = pageInfo.get(altUrl);
    if (!target) {
      fail(`${info.relPath}: hreflang "${lang}" target ${altUrl} not found among built pages`);
      continue;
    }
    if (target.alternates.get(info.htmlLang) !== url) {
      fail(`${info.relPath}: non-reciprocal hreflang with ${target.relPath} (${info.htmlLang} <-> ${lang})`);
    }
  }
}

// 4. External anchor uniqueness check
for (const [anchorText, uses] of externalAnchors.entries()) {
  if (uses.length > 1) {
    fail(`Duplicate external anchor text "${anchorText}" used ${uses.length} times: ${uses.map((u) => `${u.page} -> ${u.url}`).join(', ')}`);
  }
}

// 5. Sitemap coverage & bidirectional check
if (existsSync(join(DOCS, 'sitemap.xml'))) {
  const xml = readFileSync(join(DOCS, 'sitemap.xml'), 'utf8');
  if (xml.includes('404.html')) fail('sitemap.xml must NOT include 404.html');
  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  const xmlLocs = new Set();
  for (const blk of urlBlocks) {
    const locMatch = blk[1].match(/<loc>([^<]+)<\/loc>/);
    if (!locMatch) continue;
    const loc = locMatch[1];
    xmlLocs.add(loc);
    if (!pageInfo.has(loc)) {
      fail(`sitemap.xml contains URL not built as indexable page: ${loc}`);
      continue;
    }
    const info = pageInfo.get(loc);
    const xmlAlts = new Map();
    for (const am of blk[1].matchAll(/<xhtml:link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"\s*\/>/g)) {
      xmlAlts.set(am[1], am[2]);
    }
    for (const [lang, href] of info.alternates.entries()) {
      if (xmlAlts.get(lang) !== href) {
        fail(`sitemap.xml hreflang mismatch for ${loc} (${lang}): expected ${href}, got ${xmlAlts.get(lang)}`);
      }
    }
  }
  for (const canonical of pageInfo.keys()) {
    if (!xmlLocs.has(canonical)) {
      fail(`sitemap.xml missing indexable page: ${canonical}`);
    }
  }
}

// 6. llms.txt check
if (existsSync(join(DOCS, 'llms.txt'))) {
  const llms = readFileSync(join(DOCS, 'llms.txt'), 'utf8');
  if (!llms.includes(PLAY_URL)) fail('llms.txt missing bare PLAY_URL');
  for (const canonical of pageInfo.keys()) {
    if (!llms.includes(canonical)) {
      fail(`llms.txt missing built page URL: ${canonical}`);
    }
  }
}

console.log(`Checked ${htmlFiles.length} HTML file(s), ${pageInfo.size} indexable page(s), ${externalAnchors.size} unique robindocs.com/pages.dev anchor(s).`);
if (warnings.length) {
  console.warn('Warnings:\n' + warnings.map((w) => `  - ${w}`).join('\n'));
}
if (errors.length) {
  console.error('Errors:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('ALL CHECKS PASSED');
