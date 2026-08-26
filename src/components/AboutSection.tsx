import React from 'react';
import { ArrowRight, ShieldCheck, Compass, Anchor, Layers, Globe2 } from 'lucide-react';
import { PageId } from '../types';
import { Reveal } from './Reveal';
import { useLanguage } from '../context/LanguageContext';
import { NetworkParticles } from './ui/network-particles';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

interface AboutSectionProps {
  onNavigate: (page: PageId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const contentObj = {
    pt: {
      eyebrow: '01 · MANIFESTO & RIGOR INDUSTRIAL',
      title: 'Experiência de engenharia que atravessa o setor energético global.',
      accentWord: 'atravessa',
      desc: 'A ABS (All Brokerage Solutions) é uma referência em agenciamento marítimo, gestão de frete pesado e soluções logísticas integradas para a indústria de petróleo, gás e energias offshore. Combinamos rigor de engenharia, frota dedicada e conhecimento aprofundado dos regimes aduaneiros para garantir mobilizações céleres e sem paragens operacionais.',
      safetyLabel: 'Padrão de Segurança Offshore',
      safetyValue: 'Zero Acidentes com Baixa (LTI)',
      safetyAudit: 'Auditado 2026',
      year1Title: 'Fundação & Início',
      year1Desc: 'Agenciamento e suporte em bases de apoio portuárias.',
      year2Title: 'Expansão Offshore',
      year2Desc: 'Frota de supply vessels e operações em águas profundas.',
      year3Title: 'Liderança B2B',
      year3Desc: 'Hubs internacionais e certificações ISO/DNV integradas.',
      cta: 'Conhecer a Nossa História & Estrutura',
      teamsCta: 'Equipas Técnicas',
    },
    en: {
      eyebrow: '01 · MANIFESTO & INDUSTRIAL RIGOR',
      title: 'Engineering experience that spans the global energy sector.',
      accentWord: 'spans',
      desc: 'ABS (All Brokerage Solutions) is a benchmark in shipping agency, heavy-lift freight management, and integrated logistics solutions for the oil, gas, and offshore energy industries. We combine engineering rigor, a dedicated fleet, and in-depth knowledge of customs regimes to ensure rapid mobilizations with zero downtime.',
      safetyLabel: 'Offshore Safety Standard',
      safetyValue: 'Zero Lost Time Injuries (LTI)',
      safetyAudit: 'Audited 2026',
      year1Title: 'Foundation & Inception',
      year1Desc: 'Port agency and support across maritime bases.',
      year2Title: 'Offshore Expansion',
      year2Desc: 'Supply vessel fleet and deepwater support operations.',
      year3Title: 'B2B Leadership',
      year3Desc: 'International consolidation hubs and integrated ISO/DNV certifications.',
      cta: 'Explore Our History & Corporate Structure',
      teamsCta: 'Technical Teams',
    },
    fr: {
      eyebrow: '01 · MANIFESTE & RIGUEUR INDUSTRIELLE',
      title: 'Une expérience d’ingénierie au service du secteur énergétique mondial.',
      accentWord: 'au service',
      desc: "ABS (All Brokerage Solutions) est une référence en agence maritime, gestion de fret lourd et solutions logistiques intégrées pour l'industrie pétrolière et offshore. Nous combinons rigueur d'ingénierie, flotte dédiée et maîtrise douanière.",
      safetyLabel: 'Norme de Sécurité Offshore',
      safetyValue: 'Zéro Accident avec Arrêt (LTI)',
      safetyAudit: 'Audité 2026',
      year1Title: 'Fondation & Début',
      year1Desc: 'Agence portuaire et soutien aux bases maritimes.',
      year2Title: 'Expansion Offshore',
      year2Desc: 'Flotte de navires et opérations en eaux profondes.',
      year3Title: 'Leadership B2B',
      year3Desc: 'Hubs internationaux et certifications ISO/DNV.',
      cta: 'Découvrir Notre Histoire & Structure',
      teamsCta: 'Équipes Techniques',
    },
  };

  const content = contentObj[language] || contentObj.pt;

  return (
    <section id="sobre-nos-section" className="relative py-20 lg:py-32 bg-[#050B18] text-white overflow-hidden border-t border-blue-900/40">
      {/* Background Logistics Network Particles */}
      <NetworkParticles
        particleCount={32}
        nodeColor="rgba(56, 182, 255, 0.65)"
        lineColor="rgba(30, 94, 255, 0.15)"
        maxDistance={120}
        speedMultiplier={0.3}
      />

      {/* Blueprint grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Asymmetrical Photo Composition with Floating Stat */}
          <div className="lg:col-span-6 relative">
            {/* Coordinate watermark */}
            <div className="hidden sm:block absolute -top-8 -left-4 text-[11px] font-mono text-slate-500 tracking-widest select-none">
              LAT: -08°50′S · LNG: 013°17′E [LUANDA HQ]
            </div>

            <div className="relative overflow-hidden hairline-light rounded-sm group bg-slate-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
                alt="Operações de Engenharia e Logística Portuária ABS"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/30 to-transparent" />

              {/* Floating Stat Console Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#0A1F44]/95 backdrop-blur-md p-5 rounded-sm border border-blue-900/50 shadow-xl flex items-center justify-between hairline-light">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-sm bg-[#1E5EFF]/20 border border-[#1E5EFF]/40 text-[#38B6FF] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      {content.safetyLabel}
                    </div>
                    <div className="text-sm font-bold text-white">
                      {content.safetyValue}
                    </div>
                  </div>
                </div>
                <Badge variant="blue">{content.safetyAudit}</Badge>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Milestones */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#38B6FF]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#38B6FF]">
                {content.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Experiência de engenharia que <em className="accent-word accent-word--white">{content.accentWord}</em> o setor energético global.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              {content.desc}
            </p>

            {/* 3 Milestones Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 pb-4 border-y border-white/10 font-mono">
              <div className="space-y-1">
                <div className="text-xl font-bold text-[#38B6FF]">2014</div>
                <div className="text-xs font-bold uppercase text-white">{content.year1Title}</div>
                <p className="text-xs text-slate-400">{content.year1Desc}</p>
              </div>

              <div className="space-y-1">
                <div className="text-xl font-bold text-[#38B6FF]">2019</div>
                <div className="text-xs font-bold uppercase text-white">{content.year2Title}</div>
                <p className="text-xs text-slate-400">{content.year2Desc}</p>
              </div>

              <div className="space-y-1">
                <div className="text-xl font-bold text-[#D4AF37]">2024+</div>
                <div className="text-xs font-bold uppercase text-white">{content.year3Title}</div>
                <p className="text-xs text-slate-400">{content.year3Desc}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button
                variant="light"
                onClick={() => onNavigate('about')}
                withArrow
              >
                {content.cta}
              </Button>
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => onNavigate('teams')}
              >
                {content.teamsCta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
