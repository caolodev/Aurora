import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Leaf, Award, ShieldAlert, Heart, Compass, Anchor } from 'lucide-react';

export const SocialResponsibilityPage: React.FC = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      title: t('srPillarEnv'),
      text: t('srPillarEnvText'),
      icon: Leaf,
      bg: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: t('srPillarSocial'),
      text: t('srPillarSocialText'),
      icon: Heart,
      bg: 'bg-rose-50 text-rose-600',
    },
    {
      title: t('srPillarGov'),
      text: t('srPillarGovText'),
      icon: Award,
      bg: 'bg-blue-50 text-blue-600',
    },
  ];

  const initiatives = [
    {
      title: t('srProj1Title'),
      desc: t('srProj1Desc'),
      icon: Compass,
    },
    {
      title: t('srProj2Title'),
      desc: t('srProj2Desc'),
      icon: Anchor,
    },
    {
      title: t('srProj3Title'),
      desc: t('srProj3Desc'),
      icon: ShieldAlert,
    },
  ];

  return (
    <div className="bg-white text-[#0A1F44]">
      {/* Hero Header */}
      <section className="bg-[#0A1F44] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] mb-3">
              {t('srSubtitle')}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {t('srTitle')}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {t('srHeroDesc')}
            </p>
          </div>
        </div>
      </section>

      {/* ESG Pillars Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shrink-0 ${pillar.bg}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0A1F44] mb-4">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects in Action Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] mb-2">
              {t('srSubtitle')}
            </div>
            <h2 className="text-3xl font-extrabold text-[#0A1F44] leading-tight">
              {t('srProjectsTitle')}
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              {t('srProjectsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#1E5EFF] flex items-center justify-center mb-5 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0A1F44] mb-3">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
