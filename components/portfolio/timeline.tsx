"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { type Experience, type TimelineProps } from "@/types/portfolio-types";
import { useLanguage } from "@/context/language-context";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const ExperienceCard: FC<{ item: Experience; index: number; total: number }> = ({
  item,
  index,
}) => {
  const { t, isAr } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-60px" });
  const isPresent =
    item.date.toLowerCase().includes("present") ||
    item.date.includes("الآن");

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 35 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative pl-7 md:pl-12 rtl:pr-7 md:rtl:pr-12 rtl:pl-0 group"
    >
      {/* Luminous Node on Timeline Spine */}
      <div className="absolute -left-[8px] md:-left-[9px] rtl:-right-[8px] md:rtl:-right-[9px] rtl:left-auto top-6 z-20 flex items-center justify-center">
        {isPresent ? (
          <span className="relative flex h-4 w-4">
            <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-mint shadow-[0_0_12px_rgba(87,219,150,0.9)]" />
          </span>
        ) : (
          <span className="h-4 w-4 rounded-full border-2 border-white/40 bg-midnight transition-all group-hover:border-white group-hover:scale-110 duration-300" />
        )}
      </div>

      {/* Main Glass Experience Card with 3D Tilt & Spotlight */}
      <SpotlightCard className="rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl transition-all duration-300 hover:border-white/25 hover:bg-white/[0.04] hover:shadow-[0_20px_45px_-15px_rgba(0,0,0,0.7)]">
        <div className="relative p-5 sm:p-6 md:p-8">
          {/* Corner Ambient Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-white/[0.02] blur-3xl transition-all duration-500 group-hover:bg-white/[0.06] group-hover:scale-125" />

          {/* Header Row: Title & Date Pill */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white md:text-3xl">
                  {item.title}
                </h3>
                {isPresent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-0.5 text-[10px] font-semibold text-mint uppercase tracking-wider">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                    {t.experience.activeBadge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm md:text-base font-medium text-neutral-400">
                {item.job}
              </p>
            </div>

            <div className="self-start sm:self-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono text-neutral-300">
                <svg
                  className="h-3.5 w-3.5 opacity-70"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <rect
                    width="18"
                    height="18"
                    x="3"
                    y="4"
                    rx="2"
                    ry="2"
                    strokeWidth="2"
                  />
                  <line x1="16" x2="16" y1="2" y2="6" strokeWidth="2" />
                  <line x1="8" x2="8" y1="2" y2="6" strokeWidth="2" />
                  <line x1="3" x2="21" y1="10" y2="10" strokeWidth="2" />
                </svg>
                <span>{item.date}</span>
              </span>
            </div>
          </div>

          {/* Content Responsibilities & Highlights (2-Column Micro-Cards Grid) */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            {item.contents.map((content, contentIndex) => (
              <div
                key={contentIndex}
                className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs md:text-sm text-neutral-300 transition-colors group-hover:border-white/10 group-hover:bg-white/[0.03]"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-white">
                  ✓
                </span>
                <span className="leading-relaxed">{content}</span>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

export const Timeline: FC<TimelineProps> = ({ data }) => {
  const { t, isAr } = useLanguage();
  const timelineData = (t.experience.items as unknown as Experience[]) || data;

  return (
    <section
      id="experience"
      className="c-space section-spacing relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-white/[0.02] blur-[140px]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="text-eyebrow"
      >
        {t.experience.eyebrow} · 0{timelineData.length} {isAr ? "محطات مهنية" : "Roles"}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-heading mt-3 max-w-3xl"
      >
        {t.experience.heading}{" "}
        <span className="text-gradient">{t.experience.headingAccent}</span>
      </motion.h2>

      <div className="relative mt-12 md:mt-16 ml-2 md:ml-4 rtl:mr-2 md:rtl:mr-4 rtl:ml-0">
        {/* Continuous Luminous Vertical Spine */}
        <div className="absolute left-0 rtl:right-0 rtl:left-auto top-3 bottom-6 w-px bg-gradient-to-b from-mint via-white/20 to-transparent" />

        {/* Milestone Cards */}
        <div className="space-y-8 md:space-y-12">
          {timelineData.map((item, index) => (
            <ExperienceCard
              key={item.title + item.date}
              item={item}
              index={index}
              total={timelineData.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
