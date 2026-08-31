import React from "react";
import { Link } from "react-router-dom";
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
} from "lucide-react";
import { motion } from "framer-motion";
import { assets } from "../../assets";
import { routes } from "../../lib/routes";
import { BUSINESS_AREAS } from "../../data/business";
import { TransportCycle } from "../../components/TransportCycle";
import { OperationalCapacity } from "../../components/OperationalCapacity";
import { GeographicCoverage } from "../../components/GeographicCoverage";
import { HseSection } from "../../components/HseSection";
import { ServicesHorizontalScroll } from "../../components/sections/ServicesHorizontalScroll";
import { ProjectsEditorialCarousel } from "../../components/sections/ProjectsEditorialCarousel";
import { HeroSection } from "../../components/sections/HeroSection";
import { MetricsSection } from "../../components/sections/MetricsSection";
import { AboutIntroSection } from "../../components/sections/AboutIntroSection";
import { BusinessAreasSection } from "../../components/sections/BusinessAreasSection";
import { CertificationsTrustSection } from "../../components/sections/CertificationsTrustSection";
import { PartnersMarqueeSection } from "../../components/sections/PartnersMarqueeSection";
import { CareersBannerSection } from "../../components/sections/CareersBannerSection";
import { FinalCtaSection } from "../../components/sections/FinalCtaSection";
import { FadeIn } from "../../components/motion/FadeIn";
import { SlideUp } from "../../components/motion/SlideUp";
import { ScaleReveal } from "../../components/motion/ScaleReveal";
import { StaggerChildren } from "../../components/motion/StaggerChildren";
import { AnimatedCounter } from "../../components/ui/animated-counter";
import { NetworkParticles } from "../../components/ui/network-particles";
import { ScrollProgressBar } from "../../components/ui/scroll-progress";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useLanguage } from "../../context/LanguageContext";

export interface HomePageProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote }) => {
  const { t } = useLanguage();
  return (
    <div className="w-full bg-[#F8FAFC] text-[#0A1F44] selection:bg-[#1E5EFF] selection:text-white relative">
      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      <HeroSection onOpenQuote={onOpenQuote} />

      {/* =========================================================================
          02. METRICS STRIP (JetBrains Mono, AnimatedCounter & Real Statistics)
          ========================================================================= */}
      <MetricsSection />

      <AboutIntroSection />

      <BusinessAreasSection />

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

      <CertificationsTrustSection />

      <PartnersMarqueeSection />

      <CareersBannerSection />

      <FinalCtaSection onOpenQuote={onOpenQuote} />
    </div>
  );
};
