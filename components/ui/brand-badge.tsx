"use client";

import { useState, useRef, useEffect, type FC } from "react";
import { motion, AnimatePresence } from "motion/react";
import { goToAnchor } from "@/helpers/scroll-helpers";
import { useLanguage } from "@/context/language-context";

export const BrandBadge: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { t, arrow } = useLanguage();

  // Show only after scrolling past top of Hero so it never overlaps Hero CTA buttons
  useEffect(() => {
    const onScroll = () => {
      const visible = window.scrollY > 320;
      setIsVisible(visible);
      if (!visible) setIsOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isVisible) return null;

  return (
    <div ref={containerRef} className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-14 left-0 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/20 bg-[#080b18]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl text-start"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white font-extrabold text-xs shadow-inner">
                  S
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight">
                    {t.ui.brandBadge.title}
                  </h4>
                  <p className="text-[11px] text-neutral-400">{t.ui.brandBadge.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-6 w-6 items-center justify-center rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors text-xs cursor-pointer"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Status */}
            <div className="my-3 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
                <span className="relative rounded-full bg-mint h-2 w-2" />
              </span>
              <span className="text-neutral-200 font-medium truncate">
                {t.ui.brandBadge.status}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  goToAnchor("#contact");
                }}
                className="btn-primary flex-1 py-1.5 text-xs text-center justify-center cursor-pointer"
              >
                <span>{t.ui.brandBadge.hireMe}</span>
                <span aria-hidden>{arrow}</span>
              </button>
              <a
                href="/Saleh_Arif_Resume.pdf"
                download="Saleh_Arif_Resume.pdf"
                className="btn-ghost py-1.5 px-3 text-xs text-center cursor-pointer"
              >
                {t.ui.brandBadge.cv}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Brand Badge ("S") */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Saleh Arif · Available for hire (Click to view profile)"
        aria-label="Toggle developer status"
        className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-[#080b18]/90 text-white shadow-[0_10px_25px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 hover:border-white/40 hover:scale-105 active:scale-95 cursor-pointer group"
      >
        {/* Soft Ambient Glow */}
        <span className="pointer-events-none absolute -inset-1 rounded-full bg-white/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Letter "S" Monogram */}
        <span className="font-extrabold text-sm sm:text-base text-white tracking-wide drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
          S
        </span>

        {/* Live Mint Active Status Indicator Dot */}
        <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint" />
        </span>
      </button>
    </div>
  );
};
