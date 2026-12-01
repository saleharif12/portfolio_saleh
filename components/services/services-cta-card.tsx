"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import { useLanguage } from "@/context/language-context";

export const ServicesCtaCard: FC = () => {
  const { t, arrow } = useLanguage();

  return (
    <motion.div
      {...revealProps()}
      className="glass gradient-border relative z-10 mt-10 md:mt-16 flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center md:p-10"
    >
      <div>
        <p className="text-eyebrow mb-2">{t.services.badge}</p>
        <h3 className="text-xl sm:text-2xl font-bold md:text-3xl">
          {t.services.ctaTitle}
        </h3>
        <p className="mt-2 max-w-xl text-sm sm:text-base text-neutral-400">
          {t.services.ctaText}
        </p>
      </div>
      <a href="#contact" className="btn-primary w-full md:w-auto shrink-0 justify-center">
        <span>{t.services.ctaButton}</span>
        <span aria-hidden>{arrow}</span>
      </a>
    </motion.div>
  );
};
