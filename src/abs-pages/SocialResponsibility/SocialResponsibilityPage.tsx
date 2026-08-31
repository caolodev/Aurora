import React from 'react';
import { Heart, Trees, GraduationCap } from 'lucide-react';
import { assets } from '../../assets';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useLanguage } from '../../context/LanguageContext';

export const SocialResponsibilityPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">{t('srPageBadge')}</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('srPageTitle')} <em className="accent-word accent-word--white">{t('srPageTitleAccent')}</em>
            {t('srPageTitleSuffix')}
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            {t('srPageDesc')}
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
              <h3 className="text-xl font-bold text-[#0A1F44]">{t('srPageCard1Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('srPageCard1Desc')}
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-[#1E5EFF]">
                {t('srPageCard1Badge')}
              </div>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Trees className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">{t('srPageCard2Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('srPageCard2Desc')}
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-emerald-600">
                {t('srPageCard2Badge')}
              </div>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">{t('srPageCard3Title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('srPageCard3Desc')}
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-amber-600">
                {t('srPageCard3Badge')}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
