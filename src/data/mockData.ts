import  type { 
  ServiceItem, 
  TransportStep, 
  MetricItem, 
  ProjectCase, 
  Certification, 
  NewsArticle, 
  OperationalHub,
  OperationalAsset 
} from '../types';

export const METRICS_DATA: MetricItem[] = [
  { value: '+10', label: 'ANOS DE EXPERIÊNCIA', subtext: 'Consolidação contínua no setor de Oil & Gas' },
  { value: '+500', label: 'OPERAÇÕES REALIZADAS', subtext: 'Mobilizações offshore e transportes complexos' },
  { value: '+20', label: 'PARCEIROS ESTRATÉGICOS', subtext: 'Armadores, operadoras e grandes multinacionais' },
  { value: '+15', label: 'ÁREAS DE OPERAÇÃO', subtext: 'Bases logísticas, portos e bacias offshore' },
  { value: '99.8%', label: 'ENTREGAS COM SUCESSO', subtext: 'Índice de conformidade e Zero Acidentes LTI' },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'transporte-offshore',
    number: '01',
    title: 'Transporte Offshore',
    shortDesc: 'Movimentação e entrega de materiais e equipamentos para plataformas, FPSOs e sondas marítimas.',
    fullDesc: 'Operações marítimas integradas para suporte contínuo a unidades de produção e exploração offshore. Gerenciamento completo de supply vessels (PSV, AHTS, OSRV), transferência segura em alto-mar (bunkering e deck cargo) e conformidade integral com os códigos DNV e normas marítimas internacionais.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Ship',
    capabilities: [
      'Abastecimento contínuo de plataformas e FPSOs',
      'Transferência de cargas pesadas em alto-mar',
      'Contentores certificados DNV 2.7-1 / EN 12079',
      'Equipas de rigging offshore com certificação OPITO'
    ],
    standards: ['DNV 2.7-1', 'SOLAS / MARPOL', 'IMDG Code', 'IMO High Speed Craft'],
    equipmentTypes: ['Platform Supply Vessels (PSV)', 'Anchor Handling Tug Supply (AHTS)', 'Fast Crew Boats'],
    keyBenefit: 'Janelas operacionais pontuais sem interrupção na linha de produção.'
  },
  {
    id: 'transporte-terrestre',
    number: '02',
    title: 'Transporte Terrestre Especializado',
    shortDesc: 'Ligação direta e segura entre instalações industriais, bases logísticas e terminais portuários.',
    fullDesc: 'Frota dedicada e motoristas altamente treinados para o transporte rodoviário de suprimentos industriais, químicos e peças de reposição em corredores logísticos estratégicos. Todos os veículos contam com telemetria por satélite, escolta credenciada e planos de gestão de viagem (Journey Management Plan - JMP).',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Truck',
    capabilities: [
      'Transporte inter-bases e transferência portuária',
      'Gestão de viagens com monitoramento 24/7 em tempo real',
      'Veículos com sensores de fadiga e telemetria',
      'Protocolos rígidos de segurança viária e HSE'
    ],
    standards: ['ADR / Transporte de Matérias Perigosas', 'ISO 39001 (Segurança Viária)', 'Auditorias OGP'],
    equipmentTypes: ['Camiões Tratores Euro 5/6', 'Semirreboques Porta-Contentores', 'Camiões Fechados de Segurança'],
    keyBenefit: 'Rastreabilidade total e pontualidade crítica entre portos e armazéns.'
  },
  {
    id: 'project-cargo',
    number: '03',
    title: 'Project Cargo',
    shortDesc: 'Cargas de projeto e operações logísticas personalizadas de elevada complexidade técnica.',
    fullDesc: 'Engenharia logística de ponta a ponta para mobilização de infraestruturas completas de exploração, refinarias e gasodutos. Desde estudos prévios de viabilidade de rota (Route Surveys), licenças especiais, desalfandegamento prioritário até a coordenação de múltiplos modais simultâneos.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Boxes',
    capabilities: [
      'Estudos de engenharia de rota (Route Survey & Bridge Analysis)',
      'Coordenação multimodal (Marítimo + Fluvial + Rodoviário)',
      'Gestão de licenças alfandegárias e isenções especiais',
      'Gestor de projeto dedicado no terreno'
    ],
    standards: ['DNV-GL Marine Warranty Survey', 'ASME / OSHA Rigging Standards'],
    equipmentTypes: ['Barges oceânicas', 'Gruas telescópicas até 500t', 'Navios Heavy Lift com guindastes de bordo'],
    keyBenefit: 'Mitigação rigorosa de riscos com estudos de engenharia detalhados.'
  },
  {
    id: 'heavy-oversized-cargo',
    number: '04',
    title: 'Heavy / Oversized Cargo',
    shortDesc: 'Equipamentos de grande porte, peso extraordinário e dimensões fora do padrão industrial.',
    fullDesc: 'Especialistas na movimentação de módulos de processo, árvores de natal molhadas (X-mas trees), colectores submarinos (manifolds), turbinas e transformadores elétricos gigantescos. Utilização de linhas de eixos modulares autopropulsadas (SPMT) e cálculo preciso de centro de gravidade e amarração.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Weight',
    capabilities: [
      'Transporte com linhas de eixos modulares hidráulicas (SPMT)',
      'Cálculo de centro de gravidade (CG) e planos de peação',
      'Içamento com guindastes de esteira e pórticos hidráulicos',
      'Escolta técnica e coordenação com autoridades viárias'
    ],
    standards: ['EN 13000 (Guindastes)', 'DNV-ST-N001 Marine Operations'],
    equipmentTypes: ['SPMT (Self-Propelled Modular Transporters)', 'Pranchas Rebaixadas Low-Bed', 'Heavy Crawler Cranes'],
    keyBenefit: 'Capacidade de carga superior a 500 toneladas com precisão milimétrica.'
  },
  {
    id: 'armazenamento-logistica',
    number: '05',
    title: 'Armazenamento e Logística Integrada',
    shortDesc: 'Gestão, inventário técnico e movimentação de materiais em bases de apoio e zonas francas.',
    fullDesc: 'Armazéns alfandegados cobertos e pátios pavimentados com vigilância 24/7, controlo ambiental para equipamentos sensíveis e sistema WMS de rastreio por código de barras e RFID. Gestão de tubagem tubular (OCTG), peças de sobressalentes e preservação de equipamentos de alto valor.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Warehouse',
    capabilities: [
      'Pátios pavimentados com drenagem para tubagem OCTG',
      'Armazém climatizado para eletrónica e juntas sensíveis',
      'Sistema WMS com integração de inventário em tempo real',
      'Áreas alfandegadas e despacho aduaneiro acelerado'
    ],
    standards: ['API Spec Q1 / ISO 29001', 'Normas de Preservação NACE'],
    equipmentTypes: ['Empilhadores pesados de 16t a 45t', 'Reach Stackers', 'Pontes Rolantes Industriais'],
    keyBenefit: 'Armazenamento seguro com despacho aduaneiro simplificado e ágil.'
  },
  {
    id: 'solucoes-personalizadas',
    number: '06',
    title: 'Soluções Personalizadas & Hot-Shot',
    shortDesc: 'Serviço de emergência 24/7 para evitar paragens não programadas (Downtime) em sondas.',
    fullDesc: 'Logística de intervenção rápida (Hot-Shot) para componentes críticos onde cada minuto de inatividade custa centenas de milhares de dólares. Resposta imediata, fretamento aéreo dedicado, helicópteros de carga e desalfandegamento expresso 24 horas por dia, 365 dias por ano.',
    image: 'https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f1?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Zap',
    capabilities: [
      'Equipa de resposta rápida dedicada com despacho em 60 min',
      'Fretamento aéreo (Charter flights) e helicópteros offshore',
      'Courier de bordo (On Board Courier - OBC) para peças críticas',
      'Canal verde prioritário para desalfandegamento expresso'
    ],
    standards: ['IATA Dangerous Goods Regulations', 'AOG / Rig Down Priority Protocols'],
    equipmentTypes: ['Aeronaves Turboélice Dedicadas', 'Vans Expressas com Rastreio Satélite', 'Helicópteros Sikorsky S-92 / EC225'],
    keyBenefit: 'Tempo de reação ultrarrápido que protege as operações contra paragens de produção dispendiosas.'
  }
];

