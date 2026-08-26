import React, { createContext, useState, useContext, useEffect } from "react";
import { TRANSLATIONS } from "../data/translations";
import {
  getLocalizedMetrics,
  getLocalizedServices,
  getLocalizedTransportCycle,
  getLocalizedAssets,
  getLocalizedProjects,
  getLocalizedNews,
} from "../data/translations";
import {
  MetricItem,
  ServiceItem,
  TransportStep,
  OperationalAsset,
  Certification,
  ProjectCase,
  NewsArticle,
} from "../types";

type Language = "pt" | "en" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  metricsData: MetricItem[];
  servicesData: ServiceItem[];
  transportCycleSteps: TransportStep[];
  operationalAssets: OperationalAsset[];
  certificationsData: Certification[];
  projectCases: ProjectCase[];
  newsArticles: NewsArticle[];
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
  const certificationsData: Certification[] = [];
  const localizedNews = getLocalizedNews
    ? getLocalizedNews(language)
    : [];
  const newsArticles = localizedNews ? localizedNews : [];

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
