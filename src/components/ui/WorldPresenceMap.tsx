import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Building2, Globe2, Radio, CheckCircle2, ShieldCheck } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

export interface PresenceCountry {
  id: string;
  name: string;
  code: string;
  role: string;
  address: string;
  contact: string;
  email: string;
  highlightColor?: string;
  pathD: string;
  labelPos: { x: number; y: number };
}

export interface AngolaPort {
  id: string;
  name: string;
  location: string;
  type: string;
  spec: string;
  x: number;
  y: number;
  activeOps: number;
}

export const ANGOLA_COASTLINE_PORTS: AngolaPort[] = [
  {
    id: 'port-cabinda',
    name: 'Terminal de Cabinda (Malongo)',
    location: 'Enclave de Cabinda · Norte',
    type: 'Base de Apoio Offshore',
    spec: 'Heliporto de carga rápida, 140m cais, guindastes pesados',
    x: 534,
    y: 304,
    activeOps: 14,
  },
  {
    id: 'port-soyo',
    name: 'Base Logística do Kwanda (Soyo)',
    location: 'Bacia do Zaire · Foz do Rio',
    type: 'Terminal Fluvio-Marítimo',
    spec: 'Terminal de fornecimento offshore, preservação de tubagem OCTG',
    x: 535,
    y: 312,
    activeOps: 19,
  },
  {
    id: 'port-luanda',
    name: 'Porto & Base Central de Luanda',
    location: 'Baía de Luanda · HQ Operacional',
    type: 'Base Central Multifuncional',
    spec: 'Pátio alfandegado 40.000m², cais acostagem privativo, oficinas MWS',
    x: 537,
    y: 323,
    activeOps: 28,
  },
  {
    id: 'port-porto-amboim',
    name: 'Estaleiro de Porto Amboim (PAENAL)',
    location: 'Cuanza Sul · Centro',
    type: 'Base de Fabricação & Rigging',
    spec: 'Apoio a montagem de módulos FPSO e integração de topsides',
    x: 539,
    y: 332,
    activeOps: 8,
  },
  {
    id: 'port-lobito',
    name: 'Porto Comercial & Corredor do Lobito',
    location: 'Benguela · Centro-Sul',
    type: 'Porto de Águas Profundas',
    spec: 'Conexão direta ao Caminho de Ferro de Benguela e pátio de minérios',
    x: 537.5,
    y: 341,
    activeOps: 12,
  },
  {
    id: 'port-namibe',
    name: 'Porto do Namibe (Saco Mar)',
    location: 'Namibe · Litoral Sul',
    type: 'Terminal Estratégico Sul',
    spec: 'Granéis líquidos, fornecimento marítimo e ligação ao corredor sul',
    x: 534,
    y: 356,
    activeOps: 6,
  },
];

