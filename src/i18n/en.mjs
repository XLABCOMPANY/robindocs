/**
 * @file Master English dictionary for Robindocs developer documentation (xlabcompany.github.io/robindocs/).
 * 💡 WHY: Single source of truth for all 5 pages, navigation, schema labels, SVG diagram labels,
 *    and canonical robindocs.com links. Translation workers copy this schema into `<lang>.mjs`
 *    and replace `robindocsUrls` using `robindocs-guide/scripts/ref/<lang>.json` (no trailing
 *    slashes on robindocs.com tool or locale paths).
 */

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
    lastUpdatedDate: '2026-12-05',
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
    guide: 'https://robindocs.pages.dev/',
  },

  common: {
    playCtaHome: 'Get Android app on Google Play',
    playCtaChangelog: 'Install Android 1.0.3 on Google Play',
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
    description: 'Technical overview of Robindocs: 44 web PDF tools on pdfcore WebAssembly, 16 offline Android tools, architecture, releases, and licenses.',
    h1: 'Robindocs developer documentation',
    // Answer-first L0 immediately under H1 (~65 words, E-A-V structured, zero links/widgets interrupting first 400 chars)
    lead: 'Robindocs is a PDF viewer, editor, and converter developed by XLAB on pdfcore, an in-house C++20 engine built over PDFium and qpdf. The production web platform runs 44 live PDF tools plus 1 format conversion hub across 10 languages, while the Android app ships 16 offline tools on Google Play and an iOS release is in preparation.',
    actions: {
      architecture: 'System architecture',
      changelog: 'Release changelog',
    },
    metricsAriaLabel: 'Technical specifications',
    metrics: [
      { value: '44 + 1', label: 'Live web tools + converter hub', detail: '39 run in browser WASM, 5 Office converters run in server RAM' },
      { value: '16', label: 'Offline Android tools', detail: 'Android 7.0+ (arm64-v8a), version 1.0.3 (build 7)' },
      { value: '10', label: 'Supported languages', detail: 'en, vi, id, pt-br, es, de, fr, ja, ko, zh-cn' },
      { value: '0 GPL', label: 'Permissive-only stack', detail: 'BSD, MIT, Apache-2.0, zlib, and SIL OFL 1.1 only' },
    ],
    latestRelease: {
      heading: 'Latest mobile release',
      version: 'Android 1.0.3 (build 7)',
      date: '2026-12-05',
      summary: 'Resolves real document provider paths in file details and stops Play Store or launcher intent referrers from persisting across file opens.',
      bullets: [
        'Shows resolved folder paths or a separate shared-source label when opening PDFs from chat and mail apps.',
        'Restricts intent referrer capture strictly to VIEW, EDIT, and SEND actions carrying a file URI.',
        'Follows Android 1.0.2 (build 6) with on-demand CJK form fonts, missing-glyph warnings, and safe-save prompts.',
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
          stack: 'Astro, React 19, pdfcore WebAssembly',
          execution: '39 tools run locally in browser memory (up to 100 MB); 5 Office tools convert in server RAM',
          status: 'Live (45 pages across 10 languages)',
        },
        {
          surface: 'Android (com.xlab.robindocs)',
          stack: 'Kotlin, Jetpack Compose, Material 3, JNI pdfcore',
          execution: '16 released tools run offline on-device; zero storage or camera permissions',
          status: 'Live on Google Play (1.0.3, build 7)',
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
          summary: 'Verified version history covering Android 1.0.0 to 1.0.3, web launches on robindocs.com, and iOS TestFlight internal milestones.',
          href: 'changelog/',
          cta: 'View changelog',
        },
        {
          key: 'licenses',
          title: 'Open-source licenses',
          summary: 'Complete permissive component inventory across pdfcore (PDFium, qpdf, HarfBuzz, Zopfli), web packages, OFL fonts, and Material Symbols.',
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
    description: 'Explore how Robindocs runs 39 browser and 16 Android PDF tools locally via pdfcore, while 5 Office converters run in isolated server RAM.',
    h1: 'Robindocs system architecture',
    lead: 'Robindocs splits document execution into two deterministic paths based on format requirements. All 39 browser PDF tools and all 16 released Android app tools run locally inside pdfcore with zero document upload, whereas 5 Office-to-PDF converters stream files through isolated server RAM and delete them on completion.',
    diagram: {
      heading: 'Document processing flow',
      caption: 'Figure 1: Local pdfcore execution path versus isolated RAM-only Office conversion pipeline.',
      ariaLabel: 'Architectural flow diagram showing local pdfcore processing in browser or Android alongside the isolated Go and Gotenberg Office-to-PDF RAM pipeline',
      localTitle: 'Path A · On-Device & Browser (39 Web + 16 Android)',
      localSub: 'Zero file upload · Runs offline after load',
      localStep1: '1. File input',
      localStep1Detail: 'System picker / Browser drop (<= 100 MB)',
      localStep2: '2. pdfcore engine',
      localStep2Detail: 'C++20 / WASM · PDFium + qpdf',
      localStep3: '3. Local output',
      localStep3Detail: 'Incremental save (apps) or full PDF copy (web)',
      serverTitle: 'Path B · Office Conversion (5 Server Tools)',
      serverSub: 'DOCX, XLSX, PPTX, ODT, RTF to PDF only',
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
          'On the web, 39 tools accept files up to 100 MB per document (up to 50 files and 100 MB combined for Merge PDF and image-to-PDF), bounded only by tab memory.',
          'In the Android app, all 16 released tools work offline; only the optional Vietnamese OCR pack and extra CJK form fonts download on first use.',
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
          ['Full PDF rewrite', 'Web editor Download, merge, split, compress, redact', 'Serializes a clean, linearized or recompressed PDF stream', 'Prior signatures are invalidated because byte ranges and object trees change'],
        ],
      },
      {
        id: 'browser-storage',
        h2: 'Browser storage lifecycle and client state',
        l0: 'Browser tools avoid remote staging by keeping selected files in local browser storage only during handoff between a landing tool page and the web workspace. Once the workspace opens the document into memory, the temporary handoff record is deleted immediately.',
        bullets: [
          'Theme selection, UI language choice, and EEA/UK/Switzerland analytics consent state persist locally in browser storage.',
          'Crash recovery copies on Android stay in private app storage and are excluded from cloud device backups.',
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
        l0: 'Five Office-to-PDF tools (Word, Excel, PowerPoint, ODT, and RTF to PDF) send documents over HTTPS to an isolated Go conversion service in Vietnam because shipping a full LibreOffice runtime in browser WebAssembly is impractical for mobile bandwidth.',
        steps: [
          'Attestation before upload: web clients pass a Cloudflare Turnstile check; Android uses Firebase App Check with Google Play Integrity; iOS uses Apple App Attest or DeviceCheck. Valid checks issue a 15-minute session token.',
          'Upload validation in memory: the Go API checks content signatures, strips the original filename except for the extension (for example .docx), and rejects macro-enabled files, password-protected Office files, and legacy .doc, .xls, or .ppt binaries.',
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
    description: 'Versioned release history for Robindocs across Android 1.0.0 to 1.0.3, 44 web tools on robindocs.com, and internal iOS TestFlight builds.',
    h1: 'Robindocs release changelog',
    lead: 'This changelog records verified production Android releases on Google Play, web platform milestones on robindocs.com, and internal iOS TestFlight builds. All dates follow GMT+7 and reflect actual repository release tags and commits.',
    introLinkPrefix: 'Install details and supported Android device requirements are maintained on the ',
    introLinkKey: 'download',
    introLinkText: 'Google Play release details on robindocs.com',
    introLinkSuffix: '.',
    releases: [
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
          'Added unified browser workspace shell, interactive file drop cards distinguishing local vs. server execution, CJK glyph rendering updates in pdfcore WASM, and EEA/UK/CH consent-gated analytics.',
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
    // 139 chars (limit 110-158)
    description: 'Permissive open-source software policy and component licenses for Robindocs: PDFium, qpdf, OFL fonts, Material Symbols, and web packages.',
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
        ],
      },
      {
        id: 'fonts-icons',
        h2: 'Bundled fonts and iconography',
        intro: 'Typography and vector icons self-hosted with the web app, documentation site, and engine font packs.',
        rows: [
          ['Be Vietnam Pro', 'SIL OFL 1.1', 'Primary UI and body typeface with full Vietnamese diacritic coverage'],
          ['Bricolage Grotesque', 'SIL OFL 1.1', 'Display headline typeface used across web titles and Open Graph graphics'],
          ['Noto Sans, Noto Serif, Noto Sans Devanagari', 'SIL OFL 1.1', 'Engine fallback font pack for PDF form writing and annotations'],
          ['Liberation Sans, Serif, Mono (v2.1.5)', 'SIL OFL 1.1', 'Metric-compatible standard font family (2.x series only)'],
          ['Material Symbols Rounded', 'Apache-2.0', '20 px and 24 px UI iconography on Android and web'],
        ],
      },
      {
        id: 'web-packages',
        h2: 'Web application packages',
        intro: 'Permissive JavaScript and TypeScript packages shipped in the robindocs.com frontend and browser worker bundle.',
        rows: [
          ['Astro & @astrojs/react', 'MIT', 'Static site build and React island hydration'],
          ['React & React DOM', 'MIT', 'Interactive browser PDF workspace and tool controls'],
          ['fflate', 'MIT', 'Fast in-browser ZIP archiving for Split PDF and image exports'],
          ['jsPDF & svg2pdf.js', 'MIT', 'Client-side SVG and canvas-to-PDF conversion utilities'],
          ['marked', 'MIT', 'Markdown parsing for Markdown-to-PDF conversion'],
          ['diff', 'BSD-3-Clause', 'Line and text comparison for Compare PDF'],
          ['UTIF2', 'MIT', 'Multi-page TIFF decoding for TIFF-to-PDF'],
          ['onnxruntime-web', 'MIT', 'Client-side WebAssembly neural OCR inference runtime'],
        ],
      },
    ],
  },

  faq: {
    // 51 chars (limit <= 60)
    title: 'Robindocs Developer FAQ: Offline, Limits & Security',
    // 142 chars (limit 110-158)
    description: 'Technical answers on Robindocs offline tools, browser storage, file limits, incremental PDF signatures, Android permissions, and verification.',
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
        a: 'All 16 tools in the released Android app run completely offline using the native pdfcore C++ engine, including built-in Latin OCR. Only the optional Vietnamese OCR pack and extra CJK form fonts download once on first use. On the web, all 39 browser tools execute locally in WebAssembly after the page loads, while the 5 Office-to-PDF tools require an internet connection to reach the conversion server.',
      },
      {
        id: 'where-files-go',
        q: 'Where do user files go during processing?',
        a: 'For the 39 browser tools and all 16 Android app tools, PDF bytes never leave the user device. When a user selects a file on a web tool landing page, it is stored temporarily in local browser storage only until the editor workspace opens it, then immediately deleted from storage. For the 5 Office converters (Word, Excel, PowerPoint, ODT, and RTF to PDF), uploads travel over HTTPS to our server in Vietnam, stay strictly in RAM with zero disk writes, run in an isolated container with no internet access, and are deleted as soon as the request completes or fails.',
      },
      {
        id: 'formats-and-limits',
        q: 'What are the supported formats and file size limits?',
        a: 'Browser WASM tools accept PDFs and images up to 100 MB per file (Merge PDF and JPG/PNG to PDF accept up to 50 files and 100 MB total). The Office conversion server accepts .docx, .xlsx, .pptx, .odt, and .rtf files up to 25 MB, 300 pages, and 60 seconds for anonymous requests, or up to 100 MB, 1,000 pages, and 120 seconds when signed in with an XLAB account or using a rewarded ticket on Android. Macro-enabled files, password-protected Office files, and legacy .doc, .xls, or .ppt formats are refused.',
      },
      {
        id: 'incremental-save-signatures',
        q: 'How does Robindocs handle existing digital signatures?',
        a: 'In the Android and iOS native apps, saving edits uses pdfcore incremental append mode, which writes modifications after the original EOF marker. This keeps earlier cryptographic signatures verifiable in standard PDF validators while clearly indicating that the file was modified after signing. In the standalone web tools and full-rewrite actions (such as Merge, Split, Compress, or Redact), writing a fresh PDF invalidates prior signatures.',
      },
      {
        id: 'android-permissions',
        q: 'Why does the Android app request zero storage or camera permissions?',
        a: 'Robindocs for Android relies exclusively on the Android system file picker (Storage Access Framework), Android Share Sheet intents, and the Android photo picker when inserting signature or page images. The app never asks for broad external storage access, camera, microphone, location, contacts, or advertising ID permissions.',
      },
      {
        id: 'why-five-server-tools',
        q: 'Why do 5 Office tools use a server while PDF to Word runs locally?',
        a: 'Parsing PDF layout blocks into Word (.docx) is handled directly inside pdfcore without external dependencies. Converting complex Word, Excel, PowerPoint, ODT, and RTF layouts into faithful PDFs requires a full office layout engine (LibreOffice inside Gotenberg), which would force multi-hundred-megabyte browser downloads on mobile networks. Running it on an isolated RAM-only server keeps the web client fast while preserving zero disk persistence.',
      },
      {
        id: 'bot-integrity-checks',
        q: 'How does the conversion server verify requests against automated abuse?',
        a: 'Before uploading an Office document, web clients complete a Cloudflare Turnstile check, Android clients present a Firebase App Check token backed by Google Play Integrity, and iOS clients use Apple App Attest or DeviceCheck. Verified clients receive a short-lived 15-minute session token, and server rate limits run purely in memory without writing IP addresses or file names to operational logs.',
      },
    ],
  },
};
