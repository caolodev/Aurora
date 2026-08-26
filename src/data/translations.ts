import {
  ServiceItem,
  TransportStep,
  MetricItem,
  ProjectCase,
  Certification,
  NewsArticle,
  OperationalHub,
  OperationalAsset,
} from "../types";
import { 
  METRICS_DATA as METRICS_DATA_PT,
  SERVICES_DATA as SERVICES_DATA_PT,
  TRANSPORT_CYCLE_STEPS as TRANSPORT_CYCLE_STEPS_PT,
  OPERATIONAL_ASSETS as OPERATIONAL_ASSETS_PT,
  CERTIFICATIONS_DATA as CERTIFICATIONS_DATA_PT,
  PROJECT_CASES as PROJECT_CASES_PT,
  NEWS_ARTICLES as NEWS_ARTICLES_PT
} from './mockData';

export const TRANSLATIONS = {
  pt: {
    // Navigation & Common
    navHome: "Início",
    navCompany: "A Empresa",
    navServices: "Serviços & Operações",
    navProjects: "Projetos",
    navInsights: "Insights",
    navContact: "Contactos",
    navAboutUs: "Quem Somos",
    navOrgStructure: "Estrutura Organizacional",
    navSocialResponsibility: "Responsabilidade Social",
    navAllServices: "Nossos Serviços",
    navOpsCapacity: "Capacidade Operacional",
    navGeoCoverage: "Cobertura Geográfica",
    navHse: "Segurança & HSE",
    btnRequestService: "Solicitar Serviço",
    status247: "Operações Offshore 24/7 Ativas",
    logisticCorridor:
      "Corredor Logístico: Luanda · Soyo · Cabinda · Houston · Lisboa",
    hotshotCentral: "Central Hot-Shot 24h:",
    certificationsStrip: "ISO 9001 · 14001 · 45001",
    footerBrandDesc:
      "All Brokerage Solutions (ABS) — Soluções integradas de transporte, agenciamento marítimo e logística offshore para a indústria petrolífera e energética.",
    footerLegal: "Todos os direitos reservados.",
    footerBackToTop: "Topo",
    footerPrivacy: "Privacidade & Compliance",
    footerTerms: "Termos de Serviço",
    footerContactsTitle: "Contactos & Bases",
    footerServicesTitle: "Serviços Especializados",
    footerCompanyTitle: "Empresa",
    btnOpenMap: "Abrir Mapa de Contactos",
    btnQuoteB2B: "+ Solicitar Cotação B2B",
    baseAddress: "Base Principal: Estrada do Porto, Luanda, Angola",

    // Hero
    heroEyebrow: "Logística Offshore · Oil & Gas",
    heroCerts: "DNV 2.7-1 · IMDG · ISO 9001",
    heroTitle: "Logística que conecta operações offshore.",
    heroDesc:
      "Transporte e soluções logísticas especializadas para o setor petrolífero e energético — do cais à plataforma.",
    heroCtaPrimary: "Solicitar Serviço",
    heroCtaSecondary: "Conhecer os Serviços",
    heroLiveOps: "Live Ops",
    heroFPSO: "FPSO Support Vessel",
    heroBasin: "Bacia do Baixo Congo",

    // Metrics
    metricsSectionTitle: "ABS em Números",

    // About Section (Home)
    aboutSecEyebrow: "SOBRE A ABS",
    aboutSecTitle: "Excelência operacional e segurança em águas profundas.",
    aboutSecText1:
      "Com mais de uma década de atuação no mercado, a ABS fornece soluções logísticas integradas e agenciamento marítimo sob os mais elevados padrões internacionais de qualidade.",
    aboutSecText2:
      "Atuamos como um braço estratégico das maiores operadoras de Oil & Gas do mundo, garantindo mitigação de riscos, gestão inteligente de ativos e zero paragens não programadas.",
    aboutSecStat1Value: "+500",
    aboutSecStat1Label: "Operações",
    aboutSecStat2Value: "100%",
    aboutSecStat2Label: "Conformidade",
    btnReadMore: "Ler Mais Sobre a Empresa",

    // Services Section (Home)
    servicesSecEyebrow: "SERVIÇOS ESPECIALIZADOS",
    servicesSecTitle: "Soluções logísticas robustas para desafios complexos.",
    servicesSecSubtitle:
      "Ativos dedicados e engenharia de movimentação para o setor energético.",
    btnDetails: "Ver Detalhes do Serviço",
    btnQuoteService: "Solicitar Cotação",
    standardsLabel: "Normas:",
    equipmentLabel: "Equipamento:",
    benefitLabel: "Benefício Chave:",

    // Transport Cycle (Como Trabalhamos)
    cycleSecEyebrow: "EFICIÊNCIA METÓDICA",
    cycleSecTitle: "O Ciclo de Transporte ABS",
    cycleSecSubtitle:
      "Processo integrado de ponta a ponta que assegura previsibilidade e integridade de cada carga.",
    cycleDeliverables: "Entregáveis:",
    cycleTiming: "Tempo Estimado:",

    // Operational Capacity (Home & Page)
    capacitySecEyebrow: "INFRAESTRUTURA & ATIVOS",
    capacitySecTitle: "Capacidade Operacional de Alta Performance",
    capacitySecSubtitle:
      "Tecnologia de ponta, frotas especializadas e bases estratégicas prontas para atuar.",
    capacityTitlePage: "Capacidade Operacional e Frota",
    capacityDescPage:
      "Ativos especializados, bases portuárias integradas e metodologia de controle de frete offshore.",

    // Geographic Coverage (Home & Page)
    coverageSecEyebrow: "PRESENÇA GLOBAL & LOCAL",
    coverageSecTitle: "Cobertura Geográfica Estratégica",
    coverageSecSubtitle:
      "Conexão direta entre os polos petrolíferos em Angola, Europa e Estados Unidos.",
    coverageTitlePage: "Cobertura Geográfica & Corredores",
    coverageDescPage:
      "Presença consolidada nos principais portos marítimos, bacias petrolíferas e nós de consolidação internacionais.",
    hubsTitle: "Nossos Hubs de Operação",
    hubActiveOps: "operações ativas",

    // HSE Section
    hseSecEyebrow: "SEGURANÇA EM PRIMEIRO LUGAR",
    hseSecTitle: "Compromisso Inegociável com HSE",
    hseSecText1:
      "A segurança humana e a proteção ambiental não são apenas metas, são os pilares da nossa cultura corporativa.",
    hseSecText2:
      "Operamos sob rígidos padrões internacionais ISO e diretrizes OGP para garantir riscos minimizados em todas as frentes de serviço.",
    btnHsePolicy: "Conhecer Política HSE",

    // Projects Section
    projectsSecEyebrow: "CASOS DE SUCESSO",
    projectsSecTitle: "Logística de Projetos Concluídos com Sucesso",
    projectsSecSubtitle:
      "Histórico comprovado de mobilizações de grande escala em prazos críticos.",
    projectLocation: "Localização:",
    projectCargo: "Carga:",
    projectWeight: "Peso:",
    projectTimeline: "Prazo:",
    projectChallenge: "O Desafio:",
    projectSolution: "A Solução:",
    projectResult: "O Resultado:",

    // CTA Final Section
    ctaSecTitle: "Pronto para otimizar a sua cadeia logística?",
    ctaSecDesc:
      "Fale com os nossos engenheiros de rota e especialistas aduaneiros para obter uma cotação técnica detalhada em menos de 2 horas.",
    ctaSecBtn1: "Solicitar Cotação B2B",
    ctaSecBtn2: "Falar com Especialista",

    // About Page (Full)
    aboutTitle: "Sobre a Empresa",
    aboutSubtitle: "All Brokerage Solutions (ABS)",
    aboutTextHero:
      "Mais de uma década na vanguarda da logística offshore, agenciamento marítimo e operações pesadas de Oil & Gas.",
    aboutOriginTitle: "ORIGEM & TRAJETÓRIA",
    aboutOriginHeading: "Uma estrutura desenhada para a precisão offshore.",
    aboutOriginText1:
      "Fundada para responder à crescente exigência técnica e de segurança da indústria de exploração e produção petrolífera, a ABS consolidou-se como um parceiro estratégico de operadoras globais e contratados EPC.",
    aboutOriginText2:
      "A nossa cultura é alicerçada na rigorosa mitigação de riscos operacionais, na integridade absoluta da cadeia de abastecimento e no investimento constante em frota com tecnologia de posicionamento dinâmico e sistemas de telemetria preditiva.",
    aboutStat1: "Mobilizações Concluídas",
    aboutStat2: "Conformidade DNV / IMO",
    aboutMissionTitle: "Missão",
    aboutMissionText:
      "Prover soluções logísticas de alto valor agregado com previsibilidade, segurança incondicional e excelência operacional para o setor energético global.",
    aboutVisionTitle: "Visão",
    aboutVisionText:
      "Ser reconhecida como a referência primária em agenciamento marítimo e logística pesada em águas profundas na Costa Ocidental Africana e rotas internacionais.",
    aboutValuesTitle: "Valores",
    aboutValue1: "Segurança Humana em 1º Lugar",
    aboutValue2: "Rigor Técnico e Engenharia",
    aboutValue3: "Integridade e Governança TRACE",
    aboutValue4: "Pontualidade Crítica (Zero Downtime)",
    aboutCtaTitle: "Quer saber como podemos apoiar a sua próxima campanha?",
    aboutCtaBtn: "Solicitar Apresentação Técnica & Cotação",

    // HSE Page (Full)
    hseTitle: "Cultura de Excelência em HSE",
    hseSubtitle: "SEGURANÇA, SAÚDE & MEIO AMBIENTE",
    hseHeroDesc:
      "Nosso compromisso inegociável com a vida, integridade operacional e preservação dos ecossistemas marinhos.",
    hsePillar1Title: "Zero LTI & Prevenção",
    hsePillar1Text:
      "Mais de 1.500.000 de horas sem acidentes com afastamento. Todos os colaboradores realizam briefings diários de segurança (Toolbox Talks) antes de qualquer manobra de carga.",
    hsePillar2Title: "Stop Work Authority",
    hsePillar2Text:
      "Poder incondicional concedido a todo e qualquer membro da equipa para parar imediatamente qualquer operação caso identifique riscos não controlados ou condições climáticas adversas.",
    hsePillar3Title: "Compromisso Ambiental",
    hsePillar3Text:
      "Gestão responsável de efluentes, utilização de óleos biodegradáveis em equipamentos hidráulicos e apoio ativo à transição energética com frotas de baixa emissão.",
    hseCertTitle: "QUADRO DE CERTIFICAÇÕES",
    hseCertSubtitle: "Auditorias e Reconhecimento Internacional",
    hseScope: "Âmbito:",

    // Contact Page (Full)
    contactTitle: "Fale com a Nossa Sala de Operações",
    contactSubtitle: "CONTACTOS & BASES OPERACIONAIS",
    contactHeroDesc:
      "Atendimento técnico 24 horas por dia, 365 dias por ano para mobilizações de emergência, agenciamento e cotações B2B.",
    contactFormTitle: "Envie uma Mensagem Direta",
    contactFormSub:
      "Preencha os dados abaixo para receber resposta da nossa equipa em menos de 2 horas.",
    contactSuccessTitle: "Mensagem Recebida com Sucesso!",
    contactSuccessDesc:
      "Obrigado pelo seu contacto. Um dos nossos gestores operacionais entrará em contacto em breve.",
    contactBtnNewMsg: "Enviar Nova Mensagem",
    contactLabelName: "Nome Completo *",
    contactLabelCompany: "Empresa / Organização *",
    contactLabelEmail: "Email Corporativo *",
    contactLabelPhone: "Telefone para Contacto *",
    contactLabelSubject: "Assunto Principal *",
    contactLabelMsg: "Descreva a sua solicitação *",
    contactPlaceholderName: "Ex: Manuel Silva",
    contactPlaceholderCompany: "Ex: Petrolífera XYZ",
    contactPlaceholderEmail: "Ex: manuel.silva@empresa.com",
    contactPlaceholderPhone: "Ex: +244 923 000 000",
    contactPlaceholderMsg:
      "Descreva detalhadamente a sua necessidade de carga ou operação...",
    contactBtnSubmit: "Enviar Mensagem Técnica",
    contactBtnSubmitting: "A enviar...",
    contactHoursTitle: "Prazos & Disponibilidade",
    contactHoursOps: "Sala de Operações: 24/7/365 ativa",
    contactHoursAdmin: "Escritório Comercial: Seg a Sex · 08h às 17h",
    contactHoursResponse: "Tempo Médio de Resposta: < 120 minutos",
    contactHoursHotline: "Hotline de Emergência:",
    contactBasesTitle: "Nossas Bases Físicas",
    contactFormErrName: "O nome do responsável é obrigatório",
    contactFormErrCompany: "O nome da empresa é obrigatório",
    contactFormErrEmail: "Por favor insira um email corporativo válido",
    contactFormErrPhone: "Telefone para contacto é obrigatório",
    contactFormErrMsg: "Descreva a sua necessidade ou solicitação",

    // Quote Modal
    quoteModalTitle: "Solicitação de Cotação Técnica B2B",
    quoteModalSub:
      "Preencha o formulário para nossa equipe de engenharia de rota elaborar uma proposta de SLA e custos.",
    quoteLabelOrigin: "Porto / Cidade de Origem *",
    quoteLabelDest: "Porto / Unidade de Destino *",
    quoteLabelWeight: "Peso Total Estimado (Kg/Toneladas) *",
    quoteLabelDims: "Dimensões (C x L x A em metros) *",
    quoteLabelDangerous: "Contém Carga Perigosa (IMDG)?",
    quoteLabelImo: "Classe IMO (se aplicável)",
    quoteLabelUrgency: "Grau de Urgência *",
    quoteLabelComments: "Notas de Engenharia ou Requisitos Especiais",
    quoteOptUrgency1: "Standard (3-7 dias)",
    quoteOptUrgency2: "Prioritário (24-48h)",
    quoteOptUrgency3: "Hot-Shot Crítico (< 24h)",
    quoteBtnSubmit: "Submeter Solicitação de Cotação",
    quoteBtnSubmitting: "A processar requisitos...",
    quoteSuccessTitle: "Solicitação Enviada com Sucesso!",
    quoteSuccessDesc:
      "O dossier da sua cotação foi registado na nossa sala de tráfego. Um engenheiro de logística irá contactá-lo nas próximas 2 horas com um plano preliminar.",
    quoteBtnClose: "Fechar Janela",

    // Organizational Structure Page (New)
    orgTitle: "Estrutura Organizacional",
    orgSubtitle: "ORGANIGRAMMA ABS SOLUTION",
    orgHeroDesc:
      "A distribuição de responsabilidades e liderança da ABS, estruturada para garantir a segurança incondicional e o rigor técnico das operações.",
    orgIntro:
      "A ABS Solution é geriva sob uma hierarquia transparente e dinâmica, onde cada departamento responde aos mais altos padrões de compliance e requisitos do setor de Oil & Gas.",
    orgBoardTitle: "Conselho de Administração",
    orgBoardDesc:
      "Definição da estratégia global, governança e compliance de alto nível.",
    orgOpsTitle: "Direção de Operações & Frota",
    orgOpsDesc:
      "Supervisão de PSVs, navios de apoio e operações de convés em alto-mar.",
    orgLogTitle: "Logística Terrestre & Projetos",
    orgLogDesc:
      "Planejamento de rotas complexas, transportes modulares e SPMT.",
    orgHseTitle: "Qualidade, Segurança & Meio Ambiente (HSE)",
    orgHseDesc:
      "Controle de conformidade ISO, treinamentos, auditorias e Stop Work Authority.",
    orgCustomsTitle: "Despacho Aduaneiro & Agenciamento",
    orgCustomsDesc:
      "Processamento prioritário, relações com autoridades portuárias e desalfandegamento.",
    orgBoardLabel: "ADMINISTRAÇÃO",
    orgOpsLabel: "OPERAÇÕES MARÍTIMAS",
    orgLogLabel: "LOGÍSTICA & PROJETOS",
    orgHseLabel: "HSE & QUALIDADE",
    orgCustomsLabel: "ADUANEIRO & LEGISLAÇÃO",

    // Social Responsibility Page (New)
    srTitle: "Responsabilidade Social & ESG",
    srSubtitle: "COMPROMISSO COM O FUTURO",
    srHeroDesc:
      "Investimos ativamente na proteção ambiental, no desenvolvimento profissional de quadros locais e no fortalecimento das comunidades onde operamos.",
    srPillarEnv: "Pilar Ambiental",
    srPillarEnvText:
      "Operar no setor offshore exige um respeito absoluto pelos oceanos. Minimizar resíduos, utilizar combustíveis de baixas emissões e adotar lubrificantes marítimos biodegradáveis nas nossas embarcações são ações diárias integradas ao nosso plano de redução de pegada ambiental.",
    srPillarSocial: "Conteúdo Local e Desenvolvimento",
    srPillarSocialText:
      'Temos orgulho de apoiar ativamente a "Angolanização" e o desenvolvimento de competências locais. Mais de 85% dos nossos colaboradores no mar e em terra são talentos locais, constantemente formados através de certificações internacionais como OPITO, LOLER e normas ISO.',
    srPillarGov: "Ética e Governança",
    srPillarGovText:
      "Mantemos tolerância zero à corrupção. A ABS é certificada pela TRACE International, garantindo um processo de fornecimento ético, auditorias regulares de conformidade e o cumprimento integral da FCPA e leis de conformidade internacional.",
    srProjectsTitle: "Iniciativas de Impacto Comunitário",
    srProjectsSubtitle:
      "Projetos ativos de apoio social e capacitação profissional.",
    srProj1Title: "Escola de Rigging Local",
    srProj1Desc:
      "Bolsas de estudo completas para jovens de comunidades costeiras aprenderem a profissão de rigger e operador de elevação, com estágio prático e certificação nas nossas bases.",
    srProj2Title: "Campanha Oceanos Limpos",
    srProj2Desc:
      "Parcerias anuais de limpeza costeira e remoção de plásticos nas zonas portuárias de Luanda e Soyo, com envolvimento ativo dos nossos tripulantes e bases.",
    srProj3Title: "Apoio a Cooperativas de Pesca",
    srProj3Desc:
      "Fornecimento de equipamentos de segurança no mar e treinamento de radiocomunicação VHF para pequenos pescadores locais nas imediações das bacias de Cabinda e Soyo.",
  },
  en: {
    // Navigation & Common
    navHome: "Home",
    navCompany: "Company",
    navServices: "Services & Operations",
    navProjects: "Projects",
    navInsights: "Insights",
    navContact: "Contact",
    navAboutUs: "About Us",
    navOrgStructure: "Organizational Structure",
    navSocialResponsibility: "Social Responsibility",
    navAllServices: "Our Services",
    navOpsCapacity: "Operational Capacity",
    navGeoCoverage: "Geographic Coverage",
    navHse: "HSE & Safety",
    btnRequestService: "Request Service",
    status247: "Offshore Operations 24/7 Active",
    logisticCorridor:
      "Logistic Corridor: Luanda · Soyo · Cabinda · Houston · Lisbon",
    hotshotCentral: "24h Hot-Shot Hotline:",
    certificationsStrip: "ISO 9001 · 14001 · 45001",
    footerBrandDesc:
      "All Brokerage Solutions (ABS) — Integrated transport solutions, marine agency, and offshore logistics for the oil & gas and energy industry.",
    footerLegal: "All rights reserved.",
    footerBackToTop: "Top",
    footerPrivacy: "Privacy & Compliance",
    footerTerms: "Terms of Service",
    footerContactsTitle: "Contacts & Bases",
    footerServicesTitle: "Specialized Services",
    footerCompanyTitle: "Company",
    btnOpenMap: "Open Contact Map",
    btnQuoteB2B: "+ Request B2B Quote",
    baseAddress: "Main Base: Estrada do Porto, Luanda, Angola",

    // Hero
    heroEyebrow: "Offshore Logistics · Oil & Gas",
    heroCerts: "DNV 2.7-1 · IMDG · ISO 9001",
    heroTitle: "Logistics connecting offshore operations.",
    heroDesc:
      "Specialized transport and logistics solutions for the oil & gas and energy sector — from quay to platform.",
    heroCtaPrimary: "Request Service",
    heroCtaSecondary: "Explore Services",
    heroLiveOps: "Live Ops",
    heroFPSO: "FPSO Support Vessel",
    heroBasin: "Lower Congo Basin",

    // Metrics
    metricsSectionTitle: "ABS in Numbers",

    // About Section (Home)
    aboutSecEyebrow: "ABOUT ABS",
    aboutSecTitle: "Operational excellence and safety in deep waters.",
    aboutSecText1:
      "With over a decade of market presence, ABS provides integrated logistics solutions and marine agency under the highest international quality standards.",
    aboutSecText2:
      "We act as a strategic partner to the world's largest Oil & Gas operators, ensuring risk mitigation, intelligent asset management, and zero unplanned downtime.",
    aboutSecStat1Value: "+500",
    aboutSecStat1Label: "Operations",
    aboutSecStat2Value: "100%",
    aboutSecStat2Label: "Compliance",
    btnReadMore: "Read More About the Company",

    // Services Section (Home)
    servicesSecEyebrow: "SPECIALIZED SERVICES",
    servicesSecTitle: "Robust logistics solutions for complex challenges.",
    servicesSecSubtitle:
      "Dedicated assets and engineering handling for the energy sector.",
    btnDetails: "View Service Details",
    btnQuoteService: "Request Quote",
    standardsLabel: "Standards:",
    equipmentLabel: "Equipment:",
    benefitLabel: "Key Benefit:",

    // Transport Cycle (Como Trabalhamos)
    cycleSecEyebrow: "METHODICAL EFFICIENCY",
    cycleSecTitle: "The ABS Transport Cycle",
    cycleSecSubtitle:
      "Integrated end-to-end process ensuring predictability and integrity of every cargo.",
    cycleDeliverables: "Deliverables:",
    cycleTiming: "Estimated Time:",

    // Operational Capacity (Home & Page)
    capacitySecEyebrow: "INFRASTRUCTURE & ASSETS",
    capacitySecTitle: "High-Performance Operational Capacity",
    capacitySecSubtitle:
      "State-of-the-art technology, specialized fleets, and strategic bases ready to deploy.",
    capacityTitlePage: "Operational Capacity and Fleet",
    capacityDescPage:
      "Specialized assets, integrated port bases, and offshore freight control methodology.",

    // Geographic Coverage (Home & Page)
    coverageSecEyebrow: "GLOBAL & LOCAL PRESENCE",
    coverageSecTitle: "Strategic Geographic Coverage",
    coverageSecSubtitle:
      "Direct connection between oil hubs in Angola, Europe, and the United States.",
    coverageTitlePage: "Geographic Coverage & Corridors",
    coverageDescPage:
      "Consolidated presence in key sea ports, oil basins, and international consolidation nodes.",
    hubsTitle: "Our Operating Hubs",
    hubActiveOps: "active operations",

    // HSE Section
    hseSecEyebrow: "SAFETY FIRST",
    hseSecTitle: "Uncompromising Commitment to HSE",
    hseSecText1:
      "Human safety and environmental protection are not just goals, they are the pillars of our corporate culture.",
    hseSecText2:
      "We operate under strict international ISO standards and OGP guidelines to ensure minimized risks on all service fronts.",
    btnHsePolicy: "Learn Our HSE Policy",

    // Projects Section
    projectsSecEyebrow: "CASE STUDIES",
    projectsSecTitle: "Logistics of Successfully Completed Projects",
    projectsSecSubtitle:
      "Proven record of large-scale mobilizations within critical timelines.",
    projectLocation: "Location:",
    projectCargo: "Cargo:",
    projectWeight: "Weight:",
    projectTimeline: "Timeline:",
    projectChallenge: "The Challenge:",
    projectSolution: "The Solution:",
    projectResult: "The Result:",

    // CTA Final Section
    ctaSecTitle: "Ready to optimize your supply chain?",
    ctaSecDesc:
      "Contact our route engineers and customs experts to get a detailed technical quote in less than 2 hours.",
    ctaSecBtn1: "Request B2B Quote",
    ctaSecBtn2: "Talk to an Expert",

    // About Page (Full)
    aboutTitle: "About the Company",
    aboutSubtitle: "All Brokerage Solutions (ABS)",
    aboutTextHero:
      "Over a decade at the forefront of offshore logistics, marine agency, and heavy Oil & Gas operations.",
    aboutOriginTitle: "ORIGIN & HISTORY",
    aboutOriginHeading: "A structure designed for offshore precision.",
    aboutOriginText1:
      "Founded to meet the increasing technical and safety demands of the oil exploration and production industry, ABS has consolidated itself as a strategic partner for global operators and EPC contractors.",
    aboutOriginText2:
      "Our culture is built on rigorous operational risk mitigation, absolute supply chain integrity, and continuous investment in a fleet with dynamic positioning technology and predictive telemetry systems.",
    aboutStat1: "Completed Mobilizations",
    aboutStat2: "DNV / IMO Compliance",
    aboutMissionTitle: "Mission",
    aboutMissionText:
      "Provide high-value logistics solutions with predictability, unconditional safety, and operational excellence for the global energy sector.",
    aboutVisionTitle: "Vision",
    aboutVisionText:
      "To be recognized as the primary reference in maritime agency and heavy deepwater logistics along the West African Coast and international routes.",
    aboutValuesTitle: "Values",
    aboutValue1: "Human Safety in 1st Place",
    aboutValue2: "Technical Rigor & Engineering",
    aboutValue3: "Ethics and TRACE Governance",
    aboutValue4: "Critical Timeliness (Zero Downtime)",
    aboutCtaTitle: "Want to know how we can support your next campaign?",
    aboutCtaBtn: "Request Technical Presentation & Quote",

    // HSE Page (Full)
    hseTitle: "HSE Culture of Excellence",
    hseSubtitle: "HEALTH, SAFETY & ENVIRONMENT",
    hseHeroDesc:
      "Our non-negotiable commitment to life, operational integrity, and preservation of marine ecosystems.",
    hsePillar1Title: "Zero LTI & Prevention",
    hsePillar1Text:
      "Over 1,500,000 hours without lost time injury. All employees perform daily safety briefings (Toolbox Talks) prior to any cargo operation.",
    hsePillar2Title: "Stop Work Authority",
    hsePillar2Text:
      "Unconditional authority granted to any team member to immediately stop operations if they identify uncontrolled risks or adverse weather conditions.",
    hsePillar3Title: "Environmental Commitment",
    hsePillar3Text:
      "Responsible effluent management, use of biodegradable hydraulic oils in equipment, and active support for energy transition with low-emission fleets.",
    hseCertTitle: "CERTIFICATIONS BOARD",
    hseCertSubtitle: "Audits and International Recognition",
    hseScope: "Scope:",

    // Contact Page (Full)
    contactTitle: "Talk to Our Operations Room",
    contactSubtitle: "CONTACTS & OPERATIONAL BASES",
    contactHeroDesc:
      "Technical support 24 hours a day, 365 days a year for emergency mobilizations, marine agency, and B2B quotes.",
    contactFormTitle: "Send a Direct Message",
    contactFormSub:
      "Fill in the details below to receive a response from our team in less than 2 hours.",
    contactSuccessTitle: "Message Received Successfully!",
    contactSuccessDesc:
      "Thank you for your contact. One of our operational managers will get in touch shortly.",
    contactBtnNewMsg: "Send New Message",
    contactLabelName: "Full Name *",
    contactLabelCompany: "Company / Organization *",
    contactLabelEmail: "Corporate Email *",
    contactLabelPhone: "Contact Phone *",
    contactLabelSubject: "Main Subject *",
    contactLabelMsg: "Describe Your Request *",
    contactPlaceholderName: "E.g., Manuel Silva",
    contactPlaceholderCompany: "E.g., XYZ Petroleum",
    contactPlaceholderEmail: "E.g., manuel.silva@company.com",
    contactPlaceholderPhone: "E.g., +244 923 000 000",
    contactPlaceholderMsg:
      "Describe your cargo or operational needs in detail...",
    contactBtnSubmit: "Send Technical Message",
    contactBtnSubmitting: "Sending...",
    contactHoursTitle: "Deadlines & Availability",
    contactHoursOps: "Operations Room: 24/7/365 active",
    contactHoursAdmin: "Commercial Office: Mon to Fri · 08am to 05pm",
    contactHoursResponse: "Average Response Time: < 120 minutes",
    contactHoursHotline: "Emergency Hotline:",
    contactBasesTitle: "Our Physical Bases",
    contactFormErrName: "Responsible name is required",
    contactFormErrCompany: "Company name is required",
    contactFormErrEmail: "Please enter a valid corporate email",
    contactFormErrPhone: "Contact phone is required",
    contactFormErrMsg: "Describe your need or request",

    // Quote Modal
    quoteModalTitle: "B2B Technical Quote Request",
    quoteModalSub:
      "Fill out the form for our route engineering team to prepare an SLA and cost proposal.",
    quoteLabelOrigin: "Origin Port / City *",
    quoteLabelDest: "Destination Port / Unit *",
    quoteLabelWeight: "Estimated Total Weight (Kg/Tons) *",
    quoteLabelDims: "Dimensions (L x W x H in meters) *",
    quoteLabelDangerous: "Contains Dangerous Goods (IMDG)?",
    quoteLabelImo: "IMO Class (if applicable)",
    quoteLabelUrgency: "Urgency Level *",
    quoteLabelComments: "Engineering Notes or Special Requirements",
    quoteOptUrgency1: "Standard (3-7 days)",
    quoteOptUrgency2: "Priority (24-48h)",
    quoteOptUrgency3: "Critical Hot-Shot (< 24h)",
    quoteBtnSubmit: "Submit Quote Request",
    quoteBtnSubmitting: "Processing requirements...",
    quoteSuccessTitle: "Request Sent Successfully!",
    quoteSuccessDesc:
      "Your quote file has been registered in our traffic room. A logistics engineer will contact you within the next 2 hours with a preliminary plan.",
    quoteBtnClose: "Close Window",

    // Organizational Structure Page (New)
    orgTitle: "Organizational Structure",
    orgSubtitle: "ABS SOLUTION ORGANIZATIONAL CHART",
    orgHeroDesc:
      "The distribution of responsibilities and leadership at ABS, structured to ensure unconditional safety and technical rigor in all operations.",
    orgIntro:
      "ABS Solution is managed under a transparent and dynamic hierarchy, where each department meets the highest compliance standards and requirements of the Oil & Gas sector.",
    orgBoardTitle: "Board of Directors",
    orgBoardDesc:
      "Definition of global strategy, governance, and high-level compliance.",
    orgOpsTitle: "Operations & Fleet Direction",
    orgOpsDesc:
      "Supervision of PSVs, support vessels, and offshore deck operations.",
    orgLogTitle: "Land Logistics & Projects",
    orgLogDesc: "Planning of complex routes, modular transports, and SPMT.",
    orgHseTitle: "Quality, Safety & Environment (HSE)",
    orgHseDesc:
      "Control of ISO compliance, training, audits, and Stop Work Authority.",
    orgCustomsTitle: "Customs Brokerage & Marine Agency",
    orgCustomsDesc:
      "Priority processing, port authority relations, and customs clearance.",
    orgBoardLabel: "ADMINISTRATION",
    orgOpsLabel: "MARITIME OPERATIONS",
    orgLogLabel: "LOGISTICS & PROJECTS",
    orgHseLabel: "HSE & QUALITY",
    orgCustomsLabel: "CUSTOMS & COMPLIANCE",

    // Social Responsibility Page (New)
    srTitle: "Social Responsibility & ESG",
    srSubtitle: "COMMITMENT TO THE FUTURE",
    srHeroDesc:
      "We actively invest in environmental protection, the professional development of local staff, and the strengthening of the communities where we operate.",
    srPillarEnv: "Environmental Pillar",
    srPillarEnvText:
      "Operating in the offshore sector demands absolute respect for the oceans. Minimizing waste, using low-emission fuels, and adopting biodegradable marine lubricants on our vessels are daily actions integrated into our environmental footprint reduction plan.",
    srPillarSocial: "Local Content & Development",
    srPillarSocialText:
      'We are proud to actively support "Angolanization" and the development of local skills. Over 85% of our staff at sea and ashore are local talent, continuously trained through international certifications such as OPITO, LOLER, and ISO standards.',
    srPillarGov: "Ethics & Governance",
    srPillarGovText:
      "We maintain zero tolerance for corruption. ABS is certified by TRACE International, ensuring an ethical supply chain, regular compliance audits, and full adherence to the FCPA and international compliance laws.",
    srProjectsTitle: "Community Impact Initiatives",
    srProjectsSubtitle:
      "Active projects for social support and professional training.",
    srProj1Title: "Local Rigging School",
    srProj1Desc:
      "Full scholarships for youth from coastal communities to learn the rigging and heavy lifting trade, with practical internship and certification at our bases.",
    srProj2Title: "Clean Oceans Campaign",
    srProj2Desc:
      "Annual partnerships for coastal cleanup and plastic removal in the port zones of Luanda and Soyo, with active involvement of our crew and bases.",
    srProj3Title: "Support to Fishing Cooperatives",
    srProj3Desc:
      "Supply of safety equipment at sea and VHF radio communication training for local small-scale fishermen near the Cabinda and Soyo basins.",
  },
  fr: {
    // Navigation & Common
    navHome: "Accueil",
    navCompany: "Entreprise",
    navServices: "Services & Opérations",
    navProjects: "Projets",
    navInsights: "Actualités",
    navContact: "Contacts",
    navAboutUs: "Qui Sommes-Nous",
    navOrgStructure: "Structure Organisationnelle",
    navSocialResponsibility: "Responsabilité Sociale",
    navAllServices: "Nos Services",
    navOpsCapacity: "Capacité Opérationnelle",
    navGeoCoverage: "Couverture Géographique",
    navHse: "Sécurité & HSE",
    btnRequestService: "Demander un Service",
    status247: "Opérations Offshore Active 24/7",
    logisticCorridor:
      "Couloir Logistique: Luanda · Soyo · Cabinda · Houston · Lisbonne",
    hotshotCentral: "Centrale Hot-Shot 24h:",
    certificationsStrip: "ISO 9001 · 14001 · 45001",
    footerBrandDesc:
      "All Brokerage Solutions (ABS) — Solutions intégrées de transport, agence maritime et logistique offshore pour l'industrie pétrolière et énergétique.",
    footerLegal: "Tous droits réservés.",
    footerBackToTop: "Haut",
    footerPrivacy: "Confidentialité & Conformité",
    footerTerms: "Conditions d'Utilisation",
    footerContactsTitle: "Contacts & Bases",
    footerServicesTitle: "Services Spécialisés",
    footerCompanyTitle: "Entreprise",
    btnOpenMap: "Ouvrir la Carte des Contacts",
    btnQuoteB2B: "+ Demander un Devis B2B",
    baseAddress: "Base Principale: Estrada do Porto, Luanda, Angola",

    // Hero
    heroEyebrow: "Logistique Offshore · Pétrole & Gaz",
    heroCerts: "DNV 2.7-1 · IMDG · ISO 9001",
    heroTitle: "La logistique qui connecte les opérations offshore.",
    heroDesc:
      "Solutions de transport et de logistique spécialisées pour le secteur du pétrole, du gaz et de l'énergie — du quai à la plateforme.",
    heroCtaPrimary: "Demander un Service",
    heroCtaSecondary: "Découvrir les Services",
    heroLiveOps: "Live Ops",
    heroFPSO: "FPSO Support Vessel",
    heroBasin: "Bassin du Bas-Congo",

    // Metrics
    metricsSectionTitle: "ABS en Chiffres",

    // About Section (Home)
    aboutSecEyebrow: "À PROPOS DE L'ABS",
    aboutSecTitle: "Excellence opérationnelle et sécurité en eaux profondes.",
    aboutSecText1:
      "Avec plus d'une décennie de présence sur le marché, l'ABS fournit des solutions logistiques intégrées et d'agence maritime selon os standards de qualité internationaux les plus élevés.",
    aboutSecText2:
      "Nous agissons en tant que partenaire stratégique des plus grands opérateurs mondiaux de Pétrole & Gaz, garantissant l'atténuation des risques, la gestion intelligente des actifs et zéro arrêt imprévu.",
    aboutSecStat1Value: "+500",
    aboutSecStat1Label: "Opérations",
    aboutSecStat2Value: "100%",
    aboutSecStat2Label: "Conformité",
    btnReadMore: "En Savoir Plus sur l'Entreprise",

    // Services Section (Home)
    servicesSecEyebrow: "SERVICES SPÉCIALISÉS",
    servicesSecTitle: "Solutions logistiques robustes pour défis complexes.",
    servicesSecSubtitle:
      "Actifs dédiés et ingénierie de manutention pour le secteur de l'énergie.",
    btnDetails: "Voir les Détails du Service",
    btnQuoteService: "Demander un Devis",
    standardsLabel: "Normes:",
    equipmentLabel: "Équipement:",
    benefitLabel: "Avantage Clé:",

    // Transport Cycle (Como Trabalhamos)
    cycleSecEyebrow: "EFFICACITÉ MÉTHODIQUE",
    cycleSecTitle: "Le Cycle de Transport ABS",
    cycleSecSubtitle:
      "Processus intégré de bout en bout assurant la prévisibilité et l'intégrité de chaque cargaison.",
    cycleDeliverables: "Livrables:",
    cycleTiming: "Temps Estimé:",

    // Operational Capacity (Home & Page)
    capacitySecEyebrow: "INFRASTRUCTURE & ACTIFS",
    capacitySecTitle: "Capacité Opérationnelle Haute Performance",
    capacitySecSubtitle:
      "Technologie de pointe, flottes spécialisées et bases stratégiques prêtes à intervenir.",
    capacityTitlePage: "Capacité Opérationnelle et Flotte",
    capacityDescPage:
      "Actifs spécialisés, bases portuaires intégrées et méthodologie de contrôle du fret offshore.",

    // Geographic Coverage (Home & Page)
    coverageSecEyebrow: "PRÉSENCE GLOBALE & LOCALE",
    coverageSecTitle: "Couverture Géographique Stratégique",
    coverageSecSubtitle:
      "Connexion directe entre les pôles pétroliers en Angola, en Europe et aux États-Unis.",
    coverageTitlePage: "Couverture Géographique & Couloirs",
    coverageDescPage:
      "Présence consolidée dans les principaux ports maritimes, bassins pétroliers et nœuds de consolidation internationaux.",
    hubsTitle: "Nos Hubs d'Opération",
    hubActiveOps: "opérations actives",

    // HSE Section
    hseSecEyebrow: "LA SÉCURITÉ D'ABORD",
    hseSecTitle: "Engagement Inébranlable envers le HSE",
    hseSecText1:
      "La sécurité humaine et la protection de l'environnement ne sont pas seulement des objectifs, ce sont les piliers de notre culture d'entreprise.",
    hseSecText2:
      "Nous opérons selon les normes strictes ISO et les directives OGP pour garantir des risques minimisés sur tous nos fronts de service.",
    btnHsePolicy: "Découvrir la Politique HSE",

    // Projects Section
    projectsSecEyebrow: "ÉTUDES DE CAS",
    projectsSecTitle: "Logistique de Projets Réalisés avec Succès",
    projectsSecSubtitle:
      "Historique prouvé de mobilisations à grande échelle dans des délais critiques.",
    projectLocation: "Emplacement:",
    projectCargo: "Cargaison:",
    projectWeight: "Poids:",
    projectTimeline: "Délai:",
    projectChallenge: "Le Défi:",
    projectSolution: "La Solution:",
    projectResult: "Le Résultat:",

    // CTA Final Section
    ctaSecTitle: "Prêt à optimiser votre chaîne logistique?",
    ctaSecDesc:
      "Contactez nos ingénieurs d'itinéraire et experts en douane pour obtenir un devis technique détaillé en moins de 2 heures.",
    ctaSecBtn1: "Demander un Devis B2B",
    ctaSecBtn2: "Parler à un Expert",

    // About Page (Full)
    aboutTitle: "À Propos de l'Entreprise",
    aboutSubtitle: "All Brokerage Solutions (ABS)",
    aboutTextHero:
      "Plus d'une décennie à l'avant-garde de la logistique offshore, de l'agence maritime et des opérations lourdes de Pétrole & Gaz.",
    aboutOriginTitle: "ORIGINE & TRAJECTOIRE",
    aboutOriginHeading: "Une structure conçue pour la précision offshore.",
    aboutOriginText1:
      "Fondée pour répondre aux exigences techniques et de sécurité croissantes de l'industrie d'exploration et de production pétrolière, l'ABS s'est consolidée comme un partenaire stratégique d'opérateurs mondiaux et de contractants EPC.",
    aboutOriginText2:
      "Notre culture est ancrée dans l'atténuation rigoureuse des risques opérationnels, l'intégrité absolue de la chaîne d'approvisionnement et l'investissement continu dans une flotte dotée de technologies de positionnement dynamique et de systèmes de télémétrie prédictive.",
    aboutStat1: "Mobilisations Réalisées",
    aboutStat2: "Conformité DNV / IMO",
    aboutMissionTitle: "Mission",
    aboutMissionText:
      "Fournir des solutions logistiques à forte valeur ajoutée avec prévisibilité, sécurité inconditionnelle et excellence opérationnelle pour le secteur mondial de l'énergie.",
    aboutVisionTitle: "Vision",
    aboutVisionText:
      "Être reconnu comme la référence principale en matière d'agence maritime et de logistique lourde en eaux profondes sur la côte ouest-africaine et les routes internationales.",
    aboutValuesTitle: "Valeurs",
    aboutValue1: "La Sécurité Humaine en 1er",
    aboutValue2: "Rigueur Technique & Ingénierie",
    aboutValue3: "Éthique et Gouvernance TRACE",
    aboutValue4: "Respect des Délais Critiques (Zéro Downtime)",
    aboutCtaTitle:
      "Vous voulez savoir comment nous pouvons soutenir votre prochaine campagne?",
    aboutCtaBtn: "Demander une Présentation Technique & un Devis",

    // HSE Page (Full)
    hseTitle: "Culture d'Excellence en HSE",
    hseSubtitle: "SANTÉ, SÉCURITÉ & ENVIRONNEMENT",
    hseHeroDesc:
      "Notre engagement non négociable envers la vie, l'intégrité opérationnelle et la préservation des écosystèmes marins.",
    hsePillar1Title: "Zéro LTI & Prévention",
    hsePillar1Text:
      "Plus de 1 500 000 heures de travail sans accident avec arrêt. Tous les employés participent à des briefings quotidiens sur la sécurité (Toolbox Talks) avant toute manipulation de cargaison.",
    hsePillar2Title: "Stop Work Authority",
    hsePillar2Text:
      "Pouvoir inconditionnel accordé à tout membre de l'équipe d'arrêter immédiatement toute opération s'il identifie des risques non contrôlés ou des conditions météorologiques défavorables.",
    hsePillar3Title: "Engagement Environnemental",
    hsePillar3Text:
      "Gestion responsable des effluents, utilisation d'huiles hydrauliques biodégradables dans les équipements et soutien actif à la transition énergétique avec des flottes à faibles émissions.",
    hseCertTitle: "TABLEAU DE CERTIFICATIONS",
    hseCertSubtitle: "Audits et Reconnaissance Internationale",
    hseScope: "Portée:",

    // Contact Page (Full)
    contactTitle: "Parlez à Notre Salle des Opérations",
    contactSubtitle: "CONTACTS & BASES OPÉRATIONNELLES",
    contactHeroDesc:
      "Assistance technique 24h/24, 365 jours par an pour les mobilisations d'urgence, l'agence maritime et les devis B2B.",
    contactFormTitle: "Envoyer un Message Direct",
    contactFormSub:
      "Remplissez les informations ci-dessous pour recevoir une réponse de notre équipe en moins de 2 heures.",
    contactSuccessTitle: "Message Reçu avec Succès !",
    contactSuccessDesc:
      "Merci pour votre message. Un de nos responsables opérationnels vous contactera sous peu.",
    contactBtnNewMsg: "Envoyer un Nouveau Message",
    contactLabelName: "Nom Complet *",
    contactLabelCompany: "Entreprise / Organisation *",
    contactLabelEmail: "E-mail Professionnel *",
    contactLabelPhone: "Téléphone de Contact *",
    contactLabelSubject: "Sujet Principal *",
    contactLabelMsg: "Décrivez Votre Demande *",
    contactPlaceholderName: "Ex: Manuel Silva",
    contactPlaceholderCompany: "Ex: XYZ Pétrole",
    contactPlaceholderEmail: "Ex: manuel.silva@entreprise.com",
    contactPlaceholderPhone: "Ex: +244 923 000 000",
    contactPlaceholderMsg:
      "Décrivez en détail vos besoins de fret ou opérationnels...",
    contactBtnSubmit: "Envoyer le Message Technique",
    contactBtnSubmitting: "Envoi en cours...",
    contactHoursTitle: "Délais & Disponibilité",
    contactHoursOps: "Salle des Opérations: Active 24/7/365",
    contactHoursAdmin: "Bureau Commercial: Lun au Ven · 08h à 17h",
    contactHoursResponse: "Temps Moyen de Réponse: < 120 minutes",
    contactHoursHotline: "Hotline d'Urgence:",
    contactBasesTitle: "Nos Bases Physiques",
    contactFormErrName: "Le nom du responsable est obligatoire",
    contactFormErrCompany: "Le nom de l'entreprise est obligatoire",
    contactFormErrEmail:
      "Veuillez saisir une adresse e-mail professionnelle valide",
    contactFormErrPhone: "Le téléphone de contact est obligatoire",
    contactFormErrMsg: "Veuillez décrire votre besoin ou demande",

    // Quote Modal
    quoteModalTitle: "Demande de Devis Technique B2B",
    quoteModalSub:
      "Remplissez le formulaire afin que notre équipe d'ingénierie d'itinéraire puisse élaborer une proposition de SLA et de coûts.",
    quoteLabelOrigin: "Port / Ville d'Origine *",
    quoteLabelDest: "Port / Unité de Destination *",
    quoteLabelWeight: "Poids Total Estimé (Kg/Tonnes) *",
    quoteLabelDims: "Dimensions (L x l x H en mètres) *",
    quoteLabelDangerous: "Contient des Marchandises Dangereuses (IMDG) ?",
    quoteLabelImo: "Classe IMO (si applicable)",
    quoteLabelUrgency: "Niveau d'Urgence *",
    quoteLabelComments: "Notes d'Ingénierie ou Exigences Particulières",
    quoteOptUrgency1: "Standard (3-7 jours)",
    quoteOptUrgency2: "Prioritaire (24-48h)",
    quoteOptUrgency3: "Hot-Shot Critique (< 24h)",
    quoteBtnSubmit: "Soumettre la Demande de Devis",
    quoteBtnSubmitting: "Traitement des critères...",
    quoteSuccessTitle: "Demande Envoyée avec Succès !",
    quoteSuccessDesc:
      "Votre demande de devis a été enregistrée. Un ingénieur logistique vous contactera dans les 2 heures avec un plan préliminaire.",
    quoteBtnClose: "Fermer la Fenêtre",

    // Organizational Structure Page (New)
    orgTitle: "Structure Organisationnelle",
    orgSubtitle: "ORGANIGRAMME DE ABS SOLUTION",
    orgHeroDesc:
      "La répartition des responsabilités et de la direction au sein d'ABS, structurée pour assurer une sécurité inconditionnelle et une rigueur technique lors de chaque opération.",
    orgIntro:
      "ABS Solution est gérée sous une hiérarchie transparente et dynamique, où chaque département répond aux normes de conformité et aux exigences les plus strictes du secteur du pétrole et du gaz.",
    orgBoardTitle: "Conseil d'Administration",
    orgBoardDesc:
      "Définition de la stratégie globale, gouvernance et conformité de haut niveau.",
    orgOpsTitle: "Direction des Opérations & de la Flotte",
    orgOpsDesc:
      "Supervision des PSV, des navires de soutien et des opérations de pont en haute mer.",
    orgLogTitle: "Logistique Terrestre & Projets",
    orgLogDesc:
      "Planification d'itinéraires complexes, transports modulaires et SPMT.",
    orgHseTitle: "Qualité, Sécurité & Environnement (HSE)",
    orgHseDesc:
      "Contrôle de la conformité ISO, formation, audits et Stop Work Authority.",
    orgCustomsTitle: "Déclaration en Douane & Agence Maritime",
    orgCustomsDesc:
      "Traitement prioritaire, relations avec les autorités portuaires et dédouanement.",
    orgBoardLabel: "ADMINISTRATION",
    orgOpsLabel: "OPÉRATIONS MARITIMES",
    orgLogLabel: "LOGISTIQUE & PROJETS",
    orgHseLabel: "HSE & QUALITÉ",
    orgCustomsLabel: "DOUANE & CONFORMITÉ",

    // Social Responsibility Page (New)
    srTitle: "Responsabilité Sociale & ESG",
    srSubtitle: "COMPROMIS AVEC L'AVENIR",
    srHeroDesc:
      "Nous investissons activement dans la protection de l'environnement, le développement professionnel des cadres locaux et le renforcement des communautés où nous opérons.",
    srPillarEnv: "Pilier Environnemental",
    srPillarEnvText:
      "Opérer dans le secteur offshore exige un respect absolu des océans. Minimiser les déchets, utiliser des carburants à faibles émissions et adopter des lubrifiants marins biodégradables sur nos navires sont des actions quotidiennes intégrées dans notre plan de réduction de l'empreinte environnementale.",
    srPillarSocial: "Contenu Local & Développement",
    srPillarSocialText:
      'Nous sommes fiers de soutenir activement l\'"angolanisation" et le développement des compétences locales. Plus de 85% de nos employés en mer et à terre sont des talents locaux, formés en permanence grâce à des certifications internationales telles que les normes OPITO, LOLER et ISO.',
    srPillarGov: "Éthique & Gouvernance",
    srPillarGovText:
      "Nous maintenons une tolérance zéro à l'égard de la corruption. ABS est certifiée par TRACE International, garantissant une chaîne d'approvisionnement éthique, des audits de conformité réguliers et le plein respect de la FCPA et des lois de conformité internationale.",
    srProjectsTitle: "Initiatives d'Impact Communautaire",
    srProjectsSubtitle:
      "Projets actifs de soutien social et de formation professionnelle.",
    srProj1Title: "École de Rigging Locale",
    srProj1Desc:
      "Bourses d'études complètes pour les jeunes des communautés côtières pour apprendre le métier de rigger et d'opérateur de levage lourd, avec stage pratique et certification dans nos bases.",
    srProj2Title: "Campagne Océans Propres",
    srProj2Desc:
      "Partenariats annuels de nettoyage côtier et d'élimination des plastiques dans les zones portuaires de Luanda et Soyo, avec la participation active de nos équipages et bases.",
    srProj3Title: "Soutien aux Coopératives de Pêche",
    srProj3Desc:
      "Fourniture d'équipements de sécurité en mer et formation en communication radio VHF pour les petits pêcheurs locaux à proximité des bassins de Cabinda et Soyo.",
  },
};

