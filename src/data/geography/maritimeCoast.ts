export type BlockStatus = 'producao' | 'desenvolvimento' | 'exploracao' | 'negociacao';
export type PortType = 'comercial' | 'petrolifero' | 'terminal' | 'construcao' | 'refinaria';

export interface MaritimePort {
  id: string;
  name: string;
  province: string;
  type: PortType;
  coords: string;
  x: number;
  y: number;
  details: Record<string, string>;
}

export interface OilBlock {
  id: string;
  name: string;
  basin: string;
  status: BlockStatus;
  operator: string;
  details: Record<string, string>;
}

export interface Refinery {
  id: string;
  name: string;
  province: string;
  coords: string;
  x: number;
  y: number;
  details: Record<string, string>;
}

export interface CoastProvince {
  id: string;
  name: string;
  coastal: boolean;
}

export const BLOCK_STATUS_CONFIG: Record<BlockStatus, { label: string; color: string }> = {
  producao: { label: 'Em Produção', color: '#4FB6A6' },
  desenvolvimento: { label: 'Em Desenvolvimento', color: '#5C9FE0' },
  exploracao: { label: 'Em Exploração', color: '#E0B23A' },
  negociacao: { label: 'Em Negociação', color: '#D0607F' },
};

export const PORT_TYPE_CONFIG: Record<PortType, { label: string; color: string; icon: string }> = {
  comercial: { label: 'Porto Comercial', color: '#E8873A', icon: 'circle' },
  petrolifero: { label: 'Base Petrolífera', color: '#4FB6A6', icon: 'square' },
  terminal: { label: 'Terminal de Exportação', color: '#8C7BE0', icon: 'diamond' },
  construcao: { label: 'Porto em Construção', color: '#96B2BA', icon: 'circle-open' },
  refinaria: { label: 'Refinaria', color: '#D0607F', icon: 'triangle' },
};

export const COAST_PROVINCES: CoastProvince[] = [
  { id: 'cabinda', name: 'Cabinda', coastal: true },
  { id: 'zaire', name: 'Zaire', coastal: true },
  { id: 'bengo', name: 'Bengo', coastal: true },
  { id: 'luanda', name: 'Luanda', coastal: true },
  { id: 'cuanza-norte', name: 'Cuanza Norte', coastal: false },
  { id: 'cuanza-sul', name: 'Cuanza Sul', coastal: true },
  { id: 'benguela', name: 'Benguela', coastal: true },
  { id: 'namibe', name: 'Namibe', coastal: true },
  { id: 'cunene', name: 'Cunene', coastal: false },
  { id: 'uige', name: 'Uíge', coastal: false },
  { id: 'malanje', name: 'Malanje', coastal: false },
  { id: 'lunda-norte', name: 'Lunda Norte', coastal: false },
  { id: 'lunda-sul', name: 'Lunda Sul', coastal: false },
  { id: 'bie', name: 'Bié', coastal: false },
  { id: 'huambo', name: 'Huambo', coastal: false },
  { id: 'huila', name: 'Huíla', coastal: false },
  { id: 'moxico', name: 'Moxico', coastal: false },
  { id: 'cuando-cubango', name: 'Cuando Cubango', coastal: false },
];

