import { ServiceItemLocalized, TransportStep, OperationalAsset } from '../types/service';
import { assets } from '../assets';
import { SERVICE_CATALOGUE } from './services/serviceCatalogue';

export { SERVICE_CATALOGUE };

// Helper to convert localized SERVICE_CATALOGUE into flat ServiceItem for a specific language
export function getLocalizedServiceItems(lang: 'pt' | 'en' | 'fr' = 'pt'): ServiceItemLocalized[] {
  return SERVICE_CATALOGUE.map((srv) => ({
    id: srv.id,
    number: srv.number,
    slug: srv.slug,
    title: srv.title[lang] || srv.title.pt,
    shortDesc: srv.shortDesc[lang] || srv.shortDesc.pt,
    fullDesc: srv.fullDesc[lang] || srv.fullDesc.pt,
    image: srv.image,
    iconName: srv.iconName,
    category:
      srv.category === 'maritime_agency'
        ? 'marine'
        : srv.category === 'trucking'
        ? 'land'
        : srv.category === 'despatchante'
        ? 'project'
        : srv.category === 'airfreight' || srv.category === 'seafreight'
        ? 'heavy'
        : srv.category === 'warehousing'
        ? 'storage'
        : 'emergency',
    capabilities: srv.capabilities[lang] || srv.capabilities.pt,
    standards: srv.standards,
    equipmentTypes: srv.budgetCodes,
    keyBenefit: srv.keyBenefit[lang] || srv.keyBenefit.pt,
  }));
}

export const SERVICES_DATA: ServiceItemLocalized[] = getLocalizedServiceItems('pt');

export const TRANSPORT_CYCLE_STEPS: TransportStep[] = [
  {
    step: '01',
    title: 'Receção do Pedido (Request)',
    shortDesc: 'Recepção detalhada das especificações da carga, pesos, dimensões, classe IMO e prazos da operação.',
    detailedDesc: 'O cliente submete as especificações técnicas da operação. A nossa equipa de engenharia de rotas e planeamento analisa a tipologia da carga, condições do local de recolha e janelas meteorológicas.',
    deliverables: ['Registo no sistema operacional 24/7', 'Análise preliminar de viabilidade e riscos', 'Definição de SLA e equipa dedicada'],
    timing: 'Resposta inicial em menos de 2 horas'
  },
  {
    step: '02',
    title: 'Planeamento & Engenharia (Planning)',
    shortDesc: 'Engenharia de transporte, análise de riscos HSE, seleção de ativos e licenciamento aduaneiro.',
    detailedDesc: 'Elaboração do plano de execução detalhado (Method Statement), simulação de cargas estruturais, planos de amarração (lashing plan) e submissão de licenças às autoridades portuárias e marítimas.',
    deliverables: ['Plano de Gestão de Viagem (JMP)', 'Simulação de Rigging e Amarração', 'Matriz de Risco HSE aprovada'],
    timing: '4 a 24 horas conforme a complexidade'
  },
  {
    step: '03',
    title: 'Preparação & Inspeção da Carga',
    shortDesc: 'Inspeção física, conferência de embalagens marítimas, pesagem verificada (VGM) e rotulagem DG.',
    detailedDesc: 'Verificação minuciosa no ponto de origem ou armazém alfandegado. Aplicação de selos de alta segurança, rotulagem de produtos perigosos conforme IMDG/IATA e ensaios não-destrutivos.',
    deliverables: ['Relatório Fotográfico de Pré-Embarque', 'Certificado de Pesagem Verificada (VGM)', 'Checklist de Verificação DNV 2.7-1'],
    timing: 'Realizado na data de consolidação'
  },
  {
    step: '04',
    title: 'Mobilização da Frota & Equipas',
    shortDesc: 'Posicionamento de camiões pesados, guindastes de alta tonelagem ou navios de apoio no cais.',
    detailedDesc: 'Mobilização coordenada de recursos certificados: conjuntos modulares SPMT, camiões articulados com escolta técnica armada, ou atracação de PSV/AHTS no cais dedicado com tripulação certificada OPITO.',
    deliverables: ['Briefing de Segurança Pré-Operacional (Toolbox Talk)', 'Verificação de Calibração de Equipamentos', 'Inspeção Pré-Uso de Lingas e Manilhas'],
    timing: 'Conforme agendamento da operação'
  },
  {
    step: '05',
    title: 'Execução do Transporte & Tracking 24/7',
    shortDesc: 'Movimentação terrestre ou marítima com telemetria contínua, escolta e comunicação em tempo real.',
    detailedDesc: 'Transporte em estrita obediência ao JMP. Telemetria via satélite fornecendo posição GPS a cada 30 segundos, sensores de velocidade, fadiga e temperatura para cargas sensíveis.',
    deliverables: ['Acesso ao Portal de Rastreio em Tempo Real', 'Relatórios Intermédios de Posição (SITREP)', 'Linha de Comunicação Direta com o Centro de Comando'],
    timing: 'Monitorização ininterrupta durante todo o percurso'
  },
  {
    step: '06',
    title: 'Desembarque & Entrega Técnica',
    shortDesc: 'Descarga de precisão no destino (plataforma offshore, refinaria ou estaleiro) com supervisão técnica.',
    detailedDesc: 'Operação de descarga assistida por engenheiros de rigging e especialistas de segurança. Posicionamento milimétrico nas fundações ou no convés do FPSO em coordenação com a equipa de bordo.',
    deliverables: ['Supervisão Técnica Especializada no Local', 'Conferência de Integridade Física da Carga', 'Desmobilização Segura dos Recursos'],
    timing: 'Executado na janela meteorológica ideal'
  },
  {
    step: '07',
    title: 'Comprovação & Fecho de Dossier',
    shortDesc: 'Assinatura digital de receção (POD), encerramento aduaneiro e relatório final de conformidade.',
    detailedDesc: 'Digitalização imediata da Guia de Entrega assinada (POD), baixa de trânsito junto da autoridade aduaneira (AGT) e consolidação do dossiê técnico com KPIs de pontualidade e segurança.',
    deliverables: ['Comprovativo de Entrega Digital (Proof of Delivery)', 'Dossiê Completo com Certificados e Licenças', 'Relatório de Desempenho Operacional e HSE'],
    timing: 'Disponibilizado no portal em até 12 horas pós-entrega'
  }
];

