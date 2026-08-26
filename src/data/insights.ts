import { NewsArticle } from '../types/insights';
import { assets } from '../assets';

export const INSIGHTS_ARTICLES_DATA: NewsArticle[] = [
  {
    id: 'art-01',
    slug: 'abs-reforca-frota-maritima-navio-psv-dp2',
    title: 'ABS reforça frota marítima com navio PSV DP-2 de última geração',
    date: '14 de Agosto, 2026',
    category: 'Expansão de Frota',
    readTime: '4 min de leitura',
    summary: 'A nova embarcação de 4.000 DWT foi especialmente adaptada para suportar projetos de perfuração em águas ultra-profundas.',
    content: [
      'Como parte do nosso plano estratégico de modernização contínua de ativos, a ABS oficializou a entrada em operação de um novo Platform Supply Vessel (PSV) com capacidade para 1.000m² de convés útil e sistema de posicionamento dinâmico de classe 2 (DP-2).',
      'A embarcação conta com propulsão híbrida eco-eficiente, reduzindo o consumo de combustível e as emissões de CO2 em até 18% comparativamente aos modelos convencionais.',
      'O navio já se encontra mobilizado no apoio contínuo às campanhas de perfuração e suporte a FPSOs nos blocos offshore 17 e 32 na Bacia do Baixo Congo.',
      'Com esta nova unidade, a ABS reforça a sua liderança operacional, garantindo janelas de entrega mais curtas e maior segurança em manobras de cais e alto-mar.'
    ],
    image: assets.insights.vesselModernization,
    author: 'Direção de Operações Marítimas',
    authorRole: 'Comité Executivo de Frotas',
    featured: true,
    tags: ['Offshore', 'PSV', 'Frota', 'DP-2', 'Sustentabilidade'],
  },
  {
    id: 'art-02',
    slug: 'desafios-logistica-materiais-perigosos-imdg-offshore',
    title: 'Desafios na logística de materiais perigosos (IMDG) para operações offshore',
    date: '28 de Julho, 2026',
    category: 'Artigo Técnico / HSE',
    readTime: '6 min de leitura',
    summary: 'Análise detalhada sobre como o rigoroso planeamento de segregação química previne incidentes graves em convés.',
    content: [
      'A movimentação de fluidos de perfuração, inibidores de corrosão e cilindros de alta pressão exige conformidade estrita com o Código Marítimo Internacional de Mercadorias Perigosas (IMDG).',
      'Na ABS, todos os contentores offshore passam por tripla checagem: integridade estrutural DNV 2.7-1, certificação de lingas LOLER e verificação rigorosa da matriz de compatibilidade de estiva em convés.',
      'A nossa política incondicional de "Stop Work Authority" garante que qualquer operador no terreno tem o dever de suspender a movimentação caso identifique qualquer anomalia na etiquetagem, estanqueidade ou fecho de válvulas.',
      'A digitalização dos manifestos de carga permite que as tripulações das plataformas tenham conhecimento antecipado exato da localização de cada substância a bordo.'
    ],
    image: assets.insights.hazardousCargo,
    author: 'Dra. Sofia Mendes',
    authorRole: 'Diretora Global de HSE & Compliance',
    featured: false,
    tags: ['IMDG', 'HSE', 'Químicos', 'DNV 2.7-1', 'Segurança'],
  },
  {
    id: 'art-03',
    slug: 'abs-atinge-marco-1500000-horas-sem-acidentes-lti',
    title: 'ABS atinge marco histórico de 1.500.000 horas de trabalho sem acidentes com baixa (LTI)',
    date: '10 de Julho, 2026',
    category: 'Reconhecimento HSE',
    readTime: '3 min de leitura',
    summary: 'Cultura preventiva e investimento contínuo em formação reafirmam o compromisso inegociável da empresa com a vida.',
    content: [
      'É com enorme orgulho que a ABS anuncia a conquista de 1.5 milhões de horas de trabalho consecutivas sem registo de qualquer Acidente com Baixa Médica (Lost Time Injury - LTI).',
      'Este marco reflete a dedicação incondicional de toda a equipa de terra, pátios de armazenagem e tripulações de bordo aos mais rigorosos padrões da indústria petrolífera mundial.',
      'A liderança visível no terreno, os diálogos diários de segurança (DDS) e a adesão total ao Journey Management Plan foram pilares fundamentais para alcançar este patamar de excelência.',
      'Parabéns a todos os nossos colaboradores, parceiros e clientes que constroem diariamente uma operação de alta confiabilidade.'
    ],
    image: assets.insights.safetyMilestone,
    author: 'Comité Executivo de HSE',
    authorRole: 'Diretoria Corporativa',
    featured: false,
    tags: ['Zero LTI', 'HSE', 'Qualidade', 'ISO 45001', 'Segurança'],
  },
  {
    id: 'art-04',
    slug: 'digitalizacao-cadeia-suprimentos-petroleo-angola',
    title: 'A transformação digital na cadeia de suprimentos de petróleo em Angola',
    date: '22 de Junho, 2026',
    category: 'Inovação & Tecnologia',
    readTime: '5 min de leitura',
    summary: 'Como o rastreamento por RFID e sistemas WMS inteligentes estão reduzindo o tempo de espera nos portos.',
    content: [
      'A velocidade das operações de perfuração e produção em águas ultra-profundas exige uma cadeia de suprimentos altamente sincronizada e transparente.',
      'A implementação do sistema WMS integrado com identificação por radiofrequência (RFID) nos armazéns de Luanda e Soyo permite aos clientes rastrear em tempo real cada junta de tubo e sobressalente crítico.',
      'Essa visibilidade de ponta a ponta elimina gargalos no desalfandegamento e possibilita o despacho imediato para as plataformas marítimas com total integridade de dados.'
    ],
    image: assets.insights.digitalSupplyChain,
    author: 'Eng. António Gaspar',
    authorRole: 'Chefe de Supply Chain & Inovação',
    featured: false,
    tags: ['WMS', 'Digitalização', 'Supply Chain', 'RFID', 'Tecnologia'],
  },
];