export const TRANSPORT_CYCLE_STEPS: TransportStep[] = [
  {
    step: '01',
    title: 'Solicitação',
    shortDesc: 'Receção detalhada dos requisitos da carga, pesos, dimensões, classe IMO e prazos.',
    detailedDesc: 'O cliente submete as especificações técnicas da operação. A nossa equipa de engenharia analisa os parâmetros de carga, condições do local de recolha e janelas meteorológicas offshore para definir a matriz de risco.',
    deliverables: ['Registo no sistema operacional', 'Análise preliminar de viabilidade', 'Definição de SLAs e prazos'],
    timing: 'Resposta em menos de 2 horas'
  },
  {
    step: '02',
    title: 'Planeamento',
    shortDesc: 'Engenharia de rota, análise de risco HSE, seleção de ativos e licenciamento aduaneiro.',
    detailedDesc: 'Elaboração do plano de execução detalhado (Method Statement), simulação de esforços estruturais, cálculo de peação e submissão de autorizações especiais aos órgãos portuários e marítimos.',
    deliverables: ['Plano de Gestão de Viagem (JMP)', 'Simulação 3D de içamento/peação', 'Matriz de Risco HSE aprovada'],
    timing: '4 a 24 horas conforme complexidade'
  },
  {
    step: '03',
    title: 'Preparação da Carga',
    shortDesc: 'Inspeção técnica, embalagem industrial, rigging certificado e contentorização DNV.',
    detailedDesc: 'Conferência física na origem, acondicionamento em cestos ou contentores certificados DNV 2.7-1, etiquetagem conforme código IMDG e emissão de certificados de inspeção de lingas e manilhas.',
    deliverables: ['Certificados de Rigging (LOLER)', 'Checklist de pré-embarque', 'Relatório fotográfico de inspeção'],
    timing: 'Conforme escala do lote'
  },
  {
    step: '04',
    title: 'Transporte',
    shortDesc: 'Mobilização segura via modal marítimo, rodoviário ou aéreo com escolta técnica.',
    detailedDesc: 'Início da viagem sob supervisão direta de operadores sênior. Utilização de equipamentos calibrados com condutores e marinheiros certificados para operações em regime de alta segurança.',
    deliverables: ['Guia de remessa / Conhecimento de Embarque', 'Despacho aduaneiro em trânsito', 'Escolta e segurança dedicada'],
    timing: 'Conforme rota planejada'
  },
  {
    step: '05',
    title: 'Acompanhamento',
    shortDesc: 'Monitorização contínua 24/7 com telemetria por satélite e relatórios periódicos.',
    detailedDesc: 'Acesso cliente a portal de telemetria em tempo real. Relatórios de posição (POSREP) enviados nos marcos-chave, com monitoramento ativo de parâmetros de velocidade, aceleração e meteorologia.',
    deliverables: ['Acesso ao portal de tracking', 'Notificações automáticas por e-mail/SMS', 'Linha direta com o gestor de tráfego'],
    timing: 'Contínuo 24/7'
  },
  {
    step: '06',
    title: 'Entrega',
    shortDesc: 'Atracagem, içamento offshore assistido e transferência segura no destino final.',
    detailedDesc: 'Operação de descarga na sonda, FPSO ou base de destino sob supervisão de rigger qualificado. Execução rigorosa dos procedimentos de paragem de trabalho caso as condições de mar ultrapassem os limites.',
    deliverables: ['Operação de descarga assistida', 'Inspeção no ponto de entrega', 'Verificação de integridade física'],
    timing: 'Execução na janela prevista'
  },
  {
    step: '07',
    title: 'Confirmação',
    shortDesc: 'Assinatura do certificado de entrega, encerramento do dossiê e relatório pós-operação.',
    detailedDesc: 'Emissão do comprovativo digital de entrega (POD), reconciliação de documentação alfandegária e envio do relatório final de desempenho com indicadores de cumprimento de SLA e segurança.',
    deliverables: ['Proof of Delivery (POD) assinado', 'Dossiê documental consolidado', 'Relatório de avaliação de performance'],
    timing: 'Disponível em até 12h após entrega'
  }
];

