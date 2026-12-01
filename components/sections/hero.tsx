"use client";

import { type FC } from "react";
import { HeroText } from "@/components/portfolio/hero-text";
import { HeroTerminal } from "@/components/portfolio/hero-terminal";
import { ParallaxBackground } from "@/components/portfolio/parallax-background";
import { Meteors } from "@/components/ui/meteors";

export const Hero: FC = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center min-h-[100svh] overflow-hidden"
    >
      {/* Magic UI Meteors Shower across cosmic sky */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        <Meteors number={28} />
      </div>

      <div className="z-10 w-full c-space pt-22 pb-12 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 xl:gap-10 items-center w-full">
          <div className="lg:col-span-7">
            <HeroText />
          </div>
          <div className="flex justify-center lg:justify-end lg:col-span-5 mt-1 sm:mt-3 lg:mt-0 w-full">
            <HeroTerminal />
          </div>
        </div>
      </div>

      <ParallaxBackground />

      <a
        href="#about"
        className="reveal hidden xl:flex [@media(max-height:740px)]:!hidden absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-neutral-400 hover:text-white transition-colors z-10"
        style={{ animationDelay: "calc(var(--intro-delay) + 1.2s)" }}
        aria-label="Scroll down"
      >
        <span>Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/10">
          <span className="scroll-hint-sweep absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-white/70 to-transparent" />
        </span>
      </a>
    </section>
  );
};
