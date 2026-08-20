import React, { useState } from 'react';
import { MapPin, Anchor, Globe2 } from 'lucide-react';
import { OPERATIONAL_HUBS } from '../data/mockData';
import type { OperationalHub } from '../types';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';

// Domestic hubs are plotted on the stylized Angola map by coordinate;
// international consolidation hubs are listed separately alongside it.
const angolaHubs = OPERATIONAL_HUBS.filter((h) => h.country === 'Angola');
const internationalHubs = OPERATIONAL_HUBS.filter((h) => h.country !== 'Angola');

// Simple equirectangular projection tuned to Angola's bounding box,
// used both to draw the low-poly coastline and to place hub pins —
// so the pins are always geographically honest relative to the shape.
const LNG_MIN = 11.5;
const LAT_MAX = -4.2;
const SCALE_X = 36;
const SCALE_Y = 37;
const project = (lat: number, lng: number) => ({
  x: 10 + (lng - LNG_MIN) * SCALE_X,
  y: 10 + (LAT_MAX - lat) * SCALE_Y,
});

// Low-poly outline of Angola's mainland + the Cabinda exclave, built as
// straight-edge vertices (stylized, not survey-accurate) from the same
// projection used for the pins above.
const MAINLAND_POINTS = [
  [-6.02, 12.44], [-7.5, 13.0], [-8.84, 13.29], [-10.7, 13.8],
  [-12.35, 13.55], [-14.9, 12.3], [-17.25, 11.75], [-17.4, 15.0],
  [-17.5, 18.5], [-17.1, 21.0], [-16.0, 22.2], [-13.0, 23.9],
  [-11.5, 24.0], [-9.5, 23.2], [-8.0, 22.2], [-6.9, 20.5],
  [-6.0, 17.5], [-6.02, 14.5],
].map(([lat, lng]) => project(lat, lng));

const CABINDA_POINTS = [
  [-4.4, 12.2], [-4.5, 12.7], [-5.0, 12.9],
  [-5.6, 12.85], [-5.75, 12.4], [-5.2, 12.0],
].map(([lat, lng]) => project(lat, lng));

const toPath = (pts: { x: number; y: number }[]) =>
  `M ${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')} Z`;

// Short, on-map labels — the full name/region lives in the inspector panel.
const PIN_LABELS: Record<string, string> = {
  'hub-luanda': 'Luanda',
  'hub-soyo': 'Soyo',
  'hub-cabinda': 'Cabinda',
  'hub-lobito': 'Lobito',
};

