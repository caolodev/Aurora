export type BlockStatus = 'producao' | 'desenvolvimento' | 'exploracao' | 'negociacao';
export type PortType = 'comercial' | 'petrolifero' | 'terminal' | 'construcao' | 'refinaria';

export type MaritimeActivityType =
  | 'port'
  | 'oil_block'
  | 'refinery'
  | 'terminal'
  | 'logistics'
  | 'offshore'
  | 'warehouse'
  | 'project'
  | 'market';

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
  geoName: string;
}

export interface MaritimeActivity {
  id: string;
  name: string;
  provinceId: string;
  type: MaritimeActivityType;
  status: BlockStatus | 'operational' | 'construction' | 'planned';
  coordinates: [number, number];
  description: string;
  details: Record<string, string>;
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

export const ACTIVITY_TYPE_CONFIG: Record<MaritimeActivityType, { color: string; label: string }> = {
  port: { color: '#E8873A', label: 'Porto' },
  oil_block: { color: '#4FB6A6', label: 'Bloco' },
  refinery: { color: '#D0607F', label: 'Refinaria' },
  terminal: { color: '#8C7BE0', label: 'Terminal' },
  logistics: { color: '#96B2BA', label: 'Logística' },
  offshore: { color: '#5C9FE0', label: 'Offshore' },
  warehouse: { color: '#B8A0D2', label: 'Armazém' },
  project: { color: '#E0B23A', label: 'Projecto' },
  market: { color: '#6FCF97', label: 'Mercado' },
};

import angolaProvincesData from './angola-provinces.json';

export const ANGOLA_PROVINCES_GEO_DATA = angolaProvincesData;

export const COAST_PROVINCES: CoastProvince[] = [
  { id: 'cabinda', name: 'Cabinda', coastal: true, geoName: 'Cabinda' },
  { id: 'zaire', name: 'Zaire', coastal: true, geoName: 'Zaire' },
  { id: 'bengo', name: 'Bengo', coastal: true, geoName: 'Bengo' },
  { id: 'luanda', name: 'Luanda', coastal: true, geoName: 'Luanda' },
  { id: 'cuanza-norte', name: 'Cuanza Norte', coastal: false, geoName: 'Cuanza Norte' },
  { id: 'cuanza-sul', name: 'Cuanza Sul', coastal: true, geoName: 'Cuanza Sul' },
  { id: 'benguela', name: 'Benguela', coastal: true, geoName: 'Benguela' },
  { id: 'namibe', name: 'Namibe', coastal: true, geoName: 'Namibe' },
  { id: 'cunene', name: 'Cunene', coastal: false, geoName: 'Cunene' },
  { id: 'uige', name: 'Uíge', coastal: false, geoName: 'Uíge' },
  { id: 'malanje', name: 'Malanje', coastal: false, geoName: 'Malanje' },
  { id: 'lunda-norte', name: 'Lunda Norte', coastal: false, geoName: 'Lunda Norte' },
  { id: 'lunda-sul', name: 'Lunda Sul', coastal: false, geoName: 'Lunda Sul' },
  { id: 'bie', name: 'Bié', coastal: false, geoName: 'Bié' },
  { id: 'huambo', name: 'Huambo', coastal: false, geoName: 'Huambo' },
  { id: 'huila', name: 'Huíla', coastal: false, geoName: 'Huíla' },
  { id: 'moxico', name: 'Moxico', coastal: false, geoName: 'Moxico' },
  { id: 'cuando-cubango', name: 'Cuando Cubango', coastal: false, geoName: 'Cuando Cubango' },
];

export const COASTAL_PROVINCES = COAST_PROVINCES.filter((p) => p.coastal);

export const ANGOLA_PROVINCES_GEO_URL =
  'https://raw.githubusercontent.com/wmgeolab/geoBoundaries/9469f09/releaseData/gbOpen/AGO/ADM1/geoBoundaries-AGO-ADM1_simplified.geojson';

// Exclusive Economic Zone (ZEE) ~200 Nautical Miles contour
export const MARITIME_EEZ_COORDS: [number, number][] = [
  [11.9, -5.0],
  [8.8, -5.0],
  [8.6, -5.8],
  [8.2, -7.2],
  [8.5, -9.0],
  [9.0, -11.0],
  [8.8, -13.0],
  [8.2, -15.5],
  [7.9, -17.3],
  [11.75, -17.3],
];

// Bathymetry isobaths (Continental shelf 200m, Deepwater 1000m, Ultra-deep 2500m)
export const MARITIME_BATHYMETRY_LINES = {
  shelf200m: [
    [12.1, -5.1],
    [12.0, -5.6],
    [12.2, -6.2],
    [12.8, -7.5],
    [13.1, -8.8],
    [13.5, -10.5],
    [13.4, -12.3],
    [12.2, -15.0],
    [11.8, -17.0],
  ] as [number, number][],
  deep1000m: [
    [11.5, -5.1],
    [11.3, -5.7],
    [11.6, -6.5],
    [12.0, -7.8],
    [12.3, -9.0],
    [12.7, -11.0],
    [12.6, -12.8],
    [11.5, -15.2],
    [11.1, -17.0],
  ] as [number, number][],
  ultraDeep2500m: [
    [10.6, -5.1],
    [10.4, -6.0],
    [10.7, -7.2],
    [11.0, -8.8],
    [11.4, -10.8],
    [11.3, -13.0],
    [10.2, -15.5],
    [9.8, -17.1],
  ] as [number, number][],
};

// Maritime cabotage & international trade corridors
export const MARITIME_CABOTAGE_ROUTES = [
  {
    id: 'corridor-main-coast',
    name: 'Corredor de Cabotagem Nacional',
    color: '#00E5FF',
    waypoints: [
      [12.19, -5.55], // Cabinda
      [12.37, -6.13], // Soyo
      [13.23, -8.78], // Luanda
      [13.75, -10.72], // Porto Amboim
      [13.55, -12.35], // Lobito
      [12.15, -15.19], // Namibe
      [11.85, -15.80], // Tômbua
    ] as [number, number][],
  },
  {
    id: 'corridor-offshore-logistics',
    name: 'Corredor Logístico Offshore (FPSO & Plataformas)',
    color: '#F59E0B',
    waypoints: [
      [12.37, -6.13], // Soyo
      [11.8, -5.5], // Bloco 0
      [11.7, -7.5], // Bloco 17 Girassol
      [11.3, -8.3], // Bloco 32 Kaombo
      [12.5, -9.1], // Kaminho Bloco 20
      [13.23, -8.78], // Luanda
    ] as [number, number][],
  },
  {
    id: 'corridor-lng-export',
    name: 'Rota de Exportação GNL & Crude (Atlântico)',
    color: '#818CF8',
    waypoints: [
      [12.42, -6.10], // Terminal Angola LNG
      [10.5, -6.0],
      [8.5, -5.5],
    ] as [number, number][],
  },
];

// Sedimentary Basins Zones along the coast
export const SEDIMENTARY_BASIN_ZONES = [
  {
    id: 'bacia-baixo-congo',
    name: 'Bacia do Baixo Congo',
    color: '#2DD4BF',
    center: [11.6, -6.5] as [number, number],
    bounds: { north: -4.5, south: -8.0, west: 10.0, east: 13.0 },
    stats: '8 Blocos em Produção · Maior Polo Produtor de Angola',
  },
  {
    id: 'bacia-kwanza',
    name: 'Bacia do Kwanza',
    color: '#F59E0B',
    center: [12.6, -9.2] as [number, number],
    bounds: { north: -8.0, south: -11.0, west: 11.0, east: 14.0 },
    stats: 'Pré-Sal & Águas Profundas · Projecto Kaminho (2028)',
  },
  {
    id: 'bacia-benguela',
    name: 'Bacia de Benguela',
    color: '#F43F5E',
    center: [12.4, -12.4] as [number, number],
    bounds: { north: -11.0, south: -13.8, west: 11.0, east: 14.0 },
    stats: 'Concessões Offshore · Bacia em Avaliação e Negociação',
  },
  {
    id: 'bacia-namibe',
    name: 'Bacia do Namibe',
    color: '#A855F7',
    center: [11.6, -15.2] as [number, number],
    bounds: { north: -13.8, south: -17.5, west: 10.0, east: 13.0 },
    stats: 'Fronteira Exploratória Ultra-Profunda · Sísmica 3D',
  },
];

export const MARITIME_PORTS: MaritimePort[] = [
  {
    id: 'porto-cabinda',
    name: 'Porto de Cabinda',
    province: 'Cabinda',
    type: 'petrolifero',
    coords: '5.55° S, 12.19° E',
    x: 12.19,
    y: -5.55,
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
    x: 12.05,
    y: -5.25,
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
    x: 12.15,
    y: -5.39,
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
    x: 12.37,
    y: -6.13,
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
    x: 12.42,
    y: -6.10,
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
    x: 13.37,
    y: -8.48,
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
    x: 13.23,
    y: -8.78,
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
    x: 13.75,
    y: -10.72,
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
    x: 13.55,
    y: -12.35,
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
    x: 12.15,
    y: -15.19,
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
    x: 11.85,
    y: -15.80,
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
    x: 13.26,
    y: -8.83,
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
    x: 12.10,
    y: -5.45,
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
    x: 13.58,
    y: -12.40,
    details: {
      'Estado': 'Em construção',
    },
  },
  {
    id: 'ref-soyo',
    name: 'Refinaria do Soyo',
    province: 'Zaire',
    coords: '6.18° S, 12.40° E',
    x: 12.40,
    y: -6.18,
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

function getBlockCoords(block: OilBlock): [number, number] {
  const hash = block.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const jitter = (hash % 10) * 0.08;
  if (block.basin.includes('Baixo Congo')) return [11.8 + jitter, -5.8 - jitter * 0.5];
  if (block.basin.includes('Kwanza')) return [12.6 + jitter, -9.2 - jitter * 0.7];
  if (block.basin.includes('Benguela')) return [12.4 + jitter * 0.6, -12.2 - jitter * 0.5];
  if (block.basin.includes('Namibe')) return [11.6 + jitter, -14.8 - jitter * 0.4];
  return [12.0 + jitter, -8.5];
}

export const MARITIME_ACTIVITIES: MaritimeActivity[] = [
  ...MARITIME_PORTS.map((p): MaritimeActivity => ({
    id: p.id,
    name: p.name,
    provinceId: COAST_PROVINCES.find((cp) => cp.name === p.province)?.id ?? '',
    type: p.type === 'terminal' ? 'terminal' : p.type === 'construcao' ? 'project' : 'port',
    status: p.type === 'construcao' ? 'construction' : 'operational',
    coordinates: [p.x, p.y],
    description: p.details['Vocação'] || p.details['Tipo'] || p.details['Posição'] || '',
    details: p.details,
  })),
  ...OIL_BLOCKS.map((b): MaritimeActivity => ({
    id: b.id,
    name: b.name,
    provinceId: b.basin.includes('Baixo Congo')
      ? 'cabinda'
      : b.basin.includes('Kwanza')
      ? 'cuanza-sul'
      : b.basin.includes('Benguela')
      ? 'benguela'
      : 'namibe',
    type: 'oil_block',
    status: b.status,
    coordinates: getBlockCoords(b),
    description: b.operator,
    details: { ...b.details, Operador: b.operator, Bacia: b.basin },
  })),
  ...REFINERIES.map((r): MaritimeActivity => ({
    id: r.id,
    name: r.name,
    provinceId: COAST_PROVINCES.find((cp) => cp.name === r.province)?.id ?? '',
    type: 'refinery',
    status: r.details['Estado'] === 'Em operação' ? 'operational' : 'construction',
    coordinates: [r.x, r.y],
    description: r.details['Estado'] || '',
    details: r.details,
  })),
];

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
