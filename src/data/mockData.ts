export * from './services';
export * from './products';
export * from './business';
export * from './projects';
export * from './teams';
export * from './certifications';
export * from './careers';
export * from './gallery';
export * from './insights';
export * from './navigation';

// Backward-compat alias used by translations.ts
export { INSIGHTS_ARTICLES_DATA as NEWS_ARTICLES } from './insights';

import { MetricItem, OperationalHub } from '../types';

export const METRICS_DATA: MetricItem[] = [
  { value: '+10', label: 'ANOS DE EXPERIÊNCIA', subtext: 'Consolidação contínua no setor de Oil & Gas' },
  { value: '+500', label: 'OPERAÇÕES REALIZADAS', subtext: 'Mobilizações offshore e transportes complexos' },
  { value: '+20', label: 'PARCEIROS ESTRATÉGICOS', subtext: 'Armadores, operadoras e grandes multinacionais' },
  { value: '+15', label: 'ÁREAS DE OPERAÇÃO', subtext: 'Bases logísticas, portos e bacias offshore' },
  { value: '99.8%', label: 'ENTREGAS COM SUCESSO', subtext: 'Índice de conformidade e Zero Acidentes LTI' },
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

export const PROJECT_CASES = [
  // Re-export PROJECT_CASES_DATA
];
