/**
 * @file Master English dictionary for Robindocs developer documentation (xlabcompany.github.io/robindocs/).
 * 💡 WHY: Single source of truth for all 5 pages, navigation, schema labels, SVG diagram labels,
 *    and canonical robindocs.com links. Translation workers copy this schema into `<lang>.mjs`
 *    and replace `robindocsUrls` using `robindocs-guide/scripts/ref/<lang>.json` (no trailing
 *    slashes on robindocs.com tool or locale paths).
 */

// RELEASE DATE: set the real day of the Android 1.2.0 release here.
const RELEASE_DATE = '2026-12-31';

export default {
  meta: {
    code: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    brandName: 'Robindocs',
    brandTag: 'Developer Documentation',
    siteName: 'Robindocs Developer Docs',
    skipToContent: 'Skip to main content',
    themeToggleLabel: 'Toggle color theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    langLabel: 'Language',
    breadcrumbLabel: 'Breadcrumb',
    onThisPage: 'On this page',
    lastUpdatedLabel: 'Updated',
    lastUpdatedDate: RELEASE_DATE,
    pageUpdatedDates: { 'licenses/': '2026-12-07' },
  },

  nav: {
    ariaLabel: 'Primary navigation',
    home: 'Overview',
    architecture: 'Architecture',
    changelog: 'Changelog',
    licenses: 'Licenses',
    faq: 'FAQ',
    github: 'GitHub',
  },

  footer: {
    ariaLabel: 'Footer navigation',
    note: '© 2026 XLAB Technology and Solutions Company Limited. Public technical documentation for Robindocs.',
    links: {
      architecture: 'Architecture',
      changelog: 'Changelog',
      licenses: 'Licenses',
      faq: 'FAQ',
      github: 'GitHub repository',
      xlab: 'XLAB CO.,LTD',
    },
  },

  /**
   * Canonical external URLs for this locale.
   * 🔴 Rule: Every `robindocs.com` and `robindocs.pages.dev` anchor text MUST be unique across
   *    all pages and all languages. Keep `robindocs.com` tool/locale paths without trailing slash.
   */
  robindocsUrls: {
    home: 'https://robindocs.com/',
    security: 'https://robindocs.com/security',
    download: 'https://robindocs.com/download',
    converter: 'https://robindocs.com/pdf-converter',
    privacy: 'https://robindocs.com/privacy',
    faq: 'https://robindocs.com/faq',
    about: 'https://robindocs.com/about',
    organize: 'https://robindocs.com/organize-pdf',
    guide: 'https://robindocs.pages.dev/',
  },

  common: {
    playCtaHome: 'Get Android app on Google Play',
    playCtaChangelog: 'Install Android 1.2.0 on Google Play',
    allChangesLink: 'Full release history',
    readMoreArchitecture: 'Read pdfcore and server architecture',
    readMoreLicenses: 'Inspect permissive dependency list',
    readMoreFaq: 'Browse technical FAQ',
    notFoundTitle: 'Page Not Found – Robindocs Developer Docs',
    notFoundDesc: 'The requested documentation page could not be found on the Robindocs developer site. Return to the overview, architecture, or changelog.',
    notFoundH1: 'Page not found',
    notFoundBody: 'This path does not exist in the Robindocs developer documentation.',
    notFoundBackHome: 'Developer overview',
    notFoundBackArch: 'System architecture',
  },

  home: {
    // 49 chars (limit <= 60)
    title: 'Robindocs Developer Docs: Architecture & Releases',
    // 137 chars (limit 110-158)
    description: 'Technical overview of Robindocs: 65 web PDF tools (58 browser, 7 server), 65 Android tools, architecture, releases, and licenses.',
    h1: 'Robindocs developer documentation',
    // Answer-first L0 immediately under H1 (~65 words, E-A-V structured, zero links/widgets interrupting first 400 chars)
    lead: 'Robindocs is a PDF viewer, editor, and converter developed by XLAB on pdfcore, an in-house C++20 engine built over PDFium and qpdf. The production web platform runs 65 live PDF tools plus 1 format conversion hub (66 pages, 33 converters) across 10 languages, while the Android app ships the same 65 tools (58 on-device + 7 server) on Google Play and an iOS release is in preparation.',
    actions: {
      architecture: 'System architecture',
      changelog: 'Release changelog',
    },
    metricsAriaLabel: 'Technical specifications',
    metrics: [
      { value: '65 + 1', label: 'Live web tools + converter hub', detail: '58 run in browser WASM/AI, 7 Office converters run in server RAM' },
      { value: '65', label: 'Android tools', detail: '58 run on the phone, 7 Office converters use the server. Android 7.0+ (arm64-v8a), version 1.2.0 (build 11)' },
      { value: '10', label: 'Supported languages', detail: 'en, vi, id, pt-br, es, de, fr, ja, ko, zh-cn' },
      { value: '0 GPL', label: 'Permissive-only stack', detail: 'BSD, MIT, Apache-2.0, zlib, and SIL OFL 1.1 only' },
    ],
    latestRelease: {
      heading: 'Latest mobile release',
      version: 'Android 1.2.0 (build 11)',
      date: RELEASE_DATE,
      summary: 'The Android app now has all 65 tools of the website and can edit existing PDF text with Pro.',
      bullets: [
        'Adds Scan to PDF, Compare PDF, Translate PDF and, on supported phones, AI PDF Summarizer.',
        'Converts PDF to Excel, PowerPoint, PDF/A and EPUB, and Markdown, HTML, EPUB, TIFF and SVG to PDF.',
        'Asks for the camera permission only when you open the camera in Scan to PDF.',
      ],
    },
    platformSection: {
      heading: 'Platform architecture at a glance',
      intro: 'Every Robindocs surface shares the same C++20 pdfcore core and design tokens while matching native platform conventions. You can try the ',
      introLinkHome: 'live Robindocs PDF tools suite',
      introMid: ' directly in any desktop or mobile browser, inspect the ',
      introLinkSecurity: 'file handling and security architecture notice',
      introMid2: ', or review the ',
      introLinkDownload: 'Robindocs Android app feature overview',
      introEnd: ' for mobile capabilities.',
      tableHeaders: ['Surface', 'Stack', 'Execution model', 'Release status'],
      rows: [
        {
          surface: 'Web (robindocs.com)',
          stack: 'Astro, React 19, pdfcore WebAssembly, Chrome AI',
          execution: '58 tools run locally in browser memory or Chrome AI (up to 100 MB); 7 Office tools convert in server RAM',
          status: 'Live (66 pages across 10 languages)',
        },
        {
          surface: 'Android (com.xlab.robindocs)',
          stack: 'Kotlin, Jetpack Compose, Material 3, JNI pdfcore',
          execution: '58 tools run on the phone and 7 use the server; no storage permission; camera permission only for Scan to PDF',
          status: 'Live on Google Play (1.2.0, build 11)',
        },
        {
          surface: 'iOS & Apple silicon Mac',
          stack: 'Swift, SwiftUI, UIKit, PencilKit, pdfcore.xcframework',
          execution: 'Native incremental save, on-demand Vietnamese OCR pack, zero tracking',
          status: 'Coming soon (TestFlight internal builds 1–5)',
        },
      ],
      tableCaption: 'Robindocs platform execution summary',
    },
    docsSection: {
      heading: 'Documentation sections',
      intro: 'Select a technical reference below, browse the ',
      introLinkConverter: 'unified PDF format conversion hub',
      introMid: ' for format routes, or open the ',
      introLinkGuide: 'step-by-step Robindocs user guides',
      introEnd: ' for task instructions.',
      items: [
        {
          key: 'architecture',
          title: 'Engine and server architecture',
          summary: 'How pdfcore WebAssembly, incremental signature-preserving saves, browser storage lifecycle, and the isolated Go + Gotenberg RAM conversion pipeline work.',
          href: 'architecture/',
          cta: 'View architecture',
        },
        {
          key: 'changelog',
          title: 'Release changelog',
          summary: 'Verified version history covering Android 1.0.0 to 1.2.0, web launches on robindocs.com, and iOS TestFlight internal milestones.',
          href: 'changelog/',
          cta: 'View changelog',
        },
        {
          key: 'licenses',
          title: 'Open-source licenses',
          summary: 'Complete permissive component inventory across pdfcore (PDFium, qpdf, fynepdf-pdfa, HarfBuzz, Zopfli), vendored hpvcd WASM, DOMPurify, web packages, OFL/Apache/BSD fonts, and Material Symbols.',
          href: 'licenses/',
          cta: 'View licenses',
        },
        {
          key: 'faq',
          title: 'Developer and IT FAQ',
          summary: 'Direct answers on offline execution, upload limits, signature preservation, Android permission boundaries, and bot integrity tokens.',
          href: 'faq/',
          cta: 'View FAQ',
        },
      ],
    },
    safetyBanner: {
      heading: 'Public repository scope',
      body: 'This GitHub repository hosts only public developer documentation, architecture diagrams, open-source license notices, and static build scripts. No proprietary pdfcore C++ source, application binaries, APKs, or server credentials are published here.',
    },
  },

  architecture: {
    // 49 chars (limit <= 60)
    title: 'Robindocs Architecture: pdfcore WASM & Office RAM',
    // 138 chars (limit 110-158)
    description: 'Explore how Robindocs runs 58 browser and 58 Android PDF tools locally via pdfcore, while 7 Office converters run in isolated server RAM.',
    h1: 'Robindocs system architecture',
    lead: 'Robindocs splits document execution into two deterministic paths based on format requirements. All 58 browser PDF and Chrome AI tools and all 58 on-device Android app tools run locally on-device with zero document upload, whereas 7 Office-to-PDF converters stream files through isolated server RAM and delete them on completion.',
    diagram: {
      heading: 'Document processing flow',
      caption: 'Figure 1: Local pdfcore execution path versus isolated RAM-only Office conversion pipeline.',
      ariaLabel: 'Architectural flow diagram showing local pdfcore processing in browser or Android alongside the isolated Go and Gotenberg Office-to-PDF RAM pipeline',
      localTitle: 'Path A · On-Device & Browser (58 Web + 58 Android)',
      localSub: 'Zero file upload · Runs offline after load',
      localStep1: '1. File input',
      localStep1Detail: 'System picker / Browser drop (<= 100 MB)',
      localStep2: '2. pdfcore engine',
      localStep2Detail: 'C++20 / WASM · PDFium, qpdf & Chrome AI',
      localStep3: '3. Local output',
      localStep3Detail: 'Incremental save (apps) or full PDF copy (web)',
      serverTitle: 'Path B · Office Conversion (7 Server Tools)',
      serverSub: 'DOCX, XLSX, PPTX, ODT, RTF, ODS, ODP to PDF',
      serverStep1: '1. Attestation check',
      serverStep1Detail: 'Turnstile / App Check -> 15m token',
      serverStep2: '2. Go convert-api',
      serverStep2Detail: 'HTTPS · RAM buffer · No disk write',
      serverStep3: '3. Gotenberg container',
      serverStep3Detail: 'No internet · Fresh process · Immediate delete',
    },
    sections: [
      {
        id: 'pdfcore-local',
        h2: 'How pdfcore executes PDF operations locally',
        l0: 'pdfcore is a C++20 engine with a stable C API built over a patched PDFium fork (BSD-3-Clause) and qpdf (Apache-2.0). On the web it compiles to WebAssembly and runs in browser memory; on Android and iOS it compiles to native arm64 libraries.',
        bullets: [
          'Tiled rendering, text search, form field writing, Vietnamese and CJK glyph shaping, redaction, and AES-256 encryption all run inside the client process.',
          'PDF-to-Word extraction also executes locally in pdfcore rather than calling the conversion server.',
          'On the web, 58 browser tools accept files up to 100 MB per document (up to 50 files and 100 MB combined for Merge PDF and image-to-PDF), bounded only by tab memory.',
          'PDF to PDF/A (pdf-to-pdfa) compiles fynepdf-pdfa (MIT) directly into pdfcore WASM (9.14 MB raw, +230 KiB brotli), reusing qpdf, PDFium, lcms2, and OpenJPEG for PDF/A-2b (ISO 19005-2, default) and PDF/A-3b (ISO 19005-3; PDF/A-1b not enabled). It loads a 37-asset substitute font pack lazily (0 KB downloaded when PDF fonts are already embedded) and strictly blocks download whenever conforms !== true (veraPDF 1.30.4 tested 2026-12-06 on 533 sample files: 97.0% conformance, 0 false labels; >50 MB phone RAM caveat).',
          'Scan to PDF requests camera access only on user click (never on mount, stopping on close or tab hide), includes a local photo upload fallback (up to 50 pages / 100 MB) with 4-corner perspective warp and filters, while PDF Inspector runs read-only across 6 tabs with 500-page and 8,000-object caps plus JSON and formula-safe UTF-8 BOM CSV export.',
          'HEIC-to-PDF decodes locally via a 3-tier pipeline: Safari native createImageBitmap, an ISOBMFF parser paired with WebCodecs VideoDecoder (converting Display P3 to sRGB), and a lazy-loaded vendored hpvcd (v0.3.6) WASM fallback when neither native HEIC nor WebCodecs HEVC is available.',
          'Translate PDF and AI PDF Summarizer run on-device in desktop Chrome 138+ via the built-in Translator, LanguageDetector, and Summarizer APIs (downloading weights only on user click, with zero external text upload) and fall back to local pdf-to-text or ocr-pdf elsewhere.',
          'In the Android app, 58 tools run on the phone. The Vietnamese OCR pack, extra fonts, translation languages and the summary model need internet for their first download.',
          'On Android, Translate PDF and AI PDF Summarizer use Google ML Kit. The file and its text are not sent to Google. The summarizer appears only on phones that support it.',
        ],
      },
      {
        id: 'incremental-save',
        h2: 'Incremental save versus full rewrite for digital signatures',
        l0: 'Editing a cryptographically signed PDF changes its byte hash, so how a tool writes changes determines whether existing signatures stay verifiable. Robindocs uses incremental append saves in native apps and full rewrites in standalone web tools.',
        tableCaption: 'Comparison of save modes and digital signature verification',
        tableHead: ['Mode', 'Where used', 'How bytes are written', 'Signature behavior'],
        tableRows: [
          ['Incremental append save', 'Android & iOS viewer/editor', 'Appends changed objects and cross-reference updates after the original EOF', 'Existing signatures remain verifiable; validators report post-sign edits'],
          ['Full PDF rewrite', 'Web editor Download, merge, split, compress, redact, PDF/A', 'Serializes a clean, linearized, or PDF/A-compliant PDF stream', 'Prior signatures are invalidated because byte ranges and object trees change'],
        ],
      },
      {
        id: 'browser-storage',
        h2: 'Browser storage lifecycle and client state',
        l0: 'Browser tools avoid remote staging by keeping selected files in local browser storage only during handoff between a landing tool page and the web workspace. Once the workspace opens the document into memory, the temporary handoff record is deleted immediately.',
        bullets: [
          'Theme selection, UI language choice, and EEA/UK/Switzerland analytics consent state persist locally in browser storage.',
          'Crash recovery copies on Android stay in private app storage and are excluded from cloud device backups.',
          'Scan to PDF requests browser camera access only when the user clicks Open camera and keeps captured frames in local tab memory. The Android app asks for the camera permission when the user opens the camera in Scan to PDF, and photos stay on the phone. The iOS app requests no camera permission.',
          'For full consumer-facing policy language, review the ',
        ],
        linkAfterBullet: {
          key: 'privacy',
          text: 'published Robindocs data privacy notice',
          tail: '.',
        },
      },
      {
        id: 'office-server',
        h2: 'RAM-only Go and Gotenberg Office conversion pipeline',
        l0: 'Seven Office-to-PDF tools (Word, Excel, PowerPoint, ODT, RTF, ODS, and ODP to PDF) send documents over HTTPS to an isolated Go conversion service in Vietnam because shipping a full LibreOffice runtime in browser WebAssembly is impractical for mobile bandwidth.',
        steps: [
          'Attestation before upload: web clients pass a Cloudflare Turnstile check; Android uses Firebase App Check with Google Play Integrity; iOS uses Apple App Attest or DeviceCheck. Valid checks issue a 15-minute session token.',
          'Upload validation in memory: the Go API checks content signatures, strips the original filename except for the extension (for example .docx, .ods, or .odp), and rejects macro-enabled files, password-protected Office files, and legacy .doc, .xls, or .ppt binaries.',
          'Isolated conversion: each upload passes in RAM to a fresh LibreOffice process inside a Gotenberg container configured with zero outbound internet access so embedded links cannot trigger network calls.',
          'Immediate disposal: both input bytes and the output PDF are purged from memory as soon as the HTTP request finishes, whether conversion succeeds or fails.',
        ],
        limitsTitle: 'Server tier limits and operational telemetry',
        limitsRows: [
          ['Anonymous web / app tier', '25 MB upload, 300 pages, 60 s timeout, 20 conversions/hour per IP & session (30/day per app install)'],
          ['Signed-in XLAB account or rewarded ticket (Android)', 'Up to 100 MB upload, 1,000 pages, 120 s timeout'],
          ['Privacy-safe log fields', 'Random request ID, tool name, outcome, client type (web/Android/iOS), extension, size bucket, page count, queue wait, duration'],
          ['Never logged or stored', 'File names, document text, passwords, session tokens, and raw IP addresses'],
        ],
        footerNotePrefix: 'Operational details and incident reporting contacts are also summarized in the ',
        footerNoteLinkKey: 'security',
        footerNoteLinkText: 'public Robindocs security specification',
        footerNoteSuffix: '.',
      },
    ],
  },

  changelog: {
    // 48 chars (limit <= 60)
    title: 'Robindocs Changelog: Android, Web & iOS Releases',
    // 139 chars (limit 110-158)
    description: 'Versioned release history for Robindocs across Android 1.0.0 to 1.2.0, 65 web tools on robindocs.com, and internal iOS TestFlight builds.',
    h1: 'Robindocs release changelog',
    lead: 'This changelog records verified production Android releases on Google Play, web platform milestones on robindocs.com, and internal iOS TestFlight builds. All dates follow GMT+7 and reflect actual repository release tags and commits.',
    introLinkPrefix: 'Install details and supported Android device requirements are maintained on the ',
    introLinkKey: 'download',
    introLinkText: 'Google Play release details on robindocs.com',
    introLinkSuffix: '.',
    releases: [
      {
        id: 'android-1-2-0',
        platform: 'Android',
        version: '1.2.0 (build 11)',
        date: RELEASE_DATE,
        status: 'Production · Google Play',
        items: [
          'Added 13 tools, so the Android app now has all 65 tools of the website: 58 run on the phone and 7 convert Office files on the server. New tools: Scan to PDF, Compare PDF, Translate PDF, AI PDF Summarizer, PDF to Excel, PDF to PowerPoint, PDF to EPUB, PDF to PDF/A, Markdown to PDF, HTML to PDF, EPUB to PDF, TIFF to PDF and SVG to PDF.',
          'Added editing of existing PDF text. This needs Pro.',
          'Scan to PDF asks for the camera permission when you open the camera. This is the first version that has a camera permission. Photos stay on the phone.',
          'Translate PDF and AI PDF Summarizer use Google ML Kit on the phone. Translation downloads each language once. The summarizer appears only on phones that support it, for English, Japanese and Korean.',
          'Includes the 20 tools of 1.1.0, which was available to internal testers only.',
          'After a purchase that removes ads, tools no longer offer ad videos.',
          'Fixes for stability, sign-in and conversion.',
        ],
      },
      {
        id: 'web-2026-12-08-in-place-text-edit',
        platform: 'Web (robindocs.com)',
        version: 'Word-like in-place PDF text editing on /edit-pdf',
        date: '2026-12-08',
        status: 'Production · Live',
        items: [
          'Shipped Word-like in-place PDF text editing on /edit-pdf (powered by pdfcore 0.13): opens on the default "Edit text" tab so you can click existing paragraphs to rewrite text directly with automatic line reflow inside frames.',
          'Added 4-tier lazy font matching (OFL/Apache, never bundled into WASM): reuses embedded document fonts first, then matches 30 open-source font families (Be Vietnam Pro, Roboto, Inter, and more), metric-compatible packs (Liberation, Carlito, Caladea, Gelasio, Selawik), or Noto fallback with a substitution notice.',
          'Added a Word-style formatting toolbar (Font, Font size, Bold, Italic, Underline, Strikethrough, Text colour, alignment, Line spacing, Bulleted and Numbered lists), Add/move/resize/delete text blocks, Link frames / Unlink frame, and Flow text across pages.',
          'Added Table cell editing, whole-document Find & Replace (with overflow-safe match skipping), and Recognize text to edit (OCR) on scanned pages.',
          'Added live overflow warnings with save blocking until text fits, plus a digital signature warning ("Edit anyway") before modifying signed documents.',
          'The Android app got text editing in version 1.2.0. The iOS app will get it later.',
        ],
      },
      {
        id: 'web-2026-12-07-desktop-workspace',
        platform: 'Web (robindocs.com)',
        version: 'Desktop workspace overhaul: multi-page zoom, grid view & exit guard',
        date: '2026-12-07',
        status: 'Production · Live',
        items: [
          'Single-file tools (Compress PDF, PDF to Word, Protect PDF, OCR PDF, Repair PDF, and more) and the PDF result panel now render every page with a zoom bar (- / % / +, Fit width, Fit page), page jump, and collapsible left page thumbnails.',
          'Added keyboard and pointer zoom shortcuts (Ctrl/Cmd + = / - / 0 and Ctrl + scroll wheel or trackpad pinch) across document viewers and previews.',
          'Merge PDF, JPG to PDF, PNG to PDF, WebP to PDF, TIFF to PDF, SVG to PDF, HEIC to PDF, and Bates numbering add Grid and List views, multi-select, bulk rotate/delete, + insert buttons between items, and a drop tile; Merge PDF supports per-file rotation and Bates numbering previews the first-page stamp.',
          'Split PDF, Rotate PDF, Delete PDF pages, and Organize PDF add Shift+Click range selection, a selected-count bar, and a page zoom preview modal; Split PDF adds scissors (✂) cut buttons between pages; Organize PDF adds multi-select and + buttons to insert blank pages or pages from another PDF or image.',
          'Added preview zoom for Crop PDF, Add page numbers, Watermark PDF, Resize PDF, Add PDF margins, Compare PDF (with arrow-key page switching and synced scroll/zoom), and PDF booklet, plus preview text size controls (90% to 150%) for TXT to PDF, Markdown to PDF, HTML to PDF, CSV to PDF, EPUB to PDF, and ZIP to PDF.',
          '/edit-pdf#w and /fill-pdf-form#w (Edit PDF, Fill PDF forms) now open the editor directly with inline file renaming on the top bar; exiting a workspace prompts before discarding unsaved edits or undownloaded results and closes immediately when nothing changed.',
        ],
      },
      {
        id: 'android-1-1-0',
        platform: 'Android',
        version: '1.1.0 (build 9)',
        date: '2026-12-06',
        status: 'Internal Testing · Google Play',
        items: [
          'Added 20 new tools (52 total Android tools: 45 on-device and 7 RAM-only Office-to-PDF server converters): Flatten PDF, Remove metadata, Word counter, Add margins, Edit metadata, Grayscale PDF, Repair PDF, PDF to WebP, PDF to TIFF, Text to PDF, CSV to PDF, ZIP to PDF, Resize PDF, Booklet PDF, Bates numbering, PDF Inspector, Extract images, PDF to HTML, ODS to PDF, and ODP to PDF.',
          'Redesigned the Tools screen into a grouped category grid with search across all 10 languages.',
          'Added signed entitlement token forwarding for server conversions and stability fixes.',
        ],
      },
      {
        id: 'android-1-0-4',
        platform: 'Android',
        version: '1.0.4 (build 8)',
        date: '2026-12-05',
        status: 'Production · Google Play',
        items: [
          'Added one-phone-per-plan handling, live in-app language switch fixes, and Delete Robindocs data wiring in Settings.',
        ],
      },
      {
        id: 'web-2026-12-06-organize-og',
        platform: 'Web (robindocs.com)',
        version: 'Organize PDF rename, animated illustrations & illustrated OG cards',
        date: '2026-12-06',
        status: 'Production · Live',
        items: [
          'Renamed "Reorder PDF pages" (reorder-pdf-pages) to Organize PDF at /organize-pdf (with new localized slugs /id/atur-pdf and /fr/organiser-pdf, while keeping /vi/sap-xep-trang-pdf, /de/pdf-seiten-sortieren, /pt-br/organizar-pdf, and /es/organizar-pdf), keeping single-hop 301 redirects from retired URLs and legacy browser storage compatibility.',
          'Added new animated SVG illustrations for all web PDF tools.',
          'Updated Open Graph (og:image) social sharing previews across all 10 languages to include each tool illustration.',
          'Added dedicated optimize PDF documentation on /compress-pdf and secure PDF / PDF security sections on /protect-pdf across all 10 languages.',
        ],
        link: {
          prefix: 'Open the updated ',
          key: 'organize',
          text: 'Organize PDF workspace on robindocs.com',
          suffix: ' directly in your browser.',
        },
      },
      {
        id: 'web-2026-12-06-dot6',
        platform: 'Web (robindocs.com)',
        version: '65-tool suite & mobile UX overhaul',
        date: '2026-12-06',
        status: 'Production · Live',
        items: [
          'Shipped 3 new browser-local tools across 10 languages (65 total tools: 58 browser/AI + 7 RAM-only Office converters, plus 1 converter hub expanded to 33 converters [20 to-PDF, 13 from-PDF] = 66 live web pages): scan-to-pdf (camera requested strictly on click, never on mount, stopping on close/tab hide, with local photo upload fallback up to 50 pages / 100 MB, 4-corner perspective warp, and filters), pdf-inspector (read-only 6-tab inspection across Overview, Pages, Fonts, Colors, Structure, and Size breakdown with 500-page and 8,000-object caps plus JSON and formula-safe UTF-8 BOM CSV export), and pdf-to-pdfa (PDF/A-2b default ISO 19005-2 and PDF/A-3b ISO 19005-3; PDF/A-1b not enabled).',
          'Enforced a strict no-false-label guarantee in pdf-to-pdfa blocking download whenever conforms !== true; verified via veraPDF 1.30.4 on 2026-12-06 across 533 sample files at 97.0% conformance and 0 false labels (noting >50 MB phone RAM and digital signature invalidation caveats).',
          'Added 11 merged modes across 7 host tools with ?mode= deep links: Reverse page order (?mode=reverse) & Duplicate page (organize-pdf); Change password & Restrict permissions (?mode=permissions, protect-pdf); Split odd (?mode=odd) & Split even (?mode=even, split-pdf); GIF & BMP to PDF (jpg-to-pdf); Annotate PDF & Insert today\'s date (?mode=date, edit-pdf); Presentation mode (?mode=present, pdf-reader); and 300 DPI PNG PDF screenshot (?mode=screenshot, pdf-to-png).',
          'Overhauled workspace navigation with a 7-group desktop rail (3-column Convert flyout and 5-column filterable All tools mega-flyout), a 5-tab mobile bar, 58 mobile and accessibility UX fixes, and an updated 10-locale privacy policy clarifying click-gated browser camera use while Android and iOS remain zero-camera-permission.',
        ],
      },
      {
        id: 'web-2026-12-06',
        platform: 'Web (robindocs.com)',
        version: '62-tool suite across 10 locales',
        date: '2026-12-06',
        status: 'Production · Live',
        items: [
          'Shipped 18 new live tools across 10 languages (62 total tools: 55 browser/AI + 7 RAM-only Office converters, plus 1 converter hub = 63 live web pages): 16 browser/AI tools (pdf-to-ppt, epub-to-pdf, pdf-to-epub, csv-to-pdf, html-to-pdf, zip-to-pdf, pdf-to-tiff, pdf-to-webp, pdf-booklet, add-margins-pdf, bates-numbering-pdf, pdf-metadata-editor, pdf-word-counter, heic-to-pdf, translate-pdf, ai-pdf-summarizer) and 2 RAM-only server Office converters (ods-to-pdf, odp-to-pdf).',
          'Expanded the pdf-converter hub to 31 format converters (19 to-PDF and 12 from-PDF) while keeping initial page bundle size unchanged via lazy tool chunks.',
          'Added 3-tier local HEIC decoding in heic-to-pdf (Safari native createImageBitmap, ISOBMFF parser + WebCodecs VideoDecoder with Display P3-to-sRGB conversion, and lazy vendored hpvcd v0.3.6 WASM fallback) and desktop Chrome 138+ on-device AI for translate-pdf and ai-pdf-summarizer via Translator, LanguageDetector, and Summarizer.',
        ],
      },
      {
        id: 'android-1-0-3',
        platform: 'Android',
        version: '1.0.3 (build 7)',
        date: '2026-12-05',
        status: 'Production · Google Play',
        items: [
          'Resolved real document provider and folder locations in the file Details panel, displaying a separate Shared from <app> source row when the originating app does not expose a folder path.',
          'Restricted intent referrer tracking strictly to VIEW, EDIT, and SEND actions that carry a file URI, and filtered out app stores, launchers, and file managers so prior referrers never stick to later opens.',
        ],
      },
      {
        id: 'ios-1-0-0-tf',
        platform: 'iOS (Coming Soon)',
        version: '1.0.0 internal TestFlight (builds 1–5)',
        date: '2026-12-05',
        status: 'Internal TestFlight · Not yet on App Store',
        items: [
          'Build 5 replaced modal sheet reader pushes with an explicit NavigationStack route path and added a timeout/retry fallback guard to prevent blank reader transitions.',
          'Build 4 integrated opt-in crash and app hang reporting and verified automated App Store screenshot capture across 10 languages including CJK signatures.',
          'Earlier internal builds bundled pdfcore.xcframework, Apple PencilKit markup, on-demand Vietnamese OCR packs, and Apple silicon Mac Catalyst support. Public App Store release is coming soon.',
        ],
      },
      {
        id: 'web-2026-12-05',
        platform: 'Web (robindocs.com)',
        version: '44-tool suite across 10 locales',
        date: '2026-12-05',
        status: 'Production · Live',
        items: [
          'Shipped 18 additional browser tools and converter routes (totaling 44 tools: 39 browser WASM + 5 RAM-only Office converters + 1 PDF converter hub = 45 live pages) with localized slugs in 10 languages.',
          'Added unified browser workspace shell, interactive file drop cards distinguishing local vs. server execution, lazy ⌘K / / quick tool search palette, CJK glyph rendering updates in pdfcore WASM, and EEA/UK/CH consent-gated analytics, and opened robindocs.com to search engine indexing.',
        ],
      },
      {
        id: 'android-1-0-2',
        platform: 'Android',
        version: '1.0.2 (build 6)',
        date: '2026-12-05',
        status: 'Production · Google Play',
        items: [
          'Added on-demand CJK form font download and per-glyph missing character warnings when writing Japanese, Korean, or Chinese text into PDF form fields.',
          'Added safe-save exit confirmation before overwriting originals, file Details view, in-app update checks, and Android-only Office-to-PDF server tier checks (25 MB anonymous or 100 MB signed-in / rewarded ticket in the Android app; web tools require no account and process Office files up to 25 MB on the server or PDFs up to 100 MB in the browser).',
          'Added opt-in crash and ANR reporting behind the initial privacy consent switches.',
        ],
      },
      {
        id: 'android-1-0-0',
        platform: 'Android',
        version: '1.0.0 (build 2)',
        date: '2026-12-04',
        status: 'Initial Production Release · Google Play',
        items: [
          'Initial Google Play release of com.xlab.robindocs for Android 7.0+ (API 24, arm64-v8a) shipping 16 offline pdfcore tools: read, edit/annotate, sign, fill forms, merge, split, extract, reorder, rotate, delete, compress, JPG/PNG to PDF, OCR, redact, and AES-256 protect.',
          'Shipped full localization across 10 languages, zero storage/camera permission architecture using system pickers, and optional XLAB account sign-in for Android purchases (web tools require no account).',
        ],
      },
    ],
  },

  licenses: {
    // 48 chars (limit <= 60)
    title: 'Robindocs Open-Source Licenses: Permissive Stack',
    // 144 chars (limit 110-158)
    description: 'Permissive open-source software policy and component licenses for Robindocs: PDFium, qpdf, fynepdf-pdfa, hpvcd, DOMPurify, OFL fonts, and web.',
    h1: 'Open-source licenses and dependencies',
    lead: 'Robindocs ships exclusively permissive open-source software under BSD, MIT, Apache-2.0, zlib, Unicode, and SIL Open Font License 1.1 terms. No GPL, LGPL, or AGPL libraries are linked into pdfcore, the mobile apps, or the production web bundle.',
    policyHeading: 'Permissive-only shipping policy',
    policyText: 'Every third-party dependency bundled in pdfcore, Android, iOS, or web builds is pinned by commit hash and checksum and restricted to permissive licenses. Offline benchmarking tools (such as Ghostscript) are excluded from shipped binaries. Legal operator information is published on the ',
    policyLinkKey: 'about',
    policyLinkText: 'XLAB company and legal operator details',
    policyTail: ' page.',
    tableHeaders: ['Component', 'License', 'Role in Robindocs'],
    groups: [
      {
        id: 'engine-core',
        h2: 'pdfcore engine and native libraries',
        intro: 'Core C++20 rendering, editing, compression, and text-shaping components compiled into native mobile libraries and WebAssembly.',
        rows: [
          ['PDFium', 'BSD-3-Clause', 'PDF parsing, tiled rendering, annotations, forms, and text extraction'],
          ['qpdf (v12.4.2)', 'Apache-2.0', 'PDF linearization, AES-128/AES-256 encryption, and compact encrypted saves'],
          ['HarfBuzz (14.5.0)', 'MIT (Old MIT)', 'Complex script and Vietnamese/CJK text shaping'],
          ['FreeType', 'FreeType Project License (FTL)', 'Glyph rasterization and font metric inspection (used under FTL, not GPLv2)'],
          ['libjpeg-turbo', 'IJG / BSD-3-Clause / zlib', 'JPEG decoding and recompression inside PDFium'],
          ['OpenJPEG', 'BSD-2-Clause', 'JPEG 2000 image decoding'],
          ['lcms2, simdutf', 'MIT', 'ICC color profile management and fast UTF-8/UTF-16 transcoding'],
          ['libpng, zlib', 'libpng / zlib License', 'PNG decoding and DEFLATE stream compression'],
          ['Abseil, Highway', 'Apache-2.0', 'C++ standard utilities and portable SIMD kernels'],
          ['ICU', 'Unicode License', 'Unicode normalization and bidirectional text handling'],
          ['AGG 2.3', 'AGG Permissive License', 'Anti-aliased 2D vector path rasterization'],
          ['fast_float, dragonbox', 'MIT / Apache-2.0 (LLVM exception)', 'Fast decimal-to-float parsing and formatting'],
          ['jbig2enc (0.32)', 'Apache-2.0', 'Generic region MQ arithmetic coder (src/jbig2arith.cc only; Leptonica excluded)'],
          ['Zopfli (1.0.3)', 'Apache-2.0', 'High-ratio DEFLATE compression when caller enables strong zlib mode'],
          ['mozilla/pdf.js tables (v5.4.149)', 'Apache-2.0', 'Adobe Core14 standard font glyph width and encoding metric tables'],
          ['fynepdf-pdfa (commit e6e5976)', 'MIT / Apache-2.0', 'In-place PDF/A-2b and PDF/A-3b conversion compiled into pdfcore WASM, with Apache-2.0 glyph/encoding tables and programmatic MIT sRGB ICC profile, reusing qpdf, PDFium, lcms2, and OpenJPEG'],
        ],
      },
      {
        id: 'fonts-icons',
        h2: 'Bundled fonts and iconography',
        intro: 'Typography and vector icons self-hosted with the web app, documentation site, and engine font packs.',
        rows: [
          ['Be Vietnam Pro', 'SIL OFL 1.1', 'Primary UI and body typeface with full Vietnamese diacritic coverage'],
          ['Bricolage Grotesque', 'SIL OFL 1.1', 'Display headline typeface used across web titles and Open Graph graphics'],
          ['Noto Sans, Noto Serif, Noto Sans Devanagari', 'SIL OFL 1.1', 'Engine fallback font pack for PDF form writing, annotations, and lazy PDF/A substitution (Noto Sans, Noto Serif)'],
          ['Noto Sans JP, Noto Sans KR, Noto Sans SC', 'SIL OFL 1.1', 'Subsetted CJK fonts for Japanese, Korean, and Simplified Chinese Open Graph cards'],
          ['Liberation Sans, Serif, Mono (v2.1.5)', 'SIL OFL 1.1', 'Metric-compatible standard font family (2.x series only)'],
          ['Arimo, Tinos, Cousine, Carlito, Caladea', 'SIL OFL 1.1', 'Lazy 37-asset PDF/A substitute font pack (0 KB downloaded when PDF fonts are already embedded; DejaVu is excluded)'],
          ['DroidSansFallbackFull.ttf', 'Apache-2.0', 'Lazy PDF/A CJK and wide-script fallback font in the 37-asset substitute pack'],
          ['Adobe CMap Resources (Uni*-UCS2-[HV])', 'BSD-3-Clause', 'Lazy PDF/A CJK Unicode-to-CID CMap tables in the 37-asset substitute pack'],
          ['Material Symbols Rounded', 'Apache-2.0', '20 px and 24 px UI iconography on Android and web'],
        ],
      },
      {
        id: 'web-packages',
        h2: 'Web application packages',
        intro: 'Permissive JavaScript, TypeScript, and WebAssembly packages shipped in the robindocs.com frontend and browser worker bundle.',
        rows: [
          ['Astro & @astrojs/react', 'MIT', 'Static site build and React island hydration'],
          ['React & React DOM', 'MIT', 'Interactive browser PDF workspace and tool controls'],
          ['fflate', 'MIT', 'Fast in-browser ZIP archiving and OOXML/EPUB packing/unpacking for Split PDF, image exports, EPUB, ZIP, PPTX, and Bates ZIP packages'],
          ['DOMPurify (v3.5.1)', 'Apache-2.0', 'Dual-licensed Apache-2.0 OR MPL-2.0 (adopted under Apache-2.0); sanitizes untrusted HTML and EPUB XHTML before layout in HTML-to-PDF and EPUB-to-PDF'],
          ['jsPDF & svg2pdf.js', 'MIT', 'Client-side SVG and canvas-to-PDF conversion utilities'],
          ['marked', 'MIT', 'Markdown parsing and rendering for Markdown-to-PDF and AI PDF summary output'],
          ['diff', 'BSD-3-Clause', 'Line and text comparison for Compare PDF'],
          ['UTIF2', 'MIT', 'Multi-page TIFF decoding and encoding for TIFF-to-PDF and PDF-to-TIFF'],
          ['onnxruntime-web', 'MIT', 'Client-side WebAssembly neural OCR inference runtime'],
          ['hpvcd (v0.3.6, vendored fork)', 'BSD-3-Clause OR Apache-2.0', 'Copyright Radzivon Bartoshyk (https://github.com/awxkee/hpvcd, tag 0.3.6, 37b56dc); vendored with a 4-line wasm32 single-threaded ThreadPool::new guard and compiled via wasm-bindgen (MIT OR Apache-2.0) to avoid LGPL libheif; loaded lazily only when native HEIC and WebCodecs HEVC are unavailable'],
        ],
      },
    ],
  },

  faq: {
    // 51 chars (limit <= 60)
    title: 'Robindocs Developer FAQ: Offline, Limits & Security',
    // 144 chars (limit 110-158)
    description: 'Technical answers on Robindocs offline tools, browser storage, PDF/A validation, file limits, signatures, camera boundaries, and permissions.',
    h1: 'Developer and IT frequently asked questions',
    lead: 'Answers for engineers, security reviewers, and IT administrators evaluating how Robindocs handles local files, browser memory, Office server isolation, digital signatures, and mobile app permissions.',
    morePrefix: 'End-user workflow questions are covered in the ',
    moreLinkFaqKey: 'faq',
    moreLinkFaqText: 'end-user questions on robindocs.com',
    moreMid: ' and the ',
    moreLinkGuideKey: 'guide',
    moreLinkGuideText: 'task-by-task tool walkthroughs on the guide site',
    moreSuffix: '.',
    items: [
      {
        id: 'offline-behavior',
        q: 'Which Robindocs tools work offline?',
        a: 'In the Android app, 58 of the 65 tools run on the phone, including Latin OCR. The Vietnamese OCR pack, extra fonts, translation languages and the summary model need internet for their first download. On the web, all 58 browser tools execute locally after the page loads: pdfcore WebAssembly runs locally (PDF to PDF/A downloads 0 KB of extra fonts when fonts are already embedded, lazily fetching only required items from the 37-asset substitute pack otherwise), HEIC-to-PDF decodes locally across 3 tiers (Safari native createImageBitmap, ISOBMFF + WebCodecs VideoDecoder, or lazy vendored hpvcd WASM), and Translate PDF / AI PDF Summarizer use desktop Chrome 138+ built-in on-device AI once the user clicks to download model weights (falling back to local pdf-to-text or ocr-pdf otherwise). The 7 Office-to-PDF tools require an internet connection to reach the conversion server.',
      },
      {
        id: 'where-files-go',
        q: 'Where do user files go during processing?',
        a: 'For the 58 browser tools and the 58 on-device Android tools, PDF bytes, camera scan frames, and extracted text never leave the user device. When a user selects a file on a web tool landing page, it is stored temporarily in local browser storage only until the editor workspace opens it, then immediately deleted from storage; Scan to PDF keeps camera frames in local tab memory, Chrome 138+ Translate and Summarize AI APIs run strictly on-device with zero external text upload, and HEIC-to-PDF decodes locally in-tab across all 3 tiers. For the 7 Office converters (Word, Excel, PowerPoint, ODT, RTF, ODS, and ODP to PDF), uploads travel over HTTPS to our server in Vietnam, stay strictly in RAM with zero disk writes, run in an isolated container with no internet access, and are deleted as soon as the request completes or fails.',
      },
      {
        id: 'formats-and-limits',
        q: 'What are the supported formats and file size limits?',
        a: 'Browser WASM tools accept PDFs, ebooks, markup, archives, and images (including GIF and BMP in jpg-to-pdf) up to 100 MB per file (Merge PDF, image-to-PDF, and Scan to PDF photo upload fallback accept up to 50 files/pages and 100 MB total). PDF Inspector caps read-only analysis at 500 pages and 8,000 objects with JSON and formula-safe UTF-8 BOM CSV export; PDF to PDF/A carries a >50 MB phone RAM caveat. The Office conversion server accepts .docx, .xlsx, .pptx, .odt, .rtf, .ods, and .odp files up to 25 MB, 300 pages, and 60 seconds for anonymous requests, or up to 100 MB, 1,000 pages, and 120 seconds when signed in with an XLAB account or using a rewarded ticket on Android. Macro-enabled files, password-protected Office files, and legacy .doc, .xls, or .ppt formats are refused.',
      },
      {
        id: 'incremental-save-signatures',
        q: 'How does Robindocs handle existing digital signatures?',
        a: 'In the Android and iOS native apps, saving edits uses pdfcore incremental append mode, which writes modifications after the original EOF marker. This keeps earlier cryptographic signatures verifiable in standard PDF validators while clearly indicating that the file was modified after signing. In the standalone web tools and full-rewrite actions (such as Merge, Split, Compress, Redact, or PDF/A archival conversion), writing a fresh PDF invalidates prior signatures.',
      },
      {
        id: 'pdfa-wasm-validation',
        q: 'How does PDF to PDF/A work in pdfcore WASM and avoid false conformance labels?',
        a: 'pdfcore WASM embeds fynepdf-pdfa (MIT, commit e6e5976) to convert files in-browser to PDF/A-2b (ISO 19005-2, default) or PDF/A-3b (ISO 19005-3); PDF/A-1b is not enabled. It downloads 0 KB of extra fonts when PDF fonts are already embedded and lazily fetches only needed assets from a 37-asset substitute pack (Arimo, Tinos, Cousine, Carlito, Caladea, Noto Sans, Noto Serif under SIL OFL 1.1; DroidSansFallbackFull under Apache-2.0; Adobe CMap Resources under BSD-3-Clause; DejaVu is excluded). Export is strictly blocked whenever conforms !== true so non-conforming files never receive a false PDF/A label; veraPDF 1.30.4 testing on 2026-12-06 across 533 sample files showed 97.0% conformance and 0 false labels.',
      },
      {
        id: 'android-permissions',
        q: 'Which permissions do the Android and iOS apps request?',
        a: 'The Android app asks for the camera permission only when you open the camera in Scan to PDF. Photos stay on the phone. The iOS app has no camera scan and requests no camera permission. Both apps open files through system file pickers (Storage Access Framework on Android), Share intents, and the system photo picker when inserting signature or page images. The mobile apps never ask for broad external storage, microphone, location, contacts, or advertising ID permissions. On the web, Scan to PDF asks for the camera when you click Open camera and stops the stream when you close the camera or hide the tab.',
      },
      {
        id: 'why-five-server-tools',
        q: 'Why do 7 Office tools use a server while PDF to Word runs locally?',
        a: 'Parsing PDF layout blocks into Word (.docx) is handled directly inside pdfcore without external dependencies. Converting complex Word, Excel, PowerPoint, ODT, RTF, ODS, and ODP layouts into faithful PDFs requires a full office layout engine (LibreOffice inside Gotenberg), which would force multi-hundred-megabyte browser downloads on mobile networks. Running it on an isolated RAM-only server keeps the web client fast while preserving zero disk persistence.',
      },
      {
        id: 'bot-integrity-checks',
        q: 'How does the conversion server verify requests against automated abuse?',
        a: 'Before uploading an Office document, web clients complete a Cloudflare Turnstile check, Android clients present a Firebase App Check token backed by Google Play Integrity, and iOS clients use Apple App Attest or DeviceCheck. Verified clients receive a short-lived 15-minute session token, and server rate limits run purely in memory without writing IP addresses or file names to operational logs.',
      },
    ],
  },
};
