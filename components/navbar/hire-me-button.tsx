"use client";

import { type FC, type MouseEvent } from "react";
import { goToAnchor } from "@/helpers/scroll-helpers";
import { type HireMeButtonProps } from "@/types/navigation-types";
import { ArrowIcon } from "./arrow-icon";
import { useLanguage } from "@/context/language-context";

export const HireMeButton: FC<HireMeButtonProps> = ({ onClick, full, label }) => {
  const { t, isAr } = useLanguage();
  const displayLabel = label || t.nav.hireMe;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goToAnchor("#contact");
    onClick?.();
  };

  return (
    <a
      href="#contact"
      onClick={handleClick}
      className={`group relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-1.5 px-3 sm:ps-4 sm:pe-1.5 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 whitespace-nowrap ${full ? "w-full justify-between" : ""
        }`}
    >
      <span>{displayLabel}</span>
      <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary transition-transform duration-300 ${isAr ? "group-hover:-translate-x-0.5 rotate-180" : "group-hover:translate-x-0.5"}`}>
        <ArrowIcon />
      </span>
    </a>
  );
};
