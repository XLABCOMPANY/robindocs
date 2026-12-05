# Robindocs GitHub Pages Satellite (`robindocs-gh`)

Public repository for `https://xlabcompany.github.io/robindocs/` (`XLABCOMPANY/robindocs`, deployed from `main` `/docs`).

## Mandatory Safety Rules

- **Public repository**: NEVER copy proprietary C++/Kotlin/Swift/TypeScript application source code, `pdfcore` internals, `.env` files, API keys, internal hostnames, private admin URLs, or unpublished product plans into this repository.
- **No APK hosting**: NEVER add `.apk` or `.aab` binaries. Google Play (`com.xlab.robindocs`) is the only Android distribution channel.
- **Fact source**: Product counts, URLs, and limits come strictly from `../robindocs/PRODUCT.md`, `../robindocs/design/DESIGN.md`, `../robindocs/site/src/content/legal/en/privacy.md`, `../robindocs/server/README.md`, `../robindocs/android/app/build.gradle.kts`, `../robindocs/ios/project.yml`, `../pdfcore/third_party/README.md`, and `../robindocs-guide/scripts/ref/*.json`.

## Sync Rule

Whenever a Robindocs Android/iOS release ships or `robindocs.com` changes tool counts, tool names, limits, security behavior, or store availability, update:
1. `src/i18n/en.mjs` and all active `src/i18n/<lang>.mjs` locale modules.
2. `README.md` (latest release, counts, links).
3. Rebuild `docs/` and run validation before committing.

## Build, Validate, and IndexNow

```sh
# Rebuild static HTML, sitemap.xml, robots.txt, and llms.txt into docs/
node src/build.mjs

# Re-render docs/og.png (requires Playwright from ../robindocs/site/node_modules)
node scripts/render-og.mjs

# Validate built HTML, JSON-LD, hreflang, sitemap, llms.txt, Play referrers, and external anchor uniqueness
node scripts/check-site.mjs
```

After pushing live updates to `main`, ping IndexNow using the verification key file in `docs/17c4744ca1a32169f5c82fedf310da5d.txt` (key `17c4744ca1a32169f5c82fedf310da5d`).

## Modular i18n Rules for Translators

- Master dictionary: `src/i18n/en.mjs`.
- Locale files: `src/i18n/<code >.mjs` for `vi`, `id`, `pt-br`, `es`, `de`, `fr`, `ja`, `ko`, `zh-cn`. `src/i18n/index.mjs` loads present modules automatically.
- Localized `robindocsUrls` must come from `../robindocs-guide/scripts/ref/<code >.json` (NO trailing slash on `robindocs.com` tool/locale paths; `guide` points to `https://robindocs.pages.dev/<code >/`, or `/` for `en`).
- Keep `title` <= 60 characters on Latin locales and `description` 110–158 characters.
- Every external anchor text linking to `robindocs.com` or `robindocs.pages.dev` must be unique across all pages and all languages.
- CJK locales (`ja`, `ko`, `zh-cn`) automatically skip Latin `.woff2` `<link rel="preload">` tags in `src/build.mjs`.
