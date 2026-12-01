"use client";

import { useEffect, useRef, useState, type FC } from "react";
import { motion, useInView, animate } from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { type Stat } from "@/types/portfolio-types";

export const AboutStatCard: FC<Stat & { index: number }> = ({
  value,
  label,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Extract optional prefix, number and suffix
  const match = value.match(/^([+~]?\s*)(\d+)(.*)$/);
  const prefix = match ? match[1] : "";
  const targetNum = match ? parseInt(match[2], 10) : null;
  const suffix = match ? match[3] : "";

  const [currentVal, setCurrentVal] = useState(0);

  useEffect(() => {
    if (!inView || targetNum === null) return;
    const controls = animate(0, targetNum, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCurrentVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, targetNum]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="glass gradient-border p-4 sm:p-6 md:p-7 group transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.04]"
    >
      <p className="text-3xl sm:text-4xl font-extrabold text-gradient md:text-5xl tabular-nums tracking-tight">
        {targetNum !== null ? `${prefix}${currentVal}${suffix}` : value}
      </p>
      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-neutral-400 md:text-base font-medium leading-snug">
        {label}
      </p>
    </motion.div>
  );
};
