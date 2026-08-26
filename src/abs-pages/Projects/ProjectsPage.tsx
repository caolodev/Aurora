import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Weight, Clock, ShieldCheck } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { PROJECT_CASES_DATA } from '../../data/projects';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.projects.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">CASOS DE ESTUDO & ENGENHARIA DE EXECUÇÃO</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Projetos complexos e <em className="accent-word accent-word--white">operações</em> de sucesso.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Conheça o histórico de operações com içamentos pesados, mobilizações submarinas em águas ultra-profundas e intervenções Hot-Shot com 100% de pontualidade.
          </p>
        </div>
      </div>

      {/* Cases List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          {PROJECT_CASES_DATA.map((item, idx) => (
            <div
              key={item.id}
              className="bg-slate-50 border border-slate-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              {/* Image */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-[#0A1F44]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="blue">{item.badge}</Badge>
                </div>
              </div>

              {/* Text & Specs */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-[#1E5EFF]" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200 text-xs">
                    <div>
                      <span className="text-slate-400 font-mono block">Carga:</span>
                      <span className="font-bold text-[#0A1F44]">{item.cargoType}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-mono block">Peso Total:</span>
                      <span className="font-bold text-[#0A1F44]">{item.weight}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-mono block">Prazo:</span>
                      <span className="font-bold text-[#1E5EFF]">{item.timeline}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600">
                    Resultado: {item.result}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
