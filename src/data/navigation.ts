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

export type NavLanguage = 'pt' | 'en' | 'fr';

const NAVIGATION_DATA_BY_LANG: Record<NavLanguage, {
  company: { label: string; href: string; categories: MegaMenuCategory[] };
  services: { label: string; href: string; categories: MegaMenuCategory[] };
  business: { label: string; href: string; categories: MegaMenuCategory[] };
}> = {
  pt: {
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
            { title: 'Orla Marítima', desc: 'Costa marítima, portos, blocos petrolíferos e refinarias', href: routes.maritimeCoast, isHot: true },
          ],
        },
        {
          title: 'Confiança & Qualidade',
          links: [
            { title: 'Segurança & HSE', desc: 'Padrões de tolerância zero e política SWA', href: routes.hse, badge: 'Zero LTI' },
            { title: 'Certificações & Compliance', desc: 'Normas ISO 9001, 14001, 45001, DNV e TRACE', href: routes.certifications },
            { title: 'Galeria Operacional', desc: 'Registos fotográficos de operações portuárias e offshore', href: routes.gallery },
          ],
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
          ],
        },
        {
          title: 'Logística Terrestre & Emergencial',
          links: [
            { title: 'Transporte Terrestre Especializado', desc: 'Corredores logísticos monitorados 24/7 com JMP', href: routes.serviceDetail('transporte-terrestre') },
            { title: 'Armazenamento & WMS', desc: 'Pátios alfandegados e armazéns climatizados com RFID', href: routes.serviceDetail('armazenamento-logistica') },
            { title: 'Soluções Hot-Shot 24/7', desc: 'Mobilização expressa aérea e marítima anti-downtime', href: routes.serviceDetail('solucoes-personalizadas'), badge: 'Hot-Shot' },
          ],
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
          ],
        },
        {
          title: 'Industrial & Trading',
          links: [
            { title: 'Refinaria & Petroquímica', desc: 'Manutenção de plantas, paradas programadas e insumos', href: routes.businessDetail('refinery-petrochemical') },
            { title: 'Industrial Supplies', desc: 'Procurement global de tubagens OCTG, válvulas e consumíveis', href: routes.businessDetail('industrial-supplies') },
            { title: 'Trading & Brokerage', desc: 'Afretamento de navios, corretagem marítima e combustíveis', href: routes.businessDetail('trading-brokerage') },
          ],
        },
      ],
    },
  },

  en: {
    company: {
      label: 'Company',
      href: routes.about,
      categories: [
        {
          title: 'Vision & Governance',
          links: [
            { title: 'About ABS', desc: 'History, corporate manifesto and global presence', href: routes.about },
            { title: 'Work Teams', desc: 'Multidisciplinary technical staff and leadership', href: routes.teams, badge: 'Teams' },
            { title: 'Organizational Structure', desc: 'Institutional org chart and board of directors', href: routes.orgStructure },
            { title: 'Social Responsibility', desc: 'ESG commitments and community development', href: routes.socialResponsibility },
            { title: 'Maritime Coast', desc: 'Coastline, ports, oil blocks and refineries', href: routes.maritimeCoast, isHot: true },
          ],
        },
        {
          title: 'Trust & Quality',
          links: [
            { title: 'Safety & HSE', desc: 'Zero-tolerance standards and SWA policy', href: routes.hse, badge: 'Zero LTI' },
            { title: 'Certifications & Compliance', desc: 'ISO 9001, 14001, 45001, DNV and TRACE standards', href: routes.certifications },
            { title: 'Operations Gallery', desc: 'Photographic records of port and offshore operations', href: routes.gallery },
          ],
        },
      ],
    },
    services: {
      label: 'Services',
      href: routes.services,
      categories: [
        {
          title: 'Offshore & Port Operations',
          links: [
            { title: 'Offshore Transport', desc: 'Support for platforms, FPSOs and rigs with PSV/AHTS vessels', href: routes.serviceDetail('transporte-offshore') },
            { title: 'Project Cargo', desc: 'Multimodal engineering for complex project cargo', href: routes.serviceDetail('project-cargo') },
            { title: 'Heavy & Oversized Cargo', desc: 'Handling with SPMT axles and heavy lifting up to 600t', href: routes.serviceDetail('heavy-oversized-cargo') },
          ],
        },
        {
          title: 'Land & Emergency Logistics',
          links: [
            { title: 'Specialized Land Transport', desc: '24/7 monitored logistics corridors with GPS tracking', href: routes.serviceDetail('transporte-terrestre') },
            { title: 'Warehousing & WMS', desc: 'Bonded yards and climate-controlled warehouses with RFID', href: routes.serviceDetail('armazenamento-logistica') },
            { title: '24/7 Hot-Shot Solutions', desc: 'Express air and sea mobilization to prevent downtime', href: routes.serviceDetail('solucoes-personalizadas'), badge: 'Hot-Shot' },
          ],
        },
      ],
    },
    business: {
      label: 'Business',
      href: routes.business,
      categories: [
        {
          title: 'Oil & Gas Value Chain',
          links: [
            { title: 'Onshore Upstream', desc: 'Support for land fields and drilling bases', href: routes.businessDetail('onshore') },
            { title: 'Offshore & Subsea', desc: 'Shallow and ultra-deep waters (Congo and Kwanza Basins)', href: routes.businessDetail('offshore-subsea') },
            { title: 'Midstream & Logistics', desc: 'Transfer terminals, pipelines and coastal shipping', href: routes.businessDetail('midstream-logistics') },
          ],
        },
        {
          title: 'Industrial & Trading',
          links: [
            { title: 'Refinery & Petrochemical', desc: 'Plant maintenance, scheduled shutdowns and supplies', href: routes.businessDetail('refinery-petrochemical') },
            { title: 'Industrial Supplies', desc: 'Global procurement of OCTG tubing, valves and consumables', href: routes.businessDetail('industrial-supplies') },
            { title: 'Trading & Brokerage', desc: 'Vessel chartering, maritime brokerage and fuels', href: routes.businessDetail('trading-brokerage') },
          ],
        },
      ],
    },
  },

  fr: {
    company: {
      label: 'Entreprise',
      href: routes.about,
      categories: [
        {
          title: 'Vision & Gouvernance',
          links: [
            { title: "À propos d'ABS", desc: "Histoire, manifeste institutionnel et présence mondiale", href: routes.about },
            { title: 'Équipes de Travail', desc: 'Personnel technique multidisciplinaire et direction', href: routes.teams, badge: 'Équipes' },
            { title: 'Structure Organisationnelle', desc: "Organigramme institutionnel et conseil d'administration", href: routes.orgStructure },
            { title: 'Responsabilité Sociale', desc: 'Engagements ESG et développement communautaire', href: routes.socialResponsibility },
            { title: 'Côte Maritime', desc: 'Littoral, ports, blocs pétroliers et raffineries', href: routes.maritimeCoast, isHot: true },
          ],
        },
        {
          title: 'Confiance & Qualité',
          links: [
            { title: 'Sécurité & HSE', desc: 'Normes de tolérance zéro et politique SWA', href: routes.hse, badge: 'Zéro LTI' },
            { title: 'Certifications & Conformité', desc: 'Normes ISO 9001, 14001, 45001, DNV et TRACE', href: routes.certifications },
            { title: 'Galerie Opérationnelle', desc: 'Archives photographiques des opérations portuaires et offshore', href: routes.gallery },
          ],
        },
      ],
    },
    services: {
      label: 'Services',
      href: routes.services,
      categories: [
        {
          title: 'Opérations Offshore & Portuaires',
          links: [
            { title: 'Transport Offshore', desc: 'Soutien aux plateformes, FPSO et appareils de forage avec navires PSV/AHTS', href: routes.serviceDetail('transporte-offshore') },
            { title: 'Project Cargo', desc: 'Ingénierie multimodale pour cargaisons de projet complexes', href: routes.serviceDetail('project-cargo') },
            { title: 'Cargaisons Lourdes & Hors Gabarit', desc: "Manutention avec essieux SPMT et levage lourd jusqu'à 600t", href: routes.serviceDetail('heavy-oversized-cargo') },
          ],
        },
        {
          title: "Logistique Terrestre & d'Urgence",
          links: [
            { title: 'Transport Terrestre Spécialisé', desc: 'Corridors logistiques surveillés 24/7 avec suivi GPS', href: routes.serviceDetail('transporte-terrestre') },
            { title: 'Entreposage & WMS', desc: 'Cours douanières et entrepôts climatisés avec RFID', href: routes.serviceDetail('armazenamento-logistica') },
            { title: 'Solutions Hot-Shot 24/7', desc: 'Mobilisation express aérienne et maritime anti-interruption', href: routes.serviceDetail('solucoes-personalizadas'), badge: 'Hot-Shot' },
          ],
        },
      ],
    },
    business: {
      label: 'Activités',
      href: routes.business,
      categories: [
        {
          title: 'Chaîne de Valeur Oil & Gas',
          links: [
            { title: 'Onshore Upstream', desc: 'Soutien aux champs terrestres et bases de forage', href: routes.businessDetail('onshore') },
            { title: 'Offshore & Subsea', desc: 'Eaux peu profondes et ultra-profondes (Bassins du Congo et du Kwanza)', href: routes.businessDetail('offshore-subsea') },
            { title: 'Midstream & Logistique', desc: 'Terminaux de transfert, pipelines et cabotage', href: routes.businessDetail('midstream-logistics') },
          ],
        },
        {
          title: 'Industriel & Trading',
          links: [
            { title: 'Raffinerie & Pétrochimie', desc: 'Maintenance des installations, arrêts programmés et approvisionnements', href: routes.businessDetail('refinery-petrochemical') },
            { title: 'Fournitures Industrielles', desc: 'Approvisionnement mondial en tubages OCTG, vannes et consommables', href: routes.businessDetail('industrial-supplies') },
            { title: 'Trading & Courtage', desc: 'Affrètement de navires, courtage maritime et carburants', href: routes.businessDetail('trading-brokerage') },
          ],
        },
      ],
    },
  },
};

/** Returns the mega-menu navigation dataset localized for the given language. */
export const getNavigationData = (language: NavLanguage) =>
  NAVIGATION_DATA_BY_LANG[language] || NAVIGATION_DATA_BY_LANG.pt;

/** @deprecated Use getNavigationData(language) so menu content follows the active language. */
export const NAVIGATION_DATA = NAVIGATION_DATA_BY_LANG.pt;
