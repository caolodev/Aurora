import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { BUSINESS_AREAS } from '../../data/business';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const BusinessPage: React.FC = () => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.business.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">CADEIA DE VALOR INTEGRADA</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Negócios e setores no ecossistema de <em className="accent-word accent-word--white">Oil & Gas</em>.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Desde a exploração em águas ultra-profundas até ao refino petroquímico e abastecimento de refinarias continentais.
          </p>
        </div>
      </div>

      {/* Grid of 6 Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUSINESS_AREAS.map((biz) => (
              <div
                key={biz.id}
                className="bg-slate-50 border border-slate-200 rounded-sm overflow-hidden flex flex-col justify-between group hover:border-[#1E5EFF] transition-all duration-300 hover:shadow-lg"
              >
                <div className="relative h-56 overflow-hidden bg-[#0A1F44]">
                  <img
                    src={biz.image}
                    alt={biz.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 via-transparent to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 text-left">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors">
                      {biz.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {biz.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    <Link
                      to={routes.businessDetail(biz.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E5EFF] group-hover:translate-x-1 transition-transform"
                    >
                      <span>Ver Capacidades</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