export const OPERATIONAL_ASSETS: OperationalAsset[] = [
  {
    id: 'frota-maritima',
    title: 'Frota Marítima Dedicada',
    capacity: '12 Embarcações Ativas',
    description: 'Embarcações modernas de apoio offshore (PSV / AHTS) equipadas com posicionamento dinâmico DP2 e convés amplo.',
    icon: 'Anchor',
    features: ['Posicionamento Dinâmico DP-2', 'Capacidade de convés até 1.000m²', 'Sistemas de combate a incêndio FiFi 1', 'Gruas offshore compensadas por ondas']
  },
  {
    id: 'frota-terrestre',
    title: 'Frota Pesada e Modular',
    capacity: '+45 Unidades de Tração',
    description: 'Camiões tratores de alta potência, semirreboques rebaixados, pranchas extensíveis e módulos autopropulsados SPMT.',
    icon: 'Truck',
    features: ['Eixos modulares SPMT até 500t', 'Telemetria satelital e câmaras IA', 'Pranchas rebaixadas ultra-baixas (30cm)', 'Suspensão hidráulica ajustável']
  },
  {
    id: 'bases-logisticas',
    title: 'Bases de Apoio & Armazéns',
    capacity: '85.000 m² de Área Total',
    description: 'Complexos logísticos integrados próximos aos principais portos com cais acostável e armazéns alfandegados.',
    icon: 'Building2',
    features: ['Pátios pavimentados com drenagem para tubos', 'Armazéns climatizados com WMS', 'Vigilância armada 24/7 e CFTV IP', 'Zonas francas e entreposto aduaneiro']
  },
  {
    id: 'equipamento-elevacao',
    title: 'Equipamentos de Içamento Certificados',
    capacity: 'Capacidade até 600 Toneladas',
    description: 'Guindastes móveis, empilhadores pesados de reach stacker e acessórios de elevação 100% inspecionados LOLER.',
    icon: 'Compass',
    features: ['Guindastes telescópicos Liebherr', 'Gaiolas e cestos certificados DNV 2.7-1', 'Células de carga sem fios para calibração', 'Certificação semestral por entidades terceiras']
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    code: 'ISO 9001:2015',
    title: 'Sistema de Gestão da Qualidade',
    category: 'Qualidade Operacional',
    description: 'Auditoria e conformidade rigorosa em todos os processos de agenciamento, transporte e logística.',
    issuer: 'Bureau Veritas',
    scope: 'Escopo global para movimentação de cargas e frete internacional'
  },
  {
    code: 'ISO 14001:2015',
    title: 'Sistema de Gestão Ambiental',
    category: 'Sustentabilidade',
    description: 'Minimização de pegada de carbono, gestão de efluentes e prevenção de poluição em águas costeiras.',
    issuer: 'DNV-GL',
    scope: 'Operações portuárias, pátios de armazenagem e frota marítima'
  },
  {
    code: 'ISO 45001:2018',
    title: 'Saúde e Segurança no Trabalho',
    category: 'Segurança & HSE',
    description: 'Padrão ouro para eliminação de perigos, cultura de Zero Acidentes e proteção de todos os colaboradores.',
    issuer: 'Lloyd’s Register',
    scope: 'Todas as bases operacionais, transportes rodoviários e frentes offshore'
  },
  {
    code: 'DNV 2.7-1 / EN 12079',
    title: 'Contentorização Offshore',
    category: 'Conformidade Marítima',
    description: 'Aprovação de recipientes, cestos e contentores para elevação dinâmica em alto mar.',
    issuer: 'Det Norske Veritas',
    scope: 'Contentores de carga seca, tanques químicos e cestos de tubagem'
  },
  {
    code: 'IMDG Code / IATA DGR',
    title: 'Transporte de Mercadorias Perigosas',
    category: 'Compliance Regulatório',
    description: 'Especialistas certificados para classificação, embalagem e transporte de matérias perigosas (Classes 1 a 9).',
    issuer: 'IMO / IATA',
    scope: 'Produtos químicos, explosivos de perfuração e gases comprimidos'
  },
  {
    code: 'TRACE International',
    title: 'Anti-Corrupção & Governança',
    category: 'Ética e Compliance',
    description: 'Certificação de transparência corporativa, integridade de cadeia de fornecedores e conformidade FCPA.',
    issuer: 'TRACE Global',
    scope: 'Auditoria anual de integridade empresarial'
  }
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'case-01',
    title: 'Mobilização Subsea Crítica para FPSO em Águas Ultra-Profundas',
    category: 'Offshore',
    location: 'Bacia do Baixo Congo / Bloco 31',
    cargoType: 'Manifold Submarino e Árvores de Natal Molhadas (XTs)',
    weight: '340 Toneladas',
    timeline: '48 Horas de Janela Operacional',
    result: '100% de conformidade técnica, zero atraso na sonda e zero incidentes.',
    description: 'Coordenação integral para a receção portuária, preparação em pátio alfandegado e embarque em navio de apoio offshore (PSV) para instalação em lâmina de água de 2.000 metros.',
    challenge: 'Acomodação de peças ultra-pesadas com tolerância de inclinação inferior a 1.5° durante o mar revolto de inverno austral.',
    solution: 'Engenharia de peação personalizada com 16 lingas de alta resistência certificadas DNV e simulação hidrodinâmica prévia.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    badge: 'OPERAÇÃO OFFSHORE COMPLEXA'
  },
  {
    id: 'case-02',
    title: 'Transporte Heavy Lift de Transformador Elétrico 180t',
    category: 'Heavy Lift',
    location: 'Porto de Luanda → Base de Apoio do Soyo',
    cargoType: 'Transformador Principal de Alta Tensão 400kV',
    weight: '180 Toneladas (Comprimento: 14.2m)',
    timeline: '5 Dias com Escolta Técnica',
    result: 'Trajeto de 460 km concluído 12 horas antes do cronograma contratual.',
    description: 'Operação multimodal combinando desembarque no porto com gruas flutuantes, transferência para 14 linhas de eixos modulares SPMT e transporte rodoviário noturno com escolta policial.',
    challenge: 'Travessia de 6 pontes com restrições severas de carga por eixo e desvio de linhas elétricas de média tensão ao longo da rodovia.',
    solution: 'Estudo prévio com laserscanning 3D e instalação de pranchas distribuidoras de pressão sobre as pontes.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    badge: 'HEAVY LIFT ESPECIALIZADO'
  },
  {
    id: 'case-03',
    title: 'Operação Hot-Shot Aérea e Marítima para Válvula de Controle',
    category: 'Hot-Shot',
    location: 'Houston (EUA) → Lisboa → Luanda → Sonda Offshore',
    cargoType: 'Válvula Subsea de Segurança Crítica (BOP Component)',
    weight: '4.8 Toneladas',
    timeline: '34 Horas Turnaround Total',
    result: 'Prevenção de paragem na sonda que poupou ao cliente mais de 1.8M USD em custos de downtime.',
    description: 'Acionamento de emergência da equipa de Hot-Shot da ABS às 02:00 da manhã de sábado. Fretamento aéreo com desalfandegamento expresso na pista e transferência direta por helicóptero.',
    challenge: 'A liberação aduaneira e transferência marítima tradicional demoraria 8 dias úteis.',
    solution: 'Regime de desalfandegamento prévio de emergência aprovado com a autoridade aduaneira e helitransporte direto à sonda.',
    image: 'https://images.unsplash.com/photo-1519074069444-1ba4ee16e6f1?auto=format&fit=crop&w=1200&q=80',
    badge: 'HOT-SHOT 24/7'
  }
];

