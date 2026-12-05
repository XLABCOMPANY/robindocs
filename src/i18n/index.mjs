/**
 * @file Registry of supported locales for Robindocs developer documentation.
 * 💡 WHY: Loads `en.mjs` as the master locale and automatically registers any translated
 *    `<code >.mjs` sibling modules added by i18n workers without requiring edits to this file.
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

/**
 * Canonical 10-language specification matching `robindocs/site/src/consts.ts`.
 * `prefix` is empty for English (served at `/`) and `<code >/` for localized trees.
 */
export const LOCALE_SPECS = [
  { code: 'en', prefix: '', hreflang: 'en', ogLocale: 'en_US', label: 'English', isCjk: false },
  { code: 'vi', prefix: 'vi', hreflang: 'vi', ogLocale: 'vi_VN', label: 'Tiếng Việt', isCjk: false },
  { code: 'id', prefix: 'id', hreflang: 'id', ogLocale: 'id_ID', label: 'Bahasa Indonesia', isCjk: false },
  { code: 'pt-br', prefix: 'pt-br', hreflang: 'pt-BR', ogLocale: 'pt_BR', label: 'Português (Brasil)', isCjk: false },
  { code: 'es', prefix: 'es', hreflang: 'es', ogLocale: 'es_ES', label: 'Español', isCjk: false },
  { code: 'de', prefix: 'de', hreflang: 'de', ogLocale: 'de_DE', label: 'Deutsch', isCjk: false },
  { code: 'fr', prefix: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', label: 'Français', isCjk: false },
  { code: 'ja', prefix: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', label: '日本語', isCjk: true },
  { code: 'ko', prefix: 'ko', hreflang: 'ko', ogLocale: 'ko_KR', label: '한국어', isCjk: true },
  { code: 'zh-cn', prefix: 'zh-cn', hreflang: 'zh-CN', ogLocale: 'zh_CN', label: '简体中文', isCjk: true },
];

/**
 * Loads all present locale dictionary modules from `src/i18n/<code >.mjs`.
 * @returns {Promise<Array<{ spec: typeof LOCALE_SPECS[number], copy: Record<string, any> }>>}
 */
export async function loadActiveLocales() {
  const active = [];
  for (const spec of LOCALE_SPECS) {
    const filePath = join(HERE, `${spec.code}.mjs`);
    if (!existsSync(filePath)) continue;
    const mod = await import(pathToFileURL(filePath).href);
    const copy = mod.default;
    if (!copy || typeof copy !== 'object') {
      throw new Error(`Invalid locale export in ${filePath}: expected default object`);
    }
    active.push({ spec, copy });
  }
  if (active.length === 0 || active[0].spec.code !== 'en') {
    throw new Error('Master locale en.mjs must exist and load first.');
  }
  return active;
}
