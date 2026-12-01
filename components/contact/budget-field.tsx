"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/animations/ui-animations";
import { type BudgetFieldProps } from "@/types/contact-types";
import { useLanguage } from "@/context/language-context";

export const BudgetField: FC<BudgetFieldProps> = ({ value, onChange }) => {
  const { t } = useLanguage();

  return (
    <div>
      <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-semibold">
        {t.contact.form.budget}
      </p>
      <div className="flex flex-wrap gap-2">
        {t.contact.form.budgetOptions.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(active ? "" : option.value)}
              aria-pressed={active}
              className={`group relative rounded-full border px-3.5 py-2 sm:px-4 text-xs font-medium transition-all duration-300 cursor-pointer ${
                active
                  ? "border-white/40 text-neutral-900 font-semibold"
                  : "border-white/10 bg-white/[0.02] text-neutral-300 hover:border-white/25 hover:bg-white/[0.05]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="budget-bg"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_2px_12px_rgba(255,255,255,0.25)]"
                />
              )}
              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
