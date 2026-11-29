"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { twMerge } from "tailwind-merge";
import { Marquee } from "@/components/portfolio/marquee";
import { REVIEWS } from "@/constants/portfolio-constants";
import { type Review } from "@/types/portfolio-types";
import { useLanguage } from "@/context/language-context";

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const ReviewCard: FC<Review & { isAr?: boolean }> = ({ name, role, body, accent, isAr }) => (
  <figure
    dir={isAr ? "rtl" : "ltr"}
    className={twMerge(
      "relative h-full w-[280px] sm:w-80 shrink-0 cursor-default overflow-hidden rounded-2xl border border-white/10 bg-[#090d1c]/80 backdrop-blur-xl p-5 sm:p-6 transition-all hover:border-white/25 hover:bg-white/[0.04] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)]",
      isAr ? "text-right" : "text-left"
    )}
  >
    <div className="flex flex-row items-center gap-3">
      <div
        className={twMerge(
          "flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-bold text-white shadow-lg",
          accent
        )}
        aria-hidden
      >
        {initials(name)}
      </div>
      <div className="flex flex-col min-w-0">
        <figcaption className="text-sm font-semibold text-white truncate">
          {name}
        </figcaption>
        <p className="text-xs font-medium text-white/50 truncate">{role}</p>
      </div>
    </div>
    <div
      className="mt-3 sm:mt-4 flex gap-1 text-amber-400 text-xs"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden>
          ★
        </span>
      ))}
    </div>
    <blockquote className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-4">
      &ldquo;{body}&rdquo;
    </blockquote>
  </figure>
);

export const Testimonial: FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t, isAr } = useLanguage();

  const reviewsList = t.testimonials.items.map((item, idx) => ({
    ...item,
    accent: REVIEWS[idx]?.accent || "from-mint to-aqua",
  }));
  const firstRow = reviewsList.slice(0, Math.ceil(reviewsList.length / 2));
  const secondRow = reviewsList.slice(Math.ceil(reviewsList.length / 2));

  return (
    <section
      ref={ref}
      id="testimonials"
      className="relative section-spacing overflow-hidden py-10"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-72 w-[60%] rounded-full bg-white/[0.02] blur-[140px]" />
      </div>

      {/* Header strictly centered in both Arabic and English */}
      <div className="c-space flex flex-col items-center text-center max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-eyebrow text-center"
        >
          {t.testimonials.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white text-center"
        >
          {t.testimonials.heading}{" "}
          <span className="text-gradient">{t.testimonials.headingAccent}</span>
        </motion.h2>
      </div>

      {/* Seamless edge-to-edge balanced Marquee showcase */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative flex flex-col items-center justify-center w-full mt-10 md:mt-14 overflow-hidden gap-4 sm:gap-5"
      >
        <Marquee pauseOnHover repeat={4} className="[--duration:36s] [--gap:0.75rem] sm:[--gap:1rem]">
          {firstRow.map((review) => (
            <ReviewCard key={review.name} {...review} isAr={isAr} />
          ))}
        </Marquee>
        <Marquee
          reverse
          pauseOnHover
          repeat={4}
          className="[--duration:42s] [--gap:0.75rem] sm:[--gap:1rem]"
        >
          {secondRow.map((review) => (
            <ReviewCard key={review.name} {...review} isAr={isAr} />
          ))}
        </Marquee>
        <div className="absolute inset-y-0 left-0 w-12 sm:w-28 md:w-44 pointer-events-none bg-gradient-to-r from-primary to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-12 sm:w-28 md:w-44 pointer-events-none bg-gradient-to-l from-primary to-transparent z-10" />
      </motion.div>
    </section>
  );
};