export const MARITIME_PORTS: MaritimePort[] = [
  {
    id: 'porto-cabinda',
    name: 'Porto de Cabinda',
    province: 'Cabinda',
    type: 'petrolifero',
    coords: '5.55° S, 12.19° E',
    x: 126.5,
    y: 135.8,
    details: {
      'Vocação': 'Apoio à indústria petrolífera da província',
      'Movimento': '2 a 3 navios por mês (agente de navegação)',
    },
  },
  {
    id: 'porto-caio',
    name: 'Porto do Caio',
    province: 'Cabinda',
    type: 'construcao',
    coords: '5.25° S, 12.05° E',
    x: 117.4,
    y: 117.0,
    details: {
      'Tipo': 'Porto de águas profundas',
      'Estado': 'Previsto no Plano Nacional de Desenvolvimento',
      'Objectivo': 'Terminal de contentores para o norte do país',
    },
  },
  {
    id: 'terminal-malongo',
    name: 'Terminal de Malongo',
    province: 'Cabinda',
    type: 'terminal',
    coords: '5.39° S, 12.15° E',
    x: 123.9,
    y: 125.8,
    details: {
      'Operador': 'Chevron / CABGOC',
      'Função': 'Complexo em terra de apoio ao Bloco 0',
      'Instalações': '3 plataformas offshore associadas',
    },
  },
  {
    id: 'porto-soyo',
    name: 'Porto do Soyo',
    province: 'Zaire',
    type: 'petrolifero',
    coords: '6.13° S, 12.37° E',
    x: 138.1,
    y: 172.1,
    details: {
      'Vocação': 'Base logística de apoio à indústria offshore',
      'Nota': 'Junto à foz do Zaire e ao complexo do Angola LNG',
    },
  },
  {
    id: 'terminal-lng',
    name: 'Terminal Angola LNG',
    province: 'Zaire',
    type: 'terminal',
    coords: '6.10° S, 12.42° E',
    x: 141.4,
    y: 170.2,
    details: {
      'Tipo': 'Terminal de exportação de GNL',
      'Capacidade': '5,2 MTPA',
      'Destino principal': 'Europa (~75% das exportações)',
    },
  },
  {
    id: 'porto-dande',
    name: 'Porto da Barra do Dande',
    province: 'Bengo',
    type: 'construcao',
    coords: '8.48° S, 13.37° E',
    x: 202.9,
    y: 319.1,
    details: {
      'Estado': 'Em construção',
      'Objectivo': 'Descongestionar o Porto de Luanda',
      'Tipo': 'Terminal de contentores e granéis',
    },
  },
  {
    id: 'porto-luanda',
    name: 'Porto de Luanda',
    province: 'Luanda',
    type: 'comercial',
    coords: '8.78° S, 13.23° E',
    x: 193.8,
    y: 337.8,
    details: {
      'Posição': 'Maior porto do país',
      'Quota': '~70% das importações e ~80% do comércio externo não petrolífero',
      'Administração': 'Empresa Portuária de Luanda',
      'Concessão': 'DP World — terminal multiusos, 20 anos, ~190 M USD',
    },
  },
  {
    id: 'porto-amboim',
    name: 'Porto Amboim',
    province: 'Cuanza Sul',
    type: 'petrolifero',
    coords: '10.72° S, 13.75° E',
    x: 227.5,
    y: 459.2,
    details: {
      'Vocação': 'Base de apoio a operações offshore de petróleo e gás',
      'Equipamento': 'Grua Jamba — 2.500 t de capacidade de elevação',
      'Terminal de combustíveis': '35.000 m³, totalmente automatizado',
    },
  },
  {
    id: 'porto-lobito',
    name: 'Porto do Lobito',
    province: 'Benguela',
    type: 'comercial',
    coords: '12.35° S, 13.55° E',
    x: 214.5,
    y: 561.1,
    details: {
      'Posição': '2.º maior porto do país',
      'Movimento (2025)': '1.708.501 t de carga, 402 navios',
      'Contentores': '~250.000 TEU/ano',
      'Ligação ferroviária': 'Caminho-de-ferro de Benguela (CFB)',
    },
  },
  {
    id: 'porto-namibe',
    name: 'Porto do Namibe',
    province: 'Namibe',
    type: 'comercial',
    coords: '15.19° S, 12.15° E',
    x: 123.9,
    y: 738.7,
    details: {
      'Posição': '3.º em movimento de carga',
      'Vocação': 'Zona económica sul e trânsito para o sudeste',
      'Ligação ferroviária': 'Caminho-de-ferro de Moçâmedes',
    },
  },
  {
    id: 'porto-tombua',
    name: 'Porto de Tômbua',
    province: 'Namibe',
    type: 'comercial',
    coords: '15.80° S, 11.85° E',
    x: 104.4,
    y: 776.9,
    details: {
      'Vocação': 'Porto piscatório do extremo sul',
    },
  },
];