// Localized Mock Data Generators

export const getLocalizedMetrics = (lang: 'pt' | 'en' | 'fr'): MetricItem[] => {
  if (lang === 'en') {
    return [
      { value: '+10', label: 'YEARS OF EXPERIENCE', subtext: 'Continuous consolidation in the Oil & Gas sector' },
      { value: '+500', label: 'OPERATIONS COMPLETED', subtext: 'Offshore mobilizations and complex transports' },
      { value: '+20', label: 'STRATEGIC PARTNERS', subtext: 'Shipowners, operators, and major multinationals' },
      { value: '+15', label: 'OPERATIONAL AREAS', subtext: 'Logistics bases, ports, and offshore basins' },
      { value: '99.8%', label: 'SUCCESSFUL DELIVERIES', subtext: 'Compliance rate and Zero LTI incidents' }
    ];
  }
  if (lang === 'fr') {
    return [
      { value: '+10', label: 'ANNÉES D\'EXPÉRIENCE', subtext: 'Consolidation continue dans le secteur Pétrole & Gaz' },
      { value: '+500', label: 'OPÉRATIONS RÉALISÉES', subtext: 'Mobilisations offshore et transports complexes' },
      { value: '+20', label: 'PARTENAIRES STRATÉGIQUES', subtext: 'Armateurs, opérateurs et grandes multinationales' },
      { value: '+15', label: 'ZONES D\'OPÉRATION', subtext: 'Bases logistiques, ports et bassins offshore' },
      { value: '99.8%', label: 'LIVRAISONS RÉUSSIES', subtext: 'Taux de conformité et Zéro incident LTI' }
    ];
  }
  return METRICS_DATA_PT;
};

