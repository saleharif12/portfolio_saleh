"use client";

import { useState, useCallback, useEffect, type FC, type ReactNode } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Globe, Smartphone, Zap } from "lucide-react";
import { MY_PROJECTS } from "@/constants/projects-constants";
import { formatCounter, padIndex } from "@/helpers/format-helpers";
import { type ProjectListProps } from "@/types/project-types";
import { useLanguage } from "@/context/language-context";

const AUTOPLAY_INTERVAL = 4500; // 4.5 seconds per slide

type ProjectCategory = "all" | "web" | "mobile" | "fullstack";

export const InteractiveShowcase: FC<ProjectListProps> = ({ onOpen }) => {
  const { t, isAr } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const categories: { id: ProjectCategory; label: string; icon: ReactNode }[] = [
    { id: "all", label: t.projects.filterAll, icon: <Sparkles className="h-3.5 w-3.5" /> },
    { id: "web", label: t.projects.filterWeb, icon: <Globe className="h-3.5 w-3.5" /> },
    { id: "mobile", label: t.projects.filterMobile, icon: <Smartphone className="h-3.5 w-3.5" /> },
    { id: "fullstack", label: t.projects.filterFullStack, icon: <Zap className="h-3.5 w-3.5" /> },
  ];

  const currentList = selectedCategory === "all"
    ? MY_PROJECTS
    : MY_PROJECTS.filter((p) => p.type === selectedCategory);

  const total = currentList.length;
  const project = currentList[activeIndex] || currentList[0];
  const originalIndex = MY_PROJECTS.findIndex((p) => p.id === project.id);
  const translatedProject = t.projects.items[originalIndex] || project;
  const projectTitle = translatedProject.title || project.title;
  const projectDesc = translatedProject.description || project.description;
  const projectCategory = translatedProject.category || project.category;

  const handleCategoryChange = (category: ProjectCategory) => {
    if (category === selectedCategory) return;
    setSelectedCategory(category);
    setActiveIndex(0);
    setDirection(1);
  };

  const handleSelect = useCallback(
    (index: number) => {
      if (index === activeIndex) return;
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(index);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay Effect: advances automatically when not hovered
  useEffect(() => {
    if (!isAutoPlay || isHovered || total <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [isAutoPlay, isHovered, total, activeIndex]);

  return (
    <div className="c-space mt-10 md:mt-12">
      {/* Category Filter Tabs Bar */}
      <div className="mb-6 sm:mb-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-2.5 p-1.5 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl max-w-2xl mx-auto shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = cat.id === "all"
            ? MY_PROJECTS.length
            : MY_PROJECTS.filter((p) => p.type === cat.id).length;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`relative px-3 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                isSelected
                  ? "text-neutral-900 shadow-lg"
                  : "text-neutral-400 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white to-neutral-200"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected
                      ? "bg-neutral-900/15 text-neutral-900"
                      : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Top Navigation & Controls Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6 sm:mb-8 pb-4 border-b border-white/[0.08]">
        {/* Project Selector Pills */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2 w-full lg:w-auto">
          {currentList.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            const itemOrigIdx = MY_PROJECTS.findIndex((p) => p.id === item.id);
            const transItem = t.projects.items[itemOrigIdx] || item;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`relative px-3 sm:px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium transition-all duration-300 w-full sm:w-auto justify-center sm:justify-start cursor-pointer flex items-center ${
                  isCurrent
                    ? "text-neutral-900 font-semibold"
                    : "text-neutral-400 hover:text-white hover:bg-white/[0.05] border border-white/10 sm:border-transparent"
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="activeProjectPill"
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_12px_rgba(255,255,255,0.25)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5 truncate">
                  <span className="font-mono text-[10px] opacity-70">
                    {padIndex(idx + 1)}
                  </span>
                  <span className="truncate">{transItem.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Arrow Controls, Play/Pause & Counter */}
        <div className="flex items-center justify-between lg:justify-end gap-3 flex-shrink-0 w-full lg:w-auto pt-1 lg:pt-0">
          <span className="font-mono text-xs text-neutral-400 tracking-wider">
            <span className="text-white font-bold">{padIndex(activeIndex + 1)}</span> / {padIndex(total)}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              title={isAutoPlay ? t.projects.pauseAutoplay : t.projects.startAutoplay}
              aria-label={isAutoPlay ? "Pause autoplay" : "Start autoplay"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:bg-white hover:text-neutral-900 active:scale-95 cursor-pointer text-xs"
            >
              {isAutoPlay && !isHovered ? "⏸" : "▶"}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              title={t.projects.prevProject}
              aria-label="Previous project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:bg-white hover:text-neutral-900 active:scale-95 cursor-pointer"
            >
              {isAr ? "→" : "←"}
            </button>
            <button
              type="button"
              onClick={handleNext}
              title={t.projects.nextProject}
              aria-label="Next project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all hover:bg-white hover:text-neutral-900 active:scale-95 cursor-pointer"
            >
              {isAr ? "←" : "→"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Animated Project Stage (pauses on hover) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl p-4 sm:p-6 md:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group"
      >
        {/* Subtle Ambient Light Glow */}
        <div
          className={`pointer-events-none absolute -inset-20 opacity-20 blur-[130px] bg-gradient-to-br ${project.accent} transition-colors duration-700`}
        />

        {/* Luminous Rotating Border Beam */}
        <div className="pointer-events-none absolute -inset-[1px] rounded-3xl overflow-hidden [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-[1px] opacity-70 group-hover:opacity-100 transition-opacity">
          <div className="absolute -inset-[100%] animate-[spin_12s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_310deg,rgba(255,255,255,0.7)_340deg,transparent_360deg)]" />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={project.id}
            custom={direction}
            initial={{
              opacity: 0,
              x: direction * 45,
              scale: 0.98,
              filter: "blur(4px)",
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              x: direction * -45,
              scale: 0.98,
              filter: "blur(4px)",
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center"
          >
            {/* Project Details (Left Column) */}
            <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Status Indicator & Category */}
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
                    <span className="relative rounded-full bg-mint h-2 w-2" />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-400">
                    {formatCounter(activeIndex, total)} · {projectCategory}
                  </p>
                </div>

                {/* Title */}
                <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl leading-[1.15]">
                  {projectTitle}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm md:text-base leading-relaxed text-neutral-300">
                  {projectDesc}
                </p>

                {/* Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 sm:flex-initial justify-center"
                >
                  <span>{t.projects.visitLive}</span>
                  <span aria-hidden>↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  className="btn-ghost flex-1 sm:flex-initial justify-center"
                >
                  <span>{isAr ? "دراسة الحالة" : "Case Study"}</span>
                </button>
              </div>
            </div>

            {/* Device Mockup Preview (Right Column: Mobile or Browser Frame) */}
            <div className="order-1 lg:order-2 lg:col-span-7 flex items-center justify-center">
              {project.type === "mobile" ? (
                /* Sleek Smartphone (iPhone) Device Mockup */
                <div className="relative mx-auto w-full max-w-[230px] sm:max-w-[280px] lg:max-w-[300px] rounded-[2.5rem] sm:rounded-[3rem] border-[5px] sm:border-[6px] border-neutral-700/80 bg-neutral-950 p-1.5 sm:p-2 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-300 group-hover:border-neutral-500/80 group-hover:scale-[1.02]">
                  {/* Dynamic Island Notch */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-black z-30 flex items-center justify-between px-2.5 shadow-md">
                    <span className="h-2 w-2 rounded-full bg-neutral-900 border border-neutral-800" />
                    <span className="h-2 w-2 rounded-full bg-neutral-900/60" />
                  </div>

                  {/* Inner Screen */}
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[2.5rem] bg-black">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} mobile screenshot`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 30vw, 80vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-white/20 font-black text-6xl">
                        {padIndex(activeIndex + 1)}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Sleek macOS Browser Glass Window Mockup */
                <div className="group/browser relative w-full overflow-hidden rounded-2xl border border-white/15 bg-midnight shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 hover:border-white/30">
                  {/* Browser Top Chrome */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3 sm:px-4 py-2.5 sm:py-3">
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#ff5f56]/90" />
                      <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#ffbd2e]/90" />
                      <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#27c93f]/90" />
                    </div>

                    {/* URL Bar */}
                    <div className="flex items-center gap-1.5 sm:gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs text-neutral-400 max-w-[180px] sm:max-w-[280px] min-w-0 flex-1 truncate justify-center">
                      <svg
                        className="h-3 w-3 text-mint flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                      <span className="truncate">
                        {project.href.replace(/^https?:\/\//, "")}
                      </span>
                    </div>

                    {/* External Link Shortcut */}
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 hover:text-white transition-colors"
                      aria-label="Open in new window"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  </div>

                  {/* Viewport Screen */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-white/[0.04] to-transparent">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_60%)]" />
                        <span className="text-8xl md:text-9xl font-black text-white/[0.08] select-none tracking-tighter">
                          {padIndex(activeIndex + 1)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic Timing Progress Bar */}
        <div className="relative mt-8 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            key={`${activeIndex}-${isHovered}-${isAutoPlay}-${selectedCategory}`}
            initial={{ width: "0%" }}
            animate={
              isAutoPlay && !isHovered ? { width: "100%" } : { width: "0%" }
            }
            transition={{
              duration: AUTOPLAY_INTERVAL / 1000,
              ease: "linear",
            }}
            className="h-full rounded-full bg-white/70 shadow-[0_0_8px_rgba(255,255,255,0.7)]"
          />
        </div>
      </div>

      {/* Mini Thumbnails Selector Strip */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {currentList.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          const itemOrigIdx = MY_PROJECTS.findIndex((p) => p.id === item.id);
          const transItem = t.projects.items[itemOrigIdx] || item;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`flex flex-col text-start p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isCurrent
                  ? "border-white/30 bg-white/[0.08] shadow-[0_4px_20px_rgba(255,255,255,0.1)] -translate-y-0.5"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
            >
              <span className="font-mono text-[10px] text-neutral-400">
                {padIndex(idx + 1)}
              </span>
              <span className="text-xs font-semibold text-white truncate mt-1">
                {transItem.title}
              </span>
              <span className="text-[10px] text-neutral-400 truncate mt-0.5">
                {transItem.category.split("·")[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
