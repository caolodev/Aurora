import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Award, FileCheck, ArrowRight } from 'lucide-react';
import { assets } from '../../assets';
import { CERTIFICATIONS_DATA } from '../../data/certifications';
import { Certification } from '../../types/certifications';
import { CertificateModal } from '../../components/modals/CertificateModal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const CertificationsPage: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44]">
      {/* Header */}
      <div
        className="relative py-20 lg:py-28 bg-[#050B18] text-white bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${assets.certifications.hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <Badge variant="blue">ACREDITAÇÕES & SISTEMAS DE GESTÃO INTEGRADOS</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-3xl leading-tight">
            Conformidade e padrões <em className="accent-word accent-word--white">internacionais</em>.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            A ABS opera sob os mais rigorosos padrões da indústria mundial de petróleo e gás, com certificações auditadas anualmente pelas principais entidades classificadoras.
          </p>
        </div>
      </div>

      {/* Certifications Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTIFICATIONS_DATA.map((cert) => (
              <div
                key={cert.code}
                onClick={() => setSelectedCert(cert)}
                className="p-6 bg-slate-50 border border-slate-200 hover:border-[#1E5EFF] rounded-sm flex flex-col justify-between space-y-5 transition-all duration-200 hover:shadow-lg cursor-pointer group text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#1E5EFF] bg-blue-50 px-2 py-0.5 rounded-sm border border-blue-200">
                      {cert.category}
                    </span>
                    <Badge variant="emerald">{cert.status}</Badge>
                  </div>

                  <div className="text-xl font-bold text-[#0A1F44] group-hover:text-[#1E5EFF] transition-colors leading-snug">
                    {cert.code}
                  </div>

                  <div className="text-xs font-semibold text-slate-700">
                    {cert.title}
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-[#1E5EFF]">
                  <span>Auditor: {cert.issuer}</span>
                  <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Ver Detalhes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </div>
  );
};