export const getLocalizedServices = (lang: 'pt' | 'en' | 'fr'): ServiceItem[] => {
  if (lang === 'en') {
    return [
      {
        id: 'transporte-offshore',
        slug: 'transporte-offshore',
        number: '01',
        title: 'Offshore Transport',
        shortDesc: 'Movement and delivery of materials and equipment to platforms, FPSOs, and drilling rigs.',
        fullDesc: 'Integrated marine operations for continuous support to offshore production and exploration units. Complete management of supply vessels (PSV, AHTS, OSRV), safe high-seas cargo transfer (bunkering and deck cargo), and full compliance with DNV codes and international maritime standards.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Ship',
        capabilities: [
          'Continuous supply to platforms and FPSOs',
          'Heavy lifting cargo transfer at sea',
          'DNV 2.7-1 / EN 12079 certified container baskets',
          'OPITO certified offshore rigging teams'
        ],
        standards: ['DNV 2.7-1', 'SOLAS / MARPOL', 'IMDG Code', 'IMO High Speed Craft'],
        equipmentTypes: ['Platform Supply Vessels (PSV)', 'Anchor Handling Tug Supply (AHTS)', 'Fast Crew Boats'],
        keyBenefit: 'On-time operational windows protecting the production line.'
      },
      {
        id: 'transporte-terrestre',
        slug: 'transporte-terrestre',
        number: '02',
        title: 'Specialized Land Transport',
        shortDesc: 'Direct and secure link between industrial assets, logistic bases, and port terminals.',
        fullDesc: 'Dedicated fleet and highly trained drivers for the road transport of industrial supplies, chemicals, and spare parts along strategic corridors. All vehicles feature satellite telemetry, licensed escorts, and active Journey Management Plans (JMP).',
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Truck',
        capabilities: [
          'Inter-base transport and port transfers',
          '24/7 real-time monitored journey management',
          'Vehicles equipped with fatigue sensors and telemetry',
          'Rigid road safety and HSE protocols'
        ],
        standards: ['ADR / Dangerous Goods Transport', 'ISO 39001 (Road Safety)', 'OGP Audited'],
        equipmentTypes: ['Euro 5/6 Tractor Trucks', 'Container Semi-trailers', 'Secure Closed Trucks'],
        keyBenefit: 'Full traceability and critical punctuality between ports and warehouses.'
      },
      {
        id: 'project-cargo',
        slug: 'project-cargo',
        number: '03',
        title: 'Project Cargo',
        shortDesc: 'Customized logistics operations and cargo projects of high technical complexity.',
        fullDesc: 'End-to-end logistics engineering for mobilizing complex exploration infrastructures, refineries, and pipelines. From route feasibility studies (Route Surveys), special permits, and priority customs clearance to the coordination of multiple simultaneous transport modes.',
        image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Boxes',
        capabilities: [
          'Route engineering studies (Route Survey & Bridge Analysis)',
          'Multimodal coordination (Sea + River + Road)',
          'Customs permits and special tax exemption handling',
          'Dedicated on-site project manager'
        ],
        standards: ['DNV-GL Marine Warranty Survey', 'ASME / OSHA Rigging Standards'],
        equipmentTypes: ['Ocean barges', 'Telescopic cranes up to 500t', 'Heavy Lift ships with onboard gear'],
        keyBenefit: 'Rigorous risk mitigation with detailed engineering studies.'
      },
      {
        id: 'heavy-oversized-cargo',
        slug: 'heavy-oversized-cargo',
        number: '04',
        title: 'Heavy / Oversized Cargo',
        shortDesc: 'Equipment of massive size, extraordinary weight, and non-standard industrial dimensions.',
        fullDesc: 'Specialists in moving process modules, subsea wet Christmas trees (XTs), manifolds, turbines, and giant electrical transformers. Utilizing self-propelled modular transporters (SPMT) and precise center of gravity calculations and sea-fastening.',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Weight',
        capabilities: [
          'Transport with hydraulic modular axles (SPMT)',
          'Center of gravity (CG) calculations and lashing plans',
          'Lifting with crawler cranes and hydraulic gantries',
          'Technical escort and coordination with road authorities'
        ],
        standards: ['EN 13000 (Cranes)', 'DNV-ST-N001 Marine Operations'],
        equipmentTypes: ['SPMT (Self-Propelled Modular Transporters)', 'Low-Bed Semi-trailers', 'Heavy Crawler Cranes'],
        keyBenefit: 'Load capacity exceeding 500 tons with millimeter precision.'
      },
      {
        id: 'armazenamento-logistica',
        slug: 'armazenamento-logistica',
        number: '05',
        title: 'Warehousing & Integrated Logistics',
        shortDesc: 'Management, technical inventory, and material handling in support bases and free zones.',
        fullDesc: 'Covered bonded warehouses and paved yards with 24/7 security, climate control for sensitive equipment, and WMS inventory tracking with barcode and RFID integration. OCTG pipe management, spare parts preservation, and high-value equipment custody.',
        image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Warehouse',
        capabilities: [
          'Paved yards with drainage for OCTG tubular products',
          'Climate-controlled warehouse for electronics and sensitive seals',
          'Real-time integrated inventory WMS system',
          'Bonded areas and accelerated customs dispatch'
        ],
        standards: ['API Spec Q1 / ISO 29001', 'NACE Preservation Guidelines'],
        equipmentTypes: ['Heavy forklifts from 16t to 45t', 'Reach Stackers', 'Industrial Overhead Cranes'],
        keyBenefit: 'Secure storage with simplified and agile customs clearing processes.'
      },
      {
        id: 'solucoes-personalizadas',
        slug: 'solucoes-personalizadas',
        number: '06',
        title: 'Customized Solutions & Hot-Shot',
        shortDesc: 'Emergency 24/7 response service to prevent non-productive downtime on active rigs.',
        fullDesc: 'Fast intervention logistics (Hot-Shot) for critical components where every minute of downtime cost hundreds of thousands of dollars. Immediate dispatch, dedicated cargo flights, offshore helicopters, and express customs clearance 24/7/365.',
        image: 'https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f1?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Zap',
        capabilities: [
          'Dedicated response team with 60-minute dispatch window',
          'Dedicated air charters and offshore helicopters',
          'On Board Courier (OBC) for micro-critical parts',
          'Priority green channel for express customs dispatch'
        ],
        standards: ['IATA Dangerous Goods Regulations', 'AOG / Rig Down Priority Protocols'],
        equipmentTypes: ['Dedicated Turboprop Aircraft', 'Express Vans with Satellite Tracking', 'Sikorsky S-92 / EC225 Helicopters'],
        keyBenefit: 'Ultra-fast reaction times saving operations from costly production shutdowns.'
      }
    ];
  }
  if (lang === 'fr') {
    return [
      {
        id: 'transporte-offshore',
        slug: 'transporte-offshore',
        number: '01',
        title: 'Transport Offshore',
        shortDesc: 'Mouvement et livraison de matériels et équipements pour plateformes, FPSO et navires de forage.',
        fullDesc: 'Opérations maritimes intégrées pour le soutien continu aux unités de production et d\'exploration offshore. Gestion complète des supply vessels (PSV, AHTS, OSRV), transfert de cargaison sécurisé en haute mer (bunkering et cargaison de pont) et conformité totale avec les codes DNV et les normes maritimes internationales.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Ship',
        capabilities: [
          'Approvisionnement continu des plateformes et FPSO',
          'Transfert de charges lourdes en haute mer',
          'Conteneurs certifiés DNV 2.7-1 / EN 12079',
          'Équipes de gréeurs offshore certifiées OPITO'
        ],
        standards: ['DNV 2.7-1', 'SOLAS / MARPOL', 'IMDG Code', 'IMO High Speed Craft'],
        equipmentTypes: ['Platform Supply Vessels (PSV)', 'Anchor Handling Tug Supply (AHTS)', 'Fast Crew Boats'],
        keyBenefit: 'Créneaux opérationnels respectés évitant toute interruption de production.'
      },
      {
        id: 'transporte-terrestre',
        slug: 'transporte-terrestre',
        number: '02',
        title: 'Transport Terrestre Spécialisé',
        shortDesc: 'Liaison directe et sécurisée entre les sites industriels, bases logistiques et terminais portuaires.',
        fullDesc: 'Flotte dédiée et chauffeurs hautement qualifiés pour le transport routier de fournitures industrielles, de produits chimiques et de pièces de rechange sur des couloirs logistiques stratégiques. Tous les véhicules disposent de la télémétrie satellite, d\'escortes agréées et de plans de gestion des trajets (JMP).',
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Truck',
        capabilities: [
          'Transport inter-bases et transferts portuaires',
          'Gestion des trajets avec surveillance en temps réel 24/7',
          'Véhicules équipés de capteurs de fatigue et de télémétrie',
          'Protocoles stricts de sécurité routière et HSE'
        ],
        standards: ['ADR / Transport de Matières Dangereuses', 'ISO 39001 (Sécurité Routière)', 'Audité OGP'],
        equipmentTypes: ['Camions Tracteurs Euro 5/6', 'Semi-remorques Porte-Conteneurs', 'Camions Fermés de Sécurité'],
        keyBenefit: 'Traçabilité complète et ponctualité critique entre les ports et les entrepôts.'
      },
      {
        id: 'project-cargo',
        slug: 'project-cargo',
        number: '03',
        title: 'Cargaison de Projet',
        shortDesc: 'Opérations logistiques personnalisées et cargaisons de projet d\'une grande complexité technique.',
        fullDesc: 'Ingénierie logistique de bout en bout pour la mobilisation d\'infrastructures complexes d\'exploration, de raffineries et de pipelines. Des études de faisabilité d\'itinéraire (Route Surveys), permis spéciaux, dédouanement prioritaire à la coordination de plusieurs modes de transport simultanés.',
        image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Boxes',
        capabilities: [
          'Études d\'ingénierie d\'itinéraire (Route Survey & Bridge Analysis)',
          'Coordination multimodale (Maritime + Fluvial + Routier)',
          'Gestion des licences douanières et exonérations fiscales spéciales',
          'Chef de projet dédié sur le terrain'
        ],
        standards: ['DNV-GL Marine Warranty Survey', 'ASME / OSHA Rigging Standards'],
        equipmentTypes: ['Barges océaniques', 'Grues télescopiques jusqu\'à 500t', 'Navires Heavy Lift avec grues de bord'],
        keyBenefit: 'Atténuation rigoureuse des risques grâce à des études d\'ingénierie détaillées.'
      },
      {
        id: 'heavy-oversized-cargo',
        slug: 'heavy-oversized-cargo',
        number: '04',
        title: 'Cargaisons Lourdes et Hors Gabarit',
        shortDesc: 'Équipements de taille massive, de poids extraordinaire et de dimensions industrielles hors normes.',
        fullDesc: 'Spécialistes de la manutention de modules de process, de têtes de puits sous-marines (XTs), de manifolds, de turbines et de transformateurs électriques géants. Utilisation de transporteurs modulaires automoteurs (SPMT) et calculs précis de centre de gravité et d\'arrimage.',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Weight',
        capabilities: [
          'Transport avec lignes d\'essieux modulaires hydrauliques (SPMT)',
          'Calcul du centre de gravité (CG) et plans de saisissage',
          'Levage avec grues sur chenilles et portiques hydrauliques',
          'Escorte technique et coordination avec les autorités routières'
        ],
        standards: ['EN 13000 (Grues)', 'DNV-ST-N001 Marine Operations'],
        equipmentTypes: ['SPMT (Self-Propelled Modular Transporters)', 'Remorques surbaissées Low-Bed', 'Heavy Crawler Cranes'],
        keyBenefit: 'Capacité de charge supérieure à 500 tonnes avec une précision millimétrique.'
      },
      {
        id: 'armazenamento-logistica',
        slug: 'armazenamento-logistica',
        number: '05',
        title: 'Entreposage & Logistique Intégrée',
        shortDesc: 'Gestion, inventaire technique et manutention de matériel dans les bases de soutien et les zones franches.',
        fullDesc: 'Entrepôts sous douane couverts et parcs pavés avec surveillance 24/7, contrôle de la température pour le matériel sensible et suivi WMS par code-barres et RFID. Gestion des tubes (OCTG), préservation des pièces de rechange et garde des équipements de haute valeur.',
        image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Warehouse',
        capabilities: [
          'Parcs pavés avec drainage pour produits tubulaires OCTG',
          'Entrepôt climatisé pour l\'électronique et les joints sensibles',
          'Système WMS avec inventaire intégré en temps réel',
          'Zones sous douane et dédouanement accéléré'
        ],
        standards: ['API Spec Q1 / ISO 29001', 'Directives de Préservation NACE'],
        equipmentTypes: ['Chariots élévateurs lourds de 16t à 45t', 'Reach Stackers', 'Ponts Roulants Industriels'],
        keyBenefit: 'Stockage sécurisé avec processus de dédouanement simplifiés et agiles.'
      },
      {
        id: 'solucoes-personalizadas',
        slug: 'solucoes-personalizadas',
        number: '06',
        title: 'Solutions Sur Mesure & Hot-Shot',
        shortDesc: 'Service d\'urgence 24/7 pour éviter les arrêts non productifs sur les installations de forage actives.',
        fullDesc: 'Logistique d\'intervention rapide (Hot-Shot) pour les composants critiques où chaque minute d\'arrêt coûte des centaines de milliers de dollars. Expédition immédiate, vols cargos dédiés, hélicoptères offshore et dédouanement express 24/7/365.',
        image: 'https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f1?auto=format&fit=crop&w=1200&q=80',
        iconName: 'Zap',
        capabilities: [
          'Équipe d\'intervention dédiée avec délai d\'expédition de 60 min',
          'Affrètements aériens dédiés et hélicoptères offshore',
          'On Board Courier (OBC) pour les pièces micro-critiques',
          'Canal vert prioritaire pour un dédouanement express'
        ],
        standards: ['Règlements IATA sur les Marchandises Dangereuses', 'Protocoles prioritaires AOG / Rig Down'],
        equipmentTypes: ['Avions turbopropulseurs dédiés', 'Fourgonnettes express avec suivi satellite', 'Hélicoptères Sikorsky S-92 / EC225'],
        keyBenefit: 'Temps de réaction ultra-rapide préservant les opérations de coûteux arrêts de production.'
      }
    ];
  }
  return SERVICES_DATA_PT;
};

