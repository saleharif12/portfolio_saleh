"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import {
  CONTACT_EMAIL,
  HERO_NAME,
  MY_SOCIALS,
} from "@/constants/portfolio-constants";
import { NAV_ITEMS } from "@/constants/navigation-constants";
import { LocalTime } from "@/components/footer/local-time";
import { showToast } from "@/components/ui/toast";
import { useLanguage } from "@/context/language-context";
import { goToAnchor } from "@/helpers/scroll-helpers";

export const Footer: FC = () => {
  const { t, isAr } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT_EMAIL);
    showToast(t.ui.emailCopied);
  };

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
    <footer ref={ref} className="c-space pt-20 pb-10 relative overflow-hidden">
      {/* Background Cosmic Ambient Light */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10">
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-40%] h-80 w-[85%] rounded-full bg-white/[0.03] blur-[160px]" />
      </div>

      {/* Modern Bento Glass Footer Container */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#060814]/80 p-7 sm:p-10 md:p-12 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)]"
      >
        {/* Top Rim Shimmer Highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start justify-between">
          {/* Left Column: Brand Identity, Bio & Copyable Email */}
          <div className="lg:col-span-7 flex flex-col items-start text-start">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white font-extrabold text-base shadow-[0_0_15px_rgba(255,255,255,0.15)] backdrop-blur-md">
                S
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint" />
                </span>
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  {t.hero.name}
                </h3>
                <p className="text-xs text-neutral-400 font-medium">
                  {isAr ? "مهندس برمجيات ومطور Full Stack (مواقع وتطبيقات)" : "Software Engineer & Full Stack Developer · Web & Mobile"}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm md:text-base text-neutral-300 max-w-md leading-relaxed">
              {t.footer.bio}
            </p>

            {/* Modern Interactive Copy-to-Clipboard Email Capsule */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-5 group inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm text-neutral-200 backdrop-blur-md transition-all duration-300 hover:border-mint/50 hover:bg-white/[0.08] hover:shadow-[0_0_25px_rgba(87,219,150,0.2)] cursor-pointer"
              title="Click to copy email address"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 text-mint text-xs">
                ✉
              </span>
              <span className="font-mono text-white underline underline-offset-4 decoration-white/25 group-hover:decoration-mint transition-colors">
                {CONTACT_EMAIL}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-neutral-300 uppercase tracking-wider group-hover:text-mint group-hover:border-mint/40 transition-colors">
                {isAr ? "نسخ" : "Copy"}
              </span>
            </button>
          </div>

          {/* Right Column: Live Clock Status Card & Social Connect */}
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <LocalTime />

            <div className="flex items-center gap-3 mt-1">
              {MY_SOCIALS.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-all duration-300 hover:bg-white hover:border-white hover:scale-110 active:scale-95 group shadow-sm"
                >
                  <img
                    src={social.icon}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-4 h-4 transition-transform group-hover:invert"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Nav Links Row */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <ul className="flex flex-wrap items-center gap-4 sm:gap-6 font-medium text-neutral-400">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    goToAnchor(item.href);
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {getNavLabel(item.href, item.label)}
                </a>
              </li>
            ))}
          </ul>

          <div className="text-[11px] text-neutral-500 font-mono">
            {isAr ? "كراتشي · متاح عالمياً" : "Karachi · Worldwide Remote"}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Built Credits */}
        <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {t.hero.name} · {t.footer.allRightsReserved}
          </p>
          <p className="text-[11px] text-neutral-500">
            {isAr
              ? "مبني بأحدث معايير الويب بـ Next.js و Tailwind"
              : "Engineered with Next.js, Motion & Tailwind CSS"}
          </p>
        </div>
      </motion.div>

      {/* Atmospheric Background Watermark */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-12 text-center text-[18vw] md:text-[13rem] font-black leading-none text-white/[0.025] select-none pointer-events-none"
      >
        {HERO_NAME.split(" ")[0].toUpperCase()}
      </motion.p>
    </footer>
  );
};
