"use client";

import { type FC } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS } from "@/constants/navigation-constants";
import { HireMeButton } from "./hire-me-button";
import { NavLink } from "./nav-link";
import { useLanguage } from "@/context/language-context";

interface MobileMenuProps {
  open: boolean;
  active: string;
  onClose: () => void;
}

export const MobileMenu: FC<MobileMenuProps> = ({ open, active, onClose }) => {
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
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="block overflow-hidden border-t border-white/10 bg-primary/95 text-center backdrop-blur-xl lg:hidden max-h-[calc(100svh-4.5rem)] overflow-y-auto"
        >
          <nav className="py-5 max-w-md mx-auto">
            <ul className="nav-ul sm:flex-col sm:gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={getNavLabel(item.href, item.label)}
                  active={active === item.href}
                  onClick={onClose}
                  layoutId="mobile-nav-pill"
                />
              ))}
            </ul>
            <div className="mt-5 px-6 flex flex-col gap-3">
              <a
                href="/Saleh_Arif_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full text-xs uppercase tracking-widest text-neutral-300 hover:text-white transition-colors py-2.5 rounded-full border border-white/15 bg-white/[0.04] text-center"
              >
                {t.nav.resume}
              </a>
              <div className="sm:hidden">
                <HireMeButton full onClick={onClose} label={t.nav.hireMe} />
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
