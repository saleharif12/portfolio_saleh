"use client";

import { useState, useEffect, useRef, type FC, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { goToAnchor } from "@/helpers/scroll-helpers";
import { useLanguage } from "@/context/language-context";

const DART_CODE_LINES = [
  { num: 1, text: '// Developer Profile', type: 'comment' },
  { num: 2, type: 'constructor' },
  { num: 3, key: 'name', val: "'Saleh Arif'", type: 'property' },
  { num: 4, key: 'role', val: "'Software Engineer & Full Stack Developer'", type: 'property' },
  { num: 5, key: 'company', val: "'Balfaqih Security Solutions'", type: 'property' },
  { num: 6, key: 'experience', val: "'3+ years building products'", type: 'property' },
  { num: 7, key: 'location', val: "'Aden, Yemen'", type: 'property' },
  { num: 8, key: 'stack', type: 'array-start' },
  { num: 9, items: ["'Flutter'", "'React'", "'Next.js'"], type: 'array-items' },
  { num: 10, items: ["'Node.js'", "'Clean Architecture'", "'Servers'"], type: 'array-items' },
  { num: 11, type: 'array-end' },
  { num: 12, key: 'available', val: 'true', type: 'boolean' },
  { num: 13, key: 'craft', type: 'method' },
  { num: 14, type: 'close' },
];

const RAW_DART_CODE = `// Developer Profile
final engineer = Developer(
  name: 'Saleh Arif',
  role: 'Software Engineer & Full Stack Developer',
  company: 'Balfaqih Security Solutions',
  experience: '3+ years building products',
  location: 'Aden, Yemen',
  stack: const [
    'Flutter', 'React', 'Next.js',
    'Node.js', 'Clean Architecture', 'Servers',
  ],
  available: true,
  craft: () => 'Scalable Apps, Servers & Refined UI/UX',
);`;

export const HeroTerminal: FC = () => {
  const { t, arrow } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [visibleLinesCount, setVisibleLinesCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt physics
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Typewriter line-by-line reveal
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current++;
      setVisibleLinesCount(current);
      if (current >= DART_CODE_LINES.length) {
        clearInterval(interval);
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(RAW_DART_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="relative w-full max-w-xl 2xl:max-w-2xl group select-none text-left"
    >
      {/* Outer Cosmic Ambient Glow */}
      <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-teal-500/10 blur-2xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Main Terminal Window Frame */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#080b16]/85 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:border-white/25"
      >
        {/* macOS Chrome Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 sm:px-4 py-2.5 sm:py-3">
          {/* Traffic Light Dots */}
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56] shadow-[0_0_6px_rgba(255,95,86,0.6)]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-[0_0_6px_rgba(255,189,46,0.6)]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f] shadow-[0_0_6px_rgba(39,201,63,0.6)]" />
          </div>

          {/* Active File Tab */}
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-neutral-300 font-mono">
            <span className="text-white/60 text-[11px]">&lt;/&gt;</span>
            <span>engineer</span>
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          </div>

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            title="Copy Dart code"
            className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <svg className="h-3.5 w-3.5 text-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-mint text-[11px]">Copied</span>
              </>
            ) : (
              <>
                <svg className="h-3.5 w-3.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" strokeWidth="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" strokeWidth="2" />
                </svg>
                <span className="text-[11px]">Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content Area (Strictly LTR for syntax purity) */}
        <div
          dir="ltr"
          className="p-3.5 sm:p-5 font-mono text-[11px] sm:text-[13px] leading-relaxed overflow-x-auto scrollbar-none text-left"
        >
          {DART_CODE_LINES.slice(0, visibleLinesCount).map((line) => (
            <div key={line.num} className="flex items-start gap-4">
              {/* Line Number */}
              <span className="w-5 select-none text-right text-neutral-600 text-xs tabular-nums">
                {line.num}
              </span>

              {/* Line Code with Dart Syntax Colors */}
              <div className="flex-1 whitespace-pre">
                {line.type === "comment" && (
                  <span className="text-neutral-500 italic">{line.text}</span>
                )}

                {line.type === "constructor" && (
                  <span>
                    <span className="text-purple-400 font-semibold">final</span>{" "}
                    <span className="text-blue-300 font-semibold">engineer</span> ={" "}
                    <span className="text-amber-300 font-semibold">Developer</span>(
                  </span>
                )}

                {line.type === "property" && (
                  <span>
                    {"  "}
                    <span className="text-neutral-300">{line.key}</span>:{" "}
                    <span className="text-emerald-400">{line.val}</span>,
                  </span>
                )}

                {line.type === "array-start" && (
                  <span>
                    {"  "}
                    <span className="text-neutral-300">{line.key}</span>:{" "}
                    <span className="text-purple-400 font-semibold">const</span> [
                  </span>
                )}

                {line.type === "array-items" && (
                  <span>
                    {"    "}
                    {line.items?.map((item, idx) => (
                      <span key={item}>
                        <span className="text-emerald-400">{item}</span>
                        {idx < (line.items?.length ?? 0) - 1 ? ", " : ","}
                      </span>
                    ))}
                  </span>
                )}

                {line.type === "array-end" && (
                  <span>{"  ],"}</span>
                )}

                {line.type === "boolean" && (
                  <span>
                    {"  "}
                    <span className="text-neutral-300">{line.key}</span>:{" "}
                    <span className="text-amber-400 font-semibold">{line.val}</span>,
                  </span>
                )}

                {line.type === "method" && (
                  <span>
                    {"  "}
                    <span className="text-neutral-300">{line.key}</span>: () =&gt;{" "}
                    <span className="text-emerald-400">&apos;Scalable &amp; Modern Apps&apos;</span>,
                  </span>
                )}

                {line.type === "close" && (
                  <span>{");"}</span>
                )}
              </div>
            </div>
          ))}

          {/* Active Blinking Terminal Cursor */}
          <div className="flex items-center gap-4 mt-1">
            <span className="w-5 text-right text-neutral-600 text-xs">
              {visibleLinesCount < DART_CODE_LINES.length ? visibleLinesCount + 1 : 14}
            </span>
            <span className="inline-block h-4 w-2 bg-mint animate-pulse" />
          </div>
        </div>

        {/* Bottom Interactive Terminal Status Bar */}
        <div className="border-t border-white/10 bg-white/[0.02] px-3.5 sm:px-5 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
              <span className="relative rounded-full bg-mint h-2 w-2" />
            </span>
            <span className="text-neutral-300 font-medium">{t.hero.terminal.status}</span>
          </div>

          <button
            type="button"
            onClick={() => goToAnchor("#contact")}
            className="inline-flex items-center gap-1.5 font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer group/link"
          >
            <span>{t.hero.terminal.hireAction}</span>
            <span className="group-hover/link:translate-x-0.5 transition-transform">{arrow}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
