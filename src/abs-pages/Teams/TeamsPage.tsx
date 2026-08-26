import React, { useState } from 'react';
import { Users, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { assets } from '../../assets';
import { TEAM_DIVISIONS_DATA } from '../../data/teams';
import { TeamDivision } from '../../types/teams';
import { TeamMemberModal } from '../../components/modals/TeamMemberModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const TeamsPage: React.FC = () => {
  const [selectedDivision, setSelectedDivision] = useState<TeamDivision | null>(null);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Page Header */}
      <div
        className="relative py-20 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.teams.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">CAPITAL HUMANO & LIDERANÇA</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Corpo técnico e liderança <em className="accent-word accent-word--white">especializada</em>.
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Mais de 200 profissionais qualificados distribuídos por 8 divisões operacionais integradas na África Ocidental e centros de sourcing internacionais.
          </p>
        </div>
      </div>

      {/* 8 Divisions Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] font-mono block">
              DIVISÕES OPERACIONAIS
            </span>
            <h2 className="text-3xl font-bold text-[#0A1F44]">
              Estrutura departamental focada em excelência e resposta rápida.
            </h2>
            <p className="text-sm text-slate-600">
              Clique em qualquer divisão para ver os detalhes técnicos, atribuições e metas de qualidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_DIVISIONS_DATA.map((division) => (
              <div
                key={division.id}
                onClick={() => setSelectedDivision(division)}
                className="bg-slate-50 border border-slate-200 hover:border-[#1E5EFF] rounded-sm p-5 flex flex-col justify-between space-y-4 transition-all duration-200 hover:shadow-md cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="relative h-40 overflow-hidden rounded-sm bg-slate-200">
                    <img
                      src={division.image}
                      alt={division.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono font-bold bg-[#0A1F44]/90 text-white px-2 py-0.5 rounded-sm">
                        {division.membersCount} Pessoas
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug">
                    {division.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {division.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-[#1E5EFF]">
                  <span>Ver Atribuições</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Modal */}
      <TeamMemberModal
        division={selectedDivision}
        onClose={() => setSelectedDivision(null)}
      />
    </div>
  );
};
