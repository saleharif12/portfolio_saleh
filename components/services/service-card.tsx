"use client";

import { type FC, type ReactNode } from "react";
import { motion } from "motion/react";
import { padIndex } from "@/helpers/format-helpers";
import { type ServiceCardProps } from "@/types/services-types";
import { useLanguage } from "@/context/language-context";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const SERVICE_ICONS: Record<number, ReactNode> = {
  1: (
    // Web Applications
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  ),
  2: (
    // Mobile Apps
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  ),
  3: (
    // Admin Panels & CMS
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  ),
  4: (
    // APIs & Backends
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  ),
};

export const ServiceCard: FC<ServiceCardProps> = ({ service, index }) => {
  const { t, arrow, isAr } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="h-full"
    >
      <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl group hover:border-white/25 hover:bg-white/[0.04] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]">
        <article className="relative flex flex-col justify-between h-full p-5 sm:p-7 md:p-9">
          {/* Corner Ambient Glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.02] blur-3xl transition-all duration-500 group-hover:scale-125 group-hover:bg-white/[0.06]" />

          <div>
            {/* Top Header Row */}
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-white shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:border-white/30 group-hover:bg-white/10">
                {SERVICE_ICONS[service.id] ?? (
                  <img src={service.icon} alt="" className="h-6 w-6 opacity-80" />
                )}
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400 transition-colors group-hover:text-white border border-white/10 rounded-full px-3 py-1 bg-white/[0.02]">
                {padIndex(index + 1)}
              </span>
            </div>

            {/* Title & Description */}
            <h3 className="mt-5 sm:mt-6 text-xl sm:text-2xl font-bold tracking-tight text-white md:text-3xl">
              {service.title}
            </h3>
            <p className="mt-2.5 sm:mt-3 text-sm md:text-base leading-relaxed text-neutral-400">
              {service.description}
            </p>

            {/* What's Included */}
            <div className="mt-5 sm:mt-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-neutral-400 font-semibold mb-3">
                {isAr ? "ما تشمله الخدمة" : "What's included"}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.bullets.map((bullet) => (
                  <span
                    key={bullet}
                    className="inline-flex max-w-full items-start sm:items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-neutral-300 leading-snug transition-colors group-hover:border-white/15 group-hover:bg-white/[0.05]"
                  >
                    <span className="mt-1 sm:mt-0 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-mint shadow-[0_0_8px_rgba(87,219,150,0.8)]" />
                    <span>{bullet}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/[0.08]">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-sm font-semibold text-neutral-300 transition-colors group-hover:text-white"
            >
              <span>{t.services.startProject}</span>
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-white group-hover:text-neutral-900 ${isAr ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                {arrow}
              </span>
            </a>
          </div>
        </article>
      </SpotlightCard>
    </motion.div>
  );
};
