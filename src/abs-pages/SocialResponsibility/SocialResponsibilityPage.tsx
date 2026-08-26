import React from 'react';
import { Heart, Trees, GraduationCap, Users2, CheckCircle2 } from 'lucide-react';
import { assets } from '../../assets';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

export const SocialResponsibilityPage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">IMPACTO SOCIAL & ESG</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Desenvolvimento sustentável nas <em className="accent-word accent-word--white">comunidades</em> costeiras.
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Acreditamos que o sucesso das operações logísticas deve traduzir-se em capacitação local, proteção dos oceanos e melhoria de vida para as populações das regiões onde atuamos.
          </p>
        </div>
      </div>

      {/* 3 Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">Capacitação & Conteúdo Local</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Programas intensivos de estágio profissional e formação em rigging offshore, manutenção mecânica pesada e agenciamento marítimo para jovens angolanos.
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-[#1E5EFF]">
                +120 Técnicos Formados
              </div>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Trees className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">Proteção dos Oceanos & Mangais</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Projetos de reflorestamento de mangais na costa do Soyo e Cabinda, além de campanhas regulares de recolha de resíduos plásticos nas praias e portos.
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-emerald-600">
                15 Hectares Restaurados
              </div>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">Apoio a Escolas e Centros de Saúde</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Doação de equipamentos hospitalares básicos, filtros de água potável e material escolar para comunidades adjacentes às nossas bases operacionais.
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-amber-600">
                8 Escolas Beneficiadas
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
