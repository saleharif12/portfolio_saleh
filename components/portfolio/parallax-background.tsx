"use client";

import Image from "next/image";
import { useEffect, type FC } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export const ParallaxBackground: FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    damping: 40,
    stiffness: 90,
  });

  // Smooth scroll parallax transitions
  const bgY = useTransform(smoothScroll, [0, 0.7], ["0%", "15%"]);
  const bgScale = useTransform(smoothScroll, [0, 0.7], [1.05, 1.14]);
  const bgOpacity = useTransform(smoothScroll, [0, 0.6], [1, 0.5]);

  // Subtle, modern interactive mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 45, stiffness: 80 });
  const smoothMouseY = useSpring(mouseY, { damping: 45, stiffness: 80 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(normX * -18);
      mouseY.set(normY * -12);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none -z-50 bg-[#030412]">
      {/* Cinematic Reveal on page open: smooth unblur, opacity fade & scale settle */}
      <motion.div
        initial={{ opacity: 0, scale: 1.14, filter: "blur(14px)" }}
        animate={{ opacity: 1, scale: 1.05, filter: "blur(0px)" }}
        transition={{
          duration: 1.5,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.15,
        }}
        className="relative w-full h-full"
      >
        {/* Mouse parallax container */}
        <motion.div
          className="relative w-full h-full"
          style={{
            x: smoothMouseX,
            y: smoothMouseY,
          }}
        >
          {/* Scroll parallax container */}
          <motion.div
            className="relative w-full h-full"
            style={{
              y: bgY,
              scale: bgScale,
              opacity: bgOpacity,
            }}
          >
            <Image
              src="/assets/hero-bg.webp"
              alt="Cosmic Landscape"
              aria-hidden
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Atmospheric Gradients for seamless layout unity */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-primary to-transparent pointer-events-none"
      />
    </div>
  );
};