export const OPERATIONAL_HUBS: OperationalHub[] = [
  {
    id: 'hub-luanda',
    name: 'Base Central de Luanda',
    type: 'Base Principal',
    region: 'Costa Ocidental',
    country: 'Angola',
    lat: -8.8399,
    lng: 13.2894,
    facilities: ['Pátio de 40.000m²', 'Cais de acostagem privada', 'Armazém alfandegado coberto', 'Oficina mecânica certificada'],
    activeOperations: 28
  },
  {
    id: 'hub-soyo',
    name: 'Base Logística do Kwanda (Soyo)',
    type: 'Base de Apoio',
    region: 'Norte / Bacia do Zaire',
    country: 'Angola',
    lat: -6.1349,
    lng: 12.3689,
    facilities: ['Terminal de fornecimento offshore', 'Estação de lavagem e preservação de tubos', 'Parque de contentores DNV'],
    activeOperations: 19
  },
  {
    id: 'hub-cabinda',
    name: 'Terminal de Apoio de Cabinda (Malongo)',
    type: 'Base de Apoio',
    region: 'Enclave de Cabinda',
    country: 'Angola',
    lat: -5.5567,
    lng: 12.1974,
    facilities: ['Heliporto de carga rápida', 'Posto avançado de desalfandegamento', 'Guindastes pesados 120t'],
    activeOperations: 14
  },
  {
    id: 'hub-lobito',
    name: 'Porto e Corredor do Lobito',
    type: 'Porto Estratégico',
    region: 'Centro-Sul',
    country: 'Angola',
    lat: -12.3524,
    lng: 13.5456,
    facilities: ['Ligação direta ao Corredor Ferroviário', 'Armazenamento de tubagem pesada OCTG', 'Pátio de granéis líquidos'],
    activeOperations: 9
  },
  {
    id: 'hub-houston',
    name: 'Hub de Consolidação Houston',
    type: 'Hub Internacional',
    region: 'Golfo do México',
    country: 'EUA',
    lat: 29.7604,
    lng: -95.3698,
    facilities: ['Consolidação de compras de sobressalentes', 'Inspeção de origem e embalagem marítima', 'Conexão direta com voos cargueiros'],
    activeOperations: 35
  },
  {
    id: 'hub-lisbon',
    name: 'Centro de Coordenação Europa (Lisboa)',
    type: 'Hub Internacional',
    region: 'Europa Atlântica',
    country: 'Portugal',
    lat: 38.7223,
    lng: -9.1393,
    facilities: ['Engenharia de projetos e MWS', 'Gestão aduaneira comunitária', 'Centro de suporte 24/7'],
    activeOperations: 22
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'art-01',
    title: 'ABS reforça frota marítima com navio PSV DP-2 de última geração',
    date: '14 de Agosto, 2026',
    category: 'Expansão de Frota',
    readTime: '4 min',
    summary: 'A nova embarcação de 4.000 DWT foi especialmente adaptada para suportar projetos de perfuração em águas ultra-profundas.',
    content: [
      'Como parte do nosso plano estratégico de modernização, a ABS oficializou a entrada em operação de um novo Platform Supply Vessel (PSV) com capacidade para 1.000m² de convés útil e sistema de posicionamento dinâmico de classe 2 (DP-2).',
      'A embarcação conta com propulsão híbrida eco-eficiente, reduzindo o consumo de combustível e emissões de CO2 em até 18% comparativamente aos modelos convencionais.',
      'O navio já se encontra mobilizado no apoio contínuo às campanhas de perfuração nos blocos offshore 17 e 32.'
    ],
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    author: 'Direção de Operações Marítimas'
  },
  {
    id: 'art-02',
    title: 'Desafios na logística de materiais perigosos (IMDG) para operações offshore',
    date: '28 de Julho, 2026',
    category: 'Artigo Técnico / HSE',
    readTime: '6 min',
    summary: 'Análise detalhada sobre como o rigoroso planeamento de segregação química previne incidentes graves em convés.',
    content: [
      'A movimentação de fluidos de perfuração, inibidores de corrosão e cilindros de alta pressão exige conformidade estrita com o Código Marítimo Internacional de Mercadorias Perigosas (IMDG).',
      'Na ABS, todos os contentores offshore passam por tripla checagem: integridade estrutural DNV 2.7-1, certificação de lingas e verificação de compatibilidade de estiva.',
      'A nossa política de "Stop Work Authority" garante que qualquer operador no terreno tem o dever de suspender a movimentação caso identifique anomalias na etiquetagem ou fecho de válvulas.'
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    author: 'Departamento de Segurança & Compliance'
  },
  {
    id: 'art-03',
    title: 'ABS atinge marco histórico de 1.500.000 horas de trabalho sem acidentes com baixa (LTI)',
    date: '10 de Julho, 2026',
    category: 'Reconhecimento HSE',
    readTime: '3 min',
    summary: 'Cultura preventiva e investimento contínuo em formação reafirmam o compromisso inegociável da empresa com a vida.',
    content: [
      'É com enorme orgulho que a ABS anuncia a conquista de 1.5 milhões de horas de trabalho consecutivas sem registo de qualquer Acidente com Baixa Médica (Lost Time Injury - LTI).',
      'Este marco reflete a dedicação incondicional de toda a equipa de terra e de bordo aos mais rigorosos padrões da indústria petrolífera mundial.',
      'Parabéns a todos os nossos colaboradores, parceiros e clientes que constroem diariamente uma operação de alta confiabilidade.'
    ],
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    author: 'Comité Executivo de HSE'
  }
];

export const PARTNER_LOGOS = [
  { name: 'TotalEnergies', category: 'Operadora Global' },
  { name: 'Chevron', category: 'Operadora Global' },
  { name: 'Eni / Azule Energy', category: 'Operadora Global' },
  { name: 'ExxonMobil', category: 'Operadora Global' },
  { name: 'Saipem', category: 'EPC Contractor' },
  { name: 'Subsea7', category: 'Subsea Contractor' },
  { name: 'TechnipFMC', category: 'Tecnologia Offshore' },
  { name: 'Baker Hughes', category: 'Serviços de Poço' },
  { name: 'SLB (Schlumberger)', category: 'Energia & Tecnologia' },
  { name: 'Sonangol', category: 'Concessionária' },
];
