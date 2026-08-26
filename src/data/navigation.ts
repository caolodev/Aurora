import { routes } from '../lib/routes';

export interface MegaMenuLink {
  title: string;
  desc: string;
  href: string;
  badge?: string;
  isHot?: boolean;
}

export interface MegaMenuCategory {
  title: string;
  links: MegaMenuLink[];
  featured?: {
    title: string;
    desc: string;
    href: string;
    image: string;
    tag: string;
  };
}

export const NAVIGATION_DATA = {
  company: {
    label: 'Empresa',
    href: routes.about,
    categories: [
      {
        title: 'Visão & Governança',
        links: [
          { title: 'Sobre a ABS', desc: 'História, manifesto corporativo e presença global', href: routes.about },
          { title: 'Equipas de Trabalho', desc: 'Corpo técnico multidisciplinar e liderança', href: routes.teams, badge: 'Equipas' },
          { title: 'Estrutura Organizacional', desc: 'Organograma institucional e conselho de administração', href: routes.orgStructure },
          { title: 'Responsabilidade Social', desc: 'Compromissos ESG e desenvolvimento comunitário', href: routes.socialResponsibility },
        ] as MegaMenuLink[],
      },
      {
        title: 'Confiança & Qualidade',
        links: [
          { title: 'Segurança & HSE', desc: 'Padrões de tolerância zero e política SWA', href: routes.hse, badge: 'Zero LTI' },
          { title: 'Certificações & Compliance', desc: 'Normas ISO 9001, 14001, 45001, DNV e TRACE', href: routes.certifications },
          { title: 'Galeria Operacional', desc: 'Registos fotográficos de operações portuárias e offshore', href: routes.gallery },
        ] as MegaMenuLink[],
      },
    ],
  },

  services: {
    label: 'Serviços',
    href: routes.services,
    categories: [
      {
        title: 'Operações Offshore & Portuárias',
        links: [
          { title: 'Transporte Offshore', desc: 'Suporte a plataformas, FPSOs e sondas com navios PSV/AHTS', href: routes.serviceDetail('transporte-offshore') },
          { title: 'Project Cargo', desc: 'Engenharia multimodal para cargas de projeto complexas', href: routes.serviceDetail('project-cargo') },
          { title: 'Heavy & Oversized Cargo', desc: 'Movimentação com eixos SPMT e içamento pesado até 600t', href: routes.serviceDetail('heavy-oversized-cargo') },
        ] as MegaMenuLink[],
      },
      {
        title: 'Logística Terrestre & Emergencial',
        links: [
          { title: 'Transporte Terrestre Especializado', desc: 'Corredores logísticos monitorados 24/7 com JMP', href: routes.serviceDetail('transporte-terrestre') },
          { title: 'Armazenamento & WMS', desc: 'Pátios alfandegados e armazéns climatizados com RFID', href: routes.serviceDetail('armazenamento-logistica') },
          { title: 'Soluções Hot-Shot 24/7', desc: 'Mobilização expressa aérea e marítima anti-downtime', href: routes.serviceDetail('solucoes-personalizadas'), badge: 'Hot-Shot' },
        ] as MegaMenuLink[],
      },
    ],
  },

  business: {
    label: 'Negócios',
    href: routes.business,
    categories: [
      {
        title: 'Cadeia de Valor Oil & Gas',
        links: [
          { title: 'Onshore Upstream', desc: 'Apoio a campos terrestres e bases de perfuração', href: routes.businessDetail('onshore') },
          { title: 'Offshore & Subsea', desc: 'Águas rasas e ultra-profundas (Bacias do Congo e Kwanza)', href: routes.businessDetail('offshore-subsea') },
          { title: 'Midstream & Logística', desc: 'Terminais de transferência, dutos e cabotagem', href: routes.businessDetail('midstream-logistics') },
        ] as MegaMenuLink[],
      },
      {
        title: 'Industrial & Trading',
        links: [
          { title: 'Refinaria & Petroquímica', desc: 'Manutenção de plantas, paradas programadas e insumos', href: routes.businessDetail('refinery-petrochemical') },
          { title: 'Industrial Supplies', desc: 'Procurement global de tubagens OCTG, válvulas e consumíveis', href: routes.businessDetail('industrial-supplies') },
          { title: 'Trading & Brokerage', desc: 'Afretamento de navios, corretagem marítima e combustíveis', href: routes.businessDetail('trading-brokerage') },
        ] as MegaMenuLink[],
      },
    ],
  },
};