export const OIL_BLOCKS: OilBlock[] = [
  {
    id: 'bloco-0',
    name: 'Bloco 0',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'Chevron (CABGOC)',
    details: {
      'Profundidade': '0–200 m (plataforma)',
      'Em produção desde': '1968',
      'Produção actual': '~135.000 b/d',
      'Campos': 'Takula, Numbi, Kokongo, Lomba, Limba',
      'Infra-estrutura': 'Complexo de Malongo (Cabinda)',
    },
  },
  {
    id: 'bloco-14',
    name: 'Bloco 14',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'Chevron',
    details: {
      'Profundidade': '400–1.500 m',
      'Produção actual': '~78.000 b/d',
      'Campos': 'Benguela, Belize, Lobito, Tomboco, Tombua, Landana',
    },
  },
  {
    id: 'bloco-15',
    name: 'Bloco 15',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'ExxonMobil (Esso Angola)',
    details: {
      'Profundidade': '800–1.800 m',
      'Produção actual': '~145.000 b/d',
      'Campos': 'Kizomba A, B e C, Mondo, Saxi, Batuque',
    },
  },
  {
    id: 'bloco-1506',
    name: 'Bloco 15/06',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'Azule Energy (bp + Eni)',
    details: {
      'Profundidade': '600–1.400 m',
      'Produção actual': '~125.000 b/d',
      'Campos': 'Agogo, N\'Goma (East Hub), West Hub',
    },
  },
  {
    id: 'bloco-17',
    name: 'Bloco 17',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'TotalEnergies',
    details: {
      'Profundidade': '800–2.200 m',
      'Produção actual': '~230.000 b/d',
      'Campos': 'Girassol, Dalia, Pazflor, CLOV',
      'Nota': 'Bloco mais produtivo da história de Angola',
    },
  },
  {
    id: 'bloco-1706',
    name: 'Bloco 17/06',
    basin: 'Bacia do Baixo Congo',
    status: 'desenvolvimento',
    operator: 'TotalEnergies',
    details: {
      'Profundidade': '~1.400 m',
      'Projecto': 'Begonia',
      'Primeiro óleo': 'Final de 2024',
      'Produção alvo': '~30.000 b/d',
    },
  },
  {
    id: 'bloco-18',
    name: 'Bloco 18',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'Azule Energy (bp + Eni)',
    details: {
      'Profundidade': '1.200–1.800 m',
      'Produção actual': '~85.000 b/d',
      'Campos': 'Greater Plutonio, Platina',
    },
  },
  {
    id: 'bloco-31',
    name: 'Bloco 31',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'Azule Energy (bp + Eni)',
    details: {
      'Profundidade': '> 2.000 m (ultra-profundo)',
      'Campos': 'Plutão, Saturno, Vénus, Marte (PSVM)',
      'Primeiro óleo': 'Dezembro de 2012',
    },
  },
  {
    id: 'bloco-32',
    name: 'Bloco 32',
    basin: 'Bacia do Baixo Congo',
    status: 'producao',
    operator: 'TotalEnergies',
    details: {
      'Profundidade': '1.500–2.000 m',
      'Campos': 'Kaombo (Gengibre, Gindungo, Caril)',
      'Primeiro óleo': 'Julho de 2018',
    },
  },
  {
    id: 'quiluma-maboqueiro',
    name: 'Quiluma & Maboqueiro',
    basin: 'Bacia do Baixo Congo',
    status: 'desenvolvimento',
    operator: 'Azule Energy (New Gas Consortium)',
    details: {
      'Tipo': 'Gás não associado — primeiro projecto do género em Angola',
      'Primeiro gás': '2026',
      'Plateau': '~330 MMscf/d',
    },
  },
  {
    id: 'bloco-2011',
    name: 'Bloco 20/11 — Kaminho',
    basin: 'Bacia do Kwanza',
    status: 'desenvolvimento',
    operator: 'TotalEnergies',
    details: {
      'Tipo': 'Primeiro desenvolvimento pré-sal em águas profundas de Angola',
      'Primeiro óleo': '2028',
      'Produção alvo': '~70.000 b/d',
    },
  },
  {
    id: 'bloco-624',
    name: 'Bloco 6/24',
    basin: 'Bacia do Kwanza',
    status: 'exploracao',
    operator: 'Red Sky Energy / Sonangol',
    details: {
      'Profundidade': '70–80 m',
      'Distância à costa': '~12 km',
      'Descoberta': 'Cegonha',
    },
  },
  {
    id: 'blocos-35-36-37',
    name: 'Blocos 35 / 36 / 37',
    basin: 'Bacia do Kwanza',
    status: 'exploracao',
    operator: 'Em avaliação (concurso 2025)',
    details: {
      'Alvo': 'Pré-sal (análogo das descobertas do Brasil)',
      'Dados sísmicos': '~16.000 km² 3D (TGS)',
    },
  },
  {
    id: 'blocos-ben',
    name: 'Blocos BEN — Bacia de Benguela',
    basin: 'Bacia de Benguela',
    status: 'negociacao',
    operator: 'Pendente (concurso limitado 2025)',
    details: {
      'Profundidade': '800–2.500 m',
      'Estado': 'Avaliação de propostas / pré-concurso',
    },
  },
  {
    id: 'blocos-nam',
    name: 'Blocos NAM — Bacia do Namibe',
    basin: 'Bacia do Namibe',
    status: 'exploracao',
    operator: 'TotalEnergies / Equinor',
    details: {
      'Profundidade': '1.500–3.500 m',
      'Estado': 'Exploração de fronteira, fase sísmica',
    },
  },
];

