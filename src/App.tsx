'use client';

import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// ─── Contexts ─────────────────────────────────────────────────────────────────
import { RequestProvider } from './context/RequestContext';

// ─── Layout Components ────────────────────────────────────────────────────────
import { Header } from './components/navigation/Header';
import { Footer } from './components/Footer';

// ─── Pages ────────────────────────────────────────────────────────────────────
import { HomePage } from './abs-pages/Home/HomePage';
import { AboutPage } from './abs-pages/About/AboutPage';
import { TeamsPage } from './abs-pages/Teams/TeamsPage';
import { OrgStructurePage } from './abs-pages/OrgStructure/OrgStructurePage';
import { SocialResponsibilityPage } from './abs-pages/SocialResponsibility/SocialResponsibilityPage';
import { HsePage } from './abs-pages/Hse/HsePage';
import { ServicesPage } from './abs-pages/Services/ServicesPage';
import { ServiceDetailPage } from './abs-pages/Services/ServiceDetailPage';
import { BusinessPage } from './abs-pages/Business/BusinessPage';
import { BusinessDetailPage } from './abs-pages/Business/BusinessDetailPage';
import { ProjectsPage } from './abs-pages/Projects/ProjectsPage';
import { ProjectDetailPage } from './abs-pages/Projects/ProjectDetailPage';
import { GalleryPage } from './abs-pages/Gallery/GalleryPage';
import { CertificationsPage } from './abs-pages/Certifications/CertificationsPage';
import { ProductsPage } from './abs-pages/Products/ProductsPage';
import { ProductDetailPage } from './abs-pages/Products/ProductDetailPage';
import { RequestPage } from './abs-pages/Request/RequestPage';
import { CareersPage } from './abs-pages/Careers/CareersPage';
import { JobDetailPage } from './abs-pages/Careers/JobDetailPage';
import { ApplyPage } from './abs-pages/Careers/ApplyPage';
import { InsightsPage } from './abs-pages/Insights/InsightsPage';
import { ArticleDetailPage } from './abs-pages/Insights/ArticleDetailPage';
import { ContactPage } from './abs-pages/Contact/ContactPage';
import { MaritimeCoastPage } from './abs-pages/MaritimeCoast/MaritimeCoastPage';
import { NotFoundPage } from './abs-pages/NotFoundPage';
import { routes } from './lib/routes';

// ─── Global Loader ────────────────────────────────────────────────────────────
const GlobalLoader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  useEffect(() => {
    const timer = setTimeout(onDone, 1800);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050B18]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#1E5EFF 1px, transparent 1px), linear-gradient(90deg, #1E5EFF 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Brand Mark */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2.5">
            {['#1E5EFF', '#38B6FF', '#60C8FF'].map((c, i) => (
              <motion.span
                key={i}
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: c }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.18 }}
              />
            ))}
            <span
              className="text-[11px] font-mono font-bold uppercase tracking-[0.35em] text-[#38B6FF] ml-1"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              All Brokerage Solutions
            </span>
          </div>
          <div
            className="text-5xl font-black tracking-tight text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}
          >
            ABS
          </div>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-52 h-[2px] rounded-full bg-white/10 overflow-hidden"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#38B6FF]"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          />
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.7 }}
          className="text-[10px] font-mono uppercase tracking-[0.3em] text-slate-500"
        >
          Inicializando plataforma operacional
        </motion.span>
      </div>
    </motion.div>
  );
};

// ─── Page Transition Wrapper ──────────────────────────────────────────────────
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

// ─── Scroll To Top on Route Change ───────────────────────────────────────────
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

// ─── App Shell ───────────────────────────────────────────────────────────────
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const openQuote = (serviceId?: string) => {
    navigate(serviceId ? `${routes.request}?service=${encodeURIComponent(serviceId)}` : routes.request);
  };

  return (
    <RequestProvider>
      {/* Global Loader with exit animation */}
      <AnimatePresence>
        {isLoading && <GlobalLoader key="loader" onDone={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* ─── Header (includes RequestCartDrawer + MobileNav internally) ─ */}
      <Header onOpenQuote={openQuote} />

      {/* ─── Scroll restoration ──────────────────────────────────────── */}
      <ScrollToTop />

      {/* ─── Main Routes ─────────────────────────────────────────────── */}
      <main className="flex-1 min-h-screen">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            {/* HOME */}
            <Route
              path={routes.home}
              element={
                <PageWrapper>
                  <HomePage onOpenQuote={openQuote} />
                </PageWrapper>
              }
            />

            {/* ABOUT */}
            <Route path={routes.about} element={<PageWrapper><AboutPage /></PageWrapper>} />
            <Route path={routes.teams} element={<PageWrapper><TeamsPage /></PageWrapper>} />
            <Route path={routes.orgStructure} element={<PageWrapper><OrgStructurePage /></PageWrapper>} />
            <Route path={routes.socialResponsibility} element={<PageWrapper><SocialResponsibilityPage /></PageWrapper>} />
            <Route path={routes.hse} element={<PageWrapper><HsePage /></PageWrapper>} />

            {/* SERVICES */}
            <Route path={routes.services} element={<PageWrapper><ServicesPage onOpenQuote={openQuote} /></PageWrapper>} />
            <Route path="/servicos/:slug" element={<PageWrapper><ServiceDetailPage onOpenQuote={openQuote} /></PageWrapper>} />

            {/* BUSINESS */}
            <Route path={routes.business} element={<PageWrapper><BusinessPage /></PageWrapper>} />
            <Route path="/negocios/:slug" element={<PageWrapper><BusinessDetailPage onOpenQuote={openQuote} /></PageWrapper>} />

            {/* PROJECTS */}
            <Route path={routes.projects} element={<PageWrapper><ProjectsPage /></PageWrapper>} />
            <Route path="/projetos/:slug" element={<PageWrapper><ProjectDetailPage /></PageWrapper>} />

            {/* GALLERY & CERTIFICATIONS */}
            <Route path={routes.gallery} element={<PageWrapper><GalleryPage /></PageWrapper>} />
            <Route path={routes.certifications} element={<PageWrapper><CertificationsPage /></PageWrapper>} />

            {/* PRODUCTS */}
            <Route path={routes.products} element={<PageWrapper><ProductsPage /></PageWrapper>} />
            <Route path="/produtos/:slug" element={<PageWrapper><ProductDetailPage /></PageWrapper>} />

            {/* REQUEST / RFQ */}
            <Route path={routes.request} element={<PageWrapper><RequestPage /></PageWrapper>} />

            {/* CAREERS */}
            <Route path={routes.careers} element={<PageWrapper><CareersPage /></PageWrapper>} />
            <Route path="/vagas/:id" element={<PageWrapper><JobDetailPage /></PageWrapper>} />
            <Route path={routes.apply} element={<PageWrapper><ApplyPage /></PageWrapper>} />

            {/* INSIGHTS */}
            <Route path={routes.insights} element={<PageWrapper><InsightsPage /></PageWrapper>} />
            <Route path="/insights/:slug" element={<PageWrapper><ArticleDetailPage /></PageWrapper>} />

            {/* CONTACT */}
            <Route path={routes.contact} element={<PageWrapper><ContactPage /></PageWrapper>} />

            {/* MARITIME COAST */}
            <Route path={routes.maritimeCoast} element={<PageWrapper><MaritimeCoastPage /></PageWrapper>} />

            {/* Legacy redirects */}
            <Route path="/noticias" element={<Navigate to={routes.insights} replace />} />

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* ─── Global Footer ───────────────────────────────────────────── */}
      <Footer />
    </RequestProvider>
  );
}
