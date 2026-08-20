import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import type { PageId } from "./types";

// Context
import { LanguageProvider } from "./context/LanguageContext";

// Components
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Metrics } from "./components/Metrics";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { TransportCycle } from "./components/TransportCycle";
import { OperationalCapacity } from "./components/OperationalCapacity";
import { GeographicCoverage } from "./components/GeographicCoverage";
import { HseSection } from "./components/HseSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { PartnersSection } from "./components/PartnersSection";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";
import { QuoteModal } from "./components/QuoteModal";

// Secondary Page Views
import { AboutPage } from "./views/AboutPage";
import { ServicesPage } from "./views/ServicesPage";
import { ProjectsPage } from "./views/ProjectsPage";
import { HsePage } from "./views/HsePage";
import { NewsPage } from "./views/NewsPage";
import { ContactPage } from "./views/ContactPage";
import { OrgStructurePage } from "./views/OrgStructurePage";
import { SocialResponsibilityPage } from "./views/SocialResponsibilityPage";

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteDefaultService, setQuoteDefaultService] = useState<
    string | undefined
  >(undefined);

  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  const handleOpenQuote = (serviceId?: string) => {
    setQuoteDefaultService(serviceId);
    setIsQuoteOpen(true);
  };

  const handleNavigate = (page: PageId) => {
    const routeMap: Record<PageId, string> = {
      home: "/",
      about: "/empresa",
      services: "/servicos",
      operations: "/#capacidade-operacional-section",
      coverage: "/#cobertura-geografica-section",
      hse: "/hse",
      projects: "/projetos",
      news: "/insights",
      contact: "/contacto",
      "org-structure": "/estrutura-organizacional",
      "social-responsibility": "/responsabilidade-social",
    };

    const targetPath = routeMap[page] || "/";

    if (targetPath.includes("#")) {
      const [path, elementId] = targetPath.split("#");
      if (pathname !== path) {
        navigate(path);
        // Wait for page transition then scroll
        setTimeout(() => {
          const element = document.getElementById(elementId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      } else {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      navigate(targetPath);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Scroll handler for loading directly with a hash or path changes
  useEffect(() => {
    if (hash) {
      const elementId = hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A1F44]">
      {/* Global Header */}
      <Header onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        <Routes>
          {/* Home Route */}
          <Route
            path="/"
            element={
              <>
                {/* 1. Hero */}
                <Hero
                  onOpenQuote={() => handleOpenQuote()}
                  onNavigate={handleNavigate}
                />

                {/* 2. Metrics / Números */}
                <Metrics />

                {/* 3. Sobre a ABS */}
                <AboutSection onNavigate={handleNavigate} />

                {/* 4. Nossos Serviços */}
                <ServicesSection
                  onNavigate={handleNavigate}
                  onOpenQuote={handleOpenQuote}
                />

                {/* 5. Como Trabalhamos (Ciclo de Transporte) */}
                <TransportCycle />

                {/* 6. Capacidade Operacional */}
                <OperationalCapacity />

                {/* 7. Cobertura Geográfica */}
                <GeographicCoverage />

                {/* 8. Segurança & HSE */}
                <HseSection onNavigate={handleNavigate} />

                {/* 9. Projetos / Cases */}
                <ProjectsSection
                  onNavigate={handleNavigate}
                  onOpenQuote={() => handleOpenQuote()}
                />

                {/* 10. Parceiros */}
                <PartnersSection />

                {/* 11. CTA Final */}
                <CtaSection
                  onOpenQuote={() => handleOpenQuote()}
                  onNavigate={handleNavigate}
                />
              </>
            }
          />

          {/* About Route */}
          <Route
            path="/empresa"
            element={
              <AboutPage
                onNavigate={handleNavigate}
                onOpenQuote={() => handleOpenQuote()}
              />
            }
          />

          {/* Services Route */}
          <Route
            path="/servicos"
            element={
              <ServicesPage
                onNavigate={handleNavigate}
                onOpenQuote={handleOpenQuote}
              />
            }
          />

          {/* HSE Route */}
          <Route
            path="/hse"
            element={
              <HsePage
                onNavigate={handleNavigate}
                onOpenQuote={() => handleOpenQuote()}
              />
            }
          />

          {/* Projects Route */}
          <Route
            path="/projetos"
            element={
              <ProjectsPage
                onNavigate={handleNavigate}
                onOpenQuote={() => handleOpenQuote()}
              />
            }
          />

          {/* Insights/News Route */}
          <Route
            path="/insights"
            element={
              <NewsPage
                onNavigate={handleNavigate}
                onOpenQuote={() => handleOpenQuote()}
              />
            }
          />

          {/* Contact Route */}
          <Route
            path="/contacto"
            element={
              <ContactPage
                onNavigate={handleNavigate}
                onOpenQuote={() => handleOpenQuote()}
              />
            }
          />

          {/* New Route: Org Structure */}
          <Route
            path="/estrutura-organizacional"
            element={<OrgStructurePage />}
          />

          {/* New Route: Social Responsibility */}
          <Route
            path="/responsabilidade-social"
            element={<SocialResponsibilityPage />}
          />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />

      {/* Global Quote Request Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService={quoteDefaultService}
      />
    </div>
  );
}