export const REFINERIES: Refinery[] = [
  {
    id: 'ref-luanda',
    name: 'Refinaria de Luanda',
    province: 'Luanda',
    coords: '8.83° S, 13.26° E',
    x: 195.8,
    y: 341.0,
    details: {
      'Estado': 'Em operação',
      'Nota': 'Refinaria histórica do país',
    },
  },
  {
    id: 'ref-cabinda',
    name: 'Refinaria de Cabinda',
    province: 'Cabinda',
    coords: '5.45° S, 12.10° E',
    x: 120.6,
    y: 129.5,
    details: {
      'Estado': '1.ª fase concluída',
      'Financiamento': 'BADEA, BFA e outros',
    },
  },
  {
    id: 'ref-lobito',
    name: 'Refinaria do Lobito',
    province: 'Benguela',
    coords: '12.40° S, 13.58° E',
    x: 216.5,
    y: 564.2,
    details: {
      'Estado': 'Em construção',
    },
  },
  {
    id: 'ref-soyo',
    name: 'Refinaria do Soyo',
    province: 'Zaire',
    coords: '6.18° S, 12.40° E',
    x: 140.1,
    y: 175.2,
    details: {
      'Estado': 'Em projecto',
    },
  },
];

export const BASIN_COLORS: Record<string, string> = {
  'Bacia do Baixo Congo': '#4FB6A6',
  'Bacia do Kwanza': '#E0B23A',
  'Bacia de Benguela': '#D0607F',
  'Bacia do Namibe': '#8C7BE0',
};

export const MARITIME_STATS = {
  totalPorts: MARITIME_PORTS.length,
  totalBlocks: OIL_BLOCKS.length,
  totalRefineries: REFINERIES.length,
  coastlineKm: 1650,
  productionBPD: 1.03,
  blocksInProduction: OIL_BLOCKS.filter((b) => b.status === 'producao').length,
  blocksInDevelopment: OIL_BLOCKS.filter((b) => b.status === 'desenvolvimento').length,
  blocksInExploration: OIL_BLOCKS.filter((b) => b.status === 'exploracao').length,
  blocksInNegotiation: OIL_BLOCKS.filter((b) => b.status === 'negociacao').length,
};