export const PRESENCE_COUNTRIES: PresenceCountry[] = [
  {
    id: 'angola',
    name: 'ABS — Angola (Sede Central)',
    code: 'AGO',
    role: 'Sede Operacional & Rede de Portos Nacionais',
    address: 'Av. 4 de Fevereiro, Marginal de Luanda / Base Central Portuária, Angola',
    contact: '+244 923 000 000 | +244 222 000 000',
    email: 'operacoes@abs-offshore.com',
    highlightColor: '#D4AF37', // Gold
    pathD: 'M 533 302 L 536 302 L 536 308 L 546 308 L 553 318 L 562 318 L 563 336 L 555 352 L 545 365 L 532 365 L 532 355 L 537 340 L 538 330 L 535 315 L 533 306 Z',
    labelPos: { x: 546, y: 334 },
  },
  {
    id: 'portugal',
    name: 'ABS — Portugal (Centro Europa)',
    code: 'PRT',
    role: 'Coordenação Europeia, Engenharia MWS & Alfândegas',
    address: 'Avenida da Liberdade, 245, Lisboa, Portugal',
    contact: '+351 210 000 000',
    email: 'lisbon@abs-offshore.com',
    highlightColor: '#F59E0B', // Amber
    pathD: 'M 470 178 L 476 178 L 476 190 L 470 190 Z',
    labelPos: { x: 462, y: 184 },
  },
  {
    id: 'usa',
    name: 'ABS — Estados Unidos (Houston Hub)',
    code: 'USA',
    role: 'Consolidação de Compras, Subsea Procurement & Carga Aérea',
    address: 'Post Oak Blvd, Houston, Texas 77056, USA',
    contact: '+1 713 555 0199',
    email: 'houston@abs-offshore.com',
    highlightColor: '#38B6FF', // Cyan
    pathD: 'M 180 140 L 310 140 L 310 175 L 290 215 L 230 220 L 190 200 L 165 160 Z',
    labelPos: { x: 240, y: 175 },
  },
  {
    id: 'uae',
    name: 'ABS — Emirados Árabes Unidos (Dubai / Médio Oriente)',
    code: 'ARE',
    role: 'Hub de Suprimentos & Fretes Transcontinentais',
    address: 'JAFZA Freezone, Dubai, EAU',
    contact: '+971 4 888 0000',
    email: 'dubai@abs-offshore.com',
    highlightColor: '#F59E0B',
    pathD: 'M 645 220 L 655 220 L 655 230 L 645 230 Z',
    labelPos: { x: 650, y: 225 },
  },
  {
    id: 'singapore',
    name: 'ABS — Singapura (Ásia-Pacífico)',
    code: 'SGP',
    role: 'Procurement Marítimo, Válvulas Subsea & Amarras',
    address: 'Marina Bay Financial Centre, Singapura',
    contact: '+65 6789 0000',
    email: 'singapore@abs-offshore.com',
    highlightColor: '#38B6FF',
    pathD: 'M 770 290 L 778 290 L 778 298 L 770 298 Z',
    labelPos: { x: 774, y: 294 },
  },
  {
    id: 'namibia',
    name: 'ABS — Namíbia (Parceiro Regional)',
    code: 'NAM',
    role: 'Corredor Transfronteiriço Walvis Bay - Namibe',
    address: 'Port of Walvis Bay, Namíbia',
    contact: '+264 64 200 000',
    email: 'namibia@abs-offshore.com',
    highlightColor: '#F59E0B',
    pathD: 'M 532 366 L 550 366 L 550 395 L 535 395 Z',
    labelPos: { x: 541, y: 380 },
  },
  {
    id: 'congo',
    name: 'ABS — R.D. Congo & Congo Brazzaville',
    code: 'COG',
    role: 'Apoio Logístico Bacia do Congo & Pointe-Noire',
    address: 'Pointe-Noire / Matadi Corridor',
    contact: '+242 05 000 0000',
    email: 'congo@abs-offshore.com',
    highlightColor: '#F59E0B',
    pathD: 'M 533 285 L 565 285 L 565 305 L 533 302 Z',
    labelPos: { x: 548, y: 295 },
  },
];

