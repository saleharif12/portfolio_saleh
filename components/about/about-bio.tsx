"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { Gauge, Zap, Sparkles } from "lucide-react";
import { fadeInUp } from "@/animations/scroll-animations";
import { HERO_NAME } from "@/constants/hero-constants";
import { useLanguage } from "@/context/language-context";

export const AboutBio: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t, arrow, isAr } = useLanguage();

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.7 }}
      className="glass gradient-border p-5 sm:p-8 md:p-10 lg:col-span-7"
    >
      <p className="mb-3 text-xs sm:text-sm uppercase tracking-[0.25em] text-neutral-400">
        {t.about.whoIAm}
      </p>
      <h3 className="mb-4 text-xl sm:text-2xl font-bold md:text-3xl">
        {HERO_NAME} · {t.about.location}
      </h3>
      <p className="text-sm sm:text-base leading-relaxed text-neutral-300 md:text-lg">
        {t.about.bioP1}
      </p>
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-400">
        {t.about.bioP2}
      </p>

      {/* Engineering Standards & Performance Badges */}
      <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-2.5">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs text-neutral-300 backdrop-blur-md">
          <Gauge className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
          <span className="font-semibold text-white">100/100</span>
          <span className="text-neutral-400">{isAr ? "أداء قياسي (Lighthouse)" : "Lighthouse Performance"}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs text-neutral-300 backdrop-blur-md">
          <Zap className="h-3.5 w-3.5 text-cyan-400 fill-cyan-400/20 shrink-0" />
          <span className="font-medium text-white">{isAr ? "معمارية برمجية نظيفة (Clean Architecture)" : "Clean Architecture & SOLID"}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs text-neutral-300 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-mint shrink-0" />
          <span className="font-medium text-white">{isAr ? "سلاسة عرض 60/120 FPS" : "60/120 FPS Fluid"}</span>
        </div>
      </div>

      <div className="mt-7 sm:mt-8 flex flex-wrap gap-2.5 sm:gap-3">
        <a href="#contact" className="btn-primary w-full sm:w-auto justify-center">
          <span>{t.about.startProject}</span>
          <span aria-hidden>{arrow}</span>
        </a>
        <a href="#work" className="btn-ghost flex-1 sm:flex-initial justify-center">
          <span>{t.about.seePastWork}</span>
        </a>
        <a
          href="/Saleh_Arif_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost flex-1 sm:flex-initial inline-flex items-center justify-center gap-2"
        >
          <svg
            className="h-4 w-4 opacity-80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span>{t.about.downloadCv}</span>
        </a>
      </div>
    </motion.div>
  );
};