export const getLocalizedTransportCycle = (lang: 'pt' | 'en' | 'fr'): TransportStep[] => {
  if (lang === 'en') {
    return [
      {
        step: '01',
        title: 'Request',
        shortDesc: 'Detailed receipt of cargo requirements, weight, dimensions, IMO class, and deadlines.',
        detailedDesc: 'The client submits technical specifications. Our route engineering team analyzes cargo parameters, load-out site conditions, and weather windows to establish the risk matrix.',
        deliverables: ['System logging', 'Preliminary feasibility analysis', 'SLA definition'],
        timing: 'Response under 2 hours'
      },
      {
        step: '02',
        title: 'Planning',
        shortDesc: 'Route engineering, HSE risk assessment, asset selection, and customs licensing.',
        detailedDesc: 'Drafting the detailed Method Statement, simulating structural stresses, lashing calculations, and submitting permits to port and maritime authorities.',
        deliverables: ['Journey Management Plan (JMP)', 'Lifting/Lashing 3D Simulation', 'Approved HSE Risk Matrix'],
        timing: '4 to 24 hours depending on complexity'
      },
      {
        step: '03',
        title: 'Cargo Prep',
        shortDesc: 'Technical inspection, industrial packing, certified rigging, and DNV containerization.',
        detailedDesc: 'Physical check at origin, packing in DNV 2.7-1 certified baskets, labeling according to the IMDG code, and issuing certificates for slings and shackles.',
        deliverables: ['Rigging Certificates (LOLER)', 'Pre-loading Checklist', 'Inspection Photo Report'],
        timing: 'Depending on batch size'
      },
      {
        step: '04',
        title: 'Transport',
        shortDesc: 'Secure mobilization via sea, road, or air with technical escorts.',
        detailedDesc: 'Beginning of transit under direct supervision of senior operators. Operating calibrated equipment with certified crew under high-security regimes.',
        deliverables: ['Bill of Lading / Waybill', 'Customs Clearance in Transit', 'Dedicated security escorts'],
        timing: 'According to planned route'
      },
      {
        step: '05',
        title: 'Tracking',
        shortDesc: 'Continuous 24/7 monitoring with satellite telemetry and milestone updates.',
        detailedDesc: 'Client access to our real-time telemetry portal. Position reports (POSREP) sent at key milestones, actively tracking speed, G-force, and weather.',
        deliverables: ['Tracking portal access', 'Automated email/SMS alerts', 'Hotline to traffic coordinator'],
        timing: 'Continuous 24/7'
      },
      {
        step: '06',
        title: 'Delivery',
        shortDesc: 'Berthing, assisted offshore lifting, and secure handover at final destination.',
        detailedDesc: 'Unloading operations at the rig, FPSO, or base under certified rigger supervision. Strict execution of Stop Work procedures if sea states exceed limits.',
        deliverables: ['Assisted unloading operations', 'Handover point inspection', 'Physical integrity verification'],
        timing: 'Executed during planned window'
      },
      {
        step: '07',
        title: 'Confirmation',
        shortDesc: 'Signature of proof of delivery, dossier closing, and performance reports.',
        detailedDesc: 'Issuing the digital Proof of Delivery (POD), reconciling customs documentation, and sending the final performance report with SLA metrics and HSE logs.',
        deliverables: ['Signed Proof of Delivery (POD)', 'Consolidated Document Dossier', 'Performance SLA Report'],
        timing: 'Available within 12h after delivery'
      }
    ];
  }
  if (lang === 'fr') {
    return [
      {
        step: '01',
        title: 'Demande',
        shortDesc: 'Réception détaillée des exigences de cargaison, poids, dimensions, classe IMO et délais.',
        detailedDesc: 'Le client soumet les spécifications techniques. Notre équipe d\'ingénierie analyse les paramètres, les conditions du site de chargement et la météo pour établir la matrice des risques.',
        deliverables: ['Enregistrement dans le système', 'Analyse préliminaire de faisabilité', 'Définition des SLA'],
        timing: 'Réponse en moins de 2 heures'
      },
      {
        step: '02',
        title: 'Planification',
        shortDesc: 'Ingénierie routière, évaluation des risques HSE, sélection d\'actifs et licences douanières.',
        detailedDesc: 'Rédaction du plan d\'exécution détaillé (Method Statement), simulation des contraintes structurelles, calcul d\'arrimage et soumission des permis aux autorités portuaires.',
        deliverables: ['Plan de Gestion de Trajet (JMP)', 'Simulation 3D de Levage/Saisissage', 'Matrice de Risque HSE approuvée'],
        timing: '4 à 24 heures selon la complexité'
      },
      {
        step: '03',
        title: 'Préparation',
        shortDesc: 'Inspection technique, emballage industriel, élingage certifié et conteneurisation DNV.',
        detailedDesc: 'Vérification physique à l\'origine, conditionnement dans des paniers certifiés DNV 2.7-1, étiquetage IMDG et délivrance des certificats pour élingues et manilles.',
        deliverables: ['Certificats d\'Élingage (LOLER)', 'Check-list de pré-chargement', 'Rapport photo d\'inspection'],
        timing: 'Selon la taille du lot'
      },
      {
        step: '04',
        title: 'Transport',
        shortDesc: 'Mobilisation sécurisée par voie maritime, routière ou aérienne avec escortes techniques.',
        detailedDesc: 'Début du transit sous la supervision directe d\'opérateurs seniors. Utilisation d\'équipements calibrés avec un équipage certifié sous régime de haute sécurité.',
        deliverables: ['Connaissement / Lettre de voiture', 'Dédouanement en transit', 'Escortes de sécurité dédiées'],
        timing: 'Selon l\'itinéraire planifié'
      },
      {
        step: '05',
        title: 'Suivi',
        shortDesc: 'Surveillance 24/7 par télémétrie satellite et rapports d\'étape.',
        detailedDesc: 'Accès client à notre portail de télémétrie en temps réel. Rapports de position (POSREP) envoyés aux étapes clés, avec suivi actif de la vitesse et de la météo.',
        deliverables: ['Accès au portail de suivi', 'Alertes e-mail/SMS automatisées', 'Ligne directe avec le coordinateur'],
        timing: 'Continu 24/7'
      },
      {
        step: '06',
        title: 'Livraison',
        shortDesc: 'Accostage, levage offshore assisté et transfert sécurisé à destination.',
        detailedDesc: 'Opérations de déchargement sur la plateforme, le FPSO ou la base sous la supervision d\'un gréeur certifié. Arrêt de travail immédiat si l\'état de la mer dépasse les limites.',
        deliverables: ['Opérations de déchargement assistées', 'Inspection au point de livraison', 'Vérification de l\'intégrité physique'],
        timing: 'Exécuté dans le créneau prévu'
      },
      {
        step: '07',
        title: 'Confirmation',
        shortDesc: 'Signature de la preuve de livraison, clôture du dossier et rapport de performance.',
        detailedDesc: 'Délivrance de la preuve de livraison numérique (POD), rapprochement de la douane et rapport final avec indicateurs SLA et sécurité.',
        deliverables: ['Preuve de Livraison (POD) signée', 'Dossier documentaire consolidé', 'Rapport de performance SLA'],
        timing: 'Disponible dans les 12h après livraison'
      }
    ];
  }
  return TRANSPORT_CYCLE_STEPS_PT;
};

