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

const SESSION_KEY = "portfolio_session_lang";

export const LanguageProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  // Always initialize strictly with English ("en")
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    // Purge any persistent local storage from older versions
    try {
      localStorage.removeItem("portfolio_language");
      localStorage.removeItem("portfolio_lang");
      localStorage.removeItem("portfolio_user_lang_v3");
    } catch {}

    // Check if user explicitly switched language during THIS current active browser session
    try {
      const sessionSaved = sessionStorage.getItem(SESSION_KEY) as Language | null;
      if (sessionSaved === "ar") {
        setLangState("ar");
        document.documentElement.dir = "rtl";
        document.documentElement.lang = "ar";
        return;
      }
    } catch {}

    // Guarantee English default for all initial loads
    setLangState("en");
    document.documentElement.dir = "ltr";
    document.documentElement.lang = "en";
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      sessionStorage.setItem(SESSION_KEY, newLang);
    } catch {}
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
