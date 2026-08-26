import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Users, Anchor, Truck, ShieldCheck, FileText, ArrowDown, Briefcase } from 'lucide-react';

export const OrgStructurePage: React.FC = () => {
  const { t } = useLanguage();

  const boardNode = {
    title: t('orgBoardTitle'),
    desc: t('orgBoardDesc'),
    label: t('orgBoardLabel'),
    leader: 'Dr. Álvaro Santos',
    role: 'Executive Chairman',
    icon: Users,
  };

  const departments = [
    {
      title: t('orgOpsTitle'),
      desc: t('orgOpsDesc'),
      label: t('orgOpsLabel'),
      leader: 'Capt. Jean-Luc Dupont',
      role: 'Director of Maritime Ops',
      icon: Anchor,
      color: 'border-t-blue-500',
      bg: 'bg-blue-50/50',
      text: 'text-blue-600',
    },
    {
      title: t('orgLogTitle'),
      desc: t('orgLogDesc'),
      label: t('orgLogLabel'),
      leader: 'Eng. Manuel Cavalcanti',
      role: 'Head of Logistics',
      icon: Truck,
      color: 'border-t-emerald-500',
      bg: 'bg-emerald-50/50',
      text: 'text-emerald-600',
    },
    {
      title: t('orgHseTitle'),
      desc: t('orgHseDesc'),
      label: t('orgHseLabel'),
      leader: 'Dra. Sofia Mendes',
      role: 'Global HSE Director',
      icon: ShieldCheck,
      color: 'border-t-amber-500',
      bg: 'bg-amber-50/50',
      text: 'text-amber-600',
    },
    {
      title: t('orgCustomsTitle'),
      desc: t('orgCustomsDesc'),
      label: t('orgCustomsLabel'),
      leader: 'Dr. Amílcar Soyo',
      role: 'Head of Customs Clearance',
      icon: FileText,
      color: 'border-t-purple-500',
      bg: 'bg-purple-50/50',
      text: 'text-purple-600',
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
              {t('orgSubtitle')}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              {t('orgTitle')}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              {t('orgHeroDesc')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-base text-slate-600 leading-relaxed">
              {t('orgIntro')}
            </p>
          </div>

          {/* Interactive Org Chart Tree Visualization */}
          <div className="flex flex-col items-center">
            
            {/* Level 1: Board of Directors / CEO */}
            <div className="relative z-10 w-full max-w-md">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-[#1E5EFF] shadow-lg text-center hover:scale-[1.01] transition-transform duration-300">
                <div className="inline-flex p-3 rounded-xl bg-blue-50 text-[#1E5EFF] mb-4">
                  <boardNode.icon className="w-8 h-8" />
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#1E5EFF] mb-1">
                  {boardNode.label}
                </div>
                <h3 className="text-xl font-bold text-[#0A1F44]">{boardNode.title}</h3>
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <div className="font-semibold text-slate-800 text-sm">{boardNode.leader}</div>
                  <div className="text-xs text-slate-500 flex items-center justify-center gap-1 mt-0.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                    {boardNode.role}
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {boardNode.desc}
                </p>
              </div>
            </div>

            {/* Vertical Arrow Line */}
            <div className="flex flex-col items-center my-6">
              <div className="w-0.5 h-12 bg-slate-300" />
              <div className="p-1 bg-white border border-slate-300 rounded-full shadow-sm">
                <ArrowDown className="w-4 h-4 text-slate-400" />
              </div>
              <div className="w-0.5 h-6 bg-slate-300" />
            </div>

            {/* Horizontal Line connector for desktop */}
            <div className="hidden lg:block w-[75%] h-0.5 bg-slate-300 -mt-0.5 mb-8 relative">
              {/* Ticks downward at endpoints */}
              <div className="absolute left-0 top-0 w-0.5 h-4 bg-slate-300" />
              <div className="absolute left-[33.33%] top-0 w-0.5 h-4 bg-slate-300" />
              <div className="absolute left-[66.66%] top-0 w-0.5 h-4 bg-slate-300" />
              <div className="absolute right-0 top-0 w-0.5 h-4 bg-slate-300" />
            </div>

            {/* Level 2: Departments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
              {departments.map((dept, index) => {
                const IconComponent = dept.icon;
                return (
                  <div 
                    key={index} 
                    className={`bg-white p-6 rounded-2xl border-t-4 ${dept.color} border-x border-b border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`inline-flex p-2.5 rounded-lg ${dept.bg} ${dept.text} mb-4`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        {dept.label}
                      </div>
                      <h4 className="text-base font-bold text-[#0A1F44] mb-2">{dept.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mb-6">
                        {dept.desc}
                      </p>
                    </div>
                    
                    <div className="pt-3 border-t border-slate-100 mt-auto">
                      <div className="font-bold text-slate-800 text-xs">{dept.leader}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {dept.role}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