export const getLocalizedAssets = (lang: 'pt' | 'en' | 'fr'): OperationalAsset[] => {
  if (lang === 'en') {
    return [
      {
        id: 'frota-maritima',
        title: 'Dedicated Maritime Fleet',
        capacity: '12 Active Vessels',
        description: 'Modern offshore support vessels (PSV / AHTS) equipped with DP-2 dynamic positioning and spacious decks.',
        icon: 'Anchor',
        features: ['DP-2 Dynamic Positioning', 'Deck capacity up to 1,000m²', 'FiFi 1 firefighting systems', 'Wave-compensated offshore cranes']
      },
      {
        id: 'frota-terrestre',
        title: 'Heavy & Modular Fleet',
        capacity: '+45 Traction Units',
        description: 'High-power tractor trucks, low-bed semi-trailers, extendable trailers, and SPMT self-propelled modular axles.',
        icon: 'Truck',
        features: ['SPMT modular axles up to 500t', 'Satellite telemetry & AI cameras', 'Ultra-low drop decks (30cm)', 'Adjustable hydraulic suspension']
      },
      {
        id: 'bases-logisticas',
        title: 'Support Bases & Warehouses',
        capacity: '85,000 m² Total Area',
        description: 'Integrated logistics complexes near major ports with private berths and bonded warehouses.',
        icon: 'Building2',
        features: ['Paved yards with tube drainage', 'Climate-controlled WMS warehouses', '24/7 armed security & IP CCTV', 'Free zones & customs warehouse']
      },
      {
        id: 'equipamento-elevacao',
        title: 'Certified Lifting Equipment',
        capacity: 'Capacity up to 600 Tons',
        description: 'Mobile cranes, heavy reach stackers, and rigging accessories 100% LOLER inspected.',
        icon: 'Compass',
        features: ['Liebherr telescopic cranes', 'DNV 2.7-1 certified lift cages', 'Wireless load cells for calibration', 'Bi-annual third-party inspections']
      }
    ];
  }
  if (lang === 'fr') {
    return [
      {
        id: 'frota-maritima',
        title: 'Flotte Maritime Dédiée',
        capacity: '12 Navires Actifs',
        description: 'Navires de soutien offshore modernes (PSV / AHTS) équipés de positionnement dynamique DP-2 et de ponts spacieux.',
        icon: 'Anchor',
        features: ['Positionnement Dynamique DP-2', 'Capacité de pont jusqu\'à 1 000m²', 'Systèmes de lutte anti-incendie FiFi 1', 'Grues offshore compensées par la houle']
      },
      {
        id: 'frota-terrestre',
        title: 'Flotte Lourde & Modulaire',
        capacity: '+45 Unités de Traction',
        description: 'Camions tracteurs haute puissance, semi-remorques surbaissées, remorques extensibles et modules SPMT automoteurs.',
        icon: 'Truck',
        features: ['Essieux modulaires SPMT jusqu\'à 500t', 'Télémétrie satellite & caméras IA', 'Plateaux ultra-bas (30cm)', 'Suspension hydraulique réglable']
      },
      {
        id: 'bases-logisticas',
        title: 'Bases de Soutien & Entrepôts',
        capacity: '85 000 m² de Surface Totale',
        description: "Complexes logistiques intégrés près des grands ports avec postes d'accostage privés et entrepôts sous douane.",
        icon: 'Building2',
        features: ['Parcs pavés avec drainage pour tubes', 'Entrepôts climatisés sous WMS', 'Surveillance armée 24/7 & CCTV IP', "Zones franches & entrepôt sous douane"]
      },
      {
        id: 'equipamento-elevacao',
        title: 'Équipements de Levage Certifiés',
        capacity: "Capacité jusqu'à 600 Tonnes",
        description: 'Grues mobiles, reach stackers lourds et accessoires de gréement inspectés à 100% selon la norme LOLER.',
        icon: 'Compass',
        features: ['Grues télescopiques Liebherr', 'Cages et paniers de levage certifiés DNV 2.7-1', 'Dyna-mètres sans fil pour étalonnage', 'Inspections semestrielles par tiers']
      }
    ];
  }
  return OPERATIONAL_ASSETS_PT;
};

