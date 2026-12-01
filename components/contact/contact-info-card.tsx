"use client";

import { type FC, type MouseEvent } from "react";
import { type ContactInfoCardProps } from "@/types/contact-types";
import { showToast } from "@/components/ui/toast";

export const ContactInfoCard: FC<ContactInfoCardProps> = ({
  icon,
  label,
  value,
  href,
  copyText,
}) => {
  const handleCopyClick = (e: MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (copyText) {
      navigator.clipboard?.writeText(copyText);
      showToast(`${label} copied to clipboard! ✓`);
    }
  };

  const isExternal = href?.startsWith("http");

  const body = (
    <>
      <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] text-white shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:border-white/30 group-hover:bg-white/10">
        {icon}
      </div>
      <div className="overflow-hidden flex-1 min-w-0">
        <p className="text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.25em] text-neutral-400 font-semibold truncate">
          {label}
        </p>
        <p className="truncate text-sm md:text-base font-medium text-white transition-colors group-hover:text-white mt-0.5">
          {value}
        </p>
      </div>
      {copyText && (
        <button
          type="button"
          onClick={handleCopyClick}
          title="Click to copy"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/20 hover:text-white transition-colors shrink-0 cursor-pointer"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" strokeWidth="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" strokeWidth="2" />
          </svg>
        </button>
      )}
    </>
  );

  const className =
    "glass gradient-border flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 md:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05]";

  if (href) {
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={`${className} group cursor-pointer`}
      >
        {body}
      </a>
    );
  }

  return (
    <div
      onClick={copyText ? (e) => handleCopyClick(e) : undefined}
      className={`${className} ${copyText ? "group cursor-pointer" : ""}`}
    >
      {body}
    </div>
  );
};
