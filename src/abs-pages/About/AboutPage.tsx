import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Eye, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useLanguage } from '../../context/LanguageContext';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Hero Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.about.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <Badge variant="blue" className="mb-4">
            {t('aboutPageBadge')}
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {t('aboutPageTitle')}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {t('aboutPageSubtitle')}
          </p>
        </div>
      </div>

      {/* Narrative Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] font-mono block">
                {t('aboutPageOriginEyebrow')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1F44]">
                {t('aboutPageOriginTitle')}
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {t('aboutPageOriginText1')}
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {t('aboutPageOriginText2')}
              </p>
            </div>

            <div className="lg:col-span-6 relative">
              <img
                src={assets.about.boardroom}
                alt={t('aboutPageImageAlt')}
                className="w-full h-[400px] object-cover rounded-sm border border-slate-200 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores Cards */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">{t('aboutPageMissionTitle')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('aboutPageMissionText')}
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">{t('aboutPageVisionTitle')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('aboutPageVisionText')}
              </p>
            </Card>

            <Card variant="white" hasTicks className="space-y-4">
              <div className="w-12 h-12 rounded-sm bg-blue-50 text-[#1E5EFF] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">{t('aboutPageValuesTitle')}</h3>
              <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF]" />
                  <span>{t('aboutPageValue1')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF]" />
                  <span>{t('aboutPageValue2')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5EFF]" />
                  <span>{t('aboutPageValue3')}</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Internal Navigation Links to Teams, OrgStructure, etc. */}
      <section className="py-16 bg-[#0A1F44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold">{t('aboutPageStructureTitle')}</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to={routes.teams}>
              <Button variant="light" withArrow>
                {t('aboutPageBtnTeams')}
              </Button>
            </Link>
            <Link to={routes.orgStructure}>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                {t('aboutPageBtnOrg')}
              </Button>
            </Link>
            <Link to={routes.hse}>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                {t('aboutPageBtnHse')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
