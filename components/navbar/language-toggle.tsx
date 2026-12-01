"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/context/language-context";

interface LanguageToggleProps {
  className?: string;
  isMobile?: boolean;
}

export const LanguageToggle: FC<LanguageToggleProps> = ({
  className = "",
  isMobile = false,
}) => {
  const { lang, setLang, isAr } = useLanguage();

  return (
    <div
      dir="ltr"
      className={`relative inline-flex items-center rounded-full border border-white/20 bg-[#070a18]/85 p-1 backdrop-blur-2xl shadow-[0_4px_20px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-white/35 group select-none ${className}`}
      role="group"
      aria-label="Language selection"
    >
      {/* Precision Vector Globe Icon */}
      <span className="hidden min-[380px]:flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-mint shadow-inner mr-1">
        <svg
          className="h-3.5 w-3.5 opacity-90 transition-transform duration-700 group-hover:rotate-45"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      </span>

      {/* English Option */}
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`relative px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 cursor-pointer ${
          !isAr
            ? "text-white"
            : "text-neutral-400 hover:text-white"
        }`}
      >
        {!isAr && (
          <motion.span
            layoutId="activeLangIndicator"
            className="absolute inset-0 rounded-full bg-white/20 border border-white/30 backdrop-blur-md shadow-[0_0_12px_rgba(255,255,255,0.25)]"
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
          />
        )}
        <span className="relative z-10 tracking-wider flex items-center gap-1.5">
          {!isAr && (
            <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_6px_rgba(87,219,150,0.9)]" />
          )}
          EN
        </span>
      </button>

      {/* Arabic Option */}
      <button
        type="button"
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        className={`relative px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 cursor-pointer ${
          isAr
            ? "text-white"
            : "text-neutral-400 hover:text-white"
        }`}
      >
        {isAr && (
          <motion.span
            layoutId="activeLangIndicator"
            className="absolute inset-0 rounded-full bg-white/20 border border-white/30 backdrop-blur-md shadow-[0_0_12px_rgba(255,255,255,0.25)]"
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-1.5">
          {isAr && (
            <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_6px_rgba(87,219,150,0.9)]" />
          )}
          عربي
        </span>
      </button>
    </div>
  );
};
