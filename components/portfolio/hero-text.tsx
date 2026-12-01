"use client";

import { type CSSProperties, type FC } from "react";
import { FlipWords } from "@/components/portfolio/flip-words";
import { useLanguage } from "@/context/language-context";

const delay = (seconds: number): CSSProperties => ({
  animationDelay: `calc(var(--intro-delay) + ${seconds}s)`,
});

export const HeroText: FC = () => {
  const { t, arrow } = useLanguage();

  return (
    <div className="z-10 text-center lg:text-start w-full">
      <div className="flex-col items-center lg:items-start hidden md:flex">
        <div
          className="reveal inline-flex items-center gap-2 self-center lg:self-start rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-3.5 py-1.5 mb-4 lg:mb-5"
          style={delay(0.05)}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
            <span className="relative rounded-full bg-mint h-2 w-2" />
          </span>
          <span className="text-xs tracking-[0.2em] uppercase text-neutral-300">
            {t.hero.availableBadge}
          </span>
        </div>

        <h1
          className="reveal text-xl lg:text-2xl xl:text-3xl font-medium text-neutral-200"
          style={delay(0.12)}
        >
          {t.hero.greeting}{" "}
          <span className="font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.35)]">
            {t.hero.name}
          </span>
        </h1>

        <p
          className="reveal text-3xl md:text-4xl xl:text-5xl 2xl:text-6xl font-bold mt-1.5 text-gradient leading-[1.15]"
          style={delay(0.19)}
        >
          {t.hero.role} <br />
          {t.hero.crafting}
        </p>

        <div className="reveal max-w-full my-0.5" style={delay(0.26)}>
          <FlipWords
            words={[...t.hero.flipWords]}
            className="font-black text-white text-4xl md:text-5xl xl:text-6xl 2xl:text-8xl leading-tight"
          />
        </div>

        <p
          className="reveal text-xl md:text-2xl xl:text-3xl 2xl:text-4xl font-semibold text-neutral-300"
          style={delay(0.33)}
        >
          {t.hero.subheading}
        </p>

        <div className="reveal flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mt-6 lg:mt-7" style={delay(0.4)}>
          <a href="#contact" className="btn-primary">
            <span>{t.hero.hireMe}</span>
            <span aria-hidden>{arrow}</span>
          </a>
          <a href="#work" className="btn-ghost">
            <span>{t.hero.viewWork}</span>
          </a>
        </div>
      </div>

      {/* Mobile-optimized high-contrast frosted hero presentation */}
      <div className="flex flex-col md:hidden w-full">
        <div className="relative flex flex-col space-y-4 rounded-3xl border border-white/15 bg-[#060814]/80 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_25px_60px_rgba(0,0,0,0.8)] w-full">
          {/* Subtle cosmic inner rim highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.08] via-transparent to-transparent" />

          <div
            className="reveal inline-flex self-center items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1.5 shadow-sm max-w-full"
            style={delay(0.05)}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
              <span className="relative rounded-full bg-mint h-2 w-2" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-neutral-100 truncate">
              {t.hero.openForWork}
            </span>
          </div>

          <p
            className="reveal text-xl sm:text-2xl font-medium text-neutral-100 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
            style={delay(0.12)}
          >
            {t.hero.greeting}{" "}
            <span className="font-bold text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              {t.hero.name}
            </span>
          </p>

          <p
            className="reveal text-2xl sm:text-3xl font-extrabold text-white text-center leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            style={delay(0.19)}
          >
            {t.hero.role}
          </p>

          <div className="reveal flex justify-center py-0.5 max-w-full overflow-hidden" style={delay(0.26)}>
            <FlipWords
              words={[...t.hero.flipWords]}
              className="font-black text-white text-3xl min-[380px]:text-4xl sm:text-5xl text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
            />
          </div>

          <p
            className="reveal text-lg sm:text-2xl font-semibold text-neutral-200 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
            style={delay(0.33)}
          >
            {t.hero.subheading}
          </p>

          <div
            className="reveal flex flex-col sm:flex-row gap-3 mt-2 items-center justify-center w-full pt-2"
            style={delay(0.4)}
          >
            <a href="#contact" className="btn-primary w-full sm:w-auto justify-center text-center">
              <span>{t.hero.hireMe}</span>
              <span aria-hidden>{arrow}</span>
            </a>
            <a href="#work" className="btn-ghost w-full sm:w-auto justify-center text-center">
              <span>{t.hero.viewWork}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
