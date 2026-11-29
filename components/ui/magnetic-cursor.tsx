"use client";

import { useEffect, useState, type FC } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export const MagneticCursor: FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth trailing spring for outer ring
  const ringX = useSpring(mouseX, { stiffness: 350, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 350, damping: 28, mass: 0.5 });

  // Instant response spring for inner dot
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 50 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 50 });

  useEffect(() => {
    // Only enable on desktop devices with fine pointer (mouse)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if hovering an interactive target
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        "a, button, input, textarea, select, [role='button'], .cursor-pointer, [data-interactive]"
      );
      setIsHovered(!!interactive);
    };

    const handlePointerDown = () => setIsClicked(true);
    const handlePointerUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Magnetic Glowing Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 52 : isClicked ? 24 : 34,
          height: isHovered ? 52 : isClicked ? 24 : 34,
          borderColor: isHovered
            ? "rgba(87, 219, 150, 0.75)"
            : "rgba(255, 255, 255, 0.35)",
          backgroundColor: isHovered
            ? "rgba(87, 219, 150, 0.08)"
            : "rgba(255, 255, 255, 0.02)",
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="rounded-full border backdrop-blur-[1px] shadow-[0_0_15px_rgba(51,194,204,0.25)]"
      />

      {/* Inner Precision Neon Bead */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 0.4 : isClicked ? 0.6 : 1,
          opacity: isHovered ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#33c2cc]"
      />
    </div>
  );
};
