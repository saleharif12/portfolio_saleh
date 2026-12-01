"use client";

import { type FC } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { type ProjectDetailsProps } from "@/types/portfolio-types";
import { useLanguage } from "@/context/language-context";

export const ProjectDetails: FC<ProjectDetailsProps> = ({
  title,
  category,
  description,
  subDescription,
  tags,
  href,
  image,
  type = "web",
  closeModal,
}) => {
  const { isAr, t } = useLanguage();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-y-auto p-4 sm:p-6 backdrop-blur-xl bg-black/75 animate-fadeIn"
      onClick={closeModal}
    >
      <motion.div
        dir={isAr ? "rtl" : "ltr"}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl my-auto overflow-hidden rounded-3xl border border-white/15 bg-[#070a16]/95 backdrop-blur-2xl shadow-[0_25px_70px_rgba(0,0,0,0.9)] max-h-[90vh] flex flex-col"
        initial={{ opacity: 0, scale: 0.94, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 25 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeModal}
          aria-label={isAr ? "إغلاق النافذة" : "Close modal"}
          className={`absolute z-30 p-2.5 rounded-full top-4 ${
            isAr ? "left-4" : "right-4"
          } bg-black/60 border border-white/15 text-white/70 hover:text-white hover:bg-white/20 transition-all cursor-pointer backdrop-blur-md shadow-lg active:scale-95`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto scrollbar-thin">
          {/* Top Device Showcase Banner */}
          <div className="relative p-4 sm:p-8 bg-gradient-to-b from-white/[0.06] via-transparent to-transparent border-b border-white/10 flex items-center justify-center overflow-hidden">
            {/* Ambient Background Aura */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(51,194,204,0.18),transparent_70%)]" />

            {type === "mobile" ? (
              /* Smartphone (iPhone) Mockup in Modal */
              <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[240px] rounded-[2.5rem] border-[5px] border-neutral-700/80 bg-neutral-950 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
                {/* Dynamic Island Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 h-4 w-20 rounded-full bg-black z-20 flex items-center justify-between px-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-900/60" />
                </div>
                <div className="relative aspect-[9/16] overflow-hidden rounded-[2.1rem] bg-black">
                  {image ? (
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-white/30 text-4xl font-bold">
                      {title.slice(0, 1)}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* macOS Browser Window Mockup in Modal */
              <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-midnight/90 shadow-[0_15px_45px_rgba(0,0,0,0.8)] overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="rounded-md border border-white/10 bg-white/[0.05] px-3 py-0.5 text-[11px] text-neutral-300 font-mono truncate max-w-[220px]">
                    {href ? href.replace(/^https?:\/\//, "") : title}
                  </div>
                  <div className="w-6" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                  {image ? (
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-white/30 text-5xl font-bold">
                      {title.slice(0, 1)}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Modal Body Info */}
          <div className="p-5 sm:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_8px_rgba(87,219,150,0.8)]" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                {category}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              {title}
            </h3>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6">
              {description}
            </p>

            {/* Highlights List */}
            {subDescription && subDescription.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-semibold mb-3">
                  {t.projects.keyHighlights}
                </h4>
                <ul className="space-y-2.5">
                  {subDescription.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_6px_rgba(87,219,150,0.8)] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags & Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                    {tag.name}
                  </span>
                ))}
              </div>

              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2.5 !px-5 !text-xs sm:!text-sm inline-flex items-center gap-2"
                >
                  <span>{t.projects.visitLive}</span>
                  <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
