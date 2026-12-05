/**
 * @file Indonesian dictionary for Robindocs developer documentation (xlabcompany.github.io/robindocs/id/).
 * 💡 WHY: Mirrors `en.mjs` schema with natural Indonesian technical prose, canonical `robindocs.com/id`
 *    URLs from `robindocs-guide/scripts/ref/id.json` (no trailing slashes), and 100% unique anchor texts.
 */

export default {
  meta: {
    code: 'id',
    htmlLang: 'id',
    ogLocale: 'id_ID',
    brandName: 'Robindocs',
    brandTag: 'Dokumentasi Pengembang',
    siteName: 'Dokumentasi Pengembang Robindocs',
    skipToContent: 'Langsung ke konten utama',
    themeToggleLabel: 'Ubah tema warna',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    langLabel: 'Bahasa',
    breadcrumbLabel: 'Navigasi',
    onThisPage: 'Di halaman ini',
    lastUpdatedLabel: 'Diperbarui',
    lastUpdatedDate: '2026-12-05',
  },

  nav: {
    ariaLabel: 'Navigasi utama',
    home: 'Ringkasan',
    architecture: 'Arsitektur',
    changelog: 'Catatan rilis',
    licenses: 'Lisensi',
    faq: 'FAQ Teknis',
    github: 'GitHub',
  },

  footer: {
    ariaLabel: 'Navigasi footer',
    note: '© 2026 XLAB Technology and Solutions Company Limited. Dokumentasi teknis publik untuk Robindocs.',
    links: {
      architecture: 'Arsitektur',
      changelog: 'Catatan rilis',
      licenses: 'Lisensi',
      faq: 'FAQ Teknis',
      github: 'Repositori GitHub',
      xlab: 'XLAB CO.,LTD',
    },
  },

  /**
   * Canonical external URLs for Indonesian (`id`) from `scripts/ref/id.json`.
   */
  robindocsUrls: {
    home: 'https://robindocs.com/id',
    security: 'https://robindocs.com/id/keamanan',
    download: 'https://robindocs.com/id/unduh-aplikasi',
    converter: 'https://robindocs.com/id/pdf-converter',
    privacy: 'https://robindocs.com/id/kebijakan-privasi',
    faq: 'https://robindocs.com/id/faq',
    about: 'https://robindocs.com/id/tentang',
    guide: 'https://robindocs.pages.dev/id/',
  },

  common: {
    playCtaHome: 'Unduh app Android di Google Play',
    playCtaChangelog: 'Pasang Android 1.0.3 di Google Play',
    allChangesLink: 'Riwayat rilis lengkap',
    readMoreArchitecture: 'Baca arsitektur pdfcore dan server',
    readMoreLicenses: 'Periksa daftar pustaka permisif',
    readMoreFaq: 'Lihat tanya jawab teknis',
    notFoundTitle: 'Halaman Tidak Ditemukan | Dokumentasi Robindocs',
    notFoundDesc: 'Halaman dokumentasi yang diminta tidak ditemukan di situs pengembang Robindocs. Kembali ke ringkasan, arsitektur, atau catatan rilis.',
    notFoundH1: 'Halaman tidak ditemukan',
    notFoundBody: 'Jalur ini tidak ada di dokumentasi pengembang Robindocs.',
    notFoundBackHome: 'Ringkasan pengembang',
    notFoundBackArch: 'Arsitektur sistem',
  },

  home: {
    // 55 chars (<= 60)
    title: 'Dokumentasi Pengembang Robindocs: Arsitektur & Rilis',
    // 144 chars (110-158)
    description: 'Ringkasan teknis Robindocs: 44 alat PDF web via pdfcore WebAssembly, 16 alat Android luring, arsitektur, riwayat rilis, dan lisensi sumber terbuka.',
    h1: 'Dokumentasi pengembang Robindocs',
    lead: 'Robindocs adalah pembaca, editor, dan konverter PDF buatan XLAB yang berjalan di atas pdfcore, mesin C++20 internal berbasis PDFium dan qpdf. Platform webnya menjalankan 44 alat PDF aktif ditambah 1 pusat konversi format dalam 10 bahasa, sedangkan aplikasi Android menyediakan 16 alat luring di Google Play dan versi iOS sedang disiapkan.',
    actions: {
      architecture: 'Arsitektur sistem',
      changelog: 'Catatan rilis',
    },
    metricsAriaLabel: 'Spesifikasi teknis',
    metrics: [
      { value: '44 + 1', label: 'Alat web aktif + pusat konversi', detail: '39 berjalan di WASM browser, 5 konverter Office berjalan di RAM server' },
      { value: '16', label: 'Alat Android luring', detail: 'Android 7.0+ (arm64-v8a), versi 1.0.3 (build 7)' },
      { value: '10', label: 'Bahasa yang didukung', detail: 'en, vi, id, pt-br, es, de, fr, ja, ko, zh-cn' },
      { value: '0 GPL', label: 'Tumpukan lisensi permisif', detail: 'Hanya BSD, MIT, Apache-2.0, zlib, dan SIL OFL 1.1' },
    ],
    latestRelease: {
      heading: 'Rilis seluler terbaru',
      version: 'Android 1.0.3 (build 7)',
      date: '2026-12-05',
      summary: 'Menampilkan jalur penyedia dokumen asli di rincian file serta menghentikan perujuk intent Play Store atau peluncur terbawa ke pembukaan file berikutnya.',
      bullets: [
        'Menampilkan jalur folder sebenarnya atau label sumber berbagi terpisah saat membuka PDF dari aplikasi obrolan dan email.',
        'Membatasi pencatatan perujuk intent hanya untuk aksi VIEW, EDIT, dan SEND yang membawa URI file.',
        'Melanjutkan Android 1.0.2 (build 6) dengan font formulir CJK sesuai permintaan, peringatan karakter hilang, dan konfirmasi simpan aman.',
      ],
    },
    platformSection: {
      heading: 'Arsitektur platform sekilas',
      intro: 'Setiap permukaan Robindocs memakai inti C++20 pdfcore dan token desain yang sama sambil mengikuti konvensi platform asli. Anda dapat mencoba ',
      introLinkHome: 'rangkaian alat PDF web langsung Robindocs',
      introMid: ' langsung di browser desktop maupun ponsel, meninjau ',
      introLinkSecurity: 'arsitektur keamanan dan pemrosesan file Robindocs',
      introMid2: ', atau melihat ',
      introLinkDownload: 'fitur lengkap aplikasi Android Robindocs',
      introEnd: ' untuk kemampuan seluler.',
      tableHeaders: ['Permukaan', 'Teknologi', 'Model eksekusi', 'Status rilis'],
      rows: [
        {
          surface: 'Web (robindocs.com)',
          stack: 'Astro, React 19, pdfcore WebAssembly',
          execution: '39 alat berjalan lokal di memori browser (hingga 100 MB); 5 alat Office dikonversi di RAM server',
          status: 'Aktif (45 halaman dalam 10 bahasa)',
        },
        {
          surface: 'Android (com.xlab.robindocs)',
          stack: 'Kotlin, Jetpack Compose, Material 3, JNI pdfcore',
          execution: '16 alat rilis berjalan luring di perangkat; nol izin penyimpanan atau kamera',
          status: 'Tersedia di Google Play (1.0.3, build 7)',
        },
        {
          surface: 'iOS & Mac Apple silicon',
          stack: 'Swift, SwiftUI, UIKit, PencilKit, pdfcore.xcframework',
          execution: 'Simpan inkremental asli, paket OCR Vietnam sesuai permintaan, nol pelacakan',
          status: 'Segera hadir (TestFlight internal build 1–5)',
        },
      ],
      tableCaption: 'Ringkasan eksekusi platform Robindocs',
    },
    docsSection: {
      heading: 'Bagian dokumentasi teknis',
      intro: 'Pilih referensi teknis di bawah ini, telusuri ',
      introLinkConverter: 'pusat konversi format PDF terpadu Robindocs',
      introMid: ' untuk jalur format dokumen, atau buka ',
      introLinkGuide: 'panduan langkah demi langkah pengguna Robindocs',
      introEnd: ' untuk instruksi pemakaian.',
      items: [
        {
          key: 'architecture',
          title: 'Arsitektur mesin dan server',
          summary: 'Cara kerja pdfcore WebAssembly, penyimpanan inkremental penjaga tanda tangan digital, siklus penyimpanan browser, dan jalur konversi RAM Go + Gotenberg yang terisolasi.',
          href: 'architecture/',
          cta: 'Lihat arsitektur',
        },
        {
          key: 'changelog',
          title: 'Catatan rilis',
          summary: 'Riwayat versi terverifikasi mencakup Android 1.0.0 hingga 1.0.3, peluncuran web di robindocs.com, dan pencapaian TestFlight internal iOS.',
          href: 'changelog/',
          cta: 'Lihat catatan rilis',
        },
        {
          key: 'licenses',
          title: 'Lisensi sumber terbuka',
          summary: 'Daftar lengkap komponen permisif di seluruh pdfcore (PDFium, qpdf, HarfBuzz, Zopfli), paket web, font OFL, dan Material Symbols.',
          href: 'licenses/',
          cta: 'Lihat lisensi',
        },
        {
          key: 'faq',
          title: 'FAQ pengembang dan TI',
          summary: 'Jawaban langsung tentang eksekusi luring, batas unggahan, penjagaan tanda tangan digital, batas izin Android, dan token integritas bot.',
          href: 'faq/',
          cta: 'Lihat FAQ',
        },
      ],
    },
    safetyBanner: {
      heading: 'Cakupan repositori publik',
      body: 'Repositori GitHub ini hanya memuat dokumentasi pengembang publik, diagram arsitektur, pemberitahuan lisensi sumber terbuka, dan skrip bangun statis. Tidak ada kode sumber C++ pdfcore tertutup, biner aplikasi, file APK, maupun kredensial server yang dipublikasikan di sini.',
    },
  },

  architecture: {
    // 57 chars (<= 60)
    title: 'Arsitektur Robindocs: pdfcore WASM & RAM Server',
    // 141 chars (110-158)
    description: 'Pelajari cara Robindocs menjalankan 39 alat browser dan 16 alat Android secara lokal via pdfcore, serta 5 alat Office di RAM server terisolasi.',
    h1: 'Arsitektur sistem Robindocs',
    lead: 'Robindocs membagi pemrosesan dokumen menjadi dua jalur deterministik berdasarkan kebutuhan format. Seluruh 39 alat PDF browser dan 16 alat aplikasi Android berjalan lokal di dalam pdfcore tanpa mengunggah file, sedangkan 5 konverter Office ke PDF memproses file lewat RAM server terisolasi dan langsung menghapusnya setelah selesai.',
    diagram: {
      heading: 'Alur pemrosesan dokumen',
      caption: 'Gambar 1: Jalur eksekusi lokal pdfcore versus jalur konversi Office khusus RAM yang terisolasi.',
      ariaLabel: 'Diagram alur arsitektur yang menunjukkan pemrosesan lokal pdfcore di browser atau Android berdampingan dengan jalur RAM Go dan Gotenberg untuk Office ke PDF',
      localTitle: 'Jalur A · Perangkat & Browser (39 Web + 16 Android)',
      localSub: 'Nol unggahan file · Luring setelah dimuat',
      localStep1: '1. Input file',
      localStep1Detail: 'Pemilih sistem / Letakkan file (<= 100 MB)',
      localStep2: '2. Mesin pdfcore',
      localStep2Detail: 'C++20 / WASM · PDFium + qpdf',
      localStep3: '3. Keluaran lokal',
      localStep3Detail: 'Simpan inkremental (app) atau salinan baru (web)',
      serverTitle: 'Jalur B · Konversi Office (5 Alat Server)',
      serverSub: 'Khusus DOCX, XLSX, PPTX, ODT, RTF ke PDF',
      serverStep1: '1. Cek atestasi',
      serverStep1Detail: 'Turnstile / App Check -> token 15 menit',
      serverStep2: '2. Go convert-api',
      serverStep2Detail: 'HTTPS · Buffer RAM · Tanpa tulis disk',
      serverStep3: '3. Kontainer Gotenberg',
      serverStep3Detail: 'Tanpa internet · Proses baru · Hapus langsung',
    },
    sections: [
      {
        id: 'pdfcore-local',
        h2: 'Cara pdfcore menjalankan operasi PDF secara lokal',
        l0: 'pdfcore adalah mesin C++20 dengan API C stabil yang dibangun di atas fork PDFium yang ditambal (BSD-3-Clause) dan qpdf (Apache-2.0). Di web ia dikompilasi ke WebAssembly dalam memori browser; di Android dan iOS ia dikompilasi menjadi pustaka arm64 asli.',
        bullets: [
          'Perenderan berubin, pencarian teks, pengisian kolom formulir, pembentukan huruf Vietnam dan CJK, penyensoran permanen, serta enkripsi AES-256 seluruhnya berjalan di dalam proses klien.',
          'Ekstraksi PDF ke Word juga berjalan secara lokal di pdfcore alih-alih memanggil server konversi.',
          'Di web, 39 alat menerima file hingga 100 MB per dokumen (hingga 50 file dan total 100 MB untuk Gabung PDF dan gambar ke PDF), hanya dibatasi oleh memori tab.',
          'Di aplikasi Android, seluruh 16 alat rilis bekerja luring; hanya paket OCR Vietnam opsional dan font formulir CJK tambahan yang diunduh pada pemakaian pertama.',
        ],
      },
      {
        id: 'incremental-save',
        h2: 'Simpan inkremental versus tulis ulang penuh untuk tanda tangan digital',
        l0: 'Mengedit PDF yang ditandatangani secara kriptografis mengubah hash byte-nya, sehingga cara alat menulis perubahan menentukan apakah tanda tangan lama tetap dapat diverifikasi. Robindocs memakai simpan tambah inkremental di aplikasi asli dan penulisan ulang penuh di alat web mandiri.',
        tableCaption: 'Perbandingan mode simpan dan verifikasi tanda tangan digital',
        tableHead: ['Mode', 'Tempat dipakai', 'Cara byte ditulis', 'Dampak pada tanda tangan'],
        tableRows: [
          ['Simpan tambah inkremental', 'Pembaca & editor Android dan iOS', 'Menambahkan objek yang berubah dan pembaruan referensi silang setelah penanda EOF asli', 'Tanda tangan yang ada tetap terverifikasi; validator melaporkan adanya editan pascatanda tangan'],
          ['Tulis ulang PDF penuh', 'Unduh editor web, gabung, pisah, kompres, sensor', 'Menyerialisasi aliran PDF baru yang bersih, terlinearisasi, atau terkompres ulang', 'Tanda tangan sebelumnya tidak lagi valid karena rentang byte dan pohon objek berubah'],
        ],
      },
      {
        id: 'browser-storage',
        h2: 'Siklus penyimpanan browser dan status klien',
        l0: 'Alat browser menghindari penyimpanan jarak jauh dengan hanya menyimpan file terpilih di penyimpanan lokal browser selama serah terima antara halaman alat dan ruang kerja web. Begitu ruang kerja membuka dokumen ke memori, rekaman serah terima sementara langsung dihapus.',
        bullets: [
          'Pilihan tema, bahasa antarmuka, dan status persetujuan analitik EEA/UK/Swiss tersimpan secara lokal di penyimpanan browser.',
          'Salinan pemulihan crash di Android tetap berada di penyimpanan pribadi aplikasi dan dikecualikan dari pencadangan cloud perangkat.',
          'Untuk membaca bahasa kebijakan lengkap bagi pengguna akhir, silakan tinjau ',
        ],
        linkAfterBullet: {
          key: 'privacy',
          text: 'pemberitahuan resmi kebijakan privasi data Robindocs',
          tail: '.',
        },
      },
      {
        id: 'office-server',
        h2: 'Jalur konversi Office Go dan Gotenberg khusus RAM',
        l0: 'Lima alat Office ke PDF (Word, Excel, PowerPoint, ODT, dan RTF ke PDF) mengirim dokumen melalui HTTPS ke layanan konversi Go terisolasi di Vietnam karena menyertakan runtime LibreOffice penuh dalam WebAssembly browser tidak praktis untuk bandwidth seluler.',
        steps: [
          'Atestasi sebelum unggah: klien web melewati pemeriksaan Cloudflare Turnstile; Android memakai Firebase App Check dengan Google Play Integrity; iOS memakai Apple App Attest atau DeviceCheck. Pemeriksaan sah menerbitkan token sesi 15 menit.',
          'Validasi unggahan di memori: Go API memeriksa tanda tangan konten, menghapus nama file asli kecuali ekstensinya (misalnya .docx), dan menolak file bermakro, file Office ber kata sandi, serta biner lawas .doc, .xls, atau .ppt.',
          'Konversi terisolasi: setiap unggahan masuk dalam RAM ke proses LibreOffice baru di dalam kontainer Gotenberg tanpa akses internet keluar agar tautan tertanam tidak dapat memicu panggilan jaringan.',
          'Penghapusan seketika: baik byte masukan maupun PDF keluaran dibersihkan dari memori begitu permintaan HTTP berakhir, baik konversi berhasil maupun gagal.',
        ],
        limitsTitle: 'Batas tingkat server dan telemetri operasional',
        limitsRows: [
          ['Tingkat anonim web / app', 'Unggahan 25 MB, 300 halaman, batas waktu 60 dtk, 20 konversi/jam per IP & sesi (30/hari per instalasi app)'],
          ['Akun XLAB masuk atau tiket berhadiah (Android)', 'Unggahan hingga 100 MB, 1.000 halaman, batas waktu 120 dtk'],
          ['Kolom log ramah privasi', 'ID permintaan acak, nama alat, hasil, jenis klien (web/Android/iOS), ekstensi, kelompok ukuran, jumlah halaman, waktu antre, durasi'],
          ['Tidak pernah dicatat atau disimpan', 'Nama file, isi teks dokumen, kata sandi, token sesi, dan alamat IP mentah'],
        ],
        footerNotePrefix: 'Rincian operasional dan kontak pelaporan insiden juga diringkas dalam ',
        footerNoteLinkKey: 'security',
        footerNoteLinkText: 'spesifikasi keamanan publik pemrosesan file Robindocs',
        footerNoteSuffix: '.',
      },
    ],
  },

  changelog: {
    // 55 chars (<= 60)
    title: 'Catatan Rilis Robindocs: Android, Web & iOS',
    // 144 chars (110-158)
    description: 'Riwayat rilis berversi untuk Robindocs meliputi Android 1.0.0 hingga 1.0.3, 44 alat web di robindocs.com, dan build TestFlight internal untuk iOS.',
    h1: 'Catatan rilis Robindocs',
    lead: 'Catatan rilis ini mendokumentasikan rilis produksi Android di Google Play, pencapaian platform web di robindocs.com, dan build TestFlight internal iOS. Semua tanggal mengikuti GMT+7 dan mencerminkan tag rilis serta komit repositori yang sebenarnya.',
    introLinkPrefix: 'Rincian pemasangan dan persyaratan perangkat Android yang didukung dikelola di ',
    introLinkKey: 'download',
    introLinkText: 'halaman unduhan dan rincian rilis Android robindocs.com',
    introLinkSuffix: '.',
    releases: [
      {
        id: 'android-1-0-3',
        platform: 'Android',
        version: '1.0.3 (build 7)',
        date: '2026-12-05',
        status: 'Produksi · Google Play',
        items: [
          'Menguraikan lokasi penyedia dokumen dan folder asli di panel Detail file, menampilkan baris sumber terpisah Dibagikan dari <aplikasi> saat aplikasi asal tidak memaparkan jalur folder.',
          'Membatasi pelacakan perujuk intent secara ketat pada aksi VIEW, EDIT, dan SEND yang membawa URI file, serta menyaring toko aplikasi, peluncur, dan pengelola file agar perujuk lama tidak menempel pada pembukaan berikutnya.',
        ],
      },
      {
        id: 'ios-1-0-0-tf',
        platform: 'iOS (Segera Hadir)',
        version: '1.0.0 TestFlight internal (build 1–5)',
        date: '2026-12-05',
        status: 'TestFlight Internal · Belum di App Store',
        items: [
          'Build 5 mengganti pendorongan lembar modal pembaca dengan jalur rute NavigationStack eksplisit dan menambahkan pengaman batas waktu/coba ulang guna mencegah transisi pembaca kosong.',
          'Build 4 mengintegrasikan pelaporan crash dan app hang opsional serta memverifikasi pengambilan tangkapan layar App Store otomatis di 10 bahasa termasuk tanda tangan CJK.',
          'Build internal sebelumnya menyertakan pdfcore.xcframework, anotasi Apple PencilKit, paket OCR Vietnam sesuai permintaan, dan dukungan Mac Catalyst Apple silicon. Rilis publik App Store segera hadir.',
        ],
      },
      {
        id: 'web-2026-12-05',
        platform: 'Web (robindocs.com)',
        version: 'Paket 44 alat dalam 10 bahasa',
        date: '2026-12-05',
        status: 'Produksi · Aktif',
        items: [
          'Meluncurkan 18 alat browser dan rute konverter tambahan (total 44 alat: 39 WASM browser + 5 konverter Office RAM + 1 pusat konverter PDF = 45 halaman aktif) dengan slug terlokalisasi dalam 10 bahasa.',
          'Menambahkan kerangka ruang kerja browser terpadu, kartu unggah interaktif yang membedakan eksekusi lokal vs server, pembaruan rendering aksara CJK di pdfcore WASM, dan analitik berizin EEA/UK/CH.',
        ],
      },
      {
        id: 'android-1-0-2',
        platform: 'Android',
        version: '1.0.2 (build 6)',
        date: '2026-12-05',
        status: 'Produksi · Google Play',
        items: [
          'Menambahkan unduhan font formulir CJK sesuai permintaan dan peringatan per aksara yang hilang saat mengetik teks Jepang, Korea, atau Tionghoa ke kolom formulir PDF.',
          'Menambahkan konfirmasi keluar simpan aman sebelum menimpa file asli, tampilan Detail file, pemeriksaan pembaruan dalam aplikasi, serta pengecekan batas server Office ke PDF khusus aplikasi Android (25 MB anonim / 100 MB dengan akun masuk atau tiket berhadiah; alat web tidak memerlukan akun dan memproses file Office hingga 25 MB di server atau PDF hingga 100 MB di browser).',
          'Menambahkan pelaporan crash dan ANR opsional di balik sakelar persetujuan privasi awal.',
        ],
      },
      {
        id: 'android-1-0-0',
        platform: 'Android',
        version: '1.0.0 (build 2)',
        date: '2026-12-04',
        status: 'Rilis Produksi Awal · Google Play',
        items: [
          'Rilis awal Google Play com.xlab.robindocs untuk Android 7.0+ (API 24, arm64-v8a) membawa 16 alat pdfcore luring: baca, edit/anotasi, tanda tangan, isi formulir, gabung, pisah, ambil halaman, urutkan, putar, hapus, kompres, JPG/PNG ke PDF, OCR, sensor, dan kunci AES-256.',
          'Menyertakan lokalisasi penuh dalam 10 bahasa, arsitektur nol izin penyimpanan/kamera memakai pemilih sistem, dan opsi masuk akun XLAB khusus di aplikasi Android (alat web tidak perlu akun).',
        ],
      },
    ],
  },

  licenses: {
    // 55 chars (<= 60)
    title: 'Lisensi Sumber Terbuka Robindocs: Tumpukan Permisif',
    // 141 chars (110-158)
    description: 'Kebijakan perangkat lunak sumber terbuka permisif dan lisensi komponen Robindocs: PDFium, qpdf, font OFL, Material Symbols, dan paket web.',
    h1: 'Lisensi dan dependensi sumber terbuka',
    lead: 'Robindocs secara eksklusif mendistribusikan perangkat lunak sumber terbuka berlisensi permisif di bawah ketentuan BSD, MIT, Apache-2.0, zlib, Unicode, dan SIL Open Font License 1.1. Tidak ada pustaka GPL, LGPL, atau AGPL yang ditautkan ke dalam pdfcore, aplikasi seluler, maupun bundel web produksi.',
    policyHeading: 'Kebijakan distribusi khusus permisif',
    policyText: 'Setiap dependensi pihak ketiga yang dibundel di build pdfcore, Android, iOS, atau web dikunci berdasarkan hash komit serta checksum dan dibatasi pada lisensi permisif. Alat benchmark luring (seperti Ghostscript) dikecualikan dari biner rilis. Informasi operator hukum tersedia di halaman ',
    policyLinkKey: 'about',
    policyLinkText: 'informasi perusahaan XLAB dan operator hukum resmi',
    policyTail: '.',
    tableHeaders: ['Komponen', 'Lisensi', 'Peran di Robindocs'],
    groups: [
      {
        id: 'engine-core',
        h2: 'Mesin pdfcore dan pustaka asli',
        intro: 'Komponen inti C++20 untuk perenderan, penyuntingan, kompresi, dan pembentukan teks yang dikompilasi ke pustaka seluler asli dan WebAssembly.',
        rows: [
          ['PDFium', 'BSD-3-Clause', 'Penguraian PDF, perenderan berubin, anotasi, formulir, dan ekstraksi teks'],
          ['qpdf (v12.4.2)', 'Apache-2.0', 'Linearisasi PDF, enkripsi AES-128/AES-256, dan penyimpanan terenkripsi ringkas'],
          ['HarfBuzz (14.5.0)', 'MIT (Old MIT)', 'Pembentukan skrip kompleks serta teks Vietnam dan CJK'],
          ['FreeType', 'FreeType Project License (FTL)', 'Rasterisasi glif dan inspeksi metrik font (digunakan di bawah FTL, bukan GPLv2)'],
          ['libjpeg-turbo', 'IJG / BSD-3-Clause / zlib', 'Dekode dan kompresi ulang JPEG di dalam PDFium'],
          ['OpenJPEG', 'BSD-2-Clause', 'Dekode gambar JPEG 2000'],
          ['lcms2, simdutf', 'MIT', 'Manajemen profil warna ICC dan transkode UTF-8/UTF-16 berkecepatan tinggi'],
          ['libpng, zlib', 'libpng / zlib License', 'Dekode PNG dan kompresi aliran DEFLATE'],
          ['Abseil, Highway', 'Apache-2.0', 'Utilitas standar C++ dan kernel SIMD portabel'],
          ['ICU', 'Unicode License', 'Normalisasi Unicode dan penanganan teks dua arah'],
          ['AGG 2.3', 'AGG Permissive License', 'Rasterisasi jalur vektor 2D anti-aliasing'],
          ['fast_float, dragonbox', 'MIT / Apache-2.0 (LLVM exception)', 'Penguraian dan pemformatan desimal ke floating-point cepat'],
          ['jbig2enc (0.32)', 'Apache-2.0', 'Pengode aritmatika MQ wilayah umum (hanya src/jbig2arith.cc; Leptonica dikecualikan)'],
          ['Zopfli (1.0.3)', 'Apache-2.0', 'Kompresi DEFLATE rasio tinggi saat pemanggil mengaktifkan mode zlib kuat'],
          ['Tabel mozilla/pdf.js (v5.4.149)', 'Apache-2.0', 'Tabel lebar glif dan metrik pengodean 14 font standar Adobe Core14'],
        ],
      },
      {
        id: 'fonts-icons',
        h2: 'Font dan ikonografi bawaan',
        intro: 'Tipografi dan ikon vektor yang dihosting mandiri bersama aplikasi web, situs dokumentasi, dan paket font mesin.',
        rows: [
          ['Be Vietnam Pro', 'SIL OFL 1.1', 'Font antarmuka dan teks isi utama dengan dukungan diakritik Vietnam penuh'],
          ['Bricolage Grotesque', 'SIL OFL 1.1', 'Font judul tampilan pada judul web dan gambar Open Graph'],
          ['Noto Sans, Noto Serif, Noto Sans Devanagari', 'SIL OFL 1.1', 'Paket font cadangan mesin untuk penulisan formulir PDF dan anotasi'],
          ['Liberation Sans, Serif, Mono (v2.1.5)', 'SIL OFL 1.1', 'Keluarga font standar kompatibel metrik (khusus seri 2.x)'],
          ['Material Symbols Rounded', 'Apache-2.0', 'Ikonografi UI 20 px dan 24 px di Android dan web'],
        ],
      },
      {
        id: 'web-packages',
        h2: 'Paket aplikasi web',
        intro: 'Paket JavaScript dan TypeScript permisif yang disertakan dalam frontend robindocs.com dan bundel worker browser.',
        rows: [
          ['Astro & @astrojs/react', 'MIT', 'Pembuatan situs statis dan hidrasi pulau React'],
          ['React & React DOM', 'MIT', 'Ruang kerja PDF browser interaktif dan kontrol alat'],
          ['fflate', 'MIT', 'Pengarsipan ZIP cepat di browser untuk Pisah PDF dan ekspor gambar'],
          ['jsPDF & svg2pdf.js', 'MIT', 'Utilitas konversi SVG dan kanvas ke PDF di sisi klien'],
          ['marked', 'MIT', 'Penguraian Markdown untuk konversi Markdown ke PDF'],
          ['diff', 'BSD-3-Clause', 'Perbandingan baris dan teks untuk Bandingkan PDF'],
          ['UTIF2', 'MIT', 'Dekode TIFF multihalaman untuk TIFF ke PDF'],
          ['onnxruntime-web', 'MIT', 'Runtime inferensi OCR neural WebAssembly di sisi klien'],
        ],
      },
    ],
  },

  faq: {
    // 55 chars (<= 60)
    title: 'FAQ Pengembang Robindocs: Luring, Batas & Keamanan',
    // 144 chars (110-158)
    description: 'Jawaban teknis tentang alat luring Robindocs, penyimpanan browser, batas file, tanda tangan PDF inkremental, izin Android, dan verifikasi.',
    h1: 'Pertanyaan umum pengembang dan TI',
    lead: 'Jawaban bagi insinyur perangkat lunak, peninjau keamanan, dan administrator TI mengenai cara Robindocs menangani file lokal, memori browser, isolasi server Office, tanda tangan digital, serta izin aplikasi seluler.',
    morePrefix: 'Pertanyaan alur kerja pengguna akhir dibahas di ',
    moreLinkFaqKey: 'faq',
    moreLinkFaqText: 'halaman tanya jawab pengguna akhir di robindocs.com',
    moreMid: ' dan ',
    moreLinkGuideKey: 'guide',
    moreLinkGuideText: 'panduan alat langkah demi langkah di situs panduan Robindocs',
    moreSuffix: '.',
    items: [
      {
        id: 'offline-behavior',
        q: 'Alat Robindocs mana saja yang bekerja secara luring?',
        a: 'Semua 16 alat di aplikasi Android rilis bekerja sepenuhnya luring menggunakan mesin C++ pdfcore asli, termasuk OCR aksara Latin bawaan. Hanya paket OCR Vietnam opsional dan font formulir CJK tambahan yang diunduh sekali saat penggunaan pertama. Di web, semua 39 alat browser berjalan lokal di WebAssembly setelah halaman dimuat, sementara 5 alat Office ke PDF memerlukan koneksi internet ke server konversi.',
      },
      {
        id: 'where-files-go',
        q: 'Ke mana file pengguna pergi selama pemrosesan?',
        a: 'Untuk 39 alat browser dan seluruh 16 alat aplikasi Android, byte PDF tidak pernah meninggalkan perangkat pengguna. Saat pengguna memilih file di halaman awal alat web, file disimpan sementara di penyimpanan lokal browser hanya sampai ruang kerja editor membukanya, lalu langsung dihapus dari penyimpanan. Untuk 5 konverter Office (Word, Excel, PowerPoint, ODT, dan RTF ke PDF), unggahan dikirim lewat HTTPS ke server kami di Vietnam, hanya berada di RAM tanpa penulisan disk, berjalan di kontainer terisolasi tanpa akses internet, dan dihapus segera setelah permintaan selesai atau gagal.',
      },
      {
        id: 'formats-and-limits',
        q: 'Apa saja format yang didukung dan batas ukuran file-nya?',
        a: 'Alat WASM browser menerima PDF dan gambar hingga 100 MB per file (Gabung PDF dan JPG/PNG ke PDF menerima hingga 50 file dan total 100 MB). Server konversi Office menerima file .docx, .xlsx, .pptx, .odt, dan .rtf hingga 25 MB, 300 halaman, dan 60 detik untuk permintaan anonim, atau hingga 100 MB, 1.000 halaman, dan 120 detik saat masuk dengan akun XLAB atau memakai tiket berhadiah di Android. File bermakro, file Office berkait kata sandi, serta format lawas .doc, .xls, atau .ppt ditolak.',
      },
      {
        id: 'incremental-save-signatures',
        q: 'Bagaimana Robindocs menangani tanda tangan digital yang sudah ada?',
        a: 'Di aplikasi asli Android dan iOS, penyimpanan editan memakai mode tambah inkremental pdfcore, yang menulis perubahan setelah penanda EOF asli. Cara ini menjaga tanda tangan kriptografis sebelumnya tetap terverifikasi di validator PDF standar sembari menunjukkan bahwa file diubah setelah penandatanganan. Di alat web mandiri dan aksi tulis ulang penuh (seperti Gabung, Pisah, Kompres, atau Sensor), pembuatan PDF baru membatalkan keabsahan tanda tangan sebelumnya.',
      },
      {
        id: 'android-permissions',
        q: 'Mengapa aplikasi Android tidak meminta izin penyimpanan atau kamera?',
        a: 'Robindocs untuk Android mengandalkan sepenuhnya pemilih file sistem Android (Storage Access Framework), intent Android Share Sheet, dan pemilih foto Android saat menyisipkan gambar tanda tangan atau halaman. Aplikasi tidak pernah meminta izin akses penyimpanan eksternal luas, kamera, mikrofon, lokasi, kontak, maupun ID iklan.',
      },
      {
        id: 'why-five-server-tools',
        q: 'Mengapa 5 alat Office memakai server sedangkan PDF ke Word berjalan lokal?',
        a: 'Penguraian blok tata letak PDF menjadi Word (.docx) ditangani langsung di dalam pdfcore tanpa dependensi eksternal. Sebaliknya, mengonversi tata letak rumit Word, Excel, PowerPoint, ODT, dan RTF menjadi PDF yang akurat membutuhkan mesin tata letak kantor penuh (LibreOffice dalam Gotenberg), yang akan memaksa unduhan browser ratusan megabyte di jaringan seluler. Menjalankannya di server RAM terisolasi menjaga klien web tetap ringan tanpa menyimpan data di disk.',
      },
      {
        id: 'bot-integrity-checks',
        q: 'Bagaimana server konversi memverifikasi permintaan terhadap penyalahgunaan otomatis?',
        a: 'Sebelum mengunggah dokumen Office, klien web menyelesaikan pemeriksaan Cloudflare Turnstile, klien Android menyajikan token Firebase App Check yang didukung Google Play Integrity, dan klien iOS memakai Apple App Attest atau DeviceCheck. Klien terverifikasi menerima token sesi berumur pendek 15 menit, dan pembatasan laju server berjalan murni di memori tanpa mencatat alamat IP atau nama file ke log operasional.',
      },
    ],
  },
};
