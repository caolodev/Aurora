import React from 'react';
import { ShieldCheck, CheckCircle2, FileCheck, Calendar, Building2 } from 'lucide-react';
import { Certification } from '../../types/certifications';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface CertificateModalProps {
  cert: Certification | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  cert,
  onClose,
}) => {
  if (!cert) return null;

  return (
    <Modal
      isOpen={!!cert}
      onClose={onClose}
      eyebrow="ACREDITAÇÃO & CERTIFICAÇÃO CORPORATIVA"
      title={`${cert.code} — ${cert.title}`}
      maxWidth="2xl"
    >
      <div className="space-y-6 text-left text-[#0A1F44]">
        {/* Top Status Header */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-sm bg-[#1E5EFF] text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-[#1E5EFF]">{cert.category}</div>
              <div className="text-base font-bold text-[#0A1F44]">{cert.code}</div>
            </div>
          </div>

          <Badge variant="emerald">{cert.status}</Badge>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 bg-white border border-slate-200 rounded-sm space-y-1">
            <div className="text-slate-500 font-medium flex items-center gap-1.5 font-mono">
              <Building2 className="w-3.5 h-3.5 text-[#1E5EFF]" /> Entidade Emissora & Auditor:
            </div>
            <div className="font-bold text-sm text-[#0A1F44]">{cert.issuer}</div>
          </div>

          <div className="p-3.5 bg-white border border-slate-200 rounded-sm space-y-1">
            <div className="text-slate-500 font-medium flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#1E5EFF]" /> Validade / Status do Ciclo:
            </div>
            <div className="font-bold text-sm text-[#0A1F44]">{cert.validUntil || 'Ativo e Monitorado'}</div>
          </div>
        </div>

        {/* Scope Description */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
            Descrição do Padrão:
          </h5>
          <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 border border-slate-200 rounded-sm">
            {cert.description}
          </p>
        </div>

        {/* Scope */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
            Escopo de Aplicação Auditado:
          </h5>
          <div className="flex items-start gap-2.5 text-xs text-slate-700 p-3.5 bg-blue-50/40 border border-blue-100 rounded-sm">
            <FileCheck className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
            <span className="font-semibold">{cert.scope}</span>
          </div>
        </div>

        {/* Standards Audit Points */}
        {cert.standardsAudit && cert.standardsAudit.length > 0 && (
          <div className="space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
              Protocolos de Verificação Periódica:
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {cert.standardsAudit.map((std, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 p-2 bg-white border border-slate-200 rounded-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{std}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <Button variant="outline" size="sm" onClick={onClose}>
            Fechar Detalhes
          </Button>
        </div>
      </div>
    </Modal>
  );
};