export const OPERATIONAL_ASSETS: OperationalAsset[] = [
  {
    id: 'heavy-transport-fleet',
    title: 'Frota de Transporte Pesado & SPMT',
    capacity: 'Capacidade até 600 Toneladas',
    description: 'Conjuntos modulares autopropulsados (SPMT), pranchas rebaixadas extensíveis de 4 a 8 eixos, camiões tratores de alta potência Euro 5/6 e carretas porta-contentores certificadas.',
    icon: 'Truck',
    features: ['Linhas de eixos modulares SPMT', 'Telemetria satelital e sensores de fadiga', 'Escoltas credenciadas e planos JMP', 'Homologação para cargas sobredimensionadas']
  },
  {
    id: 'maritime-support-vessels',
    title: 'Embarcações de Apoio Marítimo (PSV & AHTS)',
    capacity: 'Convés até 1.000 m² · Tração 180t BP',
    description: 'Frota parceira de Platform Supply Vessels (PSV) com posicionamento dinâmico DP-2, rebocadores de manuseamento de âncoras (AHTS), lanchas rápidas de tripulação (Surfers) e batelões oceânicos.',
    icon: 'Anchor',
    features: ['Sistemas de Posicionamento Dinâmico DP-2', 'Capacidade de transporte de granéis líquidos e secos', 'Tripulações angolanas certificadas STCW / OPITO', 'Guinchos de alta capacidade para reboques oceânicos']
  },
  {
    id: 'bonded-logistics-bases',
    title: 'Bases Portuárias & Pátios Alfandegados',
    capacity: '85.000 m² de Área Operacional',
    description: 'Pátios alfandegados em Luanda, Soyo (Base do Kwanda), Cabinda (Malongo) e Lobito com áreas cobertas e descobertas para armazenagem, conferência e manuseamento de equipamentos.',
    icon: 'Building2',
    features: ['Regime aduaneiro simplificado e armazém avançado', 'Vigilância armada e CCTV 24/7/365', 'Parque de contentores e contentores offshore DNV', 'Oficina de manutenção preventiva e rigging']
  },
  {
    id: 'heavy-lift-cranes',
    title: 'Guindastes & Equipamentos de Içamento',
    capacity: 'Guindastes Móveis até 450 Toneladas',
    description: 'Parque moderno de guindastes todo-o-terreno (All-Terrain), empilhadores pesados de contentores (Reach Stackers) e acessórios de rigging testados e certificados segundo normas DNV e ASME.',
    icon: 'Compass',
    features: ['Guindastes telescópicos Liebherr e Grove', 'Reach stackers para contentores cheios até 45t', 'Acessórios de lingagem certificados e inspecionados', 'Operadores e rigger-signalers certificados OPITO/LOLER']
  }
];