export const GeographicCoverage: React.FC = () => {
  const { language } = useLanguage();
  const [selectedHub, setSelectedHub] = useState<OperationalHub>(angolaHubs[0]);

  const labels = {
    pt: {
      eyebrow: "ONDE OPERAMOS",
      title: "Presença estratégica nos principais portos e bacias offshore de Angola.",
      accentWord: "estratégica",
      desc: "Rede de bases integradas que assegura mobilizações céleres para as bacias marítimas de exploração e ligação aos grandes hubs globais.",
      mapTitle: "Cobertura Nacional — Angola",
      basesActive: "bases ativas",
      selectedBase: "Base selecionada",
      otherBases: "Demais bases",
      opsCoord: "Coordenação Operacional 24/7",
      facilityDetails: "DETALHES DA INSTALAÇÃO",
      weeklyFlow: "Fluxo mensal",
      weeklyFlowSuffix: "movimentações / mês",
      intlHubsTitle: "HUBS INTERNACIONAIS",
      mapAriaTitle: "Mapa estilizado de Angola com bases ABS"
    },
    en: {
      eyebrow: "WHERE WE OPERATE",
      title: "Strategic presence in the main ports and offshore basins of Angola.",
      accentWord: "strategic",
      desc: "Network of integrated bases ensuring swift mobilizations for maritime exploration basins and connection to major global hubs.",
      mapTitle: "National Coverage — Angola",
      basesActive: "active bases",
      selectedBase: "Selected base",
      otherBases: "Other bases",
      opsCoord: "24/7 Operational Coordination",
      facilityDetails: "FACILITY DETAILS",
      weeklyFlow: "Monthly flow",
      weeklyFlowSuffix: "movements / month",
      intlHubsTitle: "INTERNATIONAL HUBS",
      mapAriaTitle: "Stylized map of Angola with ABS bases"
    },
    fr: {
      eyebrow: "OÙ NOUS OPÉRONS",
      title: "Présence stratégique dans les principaux ports et bassins offshore d'Angola.",
      accentWord: "stratégique",
      desc: "Réseau de bases intégrées assurant des mobilisations rapides pour les bassins d'exploration maritime et la liaison avec les grands hubs mondiaux.",
      mapTitle: "Couverture Nationale — Angola",
      basesActive: "bases actives",
      selectedBase: "Base sélectionnée",
      otherBases: "Autres bases",
      opsCoord: "Coordination Opérationnelle 24/7",
      facilityDetails: "DÉTAILS DE L'INSTALLATION",
      weeklyFlow: "Flux mensuel",
      weeklyFlowSuffix: "mouvements / mois",
      intlHubsTitle: "HUBS INTERNATIONAUX",
      mapAriaTitle: "Carte stylisée de l'Angola avec les bases ABS"
    }
  }[language] || labels['pt'];

  // Translates the hub attributes on the fly
  const translateHub = (hub: OperationalHub): { name: string; type: string; region: string; facilities: string[] } => {
    const hubNames: Record<string, Record<string, string>> = {
      'hub-luanda': { pt: 'Base Central de Luanda', en: 'Luanda Central Base', fr: 'Base Centrale de Luanda' },
      'hub-soyo': { pt: 'Base Logística do Kwanda (Soyo)', en: 'Kwanda Logistics Base (Soyo)', fr: 'Base Logistique du Kwanda (Soyo)' },
      'hub-cabinda': { pt: 'Terminal de Apoio de Cabinda (Malongo)', en: 'Cabinda Support Terminal (Malongo)', fr: 'Terminal de Soutien de Cabinda (Malongo)' },
      'hub-lobito': { pt: 'Porto e Corredor do Lobito', en: 'Lobito Port & Corridor', fr: 'Port & Corridor de Lobito' },
      'hub-houston': { pt: 'Hub de Consolidação Houston', en: 'Houston Consolidation Hub', fr: 'Hub de Consolidation de Houston' },
      'hub-lisboa': { pt: 'Hub de Consolidação Lisboa', en: 'Lisbon Consolidation Hub', fr: 'Hub de Consolidation de Lisbonne' },
    };

    const typeTranslations: Record<string, Record<string, string>> = {
      'Base Principal': { pt: 'Base Principal', en: 'Main Base', fr: 'Base Principale' },
      'Base de Apoio': { pt: 'Base de Apoio', en: 'Support Base', fr: 'Base de Soutien' },
      'Porto Estratégico': { pt: 'Porto Estratégico', en: 'Strategic Port', fr: 'Port Stratégique' },
      'Hub Internacional': { pt: 'Hub Internacional', en: 'International Hub', fr: 'Hub International' },
    };

    const regionTranslations: Record<string, Record<string, string>> = {
      'Costa Ocidental': { pt: 'Costa Ocidental', en: 'West Coast', fr: 'Côte Ouest' },
      'Norte / Bacia do Zaire': { pt: 'Norte / Bacia do Zaire', en: 'North / Zaire Basin', fr: 'Nord / Bassin du Zaïre' },
      'Enclave de Cabinda': { pt: 'Enclave de Cabinda', en: 'Cabinda Enclave', fr: 'Enclave de Cabinda' },
      'Centro-Sul': { pt: 'Centro-Sul', en: 'Central-South', fr: 'Centre-Sud' },
      'Golfo do México': { pt: 'Golfo do México', en: 'Gulf of Mexico', fr: 'Golfe du Mexique' },
      'Europa': { pt: 'Europa', en: 'Europe', fr: 'Europe' },
    };

    const facilitiesDict: Record<string, Record<string, string>> = {
      'Pátio de 40.000m²': { pt: 'Pátio de 40.000m²', en: '40,000m² Yard', fr: 'Cour de 40 000m²' },
      'Cais de acostagem privada': { pt: 'Cais de acostagem privada', en: 'Private Berthing Dock', fr: 'Poste d\'accostage privé' },
      'Armazém alfandegado coberto': { pt: 'Armazém alfandegado coberto', en: 'Covered Bonded Warehouse', fr: 'Entrepôt sous douane couvert' },
      'Oficina mecânica certificada': { pt: 'Oficina mecânica certificada', en: 'Certified Mechanical Workshop', fr: 'Atelier mécanique certifié' },
      'Terminal de fornecimento offshore': { pt: 'Terminal de fornecimento offshore', en: 'Offshore Supply Terminal', fr: 'Terminal d\'approvisionnement offshore' },
      'Estação de lavagem e preservação de tubos': { pt: 'Estação de lavagem e preservação de tubos', en: 'Pipe Washing & Preservation Station', fr: 'Station de lavage et préservation de tubes' },
      'Parque de contentores DNV': { pt: 'Parque de contentores DNV', en: 'DNV Container Park', fr: 'Parc de conteneurs DNV' },
      'Heliporto de carga rápida': { pt: 'Heliporto de carga rápida', en: 'Fast Cargo Heliport', fr: 'Héliport de fret rapide' },
      'Posto avançado de desalfandegamento': { pt: 'Posto avançado de desalfandegamento', en: 'Customs Clearance Outpost', fr: 'Poste de dédouanement avancé' },
      'Guindastes pesados 120t': { pt: 'Guindastes pesados 120t', en: '120t Heavy Cranes', fr: 'Grues lourdes 120t' },
      'Ligação direta ao Corredor Ferroviário': { pt: 'Ligação direta ao Corredor Ferroviário', en: 'Direct Connection to Railway Corridor', fr: 'Liaison directe avec le corridor ferroviaire' },
      'Armazenamento de tubagem pesada OCTG': { pt: 'Armazenamento de tubagem pesada OCTG', en: 'Heavy OCTG Tube Storage', fr: 'Stockage de tubes lourds OCTG' },
      'Pátio de granéis líquidos': { pt: 'Pátio de granéis líquidos', en: 'Liquid Bulk Yard', fr: 'Parc de vracs liquides' },
      'Consolidação de compras de sobressalentes': { pt: 'Consolidação de compras de sobressalentes', en: 'Spare Parts Procurement Consolidation', fr: 'Consolidation des achats de pièces détachées' },
      'Inspeção de origem e embalagem marítima': { pt: 'Inspeção de origem e embalagem marítima', en: 'Origin Inspection & Marine Packing', fr: 'Inspection d\'origine et emballage maritime' },
      'Conexão direta com voos cargueiros': { pt: 'Conexão direta com voos cargueiros', en: 'Direct Connection with Freighter Flights', fr: 'Connexion directe avec vols cargos' },
      'Armazenamento alfandegado de trânsito rápido': { pt: 'Armazenamento alfandegado de trânsito rápido', en: 'Fast Transit Bonded Storage', fr: 'Stockage sous douane à transit rapide' },
      'Consolidação marítima rota Europa-Angola': { pt: 'Consolidação marítima rota Europa-Angola', en: 'Europe-Angola Route Marine Consolidation', fr: 'Consolidation maritime route Europe-Angola' },
      'Gestão de documentação de importação': { pt: 'Gestão de documentação de importação', en: 'Import Documentation Management', fr: 'Gestion de la documentation d\'importation' },
    };

    return {
      name: hubNames[hub.id]?.[language] || hub.name,
      type: typeTranslations[hub.type]?.[language] || hub.type,
      region: regionTranslations[hub.region]?.[language] || hub.region,
      facilities: hub.facilities.map(fac => facilitiesDict[fac]?.[language] || fac)
    };
  };

  const selectedHubTranslated = translateHub(selectedHub);

  return (
    <section id="cobertura-geografica-section" className="py-20 lg:py-28 bg-[#F8FAFC] text-[#0A1F44] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-3">
              {labels.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0A1F44] leading-tight">
              Presença <em className="accent-word">{labels.accentWord}</em> nos principais portos e bacias offshore de Angola.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            {labels.desc}
          </p>
        </Reveal>

        {/* Map & Hub Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left: Stylized Angola map with clickable province pins */}
          <Reveal as="div" className="lg:col-span-7 bg-[#0A1F44] hairline-light corner-ticks text-[#38B6FF] p-6 sm:p-8 relative overflow-hidden text-white flex flex-col">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38B6FF]">
                <Globe2 className="w-4 h-4" />
                <span>{labels.mapTitle}</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-300 hairline-light px-3 py-1 font-data">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{angolaHubs.length} {labels.basesActive}</span>
              </div>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center py-4">
              <svg
                viewBox="0 0 480 560"
                className="w-full max-w-[300px] sm:max-w-[340px] mx-auto"
                aria-labelledby="angola-map-title"
              >
                <title id="angola-map-title">{labels.mapAriaTitle}</title>

                {/* Coastline outline */}
                <path d={toPath(MAINLAND_POINTS)} fill="#0F2C59" stroke="#38B6FF" strokeOpacity="0.5" strokeWidth="1.5" />
                <path d={toPath(CABINDA_POINTS)} fill="#0F2C59" stroke="#38B6FF" strokeOpacity="0.5" strokeWidth="1.5" />

                {/* Faint latitude/longitude registration lines */}
                <g stroke="#38B6FF" strokeOpacity="0.12" strokeWidth="1">
                  <line x1="10" y1="150" x2="470" y2="150" />
                  <line x1="10" y1="300" x2="470" y2="300" />
                  <line x1="10" y1="450" x2="470" y2="450" />
                </g>

                {/* Hub pins, projected from real coordinates */}
                {angolaHubs.map((hub) => {
                  const { x, y } = project(hub.lat, hub.lng);
                  const isSelected = selectedHub.id === hub.id;
                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => setSelectedHub(hub)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle r="14" fill="#1E5EFF" fillOpacity="0.25">
                          <animate attributeName="r" values="10;16;10" dur="2.4s" repeatCount="indefinite" />
                          <animate attributeName="fill-opacity" values="0.35;0.05;0.35" dur="2.4s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle r={isSelected ? 6 : 4.5} fill={isSelected ? '#1E5EFF' : '#38B6FF'} stroke="#050B18" strokeWidth="1.5" />
                      <text
                        x="10"
                        y="4"
                        fontSize="13"
                        fontFamily="Space Grotesk, sans-serif"
                        fontWeight={isSelected ? 700 : 500}
                        fill={isSelected ? '#FFFFFF' : '#B7D6FF'}
                      >
                        {PIN_LABELS[hub.id] ?? hub.region}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-300">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#1E5EFF]" /> {labels.selectedBase}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#38B6FF]" /> {labels.otherBases}
                </span>
              </div>
              <span className="font-data text-slate-400">{labels.opsCoord}</span>
            </div>
          </Reveal>

          {/* Right: Selected hub inspector + international hubs list */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal delay={80} className="bg-white hairline p-6 sm:p-7 flex-1">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-2">
                {labels.facilityDetails}
              </div>
              <h3 className="text-2xl font-medium text-[#0A1F44] mb-1">
                {selectedHubTranslated.name}
              </h3>
              <p className="text-xs font-semibold text-slate-500 mb-6">
                {selectedHubTranslated.type} — {selectedHubTranslated.region}, {selectedHub.country === 'Angola' ? 'Angola' : selectedHub.country}
              </p>

              <div className="space-y-2 mb-4">
                {selectedHubTranslated.facilities.map((fac, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-[#0A1F44] bg-slate-50 p-2.5 border border-slate-200">
                    <Anchor className="w-4 h-4 text-[#1E5EFF] shrink-0" />
                    <span className="font-medium">{fac}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                <span className="text-slate-500">{labels.weeklyFlow}</span>
                <span className="font-bold text-[#0A1F44] font-data">
                  {selectedHub.activeOperations * 3} {labels.weeklyFlowSuffix}
                </span>
              </div>
            </Reveal>

            {/* International hubs — compact reference list */}
            <Reveal delay={140} className="hairline bg-white p-6 sm:p-7">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
                {labels.intlHubsTitle}
              </div>
              <div className="space-y-3">
                {internationalHubs.map((hub) => {
                  const hubTranslated = translateHub(hub);
                  return (
                    <div key={hub.id} className="flex items-center justify-between gap-3 text-xs border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#1E5EFF] shrink-0" />
                        <span className="font-semibold text-[#0A1F44]">{hubTranslated.name}</span>
                      </div>
                      <span className="font-data text-slate-500">{hub.country === 'EUA' ? 'USA' : hub.country}</span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

        </div>

      </div>
    </section>
  );
};
