"use client";

import { type FC } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export const ScrollProgress: FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] pointer-events-none"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-full w-full bg-gradient-to-r from-aqua via-mint to-cyan-300 shadow-[0_0_12px_rgba(51,194,204,0.85)]"
      />
    </div>
  );
};
