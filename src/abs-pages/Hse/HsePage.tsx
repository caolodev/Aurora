import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useLanguage } from '../../context/LanguageContext';

export const HsePage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Hero Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.home.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="emerald">{t('hsePageBadge')}</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('hsePageHeroTitle')} <em className="accent-word accent-word--white">{t('hsePageHeroTitleAccent')}</em> {t('hsePageHeroTitleSuffix')}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('hsePageHeroDesc')}
          </p>
        </div>
      </div>

      {/* Stop Work Authority Banner */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold">{t('hsePageSwaTitle')}</h3>
                <p className="text-sm text-red-100 max-w-2xl">
                  {t('hsePageSwaDesc')}
                </p>
              </div>
            </div>
            <div className="text-xs font-mono uppercase tracking-wider font-bold bg-white text-red-700 px-4 py-2 rounded-sm shrink-0">
              {t('hsePageSwaBadge')}
            </div>
          </div>
        </div>
      </section>

      {/* 4 HSE Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
              {t('hsePagePillarsEyebrow')}
            </span>
            <h2 className="text-3xl font-bold text-[#0A1F44]">
              {t('hsePagePillarsTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-[#1E5EFF]">01</div>
              <h4 className="text-base font-bold text-[#0A1F44]">{t('hsePagePillar1Title')}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('hsePagePillar1Desc')}
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-600">02</div>
              <h4 className="text-base font-bold text-[#0A1F44]">{t('hsePagePillar2Title')}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('hsePagePillar2Desc')}
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-amber-600">03</div>
              <h4 className="text-base font-bold text-[#0A1F44]">{t('hsePagePillar3Title')}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('hsePagePillar3Desc')}
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-3">
              <div className="text-xs font-mono font-bold text-blue-600">04</div>
              <h4 className="text-base font-bold text-[#0A1F44]">{t('hsePagePillar4Title')}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('hsePagePillar4Desc')}
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA to Certifications */}
      <section className="py-16 bg-[#0A1F44] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold">{t('hsePageCtaTitle')}</h3>
          <Link to={routes.certifications}>
            <Button variant="light" size="lg" withArrow>
              {t('hsePageCtaBtn')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
