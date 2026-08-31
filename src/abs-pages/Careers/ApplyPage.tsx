import React from 'react';
import { JobApplicationForm } from '../../components/forms/JobApplicationForm';
import { Badge } from '../../components/ui/Badge';
import { useLanguage } from '../../context/LanguageContext';

export const ApplyPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      <div className="bg-[#050B18] text-white py-16 border-b border-blue-950/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-2">
          <Badge variant="blue">{t('applyPageBadge')}</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t('applyPageTitle')}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            {t('applyPageSubtitle')}
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <JobApplicationForm />
        </div>
      </section>
    </div>
  );
};