export const getLocalizedCertifications = (lang: 'pt' | 'en' | 'fr'): Certification[] => {
  if (lang === 'en') {
    return [
      {
        code: 'ISO 9001:2015',
        title: 'Quality Management System',
        category: 'Operational Quality',
        status: 'Ativo' as const,
        description: 'Audit and strict compliance across all forwarding, transport, and logistics processes.',
        issuer: 'Bureau Veritas',
        scope: 'Global scope for cargo handling and international freight forwarding'
      },
      {
        code: 'ISO 14001:2015',
        title: 'Environmental Management System',
        category: 'Sustainability',
        status: 'Ativo' as const,
        description: 'Carbon footprint minimization, wastewater treatment, and pollution prevention in coastal waters.',
        issuer: 'DNV-GL',
        scope: 'Port operations, logistics storage yards, and maritime fleet support'
      },
      {
        code: 'ISO 45001:2018',
        title: 'Occupational Health and Safety',
        category: 'HSE & Safety',
        status: 'Ativo' as const,
        description: 'Gold standard for hazard elimination, Zero Accident culture, and protection of all personnel.',
        issuer: "Lloyd's Register",
        scope: 'All operational bases, road logistics routes, and offshore work fronts'
      },
      {
        code: 'DNV 2.7-1 / EN 12079',
        title: 'Offshore Containerization',
        category: 'Maritime Compliance',
        status: 'Auditado 2026' as const,
        description: 'Approval of cargo carrying units, baskets, and containers for dynamic offshore lifting.',
        issuer: 'Det Norske Veritas',
        scope: 'Dry cargo containers, chemical tanks, and tubular transportation baskets'
      },
      {
        code: 'IMDG Code / IATA DGR',
        title: 'Dangerous Goods Transport',
        category: 'Regulatory Compliance',
        status: 'Renovação Contínua' as const,
        description: 'Certified experts for the classification, packaging, and shipping of hazardous substances (Classes 1 to 9).',
        issuer: 'IMO / IATA',
        scope: 'Drilling chemicals, explosives, and compressed gases'
      },
      {
        code: 'TRACE International',
        title: 'Anti-Bribery & Governance',
        category: 'Ethics & Compliance',
        status: 'Ativo' as const,
        description: 'Corporate transparency, vendor due diligence, and strict compliance with the FCPA and local anti-corruption laws.',
        issuer: 'TRACE Global',
        scope: 'Annual auditing of business integrity practices'
      }
    ];
  }
  if (lang === 'fr') {
    return [
      {
        code: 'ISO 9001:2015',
        title: 'Système de Gestion de la Qualité',
        category: 'Qualité Opérationnelle',
        status: 'Ativo' as const,
        description: "Audit et conformité stricte dans tous les processus de transit, transport et logistique.",
        issuer: 'Bureau Veritas',
        scope: "Portée mondiale pour la manutention du fret et l'expédition internationale"
      },
      {
        code: 'ISO 14001:2015',
        title: 'Système de Management Environnemental',
        category: 'Durabilité',
        status: 'Ativo' as const,
        description: "Minimisation de l'empreinte carbone, gestion des effluents et prévention de la pollution des eaux côtières.",
        issuer: 'DNV-GL',
        scope: 'Soutien de la flotte maritime et parcs logistiques'
      },
      {
        code: 'ISO 45001:2018',
        title: 'Santé et Sécurité au Travail',
        category: 'Sécurité & HSE',
        status: 'Ativo' as const,
        description: "Norme d'excellence pour l'élimination des dangers, culture du Zéro Accident et protection de tous.",
        issuer: "Lloyd's Register",
        scope: 'Toutes les bases opérationnelles, lignes routières et chantiers offshore'
      },
      {
        code: 'DNV 2.7-1 / EN 12079',
        title: 'Conteneurisation Offshore',
        category: 'Conformité Maritime',
        status: 'Auditado 2026' as const,
        description: 'Homologation des conteneurs, paniers et récipients pour le levage dynamique en haute mer.',
        issuer: 'Det Norske Veritas',
        scope: 'Conteneurs de fret sec, citernes chimiques et paniers de transport de tubes'
      },
      {
        code: 'IMDG Code / IATA DGR',
        title: 'Transport de Marchandises Dangereuses',
        category: 'Conformité Réglementaire',
        status: 'Renovação Contínua' as const,
        description: "Experts certifiés pour la classification, l'emballage et le transport de matières dangereuses (Classes 1 à 9).",
        issuer: 'IMO / IATA',
        scope: 'Produits chimiques de forage, explosifs et gaz comprimés'
      },
      {
        code: 'TRACE International',
        title: 'Anti-Corruption & Gouvernance',
        category: 'Éthique & Conformité',
        status: 'Ativo' as const,
        description: "Certificat de transparence de l'entreprise, intégrité des fournisseurs et conformité à la FCPA.",
        issuer: 'TRACE Global',
        scope: "Audit annuel de l'intégrité des affaires"
      }
    ];
  }
  return CERTIFICATIONS_DATA_PT;
};