export const WorldPresenceMap: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [hoveredCountry, setHoveredCountry] = useState<PresenceCountry | null>(null);
  const [hoveredPort, setHoveredPort] = useState<AngolaPort | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleCountryMouseMove = (e: React.MouseEvent, country: PresenceCountry) => {
    const rect = e.currentTarget.closest('svg')?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    setHoveredCountry(country);
    setHoveredPort(null);
  };

  const handlePortMouseMove = (e: React.MouseEvent, port: AngolaPort) => {
    const rect = e.currentTarget.closest('svg')?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
    setHoveredPort(port);
    setHoveredCountry(null);
  };

  return (
    <div className="relative w-full rounded-sm overflow-hidden bg-[#050B18] text-white border border-blue-900/50 shadow-2xl hairline-light">
      {/* Background blueprint subtle texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:36px_36px]" />

      {/* Top Header Bar */}
      <div className="relative z-20 border-b border-white/10 bg-[#0A1F44]/90 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm bg-[#1E5EFF]/20 border border-[#1E5EFF]/50 text-[#38B6FF] flex items-center justify-center font-bold">
            <Globe2 className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#38B6FF]">
                ABS WORLDWIDE PRESENCE & BASES
              </span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-xs text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                ACTIVE PORTS
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Presença Internacional & Portos da Orla Marítima Nacional
            </h4>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-3 h-3 rounded-xs bg-[#D4AF37] border border-amber-300 inline-block" />
            <span>Angola (Sede)</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-3 h-3 rounded-xs bg-[#F59E0B] inline-block" />
            <span>Hubs & Representações</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38B6FF] animate-ping inline-block" />
            <span>Portos Nacionais (Cabinda → Namibe)</span>
          </span>
        </div>
      </div>

      {/* Main SVG World Map */}
      <div className="relative w-full aspect-[2/1] min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full select-none"
        >
          <defs>
            <radialGradient id="angolaGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* World Continents Vector Silhouette (Dark Teal / Navy Corporate background) */}
          <g fill="#082845" stroke="#0E3D66" strokeWidth="0.8">
            {/* North America */}
            <path d="M 120 70 L 260 70 L 320 120 L 310 170 L 280 200 L 240 220 L 190 190 L 140 140 L 90 120 Z" />
            <path d="M 160 50 L 220 30 L 240 60 Z" /> {/* Greenland */}
            
            {/* Central America & Caribbean */}
            <path d="M 230 220 L 280 260 L 270 280 L 220 230 Z" />
            
            {/* South America */}
            <path d="M 270 270 L 370 290 L 390 350 L 350 430 L 300 460 L 280 390 L 260 310 Z" />
            
            {/* Europe */}
            <path d="M 460 90 L 580 90 L 590 160 L 520 180 L 460 170 L 440 120 Z" />
            <path d="M 445 110 L 465 110 L 460 140 L 440 140 Z" /> {/* UK & Ireland */}
            <path d="M 500 50 L 550 50 L 540 90 L 490 90 Z" /> {/* Scandinavia */}
            
            {/* Africa Mainland */}
            <path d="M 460 180 L 580 180 L 630 260 L 590 350 L 550 430 L 480 340 L 440 250 L 460 200 Z" />
            <path d="M 610 330 L 630 330 L 625 380 L 605 380 Z" /> {/* Madagascar */}
            
            {/* Asia */}
            <path d="M 580 90 L 890 90 L 880 210 L 800 280 L 730 270 L 670 220 L 590 160 Z" />
            <path d="M 680 220 L 740 220 L 720 290 L 670 260 Z" /> {/* India */}
            <path d="M 750 280 L 810 280 L 790 340 L 740 310 Z" /> {/* Southeast Asia */}
            <path d="M 850 140 L 880 140 L 870 210 L 840 210 Z" /> {/* Japan */}
            
            {/* Oceania / Australia */}
            <path d="M 780 350 L 890 350 L 880 430 L 770 420 Z" />
            <path d="M 900 420 L 930 420 L 920 460 L 890 460 Z" /> {/* New Zealand */}
          </g>

          {/* Highlighted Presence Countries */}
          {PRESENCE_COUNTRIES.map((country) => {
            const isHovered = hoveredCountry?.id === country.id;
            return (
              <g
                key={country.id}
                onMouseEnter={(e) => handleCountryMouseMove(e, country)}
                onMouseMove={(e) => handleCountryMouseMove(e, country)}
                onMouseLeave={() => setHoveredCountry(null)}
                className="cursor-pointer"
              >
                <path
                  d={country.pathD}
                  fill={country.highlightColor || '#F59E0B'}
                  stroke="#FFFFFF"
                  strokeWidth={isHovered ? 1.8 : 1}
                  opacity={isHovered ? 1 : 0.85}
                  className="transition-all duration-200"
                />
                
                {/* Country Code Label */}
                <text
                  x={country.labelPos.x}
                  y={country.labelPos.y}
                  fill="#FFFFFF"
                  fontSize="8.5px"
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight="700"
                  textAnchor="middle"
                  className="pointer-events-none select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                >
                  {country.code}
                </text>
              </g>
            );
          })}

          {/* ANGOLA COASTLINE MARITIME PORTS (Pulsing Nodes from Cabinda to Namibe) */}
          <g>
            {/* Coastline Connection Curve */}
            <path
              d="M 534 304 L 535 312 L 537 323 L 539 332 L 537.5 341 L 534 356"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.5"
              strokeDasharray="2,2"
              opacity={0.7}
            />

            {ANGOLA_COASTLINE_PORTS.map((port, idx) => {
              const isHovered = hoveredPort?.id === port.id;
              return (
                <g
                  key={port.id}
                  transform={`translate(${port.x}, ${port.y})`}
                  onMouseEnter={(e) => handlePortMouseMove(e, port)}
                  onMouseMove={(e) => handlePortMouseMove(e, port)}
                  onMouseLeave={() => setHoveredPort(null)}
                  className="cursor-pointer"
                >
                  {/* Radar Pulsing Rings */}
                  {!prefersReduced && (
                    <motion.circle
                      r={7}
                      fill="none"
                      stroke="#38B6FF"
                      strokeWidth={1.2}
                      initial={{ scale: 0.6, opacity: 1 }}
                      animate={{ scale: [1, 2.8, 1], opacity: [0.9, 0, 0.9] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: idx * 0.35,
                        ease: 'easeOut',
                      }}
                    />
                  )}

                  {/* Outer Gold ring */}
                  <circle
                    r={isHovered ? 5.5 : 4}
                    fill="#1E5EFF"
                    stroke="#D4AF37"
                    strokeWidth={1.5}
                    className="transition-all duration-200"
                  />

                  {/* Inner White core */}
                  <circle r={2} fill="#FFFFFF" />

                  {/* Port label */}
                  <text
                    x={8}
                    y={3}
                    fill="#F5D77F"
                    fontSize="7.5px"
                    fontFamily="'JetBrains Mono', monospace"
                    fontWeight="700"
                    className="pointer-events-none select-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]"
                  >
                    {port.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Interactive Hover Card (Country or Port Information) */}
        <AnimatePresence>
          {hoveredCountry && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className="absolute z-30 max-w-sm bg-white text-[#0A1F44] p-4 sm:p-5 rounded-xs shadow-2xl border border-slate-200 pointer-events-none hairline text-left"
              style={{
                top: Math.min(Math.max(20, tooltipPos.y - 120), 340),
                left: Math.min(Math.max(20, tooltipPos.x - 140), 650),
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#D4AF37] inline-block" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1E5EFF]">
                  {hoveredCountry.code} · {hoveredCountry.role}
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-[#0A1F44] mb-2 leading-snug">
                {hoveredCountry.name}
              </h4>

              <div className="space-y-1.5 text-xs text-slate-600 font-mono border-t border-slate-100 pt-2">
                <div className="flex items-start gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-tight">{hoveredCountry.address}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-[11px]">{hoveredCountry.contact}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#1E5EFF] shrink-0" />
                  <span className="text-[11px] font-bold text-[#1E5EFF]">{hoveredCountry.email}</span>
                </div>
              </div>
            </motion.div>
          )}

          {hoveredPort && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              className="absolute z-30 max-w-sm bg-[#0A1F44] text-white p-4 sm:p-5 rounded-xs shadow-2xl border border-[#38B6FF]/50 pointer-events-none hairline-light corner-ticks text-left"
              style={{
                top: Math.min(Math.max(20, tooltipPos.y - 130), 340),
                left: Math.min(Math.max(20, tooltipPos.x - 140), 650),
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38B6FF]">
                  PORTO NACIONAL DE ANGOLA · {hoveredPort.name.split(' ')[0]}
                </span>
              </div>

              <h4 className="text-base font-bold text-white mb-1 leading-snug">
                {hoveredPort.name}
              </h4>

              <div className="text-xs text-slate-300 font-mono mb-2">
                {hoveredPort.location}
              </div>

              <div className="p-2.5 bg-white/5 border border-white/10 rounded-xs text-[11px] font-mono text-slate-200 mb-2">
                {hoveredPort.spec}
              </div>

              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
                <span>{hoveredPort.activeOps} Movimentações Portuárias Ativas</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Coastline Ports Quick Selector Bar at bottom */}
      <div className="relative z-20 border-t border-white/10 bg-[#0A1F44]/95 backdrop-blur-md p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3 text-left">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF]">
            CORREDOR DA ORLA MARÍTIMA NACIONAL (CABINDA → NAMIBE)
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            6 Portos & Terminais Integrados
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {ANGOLA_COASTLINE_PORTS.map((port) => (
            <div
              key={port.id}
              className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xs text-left cursor-pointer transition-colors"
              onMouseEnter={() => setHoveredPort(port)}
              onMouseLeave={() => setHoveredPort(null)}
            >
              <div className="text-[10px] font-mono text-emerald-400 font-bold">
                {port.activeOps} Ops
              </div>
              <div className="text-xs font-bold text-white truncate">
                {port.name}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {port.location.split('·')[0]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
