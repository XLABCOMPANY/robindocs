<p align="center">
  <img src="docs/assets/icon-192.png" width="96" height="96" alt="Robindocs app icon">
</p>

<h1 align="center">Robindocs</h1>

<p align="center">
  Public developer documentation, architecture notes, release changelog, and open-source license notices for Robindocs, a PDF viewer, editor, and converter by XLAB.
</p>

<p align="center">
  <a href="https://xlabcompany.github.io/robindocs/"><img src="https://img.shields.io/badge/developer%20docs-xlabcompany.github.io%2Frobindocs-0D5C55" alt="Robindocs developer documentation"></a>
  <img src="https://img.shields.io/badge/platform-Web%20%C2%B7%20Android%207.0%2B-141817" alt="Platform: Web and Android 7.0+">
  <a href="https://play.google.com/store/apps/details?id=com.xlab.robindocs&amp;referrer=utm_source%3Dgithub.com%26utm_medium%3Dweb%26utm_campaign%3Drobindocs%26utm_content%3Dbadge"><img src="https://img.shields.io/badge/official%20channel-Google%20Play-0D5C55" alt="Official channel: Google Play"></a>
</p>

---

Robindocs lets users read, edit text in place, annotate, fill forms, sign, organize, compress, and convert PDF files across the web and mobile devices. It is developed and operated by [XLAB](https://xlabcompany.com/) on `pdfcore`, an in-house C++20 engine built over PDFium and qpdf. This repository holds the public developer documentation, architecture diagrams, release changelog, and static build scripts.

> **Official channel.** Robindocs for Android is [distributed on Google Play](https://play.google.com/store/apps/details?id=com.xlab.robindocs&referrer=utm_source%3Dgithub.com%26utm_medium%3Dweb%26utm_campaign%3Drobindocs%26utm_content%3Dreadme), its official distribution channel. This repository does not offer an APK download.

## Platform scope

- **Web (`robindocs.com`)**: `65` live PDF tools (`58` client-side browser WebAssembly / Chrome AI tools + `7` isolated RAM-only Office-to-PDF converters) plus `1` [browser PDF format conversion catalog](https://robindocs.com/pdf-converter) (`66` live pages, `33` converters: `20` to-PDF + `13` from-PDF) across 10 languages.
- **Android (`com.xlab.robindocs`)**: `65` tools in v1.2.0 (`58` on-device tools + `7` Office-to-PDF server converters) on Android 7.0+ (`arm64-v8a`). The app asks for the camera permission only when you open the camera in Scan to PDF. It requests no storage, microphone, location, contacts, or advertising ID permission.
- **iOS & Apple silicon Mac**: Native SwiftUI/UIKit + PencilKit client currently in internal TestFlight builds `1–5` (coming soon to the App Store; zero camera permissions).

## Architecture summary

Robindocs separates document processing into two paths:

1. **On-device & browser (`pdfcore` C++20 / WASM / Chrome AI)**: `58` browser tools (up to 100 MB per file, including `fynepdf-pdfa` PDF/A-2b/3b archival conversion with lazy 37-asset substitute font loading and strict `conforms !== true` download blocking, `scan-to-pdf` with click-gated local camera and 50-page/100 MB photo fallback, `pdf-inspector` read-only 6-tab inspection, 3-tier local HEIC decoding with lazy `hpvcd` WASM fallback, and desktop Chrome 138+ built-in AI for translation/summarization) and all `58` on-device Android tools process files locally without uploading document bytes. Native apps use incremental append-only saves so earlier digital signatures remain verifiable while flagging subsequent edits.
2. **Isolated Office conversion in RAM (`7` server tools)**: Word, Excel, PowerPoint, ODT, RTF, ODS, and ODP to PDF conversions verify callers with Cloudflare Turnstile (web) or Firebase App Check (Play Integrity / App Attest), hold uploads strictly in RAM with zero disk writes inside isolated Gotenberg containers without internet access, and delete input and output immediately when the request ends.

Full architecture diagram and lifecycle details: [Robindocs engine and server architecture](https://xlabcompany.github.io/robindocs/architecture/).

## Latest release

<!-- RELEASE DATE: set the real day of the Android 1.2.0 release on the next line. -->
**Android 1.2.0 (build 11) · 2026-12-31**

- Added 13 tools, so the Android app now has all 65 tools of the website: 58 run on the phone and 7 convert Office files on the server. New tools: Scan to PDF, Compare PDF, Translate PDF, AI PDF Summarizer, PDF to Excel, PDF to PowerPoint, PDF to EPUB, PDF to PDF/A, Markdown to PDF, HTML to PDF, EPUB to PDF, TIFF to PDF and SVG to PDF.
- Added editing of existing PDF text. This needs Pro.
- Scan to PDF asks for the camera permission when you open the camera. This is the first version that has a camera permission. Photos stay on the phone.
- Translate PDF and AI PDF Summarizer use Google ML Kit on the phone. Translation downloads each language once. The summarizer appears only on phones that support it, for English, Japanese and Korean.
- Includes the 20 tools of 1.1.0, which was available to internal testers only.
- After a purchase that removes ads, tools no longer offer ad videos.
- Fixes for stability, sign-in and conversion.

**Web (`robindocs.com`) Word-like in-place PDF text editing · 2026-12-08**

- Shipped Word-like in-place PDF text editing on `/edit-pdf` (powered by `pdfcore 0.13`): opens on the default **Edit text** tab so users can click existing paragraphs to rewrite text directly with automatic reflow inside frames.
- Added 4-tier lazy font matching (OFL/Apache, not bundled into WASM): embedded document fonts first, then 30 open-source font families (Be Vietnam Pro, Roboto, Inter, and more), metric-compatible packs (Liberation, Carlito, Caladea, Gelasio, Selawik), and Noto fallback with substitution notices.
- Added full Word-style text formatting, Link frames & flow across pages, Add/move/resize/delete text blocks, table cell editing, whole-document Find & Replace, OCR-to-edit on scanned pages, overflow protection, and digital signature warnings (`Edit anyway`).
- The Android app got text editing in version 1.2.0. The iOS app will get it later.

**Web (`robindocs.com`) Desktop workspace overhaul · 2026-12-07**

- Added multi-page document viewing, zoom bar (`- / % / +`, Fit width, Fit page), page jump, collapsible left page thumbnails, and keyboard/pointer zoom shortcuts (`Ctrl/Cmd + = / - / 0`, `Ctrl` + scroll wheel / trackpad pinch) across single-file tools and PDF result previews.
- Upgraded `merge-pdf`, `jpg-to-pdf`, `png-to-pdf`, `webp-to-pdf`, `tiff-to-pdf`, `svg-to-pdf`, `heic-to-pdf`, and `bates-numbering-pdf` with Grid/List views, multi-select, bulk rotate/delete, `+` insert slots, a file drop tile, per-file rotation in Merge PDF, and first-page stamp preview in Bates numbering.
- Added `Shift+Click` range selection, selected-count bars, page zoom modals, scissors (`✂`) cut buttons between pages in `split-pdf`, and multi-select plus `+` page/file insertion in `organize-pdf`.
- Added preview zoom in `crop-pdf`, `add-page-numbers-to-pdf`, `watermark-pdf`, `resize-pdf`, `add-margins-pdf`, `compare-pdf` (plus arrow-key paging and synced zoom/scroll), and `pdf-booklet`, preview text size controls (`90%–150%`) for text/markup-to-PDF tools, direct `/edit-pdf#w` and `/fill-pdf-form#w` editor launch with top-bar file renaming, and unsaved/undownloaded exit confirmation.

**Web (`robindocs.com`) Organize PDF rename, animated illustrations & illustrated OG cards · 2026-12-06**

- Renamed `reorder-pdf-pages` ("Reorder PDF pages") to **Organize PDF** (`/organize-pdf`, plus updated localized slugs `/id/atur-pdf` and `/fr/organiser-pdf`; kept `/vi/sap-xep-trang-pdf`, `/de/pdf-seiten-sortieren`, `/pt-br/organizar-pdf`, and `/es/organizar-pdf`) with single-hop 301 redirects from retired URLs and backward-compatible browser storage aliases.
- Added new animated SVG illustrations across all web tool pages.
- Updated Open Graph (`og:image`) social preview cards across 10 languages to embed tool illustrations.
- Added dedicated optimize PDF guidance on `/compress-pdf` and secure PDF / PDF security guidance on `/protect-pdf` across all 10 languages.

**Web (`robindocs.com`) 65-tool suite & mobile UX overhaul · 2026-12-06**

- Added `scan-to-pdf` (camera requested only on user click, stopping on close/tab hide, plus local photo upload fallback up to 50 pages / 100 MB, 4-corner warp & filters), `pdf-inspector` (6 read-only tabs, 500-page / 8,000-object caps, JSON & formula-safe UTF-8 BOM CSV export), and `pdf-to-pdfa` (PDF/A-2b default ISO 19005-2 & PDF/A-3b ISO 19005-3 via `fynepdf-pdfa` in `pdfcore` WASM; PDF/A-1b not enabled; strict `conforms !== true` block verified on 533 sample files with veraPDF 1.30.4 at 97.0% conformance and 0 false labels).
- Added 11 `?mode=` merged modes across 7 host tools (`organize-pdf`, `protect-pdf`, `split-pdf`, `jpg-to-pdf`, `edit-pdf`, `pdf-reader`, `pdf-to-png`), expanded the `pdf-converter` hub to `33` converters (`20` to-PDF + `13` from-PDF = `66` live pages), shipped a 7-group desktop rail + 5-tab mobile bar + 58 UX fixes, and updated the 10-locale privacy policy for click-gated web camera access.

**Web (`robindocs.com`) 62-tool suite · 2026-12-06**

- Added 18 new live tools across 10 languages (`55` browser/AI + `7` RAM-only Office converters including `ods-to-pdf` and `odp-to-pdf`, plus the `pdf-converter` hub expanded to 31 converters = `63` live pages).
- Added 3-tier local HEIC decoding (`hpvcd v0.3.6` vendored WASM fallback) and desktop Chrome 138+ on-device AI (`Translator`, `LanguageDetector`, `Summarizer`).

**Android 1.1.0 (build 9) · 2026-12-06**

- Added 20 new tools (bringing Android to `52` tools: `45` on-device + `7` RAM-only Office-to-PDF server converters): Flatten PDF, Remove metadata, Word counter, Add margins, Edit metadata, Grayscale PDF, Repair PDF, PDF to WebP, PDF to TIFF, Text to PDF, CSV to PDF, ZIP to PDF, Resize PDF, Booklet PDF, Bates numbering, PDF Inspector, Extract images, PDF to HTML, ODS to PDF, and ODP to PDF.
- Redesigned the Tools screen into a grouped category grid with search across all 10 languages.
- Added Billing entitlement token header support and sign-in/conversion stability fixes.

**Android 1.0.4 (build 8) · 2026-12-05**

- Added one-phone-per-plan checks, live in-app language switching fixes, and Settings cleanup including Robindocs data deletion.

**Android 1.0.3 (build 7) · 2026-12-05**

- Resolves real document provider and folder paths in the file Details screen, and shows a separate `Shared from <app>` row when the sending app omits a folder path.
- Limits intent referrer capture to `VIEW`, `EDIT`, and `SEND` actions carrying a file URI and filters out app stores, launchers, and file managers so prior referrers never persist across file opens.

Full history across Android, Web, and internal iOS TestFlight builds: [Robindocs release changelog](https://xlabcompany.github.io/robindocs/changelog/).

## Documentation and guides

- Developer site: [Robindocs technical documentation portal](https://xlabcompany.github.io/robindocs/)
- Step-by-step user guides: [Robindocs tool walkthroughs and manuals](https://robindocs.pages.dev/)
- Web PDF tools: [Robindocs online PDF tools workspace](https://robindocs.com/)
- Security & privacy details: [Robindocs data and server security overview](https://robindocs.com/security)
- Permissive OSS licenses: [Robindocs permissive open-source licenses](https://xlabcompany.github.io/robindocs/licenses/)
- Technical & IT answers: [Robindocs developer and IT FAQ](https://xlabcompany.github.io/robindocs/faq/)

## Report a bug or security issue

- Email `contact@xlabcompany.com` for security reports, data requests, or store inquiries.
- Open a GitHub issue with your OS/browser version, steps to reproduce, expected behavior, and observed behavior (do not attach confidential documents).

## Building and validating this site

This repository uses zero external runtime dependencies for building and validating `docs/`:

```sh
node src/build.mjs
node scripts/check-site.mjs
```

Fonts in `docs/assets/fonts/` are Be Vietnam Pro and Bricolage Grotesque under the SIL Open Font License 1.1 (`docs/assets/fonts/OFL.txt`).
