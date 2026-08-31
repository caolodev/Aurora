import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, FileText, Calculator, Plus, ShoppingBag, Lock } from 'lucide-react';
import { SERVICE_CATALOGUE } from '../../data/services/serviceCatalogue';
import { getServiceTariffs } from '../../data/serviceRelations';
import { routes } from '../../lib/routes';
import { useLanguage } from '../../context/LanguageContext';
import { useRequestCart } from '../../context/RequestContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { PricingDisplay } from '../../components/services/PricingDisplay';
import { ServiceConfiguratorModal } from '../../components/services/ServiceConfiguratorModal';
import { EngagementGate } from '../../components/engagement/EngagementGate';
import { TariffItem } from '../../types/tariff';

export interface ServiceDetailPageProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const { isIdentified } = useRequestCart();
  const [selectedTariff, setSelectedTariff] = useState<TariffItem | null>(null);
  const [pendingTariff, setPendingTariff] = useState<TariffItem | null>(null);
  const [isGateOpen, setIsGateOpen] = useState(false);

  const service = SERVICE_CATALOGUE.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return <Navigate to={routes.services} replace />;
  }

  const relatedTariffs = getServiceTariffs(service.id);

  const handleConfigure = (tariff: TariffItem) => {
    if (isIdentified) {
      setSelectedTariff(tariff);
    } else {
      setPendingTariff(tariff);
      setIsGateOpen(true);
    }
  };

  const handleGateUnlock = () => {
    setIsGateOpen(false);
    if (pendingTariff) {
      setSelectedTariff(pendingTariff);
      setPendingTariff(null);
    }
  };

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header Banner */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${service.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/85 to-[#050B18]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Link
            to={routes.services}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('serviceDetailBack')}</span>
          </Link>

          <div className="flex items-center gap-3">
            <Badge variant="blue">{t('serviceDetailServiceLabel')} {service.number}</Badge>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest border border-emerald-500/30 px-2 py-0.5 rounded-xs bg-emerald-500/10">
              {t('serviceDetailOfficialTable')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {service.title[language]}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            {service.shortDesc[language]}
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            <Button
              variant="light"
              size="lg"
              onClick={() => onOpenQuote(service.id)}
              withArrow
            >
              {t('serviceDetailRequestQuote')}
            </Button>
          </div>
        </div>
      </div>

      {/* Detail Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          {/* Main Description & Capabilities */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                {t('serviceDetailScopeTitle')}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed font-normal">
                {service.fullDesc[language]}
              </p>
            </div>

            {/* Capabilities List */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E5EFF]">
                {t('serviceDetailCapabilitiesHeading')}
              </h3>
              <div className="space-y-2.5 font-mono">
                {service.capabilities[language].map((cap, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-4 bg-white border border-slate-200 rounded-xs flex items-start gap-3 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Benefit Banner */}
            <div className="p-6 bg-[#050B18] text-white rounded-xs border border-blue-900/50 shadow-xl space-y-2 font-mono">
              <span className="text-[10px] uppercase text-[#38B6FF] font-bold tracking-widest block">
                {t('serviceDetailCommitmentLabel')}
              </span>
              <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                "{service.keyBenefit[language]}"
              </p>
            </div>
          </div>

          {/* Sidebar: Official Related Tariffs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-xs border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#1E5EFF]" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0A1F44] font-mono">
                    {t('serviceDetailApplicableTariffs')}
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {relatedTariffs.length} {t('serviceDetailLines')}
                </span>
              </div>

              <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                {relatedTariffs.map((tariff) => (
                  <div
                    key={tariff.id}
                    className="p-3.5 bg-slate-50 border border-slate-200 rounded-xs space-y-2 group hover:border-[#1E5EFF] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono font-bold uppercase text-[#1E5EFF] block">
                          {tariff.budgetCode}
                        </span>
                        <h4 className="text-xs font-bold text-[#0A1F44] leading-snug">
                          {tariff.name[language]}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200 font-mono">
                      {isIdentified ? (
                        <div className="text-xs font-black text-[#0A1F44]">
                          USD {tariff.price.toFixed(2)} <span className="text-[10px] text-slate-500 font-normal">/ {tariff.unitLocalized?.[language] || tariff.unit}</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleConfigure(tariff)}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-[#1E5EFF] transition-colors cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          <span>{t('engagementGateViewPricing')}</span>
                        </button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleConfigure(tariff)}
                        className="text-[11px] font-mono py-1 px-2.5 gap-1 flex"
                      >
                        <Plus className="w-3 h-3 text-[#1E5EFF]" />
                        <span>{isIdentified ? t('serviceDetailConfigure') : t('engagementGateViewPricing')}</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standards Strip */}
            <div className="p-4 bg-slate-100 rounded-xs border border-slate-200 text-xs font-mono space-y-1">
              <span className="text-[10px] uppercase text-slate-500 font-bold block">
                {t('serviceDetailTechnicalCompliance')}
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {service.standards.map((std, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 bg-white border border-slate-300 rounded-xs text-slate-700 text-[11px]"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Gate */}
      <EngagementGate
        isOpen={isGateOpen}
        onClose={() => {
          setIsGateOpen(false);
          setPendingTariff(null);
        }}
        onUnlock={handleGateUnlock}
        context="tariff"
      />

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
