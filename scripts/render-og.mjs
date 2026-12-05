/**
 * @file Renders docs/og.png (1200x630) from an inline Robindocs HTML/SVG card using Playwright.
 * 💡 WHY: Generates a crisp, deterministic Open Graph image using the official robin icon and
 *    self-hosted OFL fonts without shipping fake screenshots or external image assets.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const ROBINDOCS_SITE = '/Users/tungnguyen/Documents/workspace/webcloudphone/robindocs/site';
const require = createRequire(join(ROBINDOCS_SITE, 'package.json'));
const { chromium } = require('playwright');

const iconSvg = readFileSync(join(ROOT, 'docs/assets/icon.svg'), 'utf8');
const fontDisplayB64 = readFileSync(join(ROOT, 'docs/assets/fonts/bricolage-grotesque-700.woff2')).toString('base64');
const fontBodyB64 = readFileSync(join(ROOT, 'docs/assets/fonts/be-vietnam-pro-400.woff2')).toString('base64');
const fontSemiB64 = readFileSync(join(ROOT, 'docs/assets/fonts/be-vietnam-pro-600.woff2')).toString('base64');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: 'Bricolage Grotesque';
    font-weight: 700;
    src: url('data:font/woff2;base64,${fontDisplayB64}') format('woff2');
  }
  @font-face {
    font-family: 'Be Vietnam Pro';
    font-weight: 400;
    src: url('data:font/woff2;base64,${fontBodyB64}') format('woff2');
  }
  @font-face {
    font-family: 'Be Vietnam Pro';
    font-weight: 600;
    src: url('data:font/woff2;base64,${fontSemiB64}') format('woff2');
  }
  * { box-sizing: border-box; margin: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    background: #FFFFFF;
    color: #141817;
    font-family: 'Be Vietnam Pro', system-ui, sans-serif;
    overflow: hidden;
  }
  .card {
    width: 1200px;
    height: 630px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 72px 80px 56px;
    background: #FFFFFF;
    position: relative;
  }
  .top-rule {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 8px;
    background: #0D5C55;
  }
  .brand-row {
    display: flex;
    align-items: center;
    gap: 28px;
  }
  .icon-box {
    width: 96px;
    height: 96px;
    flex: none;
  }
  .icon-box svg {
    width: 96px;
    height: 96px;
    display: block;
  }
  .brand-name {
    font-family: 'Bricolage Grotesque', system-ui, sans-serif;
    font-weight: 700;
    font-size: 54px;
    line-height: 1.05;
    letter-spacing: -0.025em;
    color: #141817;
  }
  .main {
    max-width: 960px;
  }
  h1 {
    font-family: 'Bricolage Grotesque', system-ui, sans-serif;
    font-weight: 700;
    font-size: 62px;
    line-height: 1.1;
    letter-spacing: -0.025em;
    color: #141817;
    margin-bottom: 24px;
  }
  .desc {
    font-size: 28px;
    line-height: 1.45;
    color: #5C6563;
    font-weight: 400;
    max-width: 860px;
  }
  .foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding-top: 28px;
    border-top: 1px solid #E3E7E5;
    font-size: 20px;
    color: #5C6563;
    white-space: nowrap;
  }
  .foot strong {
    color: #0D5C55;
    font-weight: 600;
  }
  .pill-row {
    display: flex;
    gap: 12px;
    flex-shrink: 0;
  }
  .pill {
    padding: 8px 14px;
    border-radius: 8px;
    background: #E3F0EC;
    color: #0A3F3A;
    font-size: 17px;
    font-weight: 600;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="card">
    <div class="top-rule"></div>
    <div class="brand-row">
      <div class="icon-box">${iconSvg}</div>
      <div class="brand-name">Robindocs</div>
    </div>
    <div class="main">
      <h1>Developer Documentation</h1>
      <p class="desc">pdfcore C++ and WebAssembly architecture, RAM-only Office conversion pipeline, release changelog, and open-source licenses.</p>
    </div>
    <div class="foot">
      <div><strong>xlabcompany.github.io/robindocs</strong> · XLAB CO.,LTD</div>
      <div class="pill-row">
        <span class="pill">44 Web Tools</span>
        <span class="pill">16 Android Tools</span>
        <span class="pill">10 Languages</span>
      </div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(ROOT, 'docs/og.png'), type: 'png' });
  console.log('Rendered docs/og.png (1200x630)');
} finally {
  await browser.close();
}
