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

Robindocs lets users read, annotate, fill forms, sign, organize, compress, and convert PDF files across the web and mobile devices. It is developed and operated by [XLAB](https://xlabcompany.com/) on `pdfcore`, an in-house C++20 engine built over PDFium and qpdf. This repository holds the public developer documentation, architecture diagrams, release changelog, and static build scripts.

> **Official channel.** Robindocs for Android is [distributed on Google Play](https://play.google.com/store/apps/details?id=com.xlab.robindocs&referrer=utm_source%3Dgithub.com%26utm_medium%3Dweb%26utm_campaign%3Drobindocs%26utm_content%3Dreadme), its official distribution channel. This repository does not offer an APK download.

## Platform scope

- **Web (`robindocs.com`)**: `62` live PDF tools (`55` client-side browser WebAssembly / Chrome AI tools + `7` isolated RAM-only Office-to-PDF converters) plus `1` [browser PDF format conversion catalog](https://robindocs.com/pdf-converter) (`63` live pages, `31` converters) across 10 languages.
- **Android (`com.xlab.robindocs`)**: `16` offline tools on Android 7.0+ (`arm64-v8a`) running natively via JNI `pdfcore`, with zero storage, camera, microphone, location, contacts, or advertising ID permissions.
- **iOS & Apple silicon Mac**: Native SwiftUI/UIKit + PencilKit client currently in internal TestFlight builds `1–5` (coming soon to the App Store).

## Architecture summary

Robindocs separates document processing into two paths:

1. **On-device & browser (`pdfcore` C++20 / WASM / Chrome AI)**: `55` browser tools (up to 100 MB per file, including 3-tier local HEIC decoding with lazy `hpvcd` WASM fallback and desktop Chrome 138+ built-in AI for translation/summarization) and all `16` released Android tools process files locally without uploading document bytes. Native apps use incremental append-only saves so earlier digital signatures remain verifiable while flagging subsequent edits.
2. **Isolated Office conversion in RAM (`7` server tools)**: Word, Excel, PowerPoint, ODT, RTF, ODS, and ODP to PDF conversions verify callers with Cloudflare Turnstile (web) or Firebase App Check (Play Integrity / App Attest), hold uploads strictly in RAM with zero disk writes inside isolated Gotenberg containers without internet access, and delete input and output immediately when the request ends.

Full architecture diagram and lifecycle details: [Robindocs engine and server architecture](https://xlabcompany.github.io/robindocs/architecture/).

## Latest release

**Web (`robindocs.com`) 62-tool suite · 2026-12-06**

- Added 18 new live tools across 10 languages (`55` browser/AI + `7` RAM-only Office converters including `ods-to-pdf` and `odp-to-pdf`, plus the `pdf-converter` hub expanded to 31 converters = `63` live pages).
- Added 3-tier local HEIC decoding (`hpvcd v0.3.6` vendored WASM fallback) and desktop Chrome 138+ on-device AI (`Translator`, `LanguageDetector`, `Summarizer`).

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
