import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { routes } from '../../lib/routes';
import { JobApplicationForm } from '../../components/forms/JobApplicationForm';
import { Badge } from '../../components/ui/Badge';
import { useLanguage } from '../../context/LanguageContext';

export const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, jobsData } = useLanguage();

  const job = jobsData.find((j) => j.slug === id || j.id === id);

  if (!job) {
    return <Navigate to={routes.careers} replace />;
  }

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div className="bg-[#050B18] text-white py-16 border-b border-blue-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Link
            to={routes.careers}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('jobDetailBack')}</span>
          </Link>

          <Badge variant="blue">{job.department}</Badge>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            {job.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300 font-mono">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#38B6FF]" />
              {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#38B6FF]" />
              {job.type} · {job.experienceLevel}
            </span>
            <span className="text-slate-400">{t('jobDetailPublishedAt')} {job.publishedDate}</span>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            {/* Left Column: Job Description & Requirements */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-[#0A1F44]">{t('jobDetailSummaryTitle')}</h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {job.shortDesc}
                </p>
              </div>

              {/* Responsibilities */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#0A1F44]">{t('jobDetailResponsibilitiesTitle')}</h3>
                <div className="space-y-2">
                  {job.responsibilities.map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#0A1F44]">{t('jobDetailRequirementsTitle')}</h3>
                <div className="space-y-2">
                  {job.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desirable */}
              {job.desirable && job.desirable.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#0A1F44]">{t('jobDetailDesirableTitle')}</h3>
                  <div className="space-y-2">
                    {job.desirable.map((des, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF] mt-2 shrink-0" />
                        <span>{des}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Benefits */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#0A1F44]">{t('jobDetailBenefitsTitle')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {job.benefits.map((ben, idx) => (
                    <div key={idx} className="p-3 bg-blue-50/40 border border-blue-100 rounded-sm text-xs text-[#0A1F44] font-medium">
                      {ben}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Application Form */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-sm shadow-sm space-y-4 sticky top-24">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
                    {t('jobDetailApplyEyebrow')}
                  </span>
                  <h3 className="text-xl font-bold text-[#0A1F44]">{t('jobDetailApplyTitle')}</h3>
                </div>

                <JobApplicationForm jobId={job.id} jobTitle={job.title} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
