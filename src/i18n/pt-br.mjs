/**
 * @file Brazilian Portuguese dictionary for Robindocs developer documentation (xlabcompany.github.io/robindocs/pt-br/).
 * 💡 WHY: Mirrors `en.mjs` schema with natural pt-BR technical prose, canonical `robindocs.com/pt-br`
 *    URLs from `robindocs-guide/scripts/ref/pt-br.json` (no trailing slashes), and 100% unique anchor texts.
 */

export default {
  meta: {
    code: 'pt-br',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    brandName: 'Robindocs',
    brandTag: 'Documentação Técnica',
    siteName: 'Documentação de Desenvolvedores Robindocs',
    skipToContent: 'Ir para o conteúdo principal',
    themeToggleLabel: 'Alternar tema de cores',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    langLabel: 'Idioma',
    breadcrumbLabel: 'Navegação estrutural',
    onThisPage: 'Nesta página',
    lastUpdatedLabel: 'Atualizado',
    lastUpdatedDate: '2026-12-06',
  },

  nav: {
    ariaLabel: 'Navegação principal',
    home: 'Visão geral',
    architecture: 'Arquitetura',
    changelog: 'Histórico de versões',
    licenses: 'Licenças',
    faq: 'FAQ Técnico',
    github: 'GitHub',
  },

  footer: {
    ariaLabel: 'Navegação de rodapé',
    note: '© 2026 XLAB Technology and Solutions Company Limited. Documentação técnica pública do Robindocs.',
    links: {
      architecture: 'Arquitetura',
      changelog: 'Histórico de versões',
      licenses: 'Licenças',
      faq: 'FAQ Técnico',
      github: 'Repositório GitHub',
      xlab: 'XLAB CO.,LTD',
    },
  },

  /**
   * Canonical external URLs for Brazilian Portuguese (`pt-br`) from `scripts/ref/pt-br.json`.
   */
  robindocsUrls: {
    home: 'https://robindocs.com/pt-br',
    security: 'https://robindocs.com/pt-br/seguranca',
    download: 'https://robindocs.com/pt-br/baixar-app',
    converter: 'https://robindocs.com/pt-br/conversor-de-pdf',
    privacy: 'https://robindocs.com/pt-br/politica-de-privacidade',
    faq: 'https://robindocs.com/pt-br/perguntas-frequentes',
    about: 'https://robindocs.com/pt-br/sobre',
    guide: 'https://robindocs.pages.dev/pt-br/',
  },

  common: {
    playCtaHome: 'Baixar app Android no Google Play',
    playCtaChangelog: 'Instalar Android 1.0.3 no Google Play',
    allChangesLink: 'Histórico completo de versões',
    readMoreArchitecture: 'Ler arquitetura do pdfcore e servidor',
    readMoreLicenses: 'Inspecionar lista de dependências permissivas',
    readMoreFaq: 'Consultar perguntas frequentes técnicas',
    notFoundTitle: 'Página não encontrada | Documentação Robindocs',
    notFoundDesc: 'A página de documentação solicitada não foi encontrada no portal de desenvolvedores Robindocs. Volte para a visão geral, arquitetura ou versões.',
    notFoundH1: 'Página não encontrada',
    notFoundBody: 'Este caminho não existe na documentação técnica do Robindocs.',
    notFoundBackHome: 'Visão geral técnica',
    notFoundBackArch: 'Arquitetura do sistema',
  },

  home: {
    // 55 chars (<= 60)
    title: 'Documentação Técnica Robindocs: Arquitetura e Versões',
    // 143 chars (110-158)
    description: 'Visão técnica do Robindocs: 62 ferramentas PDF web (55 navegador, 7 servidor), 16 ferramentas Android offline, arquitetura, versões e licenças.',
    h1: 'Documentação para desenvolvedores Robindocs',
    lead: 'O Robindocs é um leitor, editor e conversor de PDF desenvolvido pela XLAB sobre o pdfcore, um motor interno em C++20 construído sobre PDFium e qpdf. A plataforma web executa 62 ferramentas PDF ativas mais 1 central de conversão de formatos (63 páginas, 31 conversores) em 10 idiomas, enquanto o aplicativo Android entrega 16 ferramentas offline no Google Play e a versão iOS está em preparação.',
    actions: {
      architecture: 'Arquitetura do sistema',
      changelog: 'Histórico de versões',
    },
    metricsAriaLabel: 'Especificações técnicas',
    metrics: [
      { value: '62 + 1', label: 'Ferramentas web + conversor central', detail: '55 rodam em WASM/IA no navegador, 7 conversores Office rodam na RAM do servidor' },
      { value: '16', label: 'Ferramentas Android offline', detail: 'Android 7.0+ (arm64-v8a), versão 1.0.3 (build 7)' },
      { value: '10', label: 'Idiomas suportados', detail: 'en, vi, id, pt-br, es, de, fr, ja, ko, zh-cn' },
      { value: '0 GPL', label: 'Pilha 100% permissiva', detail: 'Somente BSD, MIT, Apache-2.0, zlib e SIL OFL 1.1' },
    ],
    latestRelease: {
      heading: 'Último lançamento móvel',
      version: 'Android 1.0.3 (build 7)',
      date: '2026-12-05',
      summary: 'Resolve caminhos reais do provedor de documentos nos detalhes do arquivo e impede que referenciadores de intent da Play Store ou do launcher persistam em aberturas futuras.',
      bullets: [
        'Exibe caminhos reais de pasta ou um rótulo separado de origem compartilhada ao abrir PDFs de aplicativos de mensagens e e-mail.',
        'Restringe a captura do referenciador de intent estritamente às ações VIEW, EDIT e SEND que carregam um URI de arquivo.',
        'Dá sequência ao Android 1.0.2 (build 6) com fontes CJK sob demanda para formulários, avisos de glifos ausentes e confirmação de salvamento seguro.',
      ],
    },
    platformSection: {
      heading: 'Arquitetura das plataformas em resumo',
      intro: 'Cada interface do Robindocs compartilha o mesmo núcleo C++20 pdfcore e tokens de design, respeitando as convenções nativas de cada sistema. Você pode testar o ',
      introLinkHome: 'conjunto completo de ferramentas PDF online do Robindocs',
      introMid: ' direto em qualquer navegador desktop ou móvel, conferir a ',
      introLinkSecurity: 'especificação de segurança e tratamento de arquivos do Robindocs',
      introMid2: ', ou revisar a ',
      introLinkDownload: 'apresentação oficial do app Robindocs para Android',
      introEnd: ' para detalhes dos recursos móveis.',
      tableHeaders: ['Plataforma', 'Tecnologia', 'Modelo de execução', 'Status de lançamento'],
      rows: [
        {
          surface: 'Web (robindocs.com)',
          stack: 'Astro, React 19, pdfcore WebAssembly, Chrome AI',
          execution: '55 ferramentas rodam localmente na memória do navegador ou Chrome AI (até 100 MB); 7 ferramentas Office convertem na RAM do servidor',
          status: 'No ar (63 páginas em 10 idiomas)',
        },
        {
          surface: 'Android (com.xlab.robindocs)',
          stack: 'Kotlin, Jetpack Compose, Material 3, JNI pdfcore',
          execution: '16 ferramentas lançadas rodam offline no aparelho; zero permissões de armazenamento ou câmera',
          status: 'No ar no Google Play (1.0.3, build 7)',
        },
        {
          surface: 'iOS e Mac Apple silicon',
          stack: 'Swift, SwiftUI, UIKit, PencilKit, pdfcore.xcframework',
          execution: 'Salvamento incremental nativo, pacote OCR vietnamita sob demanda, zero rastreamento',
          status: 'Em breve (TestFlight interno builds 1 a 5)',
        },
      ],
      tableCaption: 'Resumo de execução das plataformas Robindocs',
    },
    docsSection: {
      heading: 'Seções da documentação',
      intro: 'Selecione uma referência técnica abaixo, navegue pela ',
      introLinkConverter: 'central unificada de conversão de formatos PDF',
      introMid: ' para rotas de conversão, ou abra os ',
      introLinkGuide: 'tutoriais passo a passo de uso do Robindocs',
      introEnd: ' para instruções detalhadas de tarefas.',
      items: [
        {
          key: 'architecture',
          title: 'Arquitetura do motor e servidor',
          summary: 'Como funcionam o pdfcore WebAssembly, salvamento incremental que preserva assinaturas, ciclo de armazenamento do navegador e o fluxo isolado Go + Gotenberg em RAM.',
          href: 'architecture/',
          cta: 'Ver arquitetura',
        },
        {
          key: 'changelog',
          title: 'Histórico de versões',
          summary: 'Registro versionado cobrindo Android 1.0.0 a 1.0.3, lançamentos web em robindocs.com e marcos internos de TestFlight no iOS.',
          href: 'changelog/',
          cta: 'Ver histórico',
        },
        {
          key: 'licenses',
          title: 'Licenças de código aberto',
          summary: 'Inventário completo de componentes permissivos no pdfcore (PDFium, qpdf, HarfBuzz, Zopfli), hpvcd WASM incorporado, DOMPurify, pacotes web, fontes OFL e Material Symbols.',
          href: 'licenses/',
          cta: 'Ver licenças',
        },
        {
          key: 'faq',
          title: 'FAQ para desenvolvedores e TI',
          summary: 'Respostas diretas sobre execução offline, limites de envio, preservação de assinaturas digitais, limites de permissão no Android e tokens anti-bot.',
          href: 'faq/',
          cta: 'Ver FAQ',
        },
      ],
    },
    safetyBanner: {
      heading: 'Escopo do repositório público',
      body: 'Este repositório GitHub hospeda apenas documentação técnica pública, diagramas de arquitetura, avisos de licenças de código aberto e scripts estáticos de compilação. Nenhum código-fonte C++ proprietário do pdfcore, binários de aplicativo, APKs ou credenciais de servidor são publicados aqui.',
    },
  },

  architecture: {
    // 53 chars (<= 60)
    title: 'Arquitetura Robindocs: pdfcore WASM e RAM do Servidor',
    // 139 chars (110-158)
    description: 'Veja como o Robindocs executa 55 ferramentas web e 16 Android localmente via pdfcore, enquanto 7 conversores Office operam em RAM isolada.',
    h1: 'Arquitetura do sistema Robindocs',
    lead: 'O Robindocs divide a execução de documentos em dois caminhos determinísticos conforme os requisitos de formato. Todas as 55 ferramentas PDF e de IA do Chrome no navegador e as 16 ferramentas lançadas no app Android rodam localmente no dispositivo sem enviar arquivos, enquanto 7 conversores Office para PDF processam arquivos na RAM isolada do servidor e os apagam ao concluir.',
    diagram: {
      heading: 'Fluxo de processamento de documentos',
      caption: 'Figura 1: Caminho de execução local pdfcore versus fluxo de conversão Office isolado somente em RAM.',
      ariaLabel: 'Diagrama de fluxo arquitetural mostrando o processamento local do pdfcore no navegador ou Android ao lado do fluxo isolado Go e Gotenberg em RAM para Office para PDF',
      localTitle: 'Caminho A · Dispositivo e Navegador (55 Web + 16 Android)',
      localSub: 'Zero envio de arquivos · Roda offline após carregar',
      localStep1: '1. Entrada do arquivo',
      localStep1Detail: 'Seletor do sistema / Arrastar (<= 100 MB)',
      localStep2: '2. Motor pdfcore',
      localStep2Detail: 'C++20 / WASM · PDFium, qpdf e Chrome AI',
      localStep3: '3. Saída local',
      localStep3Detail: 'Salvamento incremental (apps) ou cópia (web)',
      serverTitle: 'Caminho B · Conversão Office (7 Ferramentas)',
      serverSub: 'DOCX, XLSX, PPTX, ODT, RTF, ODS, ODP para PDF',
      serverStep1: '1. Checagem de atestado',
      serverStep1Detail: 'Turnstile / App Check -> token 15 min',
      serverStep2: '2. Go convert-api',
      serverStep2Detail: 'HTTPS · Buffer em RAM · Sem gravação em disco',
      serverStep3: '3. Contêiner Gotenberg',
      serverStep3Detail: 'Sem internet · Processo novo · Exclusão imediata',
    },
    sections: [
      {
        id: 'pdfcore-local',
        h2: 'Como o pdfcore executa operações de PDF localmente',
        l0: 'O pdfcore é um motor C++20 com API C estável construído sobre um fork corrigido do PDFium (BSD-3-Clause) e qpdf (Apache-2.0). Na web ele compila para WebAssembly na memória do navegador; no Android e iOS compila para bibliotecas nativas arm64.',
        bullets: [
          'Renderização em blocos, busca de texto, preenchimento de formulários, conformação de glifos vietnamitas e CJK, tarjamento permanente e criptografia AES-256 rodam dentro do processo do cliente.',
          'A extração de PDF para Word também roda localmente no pdfcore sem acionar o servidor de conversão.',
          'Na web, 55 ferramentas aceitam arquivos de até 100 MB por documento (até 50 arquivos e 100 MB combinados em Juntar PDF e imagens para PDF), limitadas apenas pela memória da aba.',
          'HEIC para PDF decodifica localmente em um fluxo de 3 camadas: createImageBitmap nativo no Safari, analisador ISOBMFF junto ao WebCodecs VideoDecoder (convertendo Display P3 para sRGB) e um fallback WebAssembly hpvcd (v0.3.6) incorporado e carregado sob demanda quando nem HEIC nativo nem WebCodecs HEVC estão disponíveis.',
          'Traduzir PDF e Resumir PDF com IA rodam no dispositivo no Chrome 138+ para desktop pelas APIs integradas Translator, LanguageDetector e Summarizer (baixando pesos do modelo somente ao clique do usuário, com zero envio externo de texto) e recorrem ao pdf-to-text ou ocr-pdf local nos demais navegadores.',
          'No aplicativo Android, todas as 16 ferramentas lançadas funcionam offline; apenas o pacote opcional de OCR vietnamita e fontes extras CJK para formulários são baixados no primeiro uso.',
        ],
      },
      {
        id: 'incremental-save',
        h2: 'Salvamento incremental versus regravação completa para assinaturas digitais',
        l0: 'Editar um PDF assinado criptograficamente altera seu hash de bytes, então o modo como a ferramenta grava mudanças define se assinaturas anteriores continuam verificáveis. O Robindocs usa acréscimo incremental nos apps nativos e regravação completa nas ferramentas web avulsas.',
        tableCaption: 'Comparação de modos de salvamento e verificação de assinatura digital',
        tableHead: ['Modo', 'Onde é usado', 'Como os bytes são gravados', 'Comportamento da assinatura'],
        tableRows: [
          ['Salvamento incremental (append)', 'Leitor e editor Android e iOS', 'Anexa objetos alterados e atualizações de referência cruzada após o marcador EOF original', 'Assinaturas existentes continuam verificáveis; validadores indicam edições após a assinatura'],
          ['Regravação completa do PDF', 'Baixar do editor web, juntar, dividir, comprimir, tarjar', 'Serializa um novo fluxo PDF limpo, linearizado ou recomprimido', 'Assinaturas anteriores são invalidadas porque os intervalos de bytes e objetos mudam'],
        ],
      },
      {
        id: 'browser-storage',
        h2: 'Ciclo de armazenamento no navegador e estado do cliente',
        l0: 'As ferramentas de navegador evitam hospedagem remota mantendo arquivos selecionados no armazenamento local do navegador apenas durante a passagem entre a página da ferramenta e o espaço de trabalho web. Assim que o editor abre o documento na memória, o registro temporário é apagado na hora.',
        bullets: [
          'Escolha de tema, idioma da interface e estado de consentimento analítico no EEE/Reino Unido/Suíça persistem localmente no armazenamento do navegador.',
          'Cópias de recuperação de falhas no Android ficam no armazenamento privado do aplicativo e são excluídas dos backups em nuvem do dispositivo.',
          'Para consultar o texto integral da política voltada ao consumidor, leia a ',
        ],
        linkAfterBullet: {
          key: 'privacy',
          text: 'política de privacidade e tratamento de dados do Robindocs',
          tail: '.',
        },
      },
      {
        id: 'office-server',
        h2: 'Fluxo de conversão Office em Go e Gotenberg somente em RAM',
        l0: 'Sete ferramentas Office para PDF (Word, Excel, PowerPoint, ODT, RTF, ODS e ODP para PDF) enviam documentos via HTTPS para um serviço isolado de conversão em Go no Vietnã porque distribuir um LibreOffice completo em WebAssembly é inviável para conexões móveis.',
        steps: [
          'Atestado antes do envio: clientes web passam por verificação Cloudflare Turnstile; o Android usa Firebase App Check com Google Play Integrity; o iOS usa Apple App Attest ou DeviceCheck. Verificações válidas emitem um token de sessão de 15 minutos.',
          'Validação do envio na memória: a API Go checa assinaturas de conteúdo, remove o nome original preservando apenas a extensão (por exemplo .docx, .ods ou .odp) e recusa arquivos com macros, arquivos Office com senha e binários legados .doc, .xls ou .ppt.',
          'Conversão isolada: cada envio passa em RAM para um processo novo do LibreOffice dentro de um contêiner Gotenberg configurado sem acesso de saída à internet para que links embutidos não disparem chamadas externas.',
          'Descarte imediato: tanto os bytes de entrada quanto o PDF gerado são eliminados da memória assim que a requisição HTTP termina, com sucesso ou erro.',
        ],
        limitsTitle: 'Limites de servidor e telemetria operacional',
        limitsRows: [
          ['Faixa anônima web / app', 'Envio de 25 MB, 300 páginas, tempo limite de 60 s, 20 conversões/hora por IP e sessão (30/dia por instalação do app)'],
          ['Conta XLAB conectada ou bilhete premiado (Android)', 'Envio de até 100 MB, 1.000 páginas, tempo limite de 120 s'],
          ['Campos de log seguros à privacidade', 'ID aleatório da requisição, nome da ferramenta, desfecho, tipo de cliente (web/Android/iOS), extensão, faixa de tamanho, contagem de páginas, espera em fila, duração'],
          ['Nunca registrado ou armazenado', 'Nomes de arquivo, texto dos documentos, senhas, tokens de sessão e endereços IP brutos'],
        ],
        footerNotePrefix: 'Detalhes operacionais e contatos para relato de incidentes também estão resumidos na ',
        footerNoteLinkKey: 'security',
        footerNoteLinkText: 'documentação pública de segurança do Robindocs',
        footerNoteSuffix: '.',
      },
    ],
  },

  changelog: {
    // 50 chars (<= 60)
    title: 'Histórico de Versões Robindocs: Android, Web e iOS',
    // 139 chars (110-158)
    description: 'Histórico versionado de lançamentos do Robindocs abrangendo Android 1.0.0 a 1.0.3, 62 ferramentas web em robindocs.com e TestFlight iOS.',
    h1: 'Histórico de lançamentos do Robindocs',
    lead: 'Este registro documenta lançamentos verificados em produção no Google Play para Android, marcos da plataforma web em robindocs.com e compilações internas de TestFlight no iOS. Todas as datas seguem GMT+7 e refletem tags e commits reais do repositório.',
    introLinkPrefix: 'Instruções de instalação e requisitos de aparelhos Android compatíveis ficam na ',
    introLinkKey: 'download',
    introLinkText: 'página de download e detalhes do app Android no robindocs.com',
    introLinkSuffix: '.',
    releases: [
      {
        id: 'web-2026-12-06',
        platform: 'Web (robindocs.com)',
        version: 'Pacote de 62 ferramentas em 10 idiomas',
        date: '2026-12-06',
        status: 'Produção · No ar',
        items: [
          'Lançou 18 novas ferramentas em 10 idiomas (total de 62 ferramentas: 55 no navegador/IA + 7 conversores Office somente em RAM, mais 1 central de conversão = 63 páginas web ativas): 16 ferramentas de navegador/IA (pdf-to-ppt, epub-to-pdf, pdf-to-epub, csv-to-pdf, html-to-pdf, zip-to-pdf, pdf-to-tiff, pdf-to-webp, pdf-booklet, add-margins-pdf, bates-numbering-pdf, pdf-metadata-editor, pdf-word-counter, heic-to-pdf, translate-pdf, ai-pdf-summarizer) e 2 conversores Office em RAM no servidor (ods-to-pdf, odp-to-pdf).',
          'Expandiu a central pdf-converter para 31 conversores de formatos (19 para PDF e 12 a partir de PDF) mantendo o tamanho do pacote inicial inalterado graças ao carregamento sob demanda.',
          'Adicionou decodificação local de HEIC em 3 camadas no heic-to-pdf (createImageBitmap nativo no Safari, analisador ISOBMFF + WebCodecs VideoDecoder com conversão Display P3 para sRGB e fallback WASM hpvcd v0.3.6 incorporado sob demanda) e IA no dispositivo no Chrome 138+ desktop para translate-pdf e ai-pdf-summarizer via Translator, LanguageDetector e Summarizer.',
        ],
      },
      {
        id: 'android-1-0-3',
        platform: 'Android',
        version: '1.0.3 (build 7)',
        date: '2026-12-05',
        status: 'Produção · Google Play',
        items: [
          'Resolve caminhos reais de pastas e provedores de documentos no painel Detalhes do arquivo, exibindo uma linha separada Compartilhado de <app> quando o app de origem não expõe caminho de pasta.',
          'Restringe o registro do referenciador de intent estritamente às ações VIEW, EDIT e SEND que trazem um URI de arquivo, filtrando lojas de apps, launchers e gerenciadores de arquivos para evitar referenciadores presos em aberturas futuras.',
        ],
      },
      {
        id: 'ios-1-0-0-tf',
        platform: 'iOS (Em breve)',
        version: '1.0.0 TestFlight interno (builds 1 a 5)',
        date: '2026-12-05',
        status: 'TestFlight Interno · Ainda não na App Store',
        items: [
          'O Build 5 substituiu telas modais do leitor por uma rota explícita de NavigationStack e adicionou proteção de tempo limite/nova tentativa para evitar transições em branco.',
          'O Build 4 integrou relatórios opcionais de falhas e travamentos e validou capturas automatizadas da App Store nos 10 idiomas incluindo assinaturas CJK.',
          'Builds internos anteriores empacotaram pdfcore.xcframework, marcação com Apple PencilKit, pacote OCR vietnamita sob demanda e suporte a Mac Catalyst Apple silicon. Lançamento público na App Store em breve.',
        ],
      },
      {
        id: 'web-2026-12-05',
        platform: 'Web (robindocs.com)',
        version: 'Pacote de 44 ferramentas em 10 idiomas',
        date: '2026-12-05',
        status: 'Produção · No ar',
        items: [
          'Lançou 18 ferramentas adicionais de navegador e rotas de conversão (totalizando 44 ferramentas: 39 WASM no navegador + 5 conversores Office em RAM + 1 central de conversão = 45 páginas ativas) com URLs localizadas em 10 idiomas.',
          'Adicionou estrutura unificada de espaço de trabalho web, cartões interativos diferenciando execução local de servidor, paleta rápida de busca de ferramentas sob demanda ⌘K / /, melhorias de renderização CJK no pdfcore WASM, analítica condicionada a consentimento no EEE/UK/CH e abertura de robindocs.com para indexação em buscadores.',
        ],
      },
      {
        id: 'android-1-0-2',
        platform: 'Android',
        version: '1.0.2 (build 6)',
        date: '2026-12-05',
        status: 'Produção · Google Play',
        items: [
          'Adicionou download sob demanda de fontes CJK para formulários e alertas por caractere ausente ao digitar texto em japonês, coreano ou chinês em campos PDF.',
          'Adicionou confirmação de salvamento seguro ao sair antes de sobrescrever originais, visualização de Detalhes do arquivo, verificação de atualização no app e limites do servidor Office para PDF exclusivos do app Android (25 MB anônimo / 100 MB com login ou bilhete premiado; as ferramentas web não exigem conta e processam arquivos Office até 25 MB no servidor ou PDFs até 100 MB no navegador).',
          'Adicionou envio opcional de relatórios de crash e ANR controlado pelas chaves iniciais de consentimento de privacidade.',
        ],
      },
      {
        id: 'android-1-0-0',
        platform: 'Android',
        version: '1.0.0 (build 2)',
        date: '2026-12-04',
        status: 'Lançamento Inicial em Produção · Google Play',
        items: [
          'Lançamento inicial no Google Play de com.xlab.robindocs para Android 7.0+ (API 24, arm64-v8a) trazendo 16 ferramentas offline do pdfcore: ler, editar/anotar, assinar, preencher formulários, juntar, dividir, extrair, organizar, girar, excluir, comprimir, JPG/PNG para PDF, OCR, tarjar e proteger com AES-256.',
          'Entregou localização completa nos 10 idiomas, arquitetura com zero permissões de armazenamento ou câmera via seletores do sistema e login opcional com conta XLAB apenas no app Android (ferramentas web não exigem conta).',
        ],
      },
    ],
  },

  licenses: {
    // 51 chars (<= 60)
    title: 'Licenças Open Source do Robindocs: Pilha Permissiva',
    // 139 chars (110-158)
    description: 'Política de software aberto permissivo e licenças dos componentes do Robindocs: PDFium, qpdf, hpvcd, DOMPurify, fontes OFL e pacotes web.',
    h1: 'Licenças de código aberto e dependências',
    lead: 'O Robindocs distribui exclusivamente software de código aberto sob licenças permissivas BSD, MIT, Apache-2.0, zlib, Unicode e SIL Open Font License 1.1. Nenhuma biblioteca GPL, LGPL ou AGPL é vinculada ao pdfcore, aos aplicativos móveis ou ao pacote web em produção.',
    policyHeading: 'Política de entrega apenas permissiva',
    policyText: 'Cada dependência de terceiros empacotada nos builds do pdfcore, Android, iOS ou web é fixada por hash de commit e soma de verificação e restrita a licenças permissivas. Ferramentas offline de benchmark (como Ghostscript) ficam fora dos binários publicados. Os dados do operador legal estão na página ',
    policyLinkKey: 'about',
    policyLinkText: 'informações institucionais da XLAB e dados legais',
    policyTail: '.',
    tableHeaders: ['Componente', 'Licença', 'Papel no Robindocs'],
    groups: [
      {
        id: 'engine-core',
        h2: 'Motor pdfcore e bibliotecas nativas',
        intro: 'Componentes centrais em C++20 para renderização, edição, compressão e conformação de texto compilados para bibliotecas móveis nativas e WebAssembly.',
        rows: [
          ['PDFium', 'BSD-3-Clause', 'Leitura de PDF, renderização em blocos, anotações, formulários e extração de texto'],
          ['qpdf (v12.4.2)', 'Apache-2.0', 'Linearização de PDF, criptografia AES-128/AES-256 e salvamento criptografado compacto'],
          ['HarfBuzz (14.5.0)', 'MIT (Old MIT)', 'Conformação de escrita complexa e textos vietnamitas/CJK'],
          ['FreeType', 'FreeType Project License (FTL)', 'Rasterização de glifos e inspeção de métricas de fonte (usada sob FTL, não GPLv2)'],
          ['libjpeg-turbo', 'IJG / BSD-3-Clause / zlib', 'Decodificação e recompressão JPEG dentro do PDFium'],
          ['OpenJPEG', 'BSD-2-Clause', 'Decodificação de imagens JPEG 2000'],
          ['lcms2, simdutf', 'MIT', 'Gerenciamento de perfis de cor ICC e transcodificação rápida UTF-8/UTF-16'],
          ['libpng, zlib', 'libpng / zlib License', 'Decodificação PNG e compressão de fluxos DEFLATE'],
          ['Abseil, Highway', 'Apache-2.0', 'Utilitários padrão C++ e kernels SIMD portáveis'],
          ['ICU', 'Unicode License', 'Normalização Unicode e tratamento bidirecional de texto'],
          ['AGG 2.3', 'AGG Permissive License', 'Rasterização vetorial 2D com suavização de serrilhado'],
          ['fast_float, dragonbox', 'MIT / Apache-2.0 (LLVM exception)', 'Análise e formatação rápida de decimal para ponto flutuante'],
          ['jbig2enc (0.32)', 'Apache-2.0', 'Codificador aritmético MQ de região genérica (somente src/jbig2arith.cc; Leptonica excluído)'],
          ['Zopfli (1.0.3)', 'Apache-2.0', 'Compressão DEFLATE de alta taxa quando o chamador ativa o modo zlib forte'],
          ['Tabelas mozilla/pdf.js (v5.4.149)', 'Apache-2.0', 'Tabelas de largura de glifos e codificação das 14 fontes padrão Adobe Core14'],
        ],
      },
      {
        id: 'fonts-icons',
        h2: 'Fontes e iconografia embarcadas',
        intro: 'Tipografia e ícones vetoriais auto-hospedados com o aplicativo web, site de documentação e pacotes de fontes do motor.',
        rows: [
          ['Be Vietnam Pro', 'SIL OFL 1.1', 'Fonte principal de interface e texto com suporte completo a acentos vietnamitas'],
          ['Bricolage Grotesque', 'SIL OFL 1.1', 'Fonte de títulos usada nos cabeçalhos web e imagens Open Graph'],
          ['Noto Sans, Noto Serif, Noto Sans Devanagari', 'SIL OFL 1.1', 'Pacote de fontes alternativo do motor para formulários e anotações PDF'],
          ['Noto Sans JP, Noto Sans KR, Noto Sans SC', 'SIL OFL 1.1', 'Fontes CJK em subconjuntos para cartões Open Graph em japonês, coreano e chinês simplificado'],
          ['Liberation Sans, Serif, Mono (v2.1.5)', 'SIL OFL 1.1', 'Família de fontes padrão compatível em métricas (somente série 2.x)'],
          ['Material Symbols Rounded', 'Apache-2.0', 'Iconografia de interface em 20 px e 24 px no Android e na web'],
        ],
      },
      {
        id: 'web-packages',
        h2: 'Pacotes da aplicação web',
        intro: 'Pacotes JavaScript, TypeScript e WebAssembly permissivos entregues no frontend de robindocs.com e no worker do navegador.',
        rows: [
          ['Astro & @astrojs/react', 'MIT', 'Geração de site estático e hidratação de ilhas React'],
          ['React & React DOM', 'MIT', 'Espaço de trabalho interativo de PDF e controles de ferramentas'],
          ['fflate', 'MIT', 'Compactação ZIP rápida e empacotamento/desempacotamento OOXML e EPUB no navegador para Dividir PDF, exportação de imagens, EPUB, ZIP, PPTX e pacotes Bates ZIP'],
          ['DOMPurify (v3.5.1)', 'Apache-2.0', 'Licenciamento duplo Apache-2.0 OR MPL-2.0 (adotado sob Apache-2.0); higieniza HTML não confiável e XHTML de EPUB antes do layout em HTML para PDF e EPUB para PDF'],
          ['jsPDF & svg2pdf.js', 'MIT', 'Utilitários de conversão SVG e canvas para PDF no cliente'],
          ['marked', 'MIT', 'Análise e renderização de Markdown para conversão Markdown para PDF e saída de resumo PDF por IA'],
          ['diff', 'BSD-3-Clause', 'Comparação de linhas e texto para Comparar PDF'],
          ['UTIF2', 'MIT', 'Decodificação e codificação TIFF multipágina para TIFF para PDF e PDF para TIFF'],
          ['onnxruntime-web', 'MIT', 'Runtime de inferência OCR neural em WebAssembly no lado do cliente'],
          ['hpvcd (v0.3.6, fork incorporado)', 'BSD-3-Clause OR Apache-2.0', 'Copyright Radzivon Bartoshyk (https://github.com/awxkee/hpvcd, tag 0.3.6, 37b56dc); incorporado com guarda de 4 linhas ThreadPool::new single-threaded em wasm32 e compilado via wasm-bindgen (MIT OR Apache-2.0) para evitar libheif LGPL; carregado sob demanda apenas quando HEIC nativo e WebCodecs HEVC não estão disponíveis'],
        ],
      },
    ],
  },

  faq: {
    // 51 chars (<= 60)
    title: 'FAQ Técnico Robindocs: Offline, Limites e Segurança',
    // 138 chars (110-158)
    description: 'Respostas técnicas sobre ferramentas offline do Robindocs, memória do navegador, limites de arquivo, assinaturas incrementais e Android.',
    h1: 'Perguntas frequentes de desenvolvedores e TI',
    lead: 'Respostas para engenheiros, revisores de segurança e administradores de TI que avaliam como o Robindocs trata arquivos locais, memória do navegador, isolamento do servidor Office, assinaturas digitais e permissões móveis.',
    morePrefix: 'Dúvidas de fluxo para usuários finais estão cobertas na seção de ',
    moreLinkFaqKey: 'faq',
    moreLinkFaqText: 'perguntas frequentes dos usuários no robindocs.com',
    moreMid: ' e nos ',
    moreLinkGuideKey: 'guide',
    moreLinkGuideText: 'guias práticos por ferramenta no portal de tutoriais Robindocs',
    moreSuffix: '.',
    items: [
      {
        id: 'offline-behavior',
        q: 'Quais ferramentas do Robindocs funcionam offline?',
        a: 'Todas as 16 ferramentas do aplicativo Android lançado rodam totalmente offline usando o motor C++ nativo pdfcore, incluindo o OCR em alfabeto latino integrado. Apenas o pacote opcional de OCR vietnamita e fontes CJK extras de formulário são baixados uma vez no primeiro uso. Na web, todas as 55 ferramentas de navegador executam localmente após o carregamento: o pdfcore WebAssembly roda localmente, HEIC para PDF decodifica localmente em 3 camadas (createImageBitmap nativo no Safari, ISOBMFF + WebCodecs VideoDecoder ou hpvcd WASM incorporado sob demanda) e Traduzir PDF / Resumir PDF com IA usam a IA integrada no dispositivo do Chrome 138+ desktop após o usuário clicar para baixar pesos do modelo (recorrendo a pdf-to-text ou ocr-pdf localmente nos demais casos). As 7 ferramentas Office para PDF exigem conexão para alcançar o servidor de conversão.',
      },
      {
        id: 'where-files-go',
        q: 'Para onde vão os arquivos do usuário durante o processamento?',
        a: 'Nas 55 ferramentas de navegador e nas 16 ferramentas do app Android, os bytes do PDF e o texto extraído nunca saem do dispositivo do usuário. Ao selecionar um arquivo na página de entrada web, ele fica guardado temporariamente no armazenamento local do navegador apenas até a aba do editor carregá-lo, sendo apagado logo em seguida; as APIs de IA Traduzir e Resumir no Chrome 138+ rodam estritamente no dispositivo com zero envio externo de texto, e HEIC para PDF decodifica localmente na aba em todas as 3 camadas. Nos 7 conversores Office (Word, Excel, PowerPoint, ODT, RTF, ODS e ODP para PDF), o envio vai por HTTPS ao nosso servidor no Vietnã, permanece estritamente em RAM sem gravação em disco, roda em contêiner isolado sem acesso à internet e é apagado ao concluir ou falhar a requisição.',
      },
      {
        id: 'formats-and-limits',
        q: 'Quais são os formatos suportados e os limites de tamanho de arquivo?',
        a: 'As ferramentas WASM de navegador aceitam PDFs, e-books, marcação, pacotes ZIP e imagens de até 100 MB por arquivo (Juntar PDF e imagens para PDF aceitam até 50 arquivos e 100 MB no total). O servidor de conversão Office aceita .docx, .xlsx, .pptx, .odt, .rtf, .ods e .odp de até 25 MB, 300 páginas e 60 segundos em requisições anônimas, ou até 100 MB, 1.000 páginas e 120 segundos com conta XLAB conectada ou bilhete premiado no Android. Arquivos com macros, arquivos Office com senha e formatos legados .doc, .xls ou .ppt são recusados.',
      },
      {
        id: 'incremental-save-signatures',
        q: 'Como o Robindocs lida com assinaturas digitais existentes?',
        a: 'Nos aplicativos nativos Android e iOS, salvar alterações usa o modo de acréscimo incremental do pdfcore, que grava modificações após o marcador EOF original. Isso mantém assinaturas criptográficas anteriores verificáveis nos validadores de PDF padrão, indicando claramente que houve alteração após a assinatura. Nas ferramentas web avulsas e ações de regravação completa (como Juntar, Dividir, Comprimir ou Tarjar), gravar um novo PDF invalida assinaturas anteriores.',
      },
      {
        id: 'android-permissions',
        q: 'Por que o app Android solicita zero permissões de armazenamento ou câmera?',
        a: 'O Robindocs para Android utiliza exclusivamente o seletor de arquivos do sistema Android (Storage Access Framework), intents da folha de compartilhamento do Android e o seletor de fotos do sistema ao inserir assinaturas ou páginas. O app nunca pede acesso amplo ao armazenamento externo, câmera, microfone, localização, contatos ou ID de publicidade.',
      },
      {
        id: 'why-five-server-tools',
        q: 'Por que 7 ferramentas Office usam servidor enquanto PDF para Word roda localmente?',
        a: 'Analisar blocos de layout de um PDF para gerar Word (.docx) é feito diretamente dentro do pdfcore sem dependências externas. Já converter layouts complexos de Word, Excel, PowerPoint, ODT, RTF, ODS e ODP para PDF fiel exige um motor completo de escritório (LibreOffice dentro do Gotenberg), o que forçaria downloads de centenas de megabytes no navegador móvel. Rodar isso em servidor isolado em RAM mantém o cliente web leve sem persistência em disco.',
      },
      {
        id: 'bot-integrity-checks',
        q: 'Como o servidor de conversão verifica requisições contra abuso automatizado?',
        a: 'Antes de enviar um documento Office, clientes web concluem a checagem do Cloudflare Turnstile, clientes Android apresentam um token Firebase App Check respaldado pelo Google Play Integrity, e clientes iOS usam Apple App Attest ou DeviceCheck. Clientes verificados recebem um token de sessão de 15 minutos, e os limites de taxa do servidor operam apenas em memória sem gravar IPs nem nomes de arquivo em logs operacionais.',
      },
    ],
  },
};
