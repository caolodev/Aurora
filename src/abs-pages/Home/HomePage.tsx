import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Anchor,
  Globe2,
  Radio,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Building2,
  Truck,
  Boxes,
  Compass,
  Layers,
  Navigation,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { assets } from '../../assets';
import { routes } from '../../lib/routes';
import { METRICS_DATA, PARTNER_LOGOS } from '../../data/mockData';
import { BUSINESS_AREAS } from '../../data/business';
import { CERTIFICATIONS_DATA } from '../../data/certifications';
import { TransportCycle } from '../../components/TransportCycle';
import { OperationalCapacity } from '../../components/OperationalCapacity';
import { GeographicCoverage } from '../../components/GeographicCoverage';
import { HseSection } from '../../components/HseSection';
import { ServicesHorizontalScroll } from '../../components/sections/ServicesHorizontalScroll';
import { ProjectsEditorialCarousel } from '../../components/sections/ProjectsEditorialCarousel';
import { FadeIn } from '../../components/motion/FadeIn';
import { SlideUp } from '../../components/motion/SlideUp';
import { ScaleReveal } from '../../components/motion/ScaleReveal';
import { StaggerChildren } from '../../components/motion/StaggerChildren';
import { AnimatedCounter } from '../../components/ui/animated-counter';
import { NetworkParticles } from '../../components/ui/network-particles';
import { ScrollProgressBar } from '../../components/ui/scroll-progress';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export interface HomePageProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote }) => {
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44] selection:bg-[#1E5EFF] selection:text-white relative">
      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* =========================================================================
          01. CINEMATIC HERO (Command Center Aesthetic)
          ========================================================================= */}
      <section
        id="hero-section"
        className="relative min-h-[88vh] lg:min-h-[94vh] flex items-center bg-[#050B18] text-white overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${assets.home.hero})` }}
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assets.home.hero}
          aria-hidden="true"
        >
          <source src="/hero-video/hero.mp4" type="video/mp4" />
          <source src="/hero-video/hero.webm" type="video/webm" />
        </video>

        {/* Deep contrast gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/95 via-[#050B18]/80 to-[#050B18]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent opacity-85" />

        {/* Blueprint grid texture */}
        <div className="pointer-events-none absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:48px_48px]" />

        {/* Radial subtle blue illumination */}
        <div className="pointer-events-none absolute top-1/4 -right-20 w-[600px] h-[600px] rounded-full bg-[#1E5EFF]/15 blur-3xl" />

        {/* Floating coordinate mark */}
        <div className="pointer-events-none absolute top-8 right-8 text-[10px] font-mono text-slate-500 tracking-widest hidden lg:block">
          NAV // 08°50′S · 13°17′E [PORT OF LUANDA]
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-left">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            {/* Left Column: Command Statement */}
            <div className="space-y-6">
              <FadeIn>
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm bg-white/10 backdrop-blur-md text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#7FC4FF] border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-[#1E5EFF] animate-ping" />
                  <span>Logística Offshore · Oil & Gas</span>
                </div>
              </FadeIn>

              <SlideUp delay={0.15}>
                <h1 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-bold tracking-tight leading-[1.04] text-white">
                  Logística que conecta operações{' '}
                  <em className="accent-word accent-word--white">offshore</em>.
                </h1>
              </SlideUp>

              <SlideUp delay={0.3}>
                <p className="max-w-xl text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
                  Engenharia de transporte pesado, agenciamento marítimo, suprimentos técnicos e intervenções críticas 24/7 para a indústria de energia na África Ocidental e além.
                </p>
              </SlideUp>

              <SlideUp delay={0.45} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <Button
                  variant="light"
                  size="lg"
                  onClick={() => onOpenQuote()}
                  withArrow
                >
                  Solicitar Cotação B2B
                </Button>

                <Link to={routes.services}>
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:border-white w-full sm:w-auto">
                    Conhecer Serviços
                  </Button>
                </Link>
              </SlideUp>

              {/* Badges Strip */}
              <FadeIn delay={0.6} className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#38B6FF]" />
                  DNV 2.7-1 Certified
                </span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-300">ISO 9001 · 14001 · 45001</span>
                <span className="text-slate-600">|</span>
                <span className="text-emerald-400 font-semibold">Zero Acidentes LTI</span>
              </FadeIn>
            </div>

            {/* Right Column: Live Operational Command Card */}
            <SlideUp delay={0.3} className="hidden lg:block">
              <div className="bg-[#0A1F44]/90 backdrop-blur-md p-7 rounded-sm border border-blue-900/50 shadow-2xl space-y-6 text-white hairline-light corner-ticks">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Live Command Deck
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">24/7/365 Standby</span>
                </div>

                <div className="space-y-4 text-xs font-mono">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between">
                    <span className="text-slate-300 font-sans">Embarcações PSV em Mar:</span>
                    <span className="font-bold text-[#38B6FF]">12 Unidades Ativas</span>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between">
                    <span className="text-slate-300 font-sans">Hot-Shot Turnaround Médio:</span>
                    <span className="font-bold text-emerald-400">&lt; 36 Horas</span>
                  </div>

                  <div className="p-3 bg-white/5 border border-white/10 rounded-sm flex items-center justify-between">
                    <span className="text-slate-300 font-sans">Bases & Pátios de Apoio:</span>
                    <span className="font-bold text-white">Luanda · Soyo · Cabinda · Lobito · Namibe</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to={routes.products}
                    className="w-full py-2.5 bg-[#1E5EFF] hover:bg-[#0B3FD1] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 block text-center"
                  >
                    <span>Explorar Catálogo de Produtos & RFQ</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02. METRICS STRIP (JetBrains Mono, AnimatedCounter & Real Statistics)
          ========================================================================= */}
      <section className="bg-[#0A1F44] text-white border-y border-blue-900/40 py-12 lg:py-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10 text-left">
            {METRICS_DATA.map((item, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${idx !== 0 ? 'pt-6 md:pt-0 md:pl-6' : ''} ${
                  idx === METRICS_DATA.length - 1 ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-2 font-mono">
                  <AnimatedCounter value={item.value} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-1 font-mono">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-400 font-normal leading-relaxed">
                  {item.subtext}
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* =========================================================================
          03. STRATEGIC INTRODUCTION & MANIFESTO (Asymmetric Editorial + Network Particles)
          ========================================================================= */}
      <section className="relative py-20 lg:py-32 bg-[#050B18] text-white overflow-hidden border-b border-blue-900/40">
        {/* Network Particles */}
        <NetworkParticles
          particleCount={32}
          nodeColor="rgba(56, 182, 255, 0.7)"
          lineColor="rgba(30, 94, 255, 0.16)"
          maxDistance={130}
          speedMultiplier={0.35}
        />

        {/* Blueprint Grid Texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#38B6FF_1px,transparent_1px),linear-gradient(to_bottom,#38B6FF_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Photo with Floating Stat */}
            <div className="lg:col-span-6 relative">
              <div className="hidden sm:block absolute -top-8 -left-4 text-[11px] font-mono text-slate-500 tracking-widest select-none">
                LAT: -08°50′S · LNG: 013°17′E [LUANDA CENTRAL HQ]
              </div>

              <ScaleReveal>
                <div className="relative overflow-hidden hairline-light rounded-sm group bg-slate-900 shadow-2xl">
                  <img
                    src={assets.home.operations}
                    alt="Operações de Engenharia e Logística Portuária ABS"
                    className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/30 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 bg-[#0A1F44]/95 backdrop-blur-md p-5 rounded-sm border border-blue-900/50 shadow-xl flex items-center justify-between hairline-light">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-sm bg-[#1E5EFF]/20 border border-[#1E5EFF]/40 text-[#38B6FF] flex items-center justify-center font-bold">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                          Padrão de Segurança
                        </div>
                        <div className="text-sm font-extrabold text-white">
                          Zero Acidentes com Baixa (LTI)
                        </div>
                      </div>
                    </div>
                    <Badge variant="blue">Auditado 2026</Badge>
                  </div>
                </div>
              </ScaleReveal>
            </div>

            {/* Right Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <SlideUp delay={0.1}>
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#38B6FF]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#38B6FF]">
                    01 · QUEM SOMOS & RIGOR INDUSTRIAL
                  </span>
                </div>
              </SlideUp>

              <SlideUp delay={0.2}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                  Experiência de engenharia que <em className="accent-word accent-word--white">atravessa</em> o setor energético global.
                </h2>
              </SlideUp>

              <SlideUp delay={0.3}>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  A <strong>ABS (All Brokerage Solutions)</strong> é uma referência em agenciamento marítimo, gestão de fretes pesados e soluções logísticas integradas para a indústria de petróleo, gás e energias offshore. Combinamos rigor de engenharia, frota dedicada e conhecimento aprofundado dos regimes aduaneiros para garantir entregas pontuais nos ambientes operacionais mais exigentes.
                </p>
              </SlideUp>

              {/* 3 Milestones */}
              <SlideUp delay={0.4}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 pb-4 border-y border-white/10 font-mono">
                  <div className="space-y-1">
                    <div className="text-xl font-bold text-[#38B6FF]">2014</div>
                    <div className="text-xs font-bold uppercase text-white">Fundação & Início</div>
                    <p className="text-xs text-slate-400 font-sans">Agenciamento e suporte em bases de apoio.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xl font-bold text-[#38B6FF]">2019</div>
                    <div className="text-xs font-bold uppercase text-white">Expansão Offshore</div>
                    <p className="text-xs text-slate-400 font-sans">Frota de supply vessels e águas profundas.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xl font-bold text-[#D4AF37]">2024+</div>
                    <div className="text-xs font-bold uppercase text-white">Liderança B2B</div>
                    <p className="text-xs text-slate-400 font-sans">Hubs internacionais e certificações ISO/DNV.</p>
                  </div>
                </div>
              </SlideUp>

              <SlideUp delay={0.5} className="pt-2 flex flex-wrap items-center gap-4">
                <Link to={routes.about}>
                  <Button variant="light" withArrow>
                    Conhecer a Nossa História
                  </Button>
                </Link>
                <Link to={routes.teams}>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Equipas Técnicas
                  </Button>
                </Link>
              </SlideUp>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          04. BUSINESS AREAS (6 Oil & Gas Value Chain Sectors)
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#050B18] text-white relative overflow-hidden">
        {/* Floating Compass Background Mark */}
        <div className="pointer-events-none absolute -bottom-16 -right-16 w-96 h-96 opacity-[0.03] border border-white rounded-full flex items-center justify-center">
          <Compass className="w-80 h-80 text-white" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <SlideUp>
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#38B6FF] font-mono block">
                  02 · NEGÓCIOS & COBERTURA SETORIAL
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                  Cobertura completa da cadeia de <em className="accent-word accent-word--white">Oil & Gas</em>.
                </h2>
              </div>
            </SlideUp>

            <Link to={routes.business}>
              <Button variant="outline" size="sm" className="border-white/30 text-white hover:bg-white/10" withArrow>
                Ver Todas as Áreas
              </Button>
            </Link>
          </div>

          {/* 6 Business Area Cards Grid with Stagger */}
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_AREAS.map((biz) => (
              <Link
                key={biz.id}
                to={routes.businessDetail(biz.slug)}
                className="group relative h-80 overflow-hidden rounded-sm border border-white/10 bg-white/5 hover:border-[#38B6FF]/60 transition-all duration-300 flex flex-col justify-end p-6 select-none hairline-light corner-ticks hover:-translate-y-1"
              >
                <img
                  src={biz.image}
                  alt={biz.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/60 to-transparent" />

                <div className="relative z-10 space-y-2 text-left">
                  <div className="w-10 h-10 rounded-sm bg-[#1E5EFF]/80 text-white flex items-center justify-center mb-2">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#38B6FF] transition-colors">
                    {biz.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {biz.shortDesc}
                  </p>
                  <div className="pt-2 flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-[#38B6FF] group-hover:translate-x-1 transition-transform">
                    <span>Explorar Setor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* =========================================================================
          05. SERVICES SHOWCASE (Scroll-Driven Horizontal Experience)
          ========================================================================= */}
      <ServicesHorizontalScroll onOpenQuote={onOpenQuote} />

      {/* =========================================================================
          06. TRANSPORT CYCLE (7-Phase Sticky Storytelling with in-view triggers)
          ========================================================================= */}
      <TransportCycle />

      {/* =========================================================================
          07. OPERATIONAL CAPACITY & ASSETS (Sticky Right Console with in-view triggers)
          ========================================================================= */}
      <OperationalCapacity />

      {/* =========================================================================
          08. GLOBAL PRESENCE & WORLD PRESENCE MAP (Vector Map + Angola Coastline Ports)
          ========================================================================= */}
      <GeographicCoverage />

      {/* =========================================================================
          09. FEATURED PROJECTS (Editorial Showcase Carousel with Autoplay)
          ========================================================================= */}
      <ProjectsEditorialCarousel />

      {/* =========================================================================
          10. HSE / SAFETY ZERO-TOLERANCE
          ========================================================================= */}
      <HseSection onNavigate={() => {}} />

      {/* =========================================================================
          11. CERTIFICATIONS & TRUST
          ========================================================================= */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1E5EFF] font-mono block mb-1">
                ACREDITAÇÕES & CONFORMIDADE
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">
                Auditorias e certificações internacionais integradas.
              </h3>
            </div>
            <Link to={routes.certifications}>
              <Button variant="ghost" size="sm" withArrow>
                Ver Certificados Completos
              </Button>
            </Link>
          </div>

          <StaggerChildren className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
            {CERTIFICATIONS_DATA.slice(0, 4).map((cert, idx) => (
              <div
                key={idx}
                className="p-5 bg-white border border-slate-200 rounded-sm shadow-2xs space-y-2 hairline hover:-translate-y-1 transition-transform"
              >
                <div className="text-xs font-bold text-[#1E5EFF]">{cert.code}</div>
                <div className="text-sm font-bold text-[#0A1F44] font-sans">{cert.title}</div>
                <div className="text-[11px] text-slate-500">Auditor: {cert.issuer}</div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* =========================================================================
          12. PARTNERS MARQUEE
          ========================================================================= */}
      <section className="py-14 bg-white border-t border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
            CONFIADO POR OPERADORAS & MULTINACIONAIS DE ENERGIA
          </span>
        </div>

        <div className="marquee-wrap overflow-hidden flex">
          <div className="marquee-track flex items-center gap-12 sm:gap-16">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((p, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center shrink-0">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-400 hover:text-[#0A1F44] transition-colors font-sans">
                  {p.name}
                </span>
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                  {p.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          13. CAREERS BANNER
          ========================================================================= */}
      <section
        className="py-16 text-white border-t border-blue-900/50 relative overflow-hidden bg-cover bg-center bg-fixed"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=85)' }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-[#050B18]/80 z-0" />

        {/* Floating telemetry marks */}
        <div className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 w-48 h-48 border border-white/5 rounded-full z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3 text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#38B6FF] block">
                TRABALHE NA ABS
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Construa uma carreira de impacto em operações offshore globais.
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl font-normal">
                Procuramos constantemente engenheiros de rigging, especialistas em logística portuária, profissionais de procurement e oficiais de HSE comprometidos com a excelência técnica.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Link to={routes.careers}>
                <Button variant="light" size="lg" withArrow>
                  Ver Oportunidades & Vagas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          14. FINAL INDUSTRIAL CTA (Atmospheric Particle Network)
          ========================================================================= */}
      <section className="relative py-20 lg:py-32 bg-[#050B18] text-white overflow-hidden text-center border-t border-blue-900/50">
        {/* Network Particles */}
        <NetworkParticles
          particleCount={24}
          nodeColor="rgba(212, 175, 55, 0.7)"
          lineColor="rgba(212, 175, 55, 0.12)"
          maxDistance={110}
          speedMultiplier={0.25}
        />

        <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(#38B6FF_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="outline" className="text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/10 font-mono">
            DISPONIBILIDADE IMEDIATA & HOT-SHOT 24/7
          </Badge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Precisa de uma solução <em className="accent-word accent-word--gold">logística</em> para a sua operação?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Converse diretamente com os nossos engenheiros de logística e gestores de frota para planear mobilizações seguras e sem contratempos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              variant="light"
              size="lg"
              onClick={() => onOpenQuote()}
              withArrow
            >
              Falar com a Nossa Equipa
            </Button>
            <Link to={routes.contact}>
              <Button
                variant="dark"
                size="lg"
                className="bg-[#0A1F44] text-white hover:bg-[#1E5EFF] border border-white/20"
              >
                Contactos das Bases
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
