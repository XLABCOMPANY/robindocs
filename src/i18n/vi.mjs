/**
 * @file Vietnamese dictionary for Robindocs developer documentation (xlabcompany.github.io/robindocs/vi/).
 * 💡 WHY: Mirrors `en.mjs` schema with natural Vietnamese technical prose, canonical `robindocs.com/vi`
 *    URLs from `robindocs-guide/scripts/ref/vi.json` (no trailing slashes), and 100% unique anchor texts.
 */

export default {
  meta: {
    code: 'vi',
    htmlLang: 'vi',
    ogLocale: 'vi_VN',
    brandName: 'Robindocs',
    brandTag: 'Tài liệu nhà phát triển',
    siteName: 'Tài liệu kỹ thuật Robindocs',
    skipToContent: 'Chuyển tới nội dung chính',
    themeToggleLabel: 'Đổi giao diện sáng tối',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    langLabel: 'Ngôn ngữ',
    breadcrumbLabel: 'Đường dẫn',
    onThisPage: 'Trên trang này',
    lastUpdatedLabel: 'Cập nhật',
    lastUpdatedDate: '2026-12-05',
  },

  nav: {
    ariaLabel: 'Điều hướng chính',
    home: 'Tổng quan',
    architecture: 'Kiến trúc',
    changelog: 'Nhật ký phát hành',
    licenses: 'Giấy phép',
    faq: 'Hỏi đáp kỹ thuật',
    github: 'GitHub',
  },

  footer: {
    ariaLabel: 'Điều hướng chân trang',
    note: '© 2026 Công ty TNHH Công nghệ và Giải pháp XLAB. Tài liệu kỹ thuật công khai cho Robindocs.',
    links: {
      architecture: 'Kiến trúc',
      changelog: 'Nhật ký phát hành',
      licenses: 'Giấy phép',
      faq: 'Hỏi đáp kỹ thuật',
      github: 'Kho lưu trữ GitHub',
      xlab: 'XLAB CO.,LTD',
    },
  },

  /**
   * Canonical external URLs for Vietnamese (`vi`) from `scripts/ref/vi.json`.
   */
  robindocsUrls: {
    home: 'https://robindocs.com/vi',
    security: 'https://robindocs.com/vi/bao-mat',
    download: 'https://robindocs.com/vi/tai-ung-dung',
    converter: 'https://robindocs.com/vi/chuyen-doi-pdf',
    privacy: 'https://robindocs.com/vi/chinh-sach-quyen-rieng-tu',
    faq: 'https://robindocs.com/vi/cau-hoi-thuong-gap',
    about: 'https://robindocs.com/vi/gioi-thieu',
    guide: 'https://robindocs.pages.dev/vi/',
  },

  common: {
    playCtaHome: 'Tải app Android trên Google Play',
    playCtaChangelog: 'Cài Android 1.0.3 từ Google Play',
    allChangesLink: 'Toàn bộ lịch sử phát hành',
    readMoreArchitecture: 'Đọc kiến trúc pdfcore và máy chủ',
    readMoreLicenses: 'Xem danh sách thư viện nguồn mở',
    readMoreFaq: 'Xem hỏi đáp kỹ thuật',
    notFoundTitle: 'Không tìm thấy trang | Tài liệu Robindocs',
    notFoundDesc: 'Trang tài liệu bạn yêu cầu không tồn tại trên trang kỹ thuật Robindocs. Quay lại tổng quan, kiến trúc hoặc nhật ký phát hành.',
    notFoundH1: 'Không tìm thấy trang',
    notFoundBody: 'Đường dẫn này không tồn tại trong tài liệu nhà phát triển Robindocs.',
    notFoundBackHome: 'Tổng quan kỹ thuật',
    notFoundBackArch: 'Kiến trúc hệ thống',
  },

  home: {
    // 55 chars (<= 60)
    title: 'Tài liệu kỹ thuật Robindocs: Kiến trúc & Phiên bản',
    // 141 chars (110-158)
    description: 'Tổng quan kỹ thuật Robindocs: 44 công cụ PDF web chạy pdfcore WebAssembly, 16 công cụ Android offline, kiến trúc, nhật ký phát hành và giấy phép.',
    h1: 'Tài liệu nhà phát triển Robindocs',
    lead: 'Robindocs là trình đọc, chỉnh sửa và chuyển đổi PDF do XLAB phát triển trên pdfcore, engine C++20 tự xây dựng dựa trên PDFium và qpdf. Nền tảng web chạy 44 công cụ PDF cùng 1 trang hub chuyển đổi qua 10 ngôn ngữ, ứng dụng Android cung cấp 16 công cụ ngoại tuyến trên Google Play và bản iOS đang được chuẩn bị.',
    actions: {
      architecture: 'Kiến trúc hệ thống',
      changelog: 'Nhật ký phát hành',
    },
    metricsAriaLabel: 'Thông số kỹ thuật',
    metrics: [
      { value: '44 + 1', label: 'Công cụ web + hub chuyển đổi', detail: '39 chạy bằng WASM tại trình duyệt, 5 công cụ Office chạy trong RAM máy chủ' },
      { value: '16', label: 'Công cụ Android offline', detail: 'Android 7.0+ (arm64-v8a), phiên bản 1.0.3 (build 7)' },
      { value: '10', label: 'Ngôn ngữ hỗ trợ', detail: 'en, vi, id, pt-br, es, de, fr, ja, ko, zh-cn' },
      { value: '0 GPL', label: 'Thư viện giấy phép thoáng', detail: 'Chỉ dùng BSD, MIT, Apache-2.0, zlib và SIL OFL 1.1' },
    ],
    latestRelease: {
      heading: 'Phiên bản di động mới nhất',
      version: 'Android 1.0.3 (build 7)',
      date: '2026-12-05',
      summary: 'Phân giải đúng đường dẫn thư mục trong Chi tiết tệp và chặn referrer của Play Store hoặc trình khởi chạy bám theo các lần mở tệp sau.',
      bullets: [
        'Hiển thị đường dẫn thư mục thực tế hoặc nhãn nguồn chia sẻ riêng khi mở PDF từ ứng dụng nhắn tin và email.',
        'Giới hạn ghi nhận intent referrer chỉ cho các thao tác VIEW, EDIT và SEND có mang URI tệp.',
        'Tiếp nối Android 1.0.2 (build 6) với phông chữ biểu mẫu CJK tải theo nhu cầu, cảnh báo thiếu ký tự và xác nhận lưu an toàn.',
      ],
    },
    platformSection: {
      heading: 'Tổng quan kiến trúc các nền tảng',
      intro: 'Mọi nền tảng Robindocs dùng chung lõi C++20 pdfcore và bộ quy chuẩn thiết kế, đồng thời tuân theo chuẩn giao diện riêng của từng hệ điều hành. Bạn có thể mở ',
      introLinkHome: 'bộ công cụ xử lý PDF trực tuyến Robindocs',
      introMid: ' ngay trên trình duyệt máy tính hoặc điện thoại, kiểm tra ',
      introLinkSecurity: 'kiến trúc bảo mật và quy trình xử lý tệp của Robindocs',
      introMid2: ', hoặc xem ',
      introLinkDownload: 'thông tin chi tiết ứng dụng Robindocs cho Android',
      introEnd: ' để nắm các tính năng di động.',
      tableHeaders: ['Nền tảng', 'Công nghệ', 'Mô hình thực thi', 'Trạng thái phát hành'],
      rows: [
        {
          surface: 'Web (robindocs.com)',
          stack: 'Astro, React 19, pdfcore WebAssembly',
          execution: '39 công cụ chạy cục bộ trong bộ nhớ trình duyệt (tối đa 100 MB); 5 công cụ Office chạy trong RAM máy chủ',
          status: 'Đang chạy (45 trang qua 10 ngôn ngữ)',
        },
        {
          surface: 'Android (com.xlab.robindocs)',
          stack: 'Kotlin, Jetpack Compose, Material 3, JNI pdfcore',
          execution: '16 công cụ phát hành chạy offline trên máy; không xin quyền bộ nhớ hay máy ảnh',
          status: 'Có mặt trên Google Play (1.0.3, build 7)',
        },
        {
          surface: 'iOS và Mac Apple silicon',
          stack: 'Swift, SwiftUI, UIKit, PencilKit, pdfcore.xcframework',
          execution: 'Lưu bổ sung giữ chữ ký, gói OCR tiếng Việt tải theo nhu cầu, không theo dõi',
          status: 'Sắp ra mắt (TestFlight nội bộ bản 1 đến 5)',
        },
      ],
      tableCaption: 'Tóm tắt thực thi các nền tảng Robindocs',
    },
    docsSection: {
      heading: 'Các mục tài liệu kỹ thuật',
      intro: 'Chọn tài liệu tham khảo bên dưới, mở ',
      introLinkConverter: 'trung tâm chuyển đổi định dạng PDF của Robindocs',
      introMid: ' cho các tuyến chuyển đổi, hoặc xem ',
      introLinkGuide: 'hướng dẫn thao tác từng bước cho người dùng Robindocs',
      introEnd: ' để tra cách dùng chi tiết.',
      items: [
        {
          key: 'architecture',
          title: 'Kiến trúc engine và máy chủ',
          summary: 'Cách pdfcore WebAssembly, cơ chế lưu bổ sung bảo toàn chữ ký số, vòng đời lưu trữ trình duyệt và luồng chuyển đổi Go + Gotenberg trong RAM hoạt động.',
          href: 'architecture/',
          cta: 'Xem kiến trúc',
        },
        {
          key: 'changelog',
          title: 'Nhật ký phát hành',
          summary: 'Lịch sử phiên bản đã xác minh gồm Android 1.0.0 đến 1.0.3, các mốc triển khai web trên robindocs.com và các bản TestFlight nội bộ cho iOS.',
          href: 'changelog/',
          cta: 'Xem nhật ký',
        },
        {
          key: 'licenses',
          title: 'Giấy phép mã nguồn mở',
          summary: 'Danh mục đầy đủ các thành phần giấy phép thoáng trong pdfcore (PDFium, qpdf, HarfBuzz, Zopfli), gói web, phông SIL OFL và Material Symbols.',
          href: 'licenses/',
          cta: 'Xem giấy phép',
        },
        {
          key: 'faq',
          title: 'Hỏi đáp cho kỹ sư và IT',
          summary: 'Giải đáp trực tiếp về chế độ offline, giới hạn dung lượng, bảo toàn chữ ký số, ranh giới quyền Android và mã xác thực chống bot.',
          href: 'faq/',
          cta: 'Xem hỏi đáp',
        },
      ],
    },
    safetyBanner: {
      heading: 'Phạm vi kho lưu trữ công khai',
      body: 'Kho GitHub này chỉ lưu tài liệu kỹ thuật công khai, sơ đồ kiến trúc, thông báo giấy phép nguồn mở và mã dựng trang tĩnh. Không có mã nguồn C++ độc quyền của pdfcore, tệp nhị phân ứng dụng, tệp APK hay thông tin xác thực máy chủ nào được đăng tại đây.',
    },
  },

  architecture: {
    // 55 chars (<= 60)
    title: 'Kiến trúc Robindocs: pdfcore WASM & RAM máy chủ',
    // 138 chars (110-158)
    description: 'Tìm hiểu cách Robindocs chạy cục bộ 39 công cụ web và 16 công cụ Android qua pdfcore, còn 5 công cụ Office chạy trong RAM máy chủ tách biệt.',
    h1: 'Kiến trúc hệ thống Robindocs',
    lead: 'Robindocs tách việc xử lý tài liệu thành hai luồng xác định rõ theo yêu cầu định dạng. Toàn bộ 39 công cụ PDF trên trình duyệt và 16 công cụ đã phát hành trên Android chạy cục bộ trong pdfcore không tải tệp lên, trong khi 5 công cụ chuyển Office sang PDF chạy qua RAM máy chủ tách biệt và xoá ngay khi xong.',
    diagram: {
      heading: 'Luồng xử lý tài liệu',
      caption: 'Hình 1: Luồng thực thi cục bộ pdfcore đối chiếu với luồng chuyển đổi Office trong RAM tách biệt.',
      ariaLabel: 'Sơ đồ kiến trúc minh hoạ luồng xử lý pdfcore cục bộ trên trình duyệt hoặc Android song song với luồng Go và Gotenberg chạy trong RAM cho Office sang PDF',
      localTitle: 'Luồng A · Thiết bị & Trình duyệt (39 Web + 16 Android)',
      localSub: 'Không tải lên · Chạy offline sau khi nạp',
      localStep1: '1. Đầu vào tệp',
      localStep1Detail: 'Bộ chọn hệ thống / Thả tệp (<= 100 MB)',
      localStep2: '2. Engine pdfcore',
      localStep2Detail: 'C++20 / WASM · PDFium + qpdf',
      localStep3: '3. Đầu ra cục bộ',
      localStep3Detail: 'Lưu bổ sung (app) hoặc ghi bản mới (web)',
      serverTitle: 'Luồng B · Chuyển đổi Office (5 công cụ máy chủ)',
      serverSub: 'Chỉ DOCX, XLSX, PPTX, ODT, RTF sang PDF',
      serverStep1: '1. Kiểm tra xác thực',
      serverStep1Detail: 'Turnstile / App Check -> token 15 phút',
      serverStep2: '2. Dịch vụ Go convert-api',
      serverStep2Detail: 'HTTPS · Bộ đệm RAM · Không ghi ổ đĩa',
      serverStep3: '3. Container Gotenberg',
      serverStep3Detail: 'Không Internet · Tiến trình sạch · Xoá ngay',
    },
    sections: [
      {
        id: 'pdfcore-local',
        h2: 'Cách pdfcore thực thi tác vụ PDF cục bộ',
        l0: 'pdfcore là engine C++20 với API C ổn định xây dựng trên nhánh PDFium tuỳ chỉnh (BSD-3-Clause) và qpdf (Apache-2.0). Trên web, engine được biên dịch sang WebAssembly chạy trong bộ nhớ trình duyệt; trên Android và iOS, engine biên dịch thành thư viện arm64 gốc.',
        bullets: [
          'Dựng trang theo ô lưới, tìm chữ, điền biểu mẫu, định hình chữ tiếng Việt và CJK, che nội dung và mã hoá AES-256 đều chạy bên trong tiến trình máy khách.',
          'Tính năng trích xuất PDF sang Word cũng chạy cục bộ trong pdfcore thay vì gọi máy chủ chuyển đổi.',
          'Trên web, 39 công cụ nhận tệp tới 100 MB mỗi tài liệu (tối đa 50 tệp và tổng 100 MB cho Ghép PDF và ảnh sang PDF), chỉ giới hạn bởi RAM của tab.',
          'Trong ứng dụng Android, cả 16 công cụ đều chạy offline; chỉ có gói OCR tiếng Việt tuỳ chọn và bộ phông biểu mẫu CJK mở rộng tải một lần ở lần dùng đầu.',
        ],
      },
      {
        id: 'incremental-save',
        h2: 'Lưu bổ sung so với ghi lại toàn bộ cho chữ ký số',
        l0: 'Việc chỉnh sửa tệp PDF đã ký mật mã làm thay đổi mã băm byte, nên cách công cụ ghi dữ liệu quyết định chữ ký cũ còn xác minh được hay không. Robindocs dùng lưu nối đuôi trên app gốc và ghi lại toàn bộ trên công cụ web độc lập.',
        tableCaption: 'So sánh chế độ lưu và khả năng xác minh chữ ký số',
        tableHead: ['Chế độ', 'Nơi áp dụng', 'Cách ghi byte', 'Ảnh hưởng tới chữ ký số'],
        tableRows: [
          ['Lưu bổ sung (Incremental append)', 'Trình đọc và chỉnh sửa Android, iOS', 'Ghi nối các đối tượng mới và bảng tham chiếu cập nhật sau dấu EOF gốc', 'Chữ ký cũ vẫn kiểm tra được; trình xác thực báo có chỉnh sửa sau khi ký'],
          ['Ghi lại toàn bộ tệp PDF', 'Tải xuống ở trình sửa web, ghép, tách, nén, che chữ', 'Tuần tự hoá luồng PDF mới gọn gàng hoặc đã nén lại', 'Chữ ký cũ mất hiệu lực xác minh vì vùng byte và cây đối tượng thay đổi'],
        ],
      },
      {
        id: 'browser-storage',
        h2: 'Vòng đời lưu trữ trình duyệt và trạng thái máy khách',
        l0: 'Công cụ trình duyệt tránh lưu tạm từ xa bằng cách chỉ giữ tệp đã chọn trong bộ nhớ cục bộ của trình duyệt khi chuyển từ trang công cụ sang không gian làm việc web. Ngay khi không gian làm việc nạp tài liệu vào RAM, bản ghi chuyển tiếp tạm thời bị xoá ngay.',
        bullets: [
          'Lựa chọn giao diện sáng tối, ngôn ngữ hiển thị và trạng thái đồng ý đo lường tại EEA/UK/Thụy Sĩ được lưu cục bộ trên trình duyệt.',
          'Bản sao khôi phục sự cố trên Android nằm trong vùng lưu trữ riêng của ứng dụng và bị loại khỏi sao lưu đám mây thiết bị.',
          'Để xem đầy đủ nội dung pháp lý dành cho người dùng, vui lòng đọc ',
        ],
        linkAfterBullet: {
          key: 'privacy',
          text: 'thông báo quyền riêng tư dữ liệu trên Robindocs',
          tail: '.',
        },
      },
      {
        id: 'office-server',
        h2: 'Luồng chuyển đổi Office Go và Gotenberg chỉ chạy trong RAM',
        l0: 'Năm công cụ Office sang PDF (Word, Excel, PowerPoint, ODT và RTF sang PDF) gửi tài liệu qua HTTPS tới dịch vụ chuyển đổi Go tách biệt đặt tại Việt Nam vì nhúng cả bộ LibreOffice vào WebAssembly quá nặng cho mạng di động.',
        steps: [
          'Xác thực trước khi tải lên: trình duyệt vượt qua kiểm tra Cloudflare Turnstile; Android dùng Firebase App Check kèm Google Play Integrity; iOS dùng Apple App Attest hoặc DeviceCheck. Kiểm tra hợp lệ cấp token phiên 15 phút.',
          'Kiểm tra tệp tải lên trong bộ nhớ: API Go kiểm tra chữ ký định dạng, bỏ tên tệp gốc chỉ giữ phần mở rộng (ví dụ .docx), và từ chối tệp chứa macro, tệp Office có mật khẩu cũng như định dạng cũ .doc, .xls, .ppt.',
          'Chuyển đổi cách ly: mỗi lượt tải lên đi thẳng trong RAM vào một tiến trình LibreOffice mới trong container Gotenberg đã chặn hoàn toàn Internet đi ra ngoài để liên kết nhúng không gọi mạng được.',
          'Xoá ngay lập tức: cả dữ liệu đầu vào lẫn PDF kết quả được xoá sạch khỏi bộ nhớ ngay khi yêu cầu HTTP kết thúc, dù chuyển đổi thành công hay lỗi.',
        ],
        limitsTitle: 'Giới hạn máy chủ và thông số vận hành',
        limitsRows: [
          ['Mức ẩn danh web / app', 'Tải lên tối đa 25 MB, 300 trang, hết giờ sau 60 giây, 20 lượt chuyển/giờ mỗi IP và phiên (30 lượt/ngày mỗi bản cài app)'],
          ['Tài khoản XLAB đã đăng nhập hoặc vé thưởng (Android)', 'Tải lên tối đa 100 MB, 1.000 trang, hết giờ sau 120 giây'],
          ['Trường nhật ký an toàn riêng tư', 'Mã yêu cầu ngẫu nhiên, tên công cụ, kết quả, loại máy khách (web/Android/iOS), đuôi tệp, nhóm dung lượng, số trang, thời gian chờ và xử lý'],
          ['Không bao giờ ghi hoặc lưu', 'Tên tệp, nội dung văn bản tài liệu, mật khẩu, token phiên và địa chỉ IP thô'],
        ],
        footerNotePrefix: 'Chi tiết vận hành và đầu mối báo cáo sự cố cũng được tóm tắt tại ',
        footerNoteLinkKey: 'security',
        footerNoteLinkText: 'tài liệu đặc tả bảo mật công khai của Robindocs',
        footerNoteSuffix: '.',
      },
    ],
  },

  changelog: {
    // 55 chars (<= 60)
    title: 'Nhật ký phát hành Robindocs: Android, Web và iOS',
    // 141 chars (110-158)
    description: 'Lịch sử phát hành theo phiên bản của Robindocs gồm Android 1.0.0 đến 1.0.3, 44 công cụ web trên robindocs.com và các bản TestFlight iOS nội bộ.',
    h1: 'Nhật ký phát hành Robindocs',
    lead: 'Nhật ký này ghi lại các bản phát hành Android chính thức trên Google Play, các mốc nền tảng web trên robindocs.com và các bản TestFlight iOS nội bộ. Mọi mốc ngày dùng giờ GMT+7 và khớp với tag phát hành trong kho mã nguồn.',
    introLinkPrefix: 'Thông tin cài đặt và cấu hình Android hỗ trợ được duy trì tại ',
    introLinkKey: 'download',
    introLinkText: 'trang tải ứng dụng Android chính thức trên robindocs.com',
    introLinkSuffix: '.',
    releases: [
      {
        id: 'android-1-0-3',
        platform: 'Android',
        version: '1.0.3 (build 7)',
        date: '2026-12-05',
        status: 'Chính thức · Google Play',
        items: [
          'Phân giải đúng vị trí thư mục và nhà cung cấp tài liệu thực tế trong bảng Chi tiết tệp, hiển thị dòng nguồn riêng Chia sẻ từ <ứng dụng> khi app nguồn không cung cấp đường dẫn thư mục.',
          'Giới hạn theo dõi intent referrer chặt chẽ vào các thao tác VIEW, EDIT và SEND có URI tệp, đồng thời lọc bỏ kho ứng dụng, trình khởi chạy và trình quản lý tệp để referrer cũ không bám theo lần mở sau.',
        ],
      },
      {
        id: 'ios-1-0-0-tf',
        platform: 'iOS (Sắp ra mắt)',
        version: '1.0.0 TestFlight nội bộ (bản 1 đến 5)',
        date: '2026-12-05',
        status: 'TestFlight nội bộ · Chưa lên App Store',
        items: [
          'Bản 5 thay thế hộp thoại trình đọc dạng modal bằng lộ trình NavigationStack tường minh và bổ sung cơ chế chờ quá giờ kèm thử lại để tránh lỗi mở trình đọc bị trắng trang.',
          'Bản 4 tích hợp báo cáo lỗi treo và sập ứng dụng theo lựa chọn đồng ý của người dùng, đồng thời kiểm thử chụp ảnh App Store tự động cho đủ 10 ngôn ngữ gồm cả chữ ký CJK.',
          'Các bản nội bộ trước đó đã đóng gói pdfcore.xcframework, vẽ chú thích Apple PencilKit, gói OCR tiếng Việt tải theo nhu cầu và hỗ trợ Mac Catalyst chạy Apple silicon. Bản phát hành App Store sắp ra mắt.',
        ],
      },
      {
        id: 'web-2026-12-05',
        platform: 'Web (robindocs.com)',
        version: 'Bộ 44 công cụ qua 10 ngôn ngữ',
        date: '2026-12-05',
        status: 'Chính thức · Đang chạy',
        items: [
          'Ra mắt thêm 18 công cụ trình duyệt và tuyến chuyển đổi (tổng 44 công cụ: 39 WASM trình duyệt + 5 chuyển đổi Office qua RAM + 1 hub chuyển đổi PDF = 45 trang hoạt động) với đường dẫn bản địa hoá cho 10 ngôn ngữ.',
          'Bổ sung khung làm việc thống nhất trên trình duyệt, thẻ thả tệp phân biệt rõ xử lý cục bộ với máy chủ, cập nhật dựng ký tự CJK trong pdfcore WASM và đo lường theo đồng ý tại EEA/UK/CH.',
        ],
      },
      {
        id: 'android-1-0-2',
        platform: 'Android',
        version: '1.0.2 (build 6)',
        date: '2026-12-05',
        status: 'Chính thức · Google Play',
        items: [
          'Thêm tính năng tải phông biểu mẫu CJK theo nhu cầu và cảnh báo từng ký tự bị thiếu khi nhập chữ Nhật, Hàn hoặc Trung vào ô biểu mẫu PDF.',
          'Thêm hộp thoại xác nhận lưu an toàn trước khi ghi đè bản gốc, màn hình Chi tiết tệp, kiểm tra cập nhật trong app và kiểm tra hạn mức máy chủ Office sang PDF riêng cho app Android (25 MB ẩn danh / 100 MB khi đăng nhập hoặc dùng vé thưởng; các công cụ web không cần tài khoản và xử lý Office tối đa 25 MB trên máy chủ hoặc PDF tới 100 MB trong trình duyệt).',
          'Bổ sung tuỳ chọn gửi báo cáo sập và treo ứng dụng (ANR) nằm sau các công tắc đồng ý quyền riêng tư ban đầu.',
        ],
      },
      {
        id: 'android-1-0-0',
        platform: 'Android',
        version: '1.0.0 (build 2)',
        date: '2026-12-04',
        status: 'Phát hành đầu tiên · Google Play',
        items: [
          'Phát hành lần đầu com.xlab.robindocs trên Google Play cho Android 7.0+ (API 24, arm64-v8a) với 16 công cụ pdfcore ngoại tuyến: đọc, chỉnh sửa/chú thích, ký, điền biểu mẫu, ghép, tách, trích trang, sắp xếp, xoay, xoá, nén, ảnh JPG/PNG sang PDF, OCR, che chữ và khoá AES-256.',
          'Hỗ trợ đầy đủ 10 ngôn ngữ, kiến trúc không xin quyền bộ nhớ hay máy ảnh nhờ trình chọn tệp hệ thống, và tuỳ chọn đăng nhập tài khoản XLAB riêng trong ứng dụng Android (bản web không cần tài khoản).',
        ],
      },
    ],
  },

  licenses: {
    // 55 chars (<= 60)
    title: 'Giấy phép nguồn mở Robindocs: Thành phần giấy phép thoáng',
    // 141 chars (110-158)
    description: 'Chính sách phần mềm nguồn mở giấy phép thoáng và danh mục thư viện của Robindocs: PDFium, qpdf, phông OFL, Material Symbols và gói JavaScript web.',
    h1: 'Giấy phép và thư viện mã nguồn mở',
    lead: 'Robindocs chỉ đóng gói các phần mềm mã nguồn mở có giấy phép thoáng thuộc nhóm BSD, MIT, Apache-2.0, zlib, Unicode và SIL Open Font License 1.1. Không có thư viện GPL, LGPL hay AGPL nào được liên kết vào pdfcore, ứng dụng di động hay gói web phát hành.',
    policyHeading: 'Chính sách chỉ dùng giấy phép thoáng',
    policyText: 'Mọi thư viện bên thứ ba tích hợp trong pdfcore, Android, iOS hoặc web đều được ghim theo mã commit cùng mã kiểm tra toàn vẹn và chỉ chọn giấy phép thoáng. Công cụ đo kiểm nội bộ (như Ghostscript) không nằm trong gói phát hành. Thông tin đơn vị vận hành pháp lý công bố tại trang ',
    policyLinkKey: 'about',
    policyLinkText: 'thông tin pháp lý và giới thiệu công ty XLAB',
    policyTail: '.',
    tableHeaders: ['Thành phần', 'Giấy phép', 'Vai trò trong Robindocs'],
    groups: [
      {
        id: 'engine-core',
        h2: 'Engine pdfcore và thư viện gốc',
        intro: 'Các thành phần C++20 cốt lõi đảm nhiệm dựng trang, chỉnh sửa, nén và định hình chữ, được biên dịch sang thư viện di động gốc và WebAssembly.',
        rows: [
          ['PDFium', 'BSD-3-Clause', 'Phân tích cấu trúc PDF, dựng trang theo ô, chú thích, biểu mẫu và trích xuất văn bản'],
          ['qpdf (v12.4.2)', 'Apache-2.0', 'Tuyến tính hoá PDF, mã hoá AES-128/AES-256 và lưu tệp mã hoá gọn nhẹ'],
          ['HarfBuzz (14.5.0)', 'MIT (Old MIT)', 'Định hình chữ phức tạp cho dấu tiếng Việt và chữ CJK'],
          ['FreeType', 'FreeType Project License (FTL)', 'Raster hoá ký tự và đọc thông số phông chữ (sử dụng theo giấy phép FTL, không phải GPLv2)'],
          ['libjpeg-turbo', 'IJG / BSD-3-Clause / zlib', 'Giải mã và nén lại ảnh JPEG bên trong PDFium'],
          ['OpenJPEG', 'BSD-2-Clause', 'Giải mã ảnh JPEG 2000'],
          ['lcms2, simdutf', 'MIT', 'Quản lý hồ sơ màu ICC và chuyển mã UTF-8/UTF-16 tốc độ cao'],
          ['libpng, zlib', 'libpng / zlib License', 'Giải mã ảnh PNG và nén luồng DEFLATE'],
          ['Abseil, Highway', 'Apache-2.0', 'Tiện ích chuẩn C++ và tập lệnh SIMD đa nền tảng'],
          ['ICU', 'Unicode License', 'Chuẩn hoá Unicode và xử lý văn bản hai chiều'],
          ['AGG 2.3', 'AGG Permissive License', 'Raster hoá nét vẽ vector 2D có khử răng cưa'],
          ['fast_float, dragonbox', 'MIT / Apache-2.0 (LLVM exception)', 'Phân tích và định dạng số thập phân sang dấu phẩy động nhanh'],
          ['jbig2enc (0.32)', 'Apache-2.0', 'Bộ mã hoá số học MQ vùng tổng quát (chỉ dùng src/jbig2arith.cc; loại bỏ Leptonica)'],
          ['Zopfli (1.0.3)', 'Apache-2.0', 'Nén DEFLATE tỷ lệ cao khi người gọi bật chế độ zlib mạnh'],
          ['Bảng mozilla/pdf.js (v5.4.149)', 'Apache-2.0', 'Bảng độ rộng ký tự và mã hoá cho 14 phông chữ chuẩn Adobe Core14'],
        ],
      },
      {
        id: 'fonts-icons',
        h2: 'Phông chữ và biểu tượng đi kèm',
        intro: 'Bộ chữ và biểu tượng vector tự lưu trữ đi kèm ứng dụng web, trang tài liệu và gói phông chữ của engine.',
        rows: [
          ['Be Vietnam Pro', 'SIL OFL 1.1', 'Phông giao diện và nội dung chính hỗ trợ đầy đủ dấu tiếng Việt'],
          ['Bricolage Grotesque', 'SIL OFL 1.1', 'Phông tiêu đề hiển thị dùng trên web và ảnh Open Graph'],
          ['Noto Sans, Noto Serif, Noto Sans Devanagari', 'SIL OFL 1.1', 'Gói phông dự phòng của engine khi điền biểu mẫu và chú thích PDF'],
          ['Liberation Sans, Serif, Mono (v2.1.5)', 'SIL OFL 1.1', 'Họ phông chuẩn tương thích kích thước chữ (chỉ dùng nhánh 2.x)'],
          ['Material Symbols Rounded', 'Apache-2.0', 'Biểu tượng giao diện cỡ 20 px và 24 px trên Android và web'],
        ],
      },
      {
        id: 'web-packages',
        h2: 'Gói phần mềm ứng dụng web',
        intro: 'Các gói JavaScript và TypeScript giấy phép thoáng đóng gói trong giao diện robindocs.com và worker trình duyệt.',
        rows: [
          ['Astro & @astrojs/react', 'MIT', 'Dựng trang tĩnh và kích hoạt thành phần tương tác React'],
          ['React & React DOM', 'MIT', 'Không gian xử lý PDF tương tác và bảng điều khiển công cụ'],
          ['fflate', 'MIT', 'Đóng gói tệp ZIP nhanh ngay trên trình duyệt cho Tách PDF và xuất ảnh'],
          ['jsPDF & svg2pdf.js', 'MIT', 'Tiện ích chuyển đổi SVG và canvas sang PDF tại máy khách'],
          ['marked', 'MIT', 'Phân tích cú pháp Markdown cho công cụ Markdown sang PDF'],
          ['diff', 'BSD-3-Clause', 'Đối chiếu từng dòng và văn bản cho công cụ So sánh PDF'],
          ['UTIF2', 'MIT', 'Giải mã ảnh TIFF nhiều trang cho TIFF sang PDF'],
          ['onnxruntime-web', 'MIT', 'Môi trường suy luận OCR mạng nơ-ron bằng WebAssembly tại trình duyệt'],
        ],
      },
    ],
  },

  faq: {
    // 55 chars (<= 60)
    title: 'Hỏi đáp kỹ thuật Robindocs: Offline, Giới hạn & Bảo mật',
    // 145 chars (110-158)
    description: 'Giải đáp kỹ thuật về công cụ offline của Robindocs, lưu trữ trình duyệt, giới hạn tệp, lưu bổ sung chữ ký số, quyền Android và xác thực chống bot.',
    h1: 'Câu hỏi thường gặp cho kỹ sư và IT',
    lead: 'Câu trả lời dành cho kỹ sư phần mềm, chuyên gia đánh giá bảo mật và quản trị viên IT về cách Robindocs xử lý tệp cục bộ, bộ nhớ trình duyệt, máy chủ Office tách biệt, chữ ký số và quyền ứng dụng di động.',
    morePrefix: 'Các câu hỏi thao tác của người dùng cuối được giải đáp tại ',
    moreLinkFaqKey: 'faq',
    moreLinkFaqText: 'mục hỏi đáp dành cho người dùng cuối trên robindocs.com',
    moreMid: ' và ',
    moreLinkGuideKey: 'guide',
    moreLinkGuideText: 'bộ hướng dẫn từng công cụ trên trang cẩm nang Robindocs',
    moreSuffix: '.',
    items: [
      {
        id: 'offline-behavior',
        q: 'Những công cụ Robindocs nào hoạt động ngoại tuyến?',
        a: 'Cả 16 công cụ trong ứng dụng Android đã phát hành đều chạy ngoại tuyến hoàn toàn bằng engine C++ pdfcore gốc, bao gồm OCR chữ Latin có sẵn. Chỉ gói OCR tiếng Việt tuỳ chọn và phông biểu mẫu CJK mở rộng cần tải một lần ở lần dùng đầu tiên. Trên web, tất cả 39 công cụ trình duyệt chạy cục bộ bằng WebAssembly sau khi tải trang, còn 5 công cụ Office sang PDF cần kết nối mạng để gửi tới máy chủ chuyển đổi.',
      },
      {
        id: 'where-files-go',
        q: 'Tệp của người dùng đi đâu trong quá trình xử lý?',
        a: 'Với 39 công cụ trình duyệt và 16 công cụ ứng dụng Android, dữ liệu byte của PDF không bao giờ rời khỏi thiết bị người dùng. Khi chọn tệp trên trang công cụ web, tệp chỉ nằm tạm trong bộ nhớ trình duyệt cục bộ cho đến lúc không gian làm việc mở tệp lên rồi bị xoá ngay khỏi bộ nhớ tạm. Với 5 công cụ chuyển Office (Word, Excel, PowerPoint, ODT và RTF sang PDF), tệp đi qua HTTPS tới máy chủ tại Việt Nam, chỉ nằm trong RAM không ghi ra ổ đĩa, chạy trong container tách biệt không có Internet và bị xoá ngay khi yêu cầu xong hoặc lỗi.',
      },
      {
        id: 'formats-and-limits',
        q: 'Định dạng hỗ trợ và giới hạn dung lượng tệp là bao nhiêu?',
        a: 'Các công cụ WASM trình duyệt nhận PDF và ảnh tối đa 100 MB mỗi tệp (Ghép PDF và JPG/PNG sang PDF nhận tối đa 50 tệp và tổng 100 MB). Máy chủ chuyển đổi Office nhận .docx, .xlsx, .pptx, .odt và .rtf tối đa 25 MB, 300 trang và 60 giây với lượt ẩn danh, hoặc tới 100 MB, 1.000 trang và 120 giây khi đăng nhập tài khoản XLAB hoặc dùng vé thưởng trên Android. Tệp có macro, tệp Office có mật khẩu và định dạng cũ .doc, .xls, .ppt đều bị từ chối.',
      },
      {
        id: 'incremental-save-signatures',
        q: 'Robindocs xử lý chữ ký số có sẵn như thế nào?',
        a: 'Trong ứng dụng gốc trên Android và iOS, việc lưu chỉnh sửa dùng chế độ lưu bổ sung của pdfcore, nối phần thay đổi sau dấu EOF gốc. Nhờ đó các chữ ký mật mã trước đó vẫn xác minh được trong trình kiểm tra PDF chuẩn, đồng thời hiển thị rõ tài liệu đã sửa sau khi ký. Với các công cụ web độc lập và thao tác ghi lại toàn bộ tệp (như Ghép, Tách, Nén hoặc Che chữ), việc tạo PDF mới sẽ làm chữ ký cũ mất hiệu lực xác minh.',
      },
      {
        id: 'android-permissions',
        q: 'Vì sao ứng dụng Android không xin quyền bộ nhớ hay máy ảnh?',
        a: 'Robindocs cho Android chỉ dùng trình chọn tệp hệ thống Android (Storage Access Framework), hộp thoại Chia sẻ của Android và trình chọn ảnh hệ thống khi chèn ảnh chữ ký hoặc trang ảnh. Ứng dụng không bao giờ xin quyền đọc bộ nhớ ngoài diện rộng, máy ảnh, micro, vị trí, danh bạ hay mã nhận dạng quảng cáo.',
      },
      {
        id: 'why-five-server-tools',
        q: 'Vì sao 5 công cụ Office dùng máy chủ trong khi PDF sang Word chạy cục bộ?',
        a: 'Việc phân tích bố cục khối trong PDF thành Word (.docx) được thực hiện trực tiếp trong pdfcore không cần phụ thuộc ngoài. Ngược lại, dựng lại bố cục phức tạp của Word, Excel, PowerPoint, ODT và RTF thành PDF chuẩn đòi hỏi bộ máy dàn trang văn phòng đầy đủ (LibreOffice trong Gotenberg), vốn nặng hàng trăm megabyte nếu tải về trình duyệt di động. Chạy trên máy chủ RAM tách biệt giúp trang web nhẹ nhanh mà vẫn không lưu tệp lên ổ đĩa.',
      },
      {
        id: 'bot-integrity-checks',
        q: 'Máy chủ chuyển đổi xác minh yêu cầu chống lạm dụng tự động ra sao?',
        a: 'Trước khi tải tệp Office lên, trình duyệt vượt qua kiểm tra Cloudflare Turnstile, ứng dụng Android gửi mã Firebase App Check xác thực qua Google Play Integrity, còn ứng dụng iOS dùng Apple App Attest hoặc DeviceCheck. Máy khách hợp lệ nhận token phiên ngắn hạn 15 phút, và bộ giới hạn tần suất trên máy chủ chạy hoàn toàn trong RAM mà không ghi địa chỉ IP hay tên tệp vào nhật ký vận hành.',
      },
    ],
  },
};
