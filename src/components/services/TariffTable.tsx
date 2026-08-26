import React, { useState, useMemo } from 'react';
import { TariffItem, TariffCategory } from '../../types/tariff';
import { ABS_TARIFFS_2026, TARIFF_CATEGORIES } from '../../data/tariffs/absTariffs2026';
import { useLanguage } from '../../context/LanguageContext';
import { PricingDisplay } from './PricingDisplay';
import { ServiceConfiguratorModal } from './ServiceConfiguratorModal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Search, Filter, Plus, ShieldCheck, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export interface TariffTableProps {
  initialCategory?: TariffCategory;
  onSelectTariff?: (tariff: TariffItem) => void;
}

export const TariffTable: React.FC<TariffTableProps> = ({
  initialCategory,
  onSelectTariff,
}) => {
  const { language } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState<TariffCategory | 'all'>(
    initialCategory || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [configuringTariff, setConfiguringTariff] = useState<TariffItem | null>(null);

  const filteredTariffs = useMemo(() => {
    return ABS_TARIFFS_2026.filter((t) => {
      const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        t.budgetCode.toLowerCase().includes(q) ||
        t.name.pt.toLowerCase().includes(q) ||
        t.name.en.toLowerCase().includes(q) ||
        t.name.fr.toLowerCase().includes(q) ||
        t.unit.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleConfigure = (tariff: TariffItem) => {
    if (onSelectTariff) {
      onSelectTariff(tariff);
    } else {
      setConfiguringTariff(tariff);
    }
  };

  return (
    <div className="w-full space-y-6 text-left font-sans">
      {/* Search & Filter Header Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-xs border border-slate-200 shadow-2xs">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Pesquisar por Código de Orçamento (ex: AGVSR0045, AGFFR0113) ou serviço..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xs border border-slate-200 focus:border-[#1E5EFF] focus:outline-none font-mono"
          />
        </div>

        {/* Categories Quick Filter Dropdown on Mobile / Scrollable Tabs on Desktop */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none font-mono text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xs whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0A1F44] text-white font-bold shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Todos ({ABS_TARIFFS_2026.length})
          </button>
          {TARIFF_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xs whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1E5EFF] text-white font-bold shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.title[language].split(' ')[0]} ({cat.itemCount})
            </button>
          ))}
        </div>
      </div>

      {/* Official Tariff Schedule Table */}
      <div className="bg-white rounded-xs border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0A1F44] text-white border-b border-blue-950 font-mono">
                <th className="py-3 px-4 uppercase tracking-wider text-[11px] font-bold">Código</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px] font-bold">Serviço / Descrição Oficial</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px] font-bold">Categoria</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px] font-bold text-right">Tarifa Oficial (USD)</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px] font-bold text-center">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {filteredTariffs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 font-mono text-xs">
                    Nenhum item encontrado com os critérios de pesquisa.
                  </td>
                </tr>
              ) : (
                filteredTariffs.map((tariff) => (
                  <tr
                    key={tariff.id}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {/* Budget Code */}
                    <td className="py-3.5 px-4 font-mono font-bold text-[#1E5EFF] whitespace-nowrap">
                      {tariff.budgetCode}
                    </td>

                    {/* Name & Description */}
                    <td className="py-3.5 px-4 max-w-md">
                      <div className="font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-tight">
                        {tariff.name[language]}
                      </div>
                      {tariff.description && (
                        <div className="text-[11px] text-slate-500 font-normal mt-0.5 line-clamp-2">
                          {tariff.description[language]}
                        </div>
                      )}
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-0.5 rounded-xs bg-slate-100 text-slate-700 text-[10.5px] font-mono">
                        {tariff.categoryLabel[language]}
                      </span>
                    </td>

                    {/* Price & Unit */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap font-mono">
                      <PricingDisplay
                        tariff={tariff}
                        size="sm"
                        showBudgetCode={false}
                        className="items-end"
                      />
                    </td>

                    {/* Action Button */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleConfigure(tariff)}
                        className="text-[11px] font-mono gap-1"
                      >
                        <Plus className="w-3 h-3 text-[#1E5EFF]" />
                        <span>Configurar</span>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Regulatory Assurance Note */}
        <div className="bg-[#050B18] text-white p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono border-t border-blue-900/50">
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Validade: 01/01/2026 a 31/12/2026 · Standard Price List V1 (ABS)</span>
          </div>
          <span className="text-[11px] text-slate-400">
            {filteredTariffs.length} de {ABS_TARIFFS_2026.length} serviços tarifados listados
          </span>
        </div>
      </div>

      {/* Configurator Modal */}
      {configuringTariff && (
        <ServiceConfiguratorModal
          isOpen={true}
          onClose={() => setConfiguringTariff(null)}
          tariff={configuringTariff}
        />
      )}
    </div>
  );
};
