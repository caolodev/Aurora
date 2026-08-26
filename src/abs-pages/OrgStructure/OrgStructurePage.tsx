import React from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, ShieldCheck, Building2, Users, ArrowRight } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const OrgStructurePage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">GOVERNANÇA & ORGANOGRAMA</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Estrutura organizacional e hierarquia de <em className="accent-word accent-word--white">comando</em>.
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Uma estrutura ágil, descentralizada e focada em operações de campo 24 horas por dia, com canais diretos de comunicação e compliance independente.
          </p>
        </div>
      </div>

      {/* Organizational Hierarchy Visualization */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
              FLUXOGRAMA CORPORATIVO
            </span>
            <h2 className="text-3xl font-bold text-[#0A1F44]">
              Alinhamento estratégico e linhas de reporte
            </h2>
          </div>

          {/* Org Tree */}
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Level 1: Board */}
            <div className="inline-block p-6 bg-[#0A1F44] text-white rounded-sm shadow-md border border-blue-900/40 w-full sm:w-80">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#38B6FF] mb-1">
                Nível Estratégico
              </div>
              <div className="font-bold text-lg">Conselho de Administração</div>
              <div className="text-xs text-slate-300 mt-1">Governança & Estratégia Global</div>
            </div>

            <div className="w-[2px] h-8 bg-slate-300 mx-auto" />

            {/* Level 2: Executive Chairman & General Directorate */}
            <div className="inline-block p-6 bg-[#1E5EFF] text-white rounded-sm shadow-md w-full sm:w-96">
              <div className="text-[10px] font-mono uppercase tracking-widest text-blue-100 mb-1">
                Liderança Executiva
              </div>
              <div className="font-bold text-lg">Direção Executiva & CEO</div>
              <div className="text-xs text-blue-100 mt-1">Gestão Operacional & Compliance TRACE</div>
            </div>

            <div className="w-[2px] h-8 bg-slate-300 mx-auto" />

            {/* Level 3: Department Directors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-left">
                <div className="text-xs font-mono font-bold text-[#1E5EFF]">Operações & Frota</div>
                <div className="text-sm font-bold text-[#0A1F44] mt-1">Diretoria de Operações Marítimas</div>
                <p className="text-[11px] text-slate-500 mt-1">PSVs, AHTS, cais e despacho portuário 24/7.</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-left">
                <div className="text-xs font-mono font-bold text-[#1E5EFF]">Engenharia & Rigging</div>
                <div className="text-sm font-bold text-[#0A1F44] mt-1">Diretoria de Engenharia</div>
                <p className="text-[11px] text-slate-500 mt-1">Cálculos DNV, içamento pesado e route surveys.</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-left">
                <div className="text-xs font-mono font-bold text-[#1E5EFF]">Procurement & Sourcing</div>
                <div className="text-sm font-bold text-[#0A1F44] mt-1">Diretoria de Procurement</div>
                <p className="text-[11px] text-slate-500 mt-1">Compras internacionais, tubos OCTG e válvulas.</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm text-left">
                <div className="text-xs font-mono font-bold text-emerald-600">HSE & Sustentabilidade</div>
                <div className="text-sm font-bold text-[#0A1F44] mt-1">Diretoria Global de HSE</div>
                <p className="text-[11px] text-slate-500 mt-1">Stop Work Authority e ISO 45001/14001.</p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <Link to={routes.teams}>
              <Button variant="primary" withArrow>
                Ver Equipas Detalhadas
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