export const getLocalizedProjects = (lang: 'pt' | 'en' | 'fr'): ProjectCase[] => {
  if (lang === 'en') {
    return [
      {
        id: 'case-01',
        slug: 'mobilizacao-subsea-critica-fpso-aguas-ultra-profundas',
        title: 'Critical Subsea Mobilization for FPSO in Ultra-Deep Waters',
        category: 'Offshore' as const,
        location: 'Lower Congo Basin / Block 31',
        cargoType: 'Subsea Manifold and Wet Christmas Trees (XTs)',
        weight: '340 Tons',
        timeline: '48-Hour Operational Window',
        result: '100% compliance, zero rig delay, and zero incidents.',
        description: 'Full coordination of port receipt, marshalling yard preparation, and load-out onto an offshore support vessel (PSV) for installation in water depths of 2,000 meters.',
        challenge: 'Handling ultra-heavy parts with a maximum tilt tolerance of 1.5° during severe winter sea states.',
        solution: 'Custom lashing and seafastening design with 16 DNV certified high-strength slings and hydrodynamic simulation.',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
        badge: 'COMPLEX OFFSHORE OPERATION'
      },
      {
        id: 'case-02',
        slug: 'heavy-lift-transformador-eletrico-180t',
        title: 'Heavy Lift Transport of 180t Power Transformer',
        category: 'Heavy Lift' as const,
        location: 'Port of Luanda → Soyo Support Base',
        cargoType: '400kV High-Voltage Main Power Transformer',
        weight: '180 Tons (Length: 14.2m)',
        timeline: '5 Days with Technical Escorts',
        result: '460 km route completed 12 hours ahead of schedule.',
        description: 'Multimodal operation combining port discharge with floating cranes, trailer transfer onto 14 modular hydraulic SPMT axles, and road haulage under escort.',
        challenge: 'Crossing 6 bridges with severe axle-load limitations and bypassing medium-voltage electrical lines along the motorway.',
        solution: 'Preliminary 3D laser-scanning path surveys and distribution steel plating laid over bridge structures.',
        image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
        badge: 'SPECIALIZED HEAVY LIFT'
      },
      {
        id: 'case-03',
        slug: 'hot-shot-aereo-maritimo-valvula-controlo-subsea',
        title: 'Air & Maritime Hot-Shot for Critical Subsea Control Valve',
        category: 'Hot-Shot' as const,
        location: 'Houston (USA) → Lisbon → Luanda → Drilling Rig',
        cargoType: 'Critical Subsea Safety Blowout Preventer (BOP) Component',
        weight: '4.8 Tons',
        timeline: '34 Hours Total Turnaround',
        result: 'Prevented rig shutdown, saving the operator over $1.8M USD in non-productive downtime costs.',
        description: 'Emergency activation of the ABS Hot-Shot team at 02:00 AM on Saturday. Dedicated air charter, runway express clearing, and direct helicopter load-out to the rig.',
        challenge: 'Normal customs clearance and maritime transport would take 8 working days.',
        solution: 'Emergency pre-arrival customs release protocols and direct helicopter hoisting transfer.',
        image: 'https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f1?auto=format&fit=crop&w=1200&q=80',
        badge: '24/7 HOT-SHOT'
      }
    ];
  }
  if (lang === 'fr') {
    return [
      {
        id: 'case-01',
        slug: 'mobilizacao-subsea-critica-fpso-aguas-ultra-profundas',
        title: 'Mobilisation Sous-Marine Critique pour FPSO en Eaux Ultra-Profondes',
        category: 'Offshore' as const,
        location: 'Bassin du Bas-Congo / Bloc 31',
        cargoType: 'Manifold sous-marin et têtes de puits sous-marines (XTs)',
        weight: '340 Tonnes',
        timeline: 'Fenêtre Opérationnelle de 48 Heures',
        result: '100% de conformité technique, aucun retard sur le forage et aucun incident.',
        description: "Coordination intégrale pour la réception portuaire, la préparation dans le parc sous douane et le chargement sur un navire de soutien offshore (PSV) pour installation par 2 000 mètres de fond.",
        challenge: "Manutention de pièces ultra-lourdes avec une tolérance d'inclinaison maximale de 1,5° pendant une mer forte d'hiver.",
        solution: "Conception d'arrimage sur mesure avec 16 élingues haute résistance certifiées DNV et simulation hydrodynamique.",
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
        badge: 'OPÉRATION OFFSHORE COMPLEXE'
      },
      {
        id: 'case-02',
        slug: 'heavy-lift-transformador-eletrico-180t',
        title: 'Transport Heavy Lift de Transformateur Électrique de 180t',
        category: 'Heavy Lift' as const,
        location: 'Port de Luanda → Base de Soutien du Soyo',
        cargoType: 'Transformateur Électrique de Puissance 400kV',
        weight: '180 Tonnes (Longueur : 14.2m)',
        timeline: '5 Jours sous Escorte Technique',
        result: 'Trajet de 460 km terminé 12 heures avant le délai contractuel.',
        description: "Opération multimodale combinant déchargement portuaire par grue flottante, transfert sur 14 lignes d'essieux modulaires hydrauliques SPMT et transport routier de nuit sous escorte.",
        challenge: "Traversée de 6 ponts avec restrictions de charge par essieu et contournement de lignes électriques le long de la route.",
        solution: "Étude préliminaire par scan laser 3D et plaques d'acier distributrices de charge posées sur les ponts.",
        image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
        badge: 'HEAVY LIFT SPÉCIALISÉ'
      },
      {
        id: 'case-03',
        slug: 'hot-shot-aereo-maritimo-valvula-controlo-subsea',
        title: 'Opération Hot-Shot Aérienne et Maritime pour Valve de Contrôle Subsea',
        category: 'Hot-Shot' as const,
        location: 'Houston (USA) → Lisbonne → Luanda → Navire de Forage',
        cargoType: 'Composant de sécurité critique subsea (BOP Component)',
        weight: '4.8 Tonnes',
        timeline: '34 Heures de Turnaround Global',
        result: "Prévention d'un arrêt de la plateforme permettant au client d'économiser plus de 1,8M USD en coûts de downtime.",
        description: "Activation d'urgence de l'équipe Hot-Shot de l'ABS à 02h00 du matin un samedi. Affrètement aérien, dédouanement prioritaire sur piste et héliportage direct.",
        challenge: "Le dédouanement standard et le transport maritime classique auraient nécessité 8 jours ouvrables.",
        solution: "Protocole de pré-dédouanement d'urgence et héliportage direct de charges élinguées.",
        image: 'https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f1?auto=format&fit=crop&w=1200&q=80',
        badge: 'HOT-SHOT 24/7'
      }
    ];
  }
  return PROJECT_CASES_PT;
};

