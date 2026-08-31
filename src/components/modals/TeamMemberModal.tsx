import React from 'react';
import { CheckCircle2, Award, Users } from 'lucide-react';
import { TeamDivision } from '../../types/teams';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { useLanguage } from '../../context/LanguageContext';

export interface TeamMemberModalProps {
  division: TeamDivision | null;
  onClose: () => void;
}

export const TeamMemberModal: React.FC<TeamMemberModalProps> = ({
  division,
  onClose,
}) => {
  const { t } = useLanguage();
  if (!division) return null;

  return (
    <Modal
      isOpen={!!division}
      onClose={onClose}
      eyebrow={t('teamsModalEyebrow')}
      title={division.title}
      maxWidth="2xl"
    >
      <div className="space-y-6 text-left text-[#0A1F44]">
        {/* Division Leader Overview */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 bg-slate-50 border border-slate-200 rounded-sm">
          <img
            src={division.headImage}
            alt={division.headName}
            className="w-20 h-20 object-cover rounded-sm border border-slate-300 shrink-0"
          />
          <div className="space-y-1 text-center sm:text-left flex-1">
            <Badge variant="blue">{division.membersCount} {t('teamsModalSpecialists')}</Badge>
            <h4 className="text-lg font-bold text-[#0A1F44]">{division.headName}</h4>
            <p className="text-xs font-semibold text-[#1E5EFF]">{division.headRole}</p>
            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              {division.fullDesc}
            </p>
          </div>
        </div>

        {/* Responsibilities */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 font-mono">
            {t('teamsModalAssignments')}
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {division.responsibilities.map((resp, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-700 bg-white p-3 border border-slate-200 rounded-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                <span>{resp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* KPIs */}
        <div>
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 font-mono">
            {t('teamsModalKpis')}
          </h5>
          <div className="grid grid-cols-3 gap-3">
            {division.kpis.map((kpi, idx) => (
              <div key={idx} className="p-3 bg-blue-50/50 border border-blue-100 rounded-sm text-center">
                <div className="text-lg font-bold font-mono text-[#1E5EFF]">{kpi.value}</div>
                <div className="text-[10px] text-slate-600 font-semibold mt-0.5">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
