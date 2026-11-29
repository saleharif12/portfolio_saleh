"use client";

import { useEffect, useState, type FC } from "react";
import { twMerge } from "tailwind-merge";

interface MeteorsProps {
  number?: number;
  className?: string;
}

// Generate pre-calculated negative delays so meteors are already in motion at 0s (no freezing)
const generateMeteorStyles = (count: number): Array<React.CSSProperties> =>
  Array.from({ length: count }).map((_, idx) => ({
    top: `${((idx * 37 + 11) % 75) - 15}%`,
    left: `${((idx * 53 + 17) % 115) - 5}%`,
    animationDelay: `-${(((idx * 17 + 7) % 70) / 10).toFixed(1)}s`,
    animationDuration: `${(3.5 + ((idx * 23 + 13) % 35) / 10).toFixed(1)}s`,
  }));

export const Meteors: FC<MeteorsProps> = ({ number = 24, className }) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<React.CSSProperties>>(() =>
    generateMeteorStyles(number)
  );

  useEffect(() => {
    // Client-side negative delay spread ensures perpetual fluid motion immediately
    const randomized = Array.from({ length: number }).map(() => ({
      top: `${Math.floor(Math.random() * 80) - 20}%`,
      left: `${Math.floor(Math.random() * 120) - 10}%`,
      animationDelay: `-${(Math.random() * 8).toFixed(2)}s`,
      animationDuration: `${(Math.random() * 3 + 3.5).toFixed(2)}s`,
    }));
    setMeteorStyles(randomized);
  }, [number]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={twMerge(
            "pointer-events-none absolute opacity-0 h-[3px] w-[3px] md:h-1 md:w-1 rotate-[215deg] animate-meteor rounded-full bg-cyan-200 shadow-[0_0_10px_#33c2cc,0_0_20px_#57db96]",
            className
          )}
        >
          {/* Luminous Celestial Tail */}
          <div className="pointer-events-none absolute top-1/2 -z-10 h-[1.5px] w-[75px] md:w-[100px] -translate-y-1/2 bg-gradient-to-r from-cyan-300 via-mint/70 to-transparent" />
        </span>
      ))}
    </div>
  );
};
