"use client";

import { type FC, type MouseEvent } from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/animations/ui-animations";
import { goToAnchor } from "@/helpers/scroll-helpers";
import { type NavLinkProps } from "@/types/navigation-types";

export const NavLink: FC<NavLinkProps> = ({
  href,
  label,
  active,
  onClick,
  layoutId = "active-nav-pill",
}) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      goToAnchor(href);
    }
    onClick?.();
  };

  return (
    <li className="relative list-none">
      <a
        href={href}
        onClick={handleClick}
        aria-current={active ? "page" : undefined}
        className={`relative inline-flex items-center whitespace-nowrap px-2.5 xl:px-3.5 py-1.5 text-xs xl:text-sm font-medium transition-all duration-300 rounded-full cursor-pointer select-none ${
          active
            ? "text-white font-semibold"
            : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
        }`}
      >
        {active && (
          <motion.span
            layoutId={layoutId}
            transition={SPRING_SNAPPY}
            className="absolute inset-0 rounded-full bg-white/10 border border-white/20 shadow-inner"
          />
        )}
        <span className="relative z-10">{label}</span>
      </a>
    </li>
  );
};