export const getLocalizedNews = (lang: 'pt' | 'en' | 'fr'): NewsArticle[] => {
  if (lang === 'en') {
    return [
      {
        id: 'art-01',
        slug: 'abs-reforca-frota-maritima-navio-psv-dp2',
        title: 'ABS reinforces fleet with next-generation DP-2 PSV vessel',
        date: 'August 14, 2026',
        category: 'Fleet Expansion',
        readTime: '4 min read',
        summary: 'The new 4,000 DWT vessel was customized to support drilling campaigns in ultra-deep waters.',
        content: [
          'As part of our fleet modernization plan, ABS officially commissioned a new Platform Supply Vessel (PSV) with a 1,000m² cargo deck and dynamic positioning class 2 (DP-2).',
          'The vessel features eco-efficient hybrid propulsion, reducing fuel consumption and CO2 emissions by up to 18% compared to standard designs.',
          'The ship is already mobilized supporting deepwater exploration drills on Blocks 17 and 32.'
        ],
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        author: 'Marine Operations Department'
      },
      {
        id: 'art-02',
        slug: 'desafios-logistica-materiais-perigosos-imdg-offshore',
        title: 'Challenges in IMDG dangerous goods logistics for offshore units',
        date: 'July 28, 2026',
        category: 'Technical Paper / HSE',
        readTime: '6 min read',
        summary: 'Detailed study on how rigorous chemical segregation planning prevents major deck incidents.',
        content: [
          'Handling drilling fluids, corrosion inhibitors, and high-pressure gas cylinders requires strict adherence to the International Maritime Dangerous Goods (IMDG) Code.',
          'At ABS, all offshore containers go through a triple-check: structural integrity DNV 2.7-1, lift sling certificates, and compatibility stowing.',
          'Our "Stop Work Authority" policy empowers every ground operator to pause load operations if labeling anomalies are identified.'
        ],
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        author: 'Safety & Compliance Department'
      },
      {
        id: 'art-03',
        slug: 'abs-atinge-marco-1500000-horas-sem-acidentes-lti',
        title: 'ABS achieves historic milestone of 1,500,000 hours without a Lost Time Injury (LTI)',
        date: 'July 10, 2026',
        category: 'HSE Award',
        readTime: '3 min read',
        summary: "Preventive safety culture and continuous training reinforce the company's absolute commitment to life.",
        content: [
          'It is with great pride that ABS announces the milestone of 1.5 million consecutive man-hours without recording a single Lost Time Injury (LTI).',
          'This milestone reflects the unconditional dedication of our sea and shore teams to the highest standards of the global oil industry.',
          'Congratulations to all employees and partners building a highly reliable operation every day.'
        ],
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
        author: 'Executive HSE Committee'
      }
    ];
  }
  if (lang === 'fr') {
    return [
      {
        id: 'art-01',
        slug: 'abs-reforca-frota-maritima-navio-psv-dp2',
        title: 'ABS renforce sa flotte avec un navire PSV DP-2 de dernière génération',
        date: '14 Août, 2026',
        category: 'Expansion de la Flotte',
        readTime: '4 min de lecture',
        summary: 'Le nouveau navire de 4 000 DWT a été spécialement adapté pour soutenir des projets de forage en eaux ultra-profondes.',
        content: [
          "Dans le cadre de son plan de modernisation, ABS a officialisé la mise en service d'un nouveau Platform Supply Vessel (PSV) doté d'une surface de pont de 1 000m² et de positionnement dynamique DP-2.",
          "Le navire est équipé d'une propulsion hybride éco-efficace, réduisant la consommation de carburant et les émissions de CO2 de 18% par rapport aux modèles classiques.",
          'Le navire est déjà mobilisé pour soutenir les campagnes de forage offshore des blocs 17 et 32.'
        ],
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        author: 'Direction des Opérations Maritimes'
      },
      {
        id: 'art-02',
        slug: 'desafios-logistica-materiais-perigosos-imdg-offshore',
        title: "Défis de la logistique des marchandises dangereuses (IMDG) pour l'offshore",
        date: '28 Juillet, 2026',
        category: 'Article Technique / HSE',
        readTime: '6 min de lecture',
        summary: 'Analyse détaillée sur la planification rigoureuse de la ségrégation chimique pour prévenir les accidents.',
        content: [
          "La manutention de fluides de forage, d'inhibiteurs de corrosion et de bouteilles de gaz exige le respect du Code Maritime International des Marchandises Dangereuses (IMDG).",
          "Chez ABS, tous les conteneurs offshore font l'objet d'une triple vérification : intégrité DNV 2.7-1, certificats d'élingues et compatibilité de l'arrimage.",
          '"Stop Work Authority" garantit que tout opérateur a le devoir d\'arrêter la manutention en cas d\'anomalies.'
        ],
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
        author: 'Département Sécurité & Conformité'
      },
      {
        id: 'art-03',
        slug: 'abs-atinge-marco-1500000-horas-sem-acidentes-lti',
        title: 'ABS franchit le cap historique de 1 500 000 heures sans accident avec arrêt (LTI)',
        date: '10 Juillet, 2026',
        category: 'Reconnaissance HSE',
        readTime: '3 min de lecture',
        summary: "La culture de prévention et la formation continue réaffirment l'engagement inébranlable envers la vie.",
        content: [
          "C'est avec une grande fierté qu'ABS annonce avoir franchi le cap des 1,5 million d'heures de travail consécutives sans aucun Accident avec Arrêt (LTI).",
          "Cette étape reflète le dévouement inconditionnel de toutes nos équipes de mer et de terre aux normes les plus strictes de l'industrie pétrolière.",
          'Félicitations à tous les collaborateurs qui construisent quotidiennement une opération de haute fiabilité.'
        ],
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
        author: 'Comité Exécutif HSE'
      }
    ];
  }
  return NEWS_ARTICLES_PT;
};

