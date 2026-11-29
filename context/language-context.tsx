"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  type FC,
} from "react";
import { TRANSLATIONS, type Language } from "@/constants/translations";

interface LanguageContextType {
  lang: Language;
  isAr: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: typeof TRANSLATIONS["en"];
  arrow: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const STORAGE_KEY = "portfolio_language";

export const LanguageProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read saved language preference or browser preference
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved === "ar" || saved === "en") {
      setLangState(saved);
      document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = saved;
    } else {
      // Default to English, but check if user browser is Arabic
      const browserLang = navigator.language.startsWith("ar") ? "ar" : "en";
      if (browserLang === "ar") {
        setLangState("ar");
        document.documentElement.dir = "rtl";
        document.documentElement.lang = "ar";
      }
    }
    setMounted(true);
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem(STORAGE_KEY, newLang);
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLang;
  };

  const toggleLang = () => {
    const nextLang: Language = lang === "en" ? "ar" : "en";
    setLang(nextLang);
  };

  const isAr = lang === "ar";
  const t = TRANSLATIONS[lang] as typeof TRANSLATIONS["en"];
  const arrow = isAr ? "←" : "→";

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isAr,
        setLang,
        toggleLang,
        t,
        arrow,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
