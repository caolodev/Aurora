import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Layers } from 'lucide-react';
import { assets } from '../../assets';
import { SERVICE_CATALOGUE } from '../../data/services/serviceCatalogue';
import { useLanguage } from '../../context/LanguageContext';
import { useRequestCart } from '../../context/RequestContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { EngagementGate } from '../../components/engagement/EngagementGate';

export interface ServicesPageProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote }) => {
  const { language, t } = useLanguage();
  const { isIdentified } = useRequestCart();
  const [isGateOpen, setIsGateOpen] = useState(false);
  const [pendingServiceId, setPendingServiceId] = useState<string | undefined>(undefined);

  const handleRequestQuote = (serviceId?: string) => {
    if (isIdentified) {
      onOpenQuote(serviceId);
    } else {
      setPendingServiceId(serviceId);
      setIsGateOpen(true);
    }
  };

  const handleGateUnlock = () => {
    setIsGateOpen(false);
    onOpenQuote(pendingServiceId);
    setPendingServiceId(undefined);
  };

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
            <Badge variant="blue">{t('servicesPageBadge')}</Badge>
            <span className="text-[11px] font-mono text-emerald-400 font-bold border border-emerald-500/30 px-2 py-0.5 rounded-xs bg-emerald-500/10">
              {t('servicesPageValidity')}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('servicesPageTitlePrefix')} <em className="accent-word accent-word--white">{t('servicesPageTitleAccent')}</em> {t('servicesPageTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            {t('servicesPageSubtitle')}
          </p>

          {/* Quick View Mode Switcher */}
          <div className="pt-4 flex items-center gap-3 font-mono text-xs">
            <div className="px-4 py-2 rounded-xs font-bold flex items-center gap-2 bg-[#1E5EFF] text-white shadow-lg">
              <Layers className="w-4 h-4" />
              <span>{t('servicesPageTabServices')} ({SERVICE_CATALOGUE.length})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Section Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Services Catalogue View */}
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
                      {t('servicesPageServiceLabel')} {srv.number}
                    </div>

                    {/* Budget Codes Badge Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 bg-[#050B18]/90 backdrop-blur-md p-3 rounded-xs border border-blue-900/50 flex items-center justify-between font-mono text-[11px] text-slate-300">
                      <span className="text-[#38B6FF] font-bold">{t('servicesPageBudgetCodesLabel')}</span>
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
                        {t('servicesPageBtnSpecs')}
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => handleRequestQuote(srv.id)}
                    >
                      {t('servicesPageBtnQuote')}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Gate */}
      <EngagementGate
        isOpen={isGateOpen}
        onClose={() => {
          setIsGateOpen(false);
          setPendingServiceId(undefined);
        }}
        onUnlock={handleGateUnlock}
        context="request"
      />
    </div>
  );
};
