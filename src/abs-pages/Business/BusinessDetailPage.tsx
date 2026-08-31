import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { routes } from '../../lib/routes';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export interface BusinessDetailPageProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const BusinessDetailPage: React.FC<BusinessDetailPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug: string }>();
  const { t, businessAreasData } = useLanguage();

  const business = businessAreasData.find((b) => b.slug === slug || b.id === slug);

  if (!business) {
    return <Navigate to={routes.business} replace />;
  }

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${business.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/85 to-[#050B18]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Link
            to={routes.business}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('bizDetailBack')}</span>
          </Link>

          <Badge variant="blue">{t('bizDetailBadge')}</Badge>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {business.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {business.shortDesc}
          </p>

          <div className="pt-4">
            <Button variant="light" size="lg" onClick={() => onOpenQuote()} withArrow>
              {t('bizDetailCta')}
            </Button>
          </div>
        </div>
      </div>

      {/* Key Stats Bar */}
      <div className="bg-[#0A1F44] text-white py-8 border-y border-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left sm:text-center">
            {business.keyStats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold font-mono text-[#38B6FF]">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-300 font-bold uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                  {t('bizDetailScopeTitle')}
                </h2>
                <p className="text-slate-600 leading-relaxed text-base">
                  {business.fullDesc}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#0A1F44]">
                  {t('bizDetailCapabilitiesTitle')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {business.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-slate-50 border border-slate-200 rounded-sm flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-slate-700">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <Card variant="white" hasTicks className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#0A1F44] font-mono">
                  {t('bizDetailStandardsTitle')}
                </h4>
                <div className="space-y-2">
                  {business.standards.map((std, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs font-mono font-bold text-[#1E5EFF] p-2 bg-blue-50/50 rounded-sm"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#1E5EFF]" />
                      <span>{std}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1F44] font-mono">
                  {t('bizDetailRelatedServicesTitle')}
                </h4>
                <div className="space-y-2">
                  {business.relatedServices.map((srvId) => (
                    <Link
                      key={srvId}
                      to={routes.serviceDetail(srvId)}
                      className="block text-xs font-bold text-[#1E5EFF] hover:underline"
                    >
                      → {srvId.replace(/-/g, ' ').toUpperCase()}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
