import React, { createContext, useState, useContext, useEffect } from "react";
import { TRANSLATIONS } from "../data/translations";
import {
  getLocalizedMetrics,
  getLocalizedServices,
  getLocalizedTransportCycle,
  getLocalizedAssets,
  getLocalizedProjects,
  getLocalizedNews,
  getLocalizedCertifications,
  getLocalizedBusinessAreas,
  getLocalizedPartnerLogos,
  getLocalizedTeams,
  getLocalizedGallery,
  getLocalizedProducts,
  getLocalizedCareers,
  getLocalizedJobs,
  getLocalizedOrgData,
  getLocalizedWorldHubs,
  getLocalizedWorldRoutes,
} from "../data/translations";
import {
  MetricItem,
  ServiceItemLocalized,
  TransportStep,
  OperationalAsset,
  Certification,
  ProjectCase,
  NewsArticle,
} from "../types";
import { TeamDivision } from "../types/teams";
import { GalleryItem } from "../types/gallery";
import { BusinessArea } from "../types/business";
import { ProductItem } from "../types/products";
import { JobPosition } from "../types/careers";

type Language = "pt" | "en" | "fr";

type BusinessAreaLocalized = BusinessArea;

interface PartnerLogoLocalized {
  name: string;
  category: string;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  metricsData: MetricItem[];
  servicesData: ServiceItemLocalized[];
  transportCycleSteps: TransportStep[];
  operationalAssets: OperationalAsset[];
  certificationsData: Certification[];
  projectCases: ProjectCase[];
  newsArticles: NewsArticle[];
  businessAreasData: BusinessAreaLocalized[];
  partnerLogosData: PartnerLogoLocalized[];
  teamDivisionsData: TeamDivision[];
  galleryData: GalleryItem[];
  productsData: ProductItem[];
  careersData: JobPosition[];
  jobsData: JobPosition[];
  orgData: any;
  worldHubsData: any[];
  worldRoutesData: any[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("abs_language");
    if (saved === "en" || saved === "pt" || saved === "fr") {
      return saved as Language;
    }
    // Default to browser language if it is PT, EN, or FR, otherwise default to PT
    const browserLang = navigator.language.slice(0, 2);
    if (browserLang === "en" || browserLang === "fr") {
      return browserLang as Language;
    }
    return "pt";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("abs_language", lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS["pt"];
    return (
      (dict as any)[key] || (TRANSLATIONS["pt"] as any)[key] || String(key)
    );
  };

  const metricsData = getLocalizedMetrics(language);
  const servicesData = getLocalizedServices(language);
  const transportCycleSteps = getLocalizedTransportCycle(language);
  const operationalAssets = getLocalizedAssets(language);
  const projectCases = getLocalizedProjects(language);
  const certificationsData: Certification[] = getLocalizedCertifications
    ? getLocalizedCertifications(language)
    : [];
  const localizedNews = getLocalizedNews
    ? getLocalizedNews(language)
    : [];
  const newsArticles = localizedNews ? localizedNews : [];
  const businessAreasData = getLocalizedBusinessAreas(language);
  const partnerLogosData = getLocalizedPartnerLogos(language);
  const teamDivisionsData = getLocalizedTeams(language) as TeamDivision[];
  const galleryData = getLocalizedGallery(language);
  const productsData = getLocalizedProducts(language);
  const careersData = getLocalizedCareers(language);
  const jobsData = getLocalizedJobs(language);
  const orgData = getLocalizedOrgData(language);
  const worldHubsData = getLocalizedWorldHubs(language);
  const worldRoutesData = getLocalizedWorldRoutes(language);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        metricsData,
        servicesData,
        transportCycleSteps,
        operationalAssets,
        certificationsData,
        projectCases,
        newsArticles,
        businessAreasData,
        partnerLogosData,
        teamDivisionsData,
        galleryData,
        productsData,
        careersData,
        jobsData,
        orgData,
        worldHubsData,
        worldRoutesData,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
