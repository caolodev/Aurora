import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Anchor, ArrowRight, ShieldCheck, CheckCircle2, FileText, Calculator, Layers, Search } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { SERVICE_CATALOGUE } from '../../data/services/serviceCatalogue';
import { TARIFF_CATEGORIES, ABS_TARIFFS_2026 } from '../../data/tariffs/absTariffs2026';
import { useLanguage } from '../../context/LanguageContext';
import { TariffTable } from '../../components/services/TariffTable';
import { ServiceConfiguratorModal } from '../../components/services/ServiceConfiguratorModal';
import { TariffItem } from '../../types/tariff';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export interface ServicesPageProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote }) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'catalogue' | 'tariffs'>('catalogue');
  const [selectedTariff, setSelectedTariff] = useState<TariffItem | null>(null);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.services.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/85 to-[#050B18]/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="blue">CATÁLOGO DE SERVIÇOS & TABELA DE TARIFAS 2026</Badge>
            <span className="text-[11px] font-mono text-emerald-400 font-bold border border-emerald-500/30 px-2 py-0.5 rounded-xs bg-emerald-500/10">
              V1 · Válido até 31/12/2026
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Engenharia de transporte, <em className="accent-word accent-word--white">logística</em> e agenciamento.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            Soluções completas com transparência tarifária para movimentação de cargas pesadas, agenciamento marítimo, armazenagem alfandegada e suporte a tripulações em Angola.
          </p>

          {/* Quick View Mode Switcher */}
          <div className="pt-4 flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setActiveTab('catalogue')}
              className={`px-4 py-2 rounded-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'catalogue'
                  ? 'bg-[#1E5EFF] text-white shadow-lg'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Visão de Serviços ({SERVICE_CATALOGUE.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('tariffs')}
              className={`px-4 py-2 rounded-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'tariffs'
                  ? 'bg-[#D4AF37] text-[#050B18] shadow-lg font-bold'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Tabela de Tarifas Oficial ({ABS_TARIFFS_2026.length} Itens)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Section Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {activeTab === 'catalogue' ? (
            /* Services Catalogue View */
            <div className="space-y-16">
              {SERVICE_CATALOGUE.map((srv, idx) => (
                <div
                  key={srv.id}
                  id={srv.slug}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 ${
                    idx !== SERVICE_CATALOGUE.length - 1 ? 'border-b border-slate-200' : ''
                  }`}
                >
                  {/* Image Column */}
                  <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative h-72 sm:h-96 rounded-xs overflow-hidden hairline group shadow-sm">
                      <img
                        src={srv.image}
                        alt={srv.title[language]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 bg-[#0A1F44]/90 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold text-white rounded-xs border border-white/10">
                        SERVIÇO {srv.number}
                      </div>

                      {/* Budget Codes Badge Overlay */}
                      <div className="absolute bottom-4 left-4 right-4 bg-[#050B18]/90 backdrop-blur-md p-3 rounded-xs border border-blue-900/50 flex items-center justify-between font-mono text-[11px] text-slate-300">
                        <span className="text-[#38B6FF] font-bold">Códigos de Tabela:</span>
                        <div className="flex gap-1.5 flex-wrap justify-end">
                          {srv.budgetCodes.slice(0, 3).map((code) => (
                            <span key={code} className="px-1.5 py-0.5 rounded-xs bg-white/10 text-white text-[10px]">
                              {code}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Text Column */}
                  <div className={`lg:col-span-6 space-y-5 text-left ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1E5EFF]" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E5EFF]">
                        {srv.standards.join(' · ')}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1F44]">
                      {srv.title[language]}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      {srv.fullDesc[language]}
                    </p>

                    {/* Capabilities Checklist */}
                    <div className="space-y-2 pt-1 font-mono">
                      {srv.capabilities[language].map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Row */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 font-mono">
                      <Link to={`/servicos/${srv.slug}`}>
                        <Button variant="primary" size="md" withArrow>
                          Ver Especificações & Tarifas
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => onOpenQuote(srv.id)}
                      >
                        Pedir Cotação Imediata
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Complete Official Tariff Table View */
            <div className="space-y-6">
              <div className="text-left space-y-2">
                <h3 className="text-2xl font-bold text-[#0A1F44]">
                  Tabela Padrão de Preços (Standard Price List 2026)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal">
                  Consulte os valores oficiais aprovados para 2026. Clique em "Configurar" em qualquer linha para simular a estimativa e anexar ao seu cesto de RFQ.
                </p>
              </div>
              <TariffTable onSelectTariff={(t) => setSelectedTariff(t)} />
            </div>
          )}
        </div>
      </section>

      {/* Configurator Modal */}
      {selectedTariff && (
        <ServiceConfiguratorModal
          isOpen={true}
          onClose={() => setSelectedTariff(null)}
          tariff={selectedTariff}
        />
      )}
    </div>
  );
};
