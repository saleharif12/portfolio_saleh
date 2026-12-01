"use client";

import { useState, type FC } from "react";
import { HireMeButton } from "@/components/navbar/hire-me-button";
import { MobileMenu } from "@/components/navbar/mobile-menu";
import { NavBrand } from "@/components/navbar/nav-brand";
import { NavLink } from "@/components/navbar/nav-link";
import { LanguageToggle } from "@/components/navbar/language-toggle";
import {
  NAV_ITEMS,
  NAV_SCROLLED_AT,
} from "@/constants/navigation-constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { useLanguage } from "@/context/language-context";

export const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled(NAV_SCROLLED_AT);
  const active = useActiveSection();
  const { t } = useLanguage();

  const getNavLabel = (href: string, fallback: string) => {
    switch (href) {
      case "#home":
        return t.nav.home;
      case "#about":
        return t.nav.about;
      case "#services":
        return t.nav.services;
      case "#work":
        return t.nav.work;
      case "#contact":
        return t.nav.contact;
      default:
        return fallback;
    }
  };

  return (
    <header
      className={`reveal-down fixed inset-x-0 top-0 z-30 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-primary/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="c-space">
        <div className="flex items-center justify-between gap-3 py-3 min-h-[64px]">
          {/* Brand Left */}
          <div className="flex items-center shrink-0 z-20">
            <NavBrand />
          </div>

          {/* Centered Navigation Floating Island - Flex-centered so it never overlaps siblings */}
          <nav className="hidden lg:flex items-center justify-center min-w-0 z-20 pointer-events-auto">
            <ul className="flex items-center gap-0.5 xl:gap-1 rounded-full border border-white/15 bg-[#060814]/80 p-1 xl:p-1.5 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={getNavLabel(item.href, item.label)}
                  active={active === item.href}
                />
              ))}
            </ul>
          </nav>

          {/* Desktop Right Controls: Language Switcher, Resume & Collaborate */}
          <div className="hidden items-center gap-2 xl:gap-2.5 lg:flex shrink-0 z-20">
            <LanguageToggle />
            <a
              href="/Saleh_Arif_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden 2xl:inline-flex text-xs uppercase tracking-widest text-neutral-300 hover:text-white transition-colors px-3.5 py-1.5 rounded-full border border-white/10 hover:border-white/25 hover:bg-white/[0.04] whitespace-nowrap"
            >
              {t.nav.resume}
            </a>
            <HireMeButton label={t.nav.hireMe} />
          </div>

          {/* Mobile & Tablet Controls (< lg): Language Toggle + Tablet CTA + Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 lg:hidden shrink-0 z-20">
            <LanguageToggle />
            <div className="hidden sm:block">
              <HireMeButton label={t.nav.hireMe} />
            </div>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="flex cursor-pointer text-neutral-300 hover:text-white p-1.5 rounded-xl border border-white/10 bg-white/[0.04]"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <img
                src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
                className="h-5 w-5 sm:h-6 sm:w-6"
                alt=""
              />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu
        open={isOpen}
        active={active}
        onClose={() => setIsOpen(false)}
      />
    </header>
  );
};
