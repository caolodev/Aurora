import React from 'react';
import { ShieldCheck, CheckCircle2, FileCheck, Calendar, Building2, FileText, Download, ExternalLink, Eye } from 'lucide-react';
import { Certification } from '../../types/certifications';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useLanguage } from '../../context/LanguageContext';

export interface CertificateModalProps {
  cert: Certification | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  cert,
  onClose,
}) => {
  const { t } = useLanguage();
  if (!cert) return null;

  // Permissão total por enquanto — PDF de exemplo em public/cert.pdf
  const documentUrl = cert.documentUrl || '/cert.pdf';
  const fileName = `${cert.code.replace(/\s+/g, '_').replace(/\//g, '-')}.pdf`;

  return (
    <Modal
      isOpen={!!cert}
      onClose={onClose}
      eyebrow={t('certModalEyebrow')}
      title={`${cert.code} — ${cert.title}`}
      maxWidth="4xl"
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
              <Building2 className="w-3.5 h-3.5 text-[#1E5EFF]" /> {t('certModalIssuerLabel')}
            </div>
            <div className="font-bold text-sm text-[#0A1F44]">{cert.issuer}</div>
          </div>

          <div className="p-3.5 bg-white border border-slate-200 rounded-sm space-y-1">
            <div className="text-slate-500 font-medium flex items-center gap-1.5 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#1E5EFF]" /> {t('certModalValidityLabel')}
            </div>
            <div className="font-bold text-sm text-[#0A1F44]">{cert.validUntil || t('certModalValidityFallback')}</div>
          </div>
        </div>

        {/* Scope Description */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
            {t('certModalDescriptionLabel')}
          </h5>
          <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 border border-slate-200 rounded-sm">
            {cert.description}
          </p>
        </div>

        {/* Scope */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
            {t('certModalScopeLabel')}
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
              {t('certModalProtocolsLabel')}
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

        {/* ===== Documento Certificado — Preview + Download ===== */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#1E5EFF]" />
            {t('certModalDocumentLabel')}
          </h5>
          <p className="text-xs text-slate-500 leading-relaxed">
            {t('certModalDocumentHint')}
          </p>

          <div className="border border-slate-200 rounded-sm overflow-hidden bg-white shadow-sm">
            {/* Barra superior do viewer */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-sm bg-[#1E5EFF]/10 border border-blue-200 flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 text-[#1E5EFF]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0A1F44] truncate">{fileName}</div>
                  <div className="text-[11px] font-mono text-slate-500 truncate">PDF • {cert.code} • {cert.issuer}</div>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-sm flex items-center gap-1">
                  <Eye className="w-3 h-3" /> Preview
                </span>
              </div>
            </div>

            {/* Preview do PDF */}
            <div className="relative bg-slate-100">
              <object
                data={`${documentUrl}#view=FitH`}
                type="application/pdf"
                className="w-full h-[380px] sm:h-[460px] bg-white"
                aria-label={`Pré-visualização do certificado ${cert.code}`}
              >
                {/* Fallback para browsers que bloqueiam object */}
                <div className="w-full h-[380px] sm:h-[460px] flex flex-col items-center justify-center p-8 text-center bg-slate-50">
                  <FileText className="w-10 h-10 text-slate-300 mb-3" />
                  <p className="text-sm font-semibold text-slate-600 mb-1">{t('certModalPreviewFallback')}</p>
                  <p className="text-xs text-slate-500 mb-4 break-all">{documentUrl}</p>
                  <a
                    href={documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#1E5EFF] hover:underline inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> {t('certModalOpenExternal')}
                  </a>
                </div>
              </object>

              {/* Iframe alternativo escondido para garantir preview no Chrome — object já cobre, mas iframe como fallback extra via overlay invisível não é necessário.
                  Mantemos apenas object para performance; se falhar, o fallback acima aparece. */}

              {/* Overlay sutil de borda interna */}
              <div className="pointer-events-none absolute inset-0 border-t border-slate-200/0" />
            </div>

            {/* Barra de ações */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 px-3.5 py-3 bg-white border-t border-slate-200">
              <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Documento com permissão total — exemplo em <span className="font-bold text-slate-700">public/cert.pdf</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<ExternalLink className="w-3.5 h-3.5" />}
                  onClick={() => window.open(documentUrl, '_blank', 'noopener,noreferrer')}
                >
                  {t('certModalOpenExternal')}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Download className="w-3.5 h-3.5" />}
                  onClick={() => {
                    const a = document.createElement('a');
                    a.href = documentUrl;
                    a.download = fileName;
                    a.rel = 'noopener';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                  }}
                >
                  {t('certModalDownload')}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button variant="outline" size="sm" onClick={onClose}>
            {t('certModalClose')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
