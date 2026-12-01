"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { Marquee } from "@/components/portfolio/marquee";
import { MARQUEE, SKILL_CHIP_CLASS } from "@/constants/about-constants";
import { SKILL_CHIPS } from "@/constants/skills-constants";
import { useLanguage } from "@/context/language-context";

const Chip: FC<{ skill: string }> = ({ skill }) => (
  <span className={SKILL_CHIP_CLASS}>{skill}</span>
);

export const SkillsMarquee: FC = () => {
  const { t, isAr } = useLanguage();
  const mid = Math.ceil(SKILL_CHIPS.length / 2);
  const row1 = SKILL_CHIPS.slice(0, mid);
  const row2 = SKILL_CHIPS.slice(mid);

  return (
    <div className="mt-16">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-6 flex items-center justify-between"
      >
        <p className="text-eyebrow">
          {t.about.toolkit} · {SKILL_CHIPS.length} {isAr ? "تقنية هندسية" : "Technologies"}
        </p>
        <div className="ms-6 h-px flex-1 bg-gradient-to-r rtl:bg-gradient-to-l from-white/15 via-white/5 to-transparent" />
      </motion.div>

      <div className="relative overflow-hidden">
        <Marquee className={MARQUEE.forward} pauseOnHover>
          {row1.map((skill) => (
            <Chip key={skill} skill={skill} />
          ))}
        </Marquee>

        <Marquee reverse className={MARQUEE.reverse} pauseOnHover>
          {row2.map((skill) => (
            <Chip key={skill} skill={skill} />
          ))}
        </Marquee>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-primary to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-primary to-transparent z-10" />
      </div>
    </div>
  );
};
