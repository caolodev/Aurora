import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Weight } from 'lucide-react';
import { PROJECT_CASES_DATA } from '../../data/projects';
import { routes } from '../../lib/routes';
import { ProjectTimeline } from '../../components/sections/projects/ProjectTimeline';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { useLanguage } from '../../context/LanguageContext';

export const ProjectDetailPage: React.FC = () => {
  const params = useParams<{ id: string; slug: string }>();
  const rawParam = (params.id || params.slug || '') as string;
  const { t, projectCases } = useLanguage();

  const normalized = rawParam.toLowerCase();

  let project = projectCases.find(
    (p) => p.slug.toLowerCase() === normalized || p.id.toLowerCase() === normalized,
  );

  // Language-insensitive fallback: resolve via base data id then map to localized
  if (!project && normalized) {
    const raw = PROJECT_CASES_DATA.find(
      (p) => p.slug.toLowerCase() === normalized || p.id.toLowerCase() === normalized,
    );
    if (raw) {
      project = projectCases.find((p) => p.id === raw.id);
    }
  }

  if (!project) {
    return <Navigate to={routes.projects} replace />;
  }

  // Related projects: same category or same relatedBusiness, exclude current
  const relatedProjects = projectCases
    .filter((p) => p.id !== project!.id)
    .filter((p) => p.category === project!.category || p.relatedBusiness === project!.relatedBusiness)
    .slice(0, 3);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${project.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/85 to-[#050B18]/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Link
            to={routes.projects}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('projectDetailBack')}</span>
          </Link>

          <Badge variant="blue">{project.badge}</Badge>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl leading-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-300 font-mono">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#38B6FF]" />
              {project.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Weight className="w-4 h-4 text-[#38B6FF]" />
              {project.weight}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#38B6FF]" />
              {project.timeline}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Banner */}
      {project.keyMetrics && project.keyMetrics.length > 0 && (
        <div className="bg-[#0A1F44] text-white py-8 border-y border-blue-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {project.keyMetrics.map((met, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#38B6FF]">
                    {met.value}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold">{met.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Narrative & Challenge/Solution */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                {t('projectDetailOverview')}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{project.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <Card variant="slate" className="space-y-2">
                  <span className="text-xs font-mono font-bold uppercase text-red-600">
                    {t('projectDetailChallenge')}
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {project.challenge}
                  </p>
                </Card>

                <Card variant="slate" className="space-y-2 border-emerald-200 bg-emerald-50/40">
                  <span className="text-xs font-mono font-bold uppercase text-emerald-700">
                    {t('projectDetailSolution')}
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {project.solution}
                  </p>
                </Card>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <Card variant="white" hasTicks className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1F44] font-mono">
                  {t('projectDetailSpecsTitle')}
                </h4>
                <div className="text-xs space-y-2 text-slate-600">
                  <div className="flex justify-between border-b pb-1">
                    <span>{t('projectDetailCategoryLabel')}</span>
                    <strong className="text-[#0A1F44]">{project.category}</strong>
                  </div>
                  <div className="flex justify-between border-b pb-1">
                    <span>{t('projectDetailClientLabel')}</span>
                    <strong className="text-[#0A1F44]">{project.clientCategory}</strong>
                  </div>
                  <div className="flex justify-between border-b pb-1">
                    <span>{t('projectDetailStatusLabel')}</span>
                    <strong className="text-emerald-600 font-mono">{project.result}</strong>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Interactive Project Timeline */}
          {project.timelineSteps && project.timelineSteps.length > 0 && (
            <div className="pt-10 border-t border-slate-200 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1E5EFF]">
                  {t('projectDetailTimelineEyebrow')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                  {t('projectDetailTimelineTitle')}
                </h3>
              </div>

              <ProjectTimeline steps={project.timelineSteps} />
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="pt-10 border-t border-slate-200 space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0A1F44]">
                {t('projectDetailRelatedTitle')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.id}
                    to={routes.projectDetail(rel.slug)}
                    className="group bg-slate-50 border border-slate-200 rounded-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="h-40 overflow-hidden bg-[#0A1F44]">
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1E5EFF]">
                        {rel.badge}
                      </span>
                      <h4 className="text-sm font-bold text-[#0A1F44] leading-snug group-hover:text-[#1E5EFF] transition-colors">
                        {rel.title}
                      </h4>
                      <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#1E5EFF]" />
                        {rel.location}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
