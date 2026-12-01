"use client";

import { useState, type FC } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  UNDERLINE_TRANSITION,
  underlineWipe,
} from "@/animations/ui-animations";
import { type FloatingFieldProps } from "@/types/contact-types";
import { useLanguage } from "@/context/language-context";

const SHARED_INPUT =
  "block w-full bg-transparent text-sm text-white placeholder-transparent focus:outline-none";

export const FloatingField: FC<FloatingFieldProps> = ({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  autoComplete,
}) => {
  const { isAr } = useLanguage();
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  const handlers = {
    id,
    name: id,
    required,
    value,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => onChange(event.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  return (
    <div
      className={`relative rounded-2xl border transition-all duration-300 ${
        focused
          ? "border-white/40 bg-white/[0.06] shadow-[0_0_20px_rgba(255,255,255,0.06)]"
          : "border-white/10 bg-white/[0.03] hover:border-white/20"
      }`}
    >
      <label
        htmlFor={id}
        className={`pointer-events-none absolute start-4 transition-all duration-300 ${
          floated
            ? "top-1.5 text-[10px] tracking-[0.2em] uppercase text-neutral-400 font-semibold"
            : textarea
              ? "top-4 text-sm text-neutral-500"
              : "top-1/2 -translate-y-1/2 text-sm text-neutral-500"
        }`}
      >
        {label}
      </label>

      {textarea ? (
        <textarea
          {...handlers}
          rows={5}
          className={`${SHARED_INPUT} resize-none px-4 pt-7 pb-3`}
        />
      ) : (
        <input
          {...handlers}
          type={type}
          autoComplete={autoComplete}
          className={`${SHARED_INPUT} px-4 pt-6 pb-2`}
        />
      )}

      <AnimatePresence>
        {focused && (
          <motion.span
            variants={underlineWipe}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={UNDERLINE_TRANSITION}
            style={{ originX: isAr ? 1 : 0 }}
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/70 shadow-[0_0_6px_rgba(255,255,255,0.8)]"
          />
        )}
      </AnimatePresence>
    </div>
  );
};
