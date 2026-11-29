"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import { CONTACT_EMAIL } from "@/constants/portfolio-constants";
import { ContactInfoCard } from "./contact-info-card";
import { useLanguage } from "@/context/language-context";

export const ContactDetails: FC = () => {
  const { t, isAr } = useLanguage();

  return (
    <motion.div {...revealProps()} className="lg:col-span-5">
      <p className="text-eyebrow">{t.contact.eyebrow}</p>
      <h2 className="text-heading mt-3">
        {t.contact.heading} <br />
        <span className="text-gradient">{t.contact.headingAccent}</span>
      </h2>
      <p className="mt-4 leading-relaxed text-neutral-400">
        {t.contact.subheading}
      </p>

      {/* Quick Response & Live Availability Capsule */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-mint/20 bg-mint/[0.04] px-4 py-3 backdrop-blur-md shadow-[0_0_25px_rgba(87,219,150,0.12)]">
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
          <span className="absolute inline-flex h-full w-full rounded-full bg-mint animate-ping opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint shadow-[0_0_8px_#57db96]" />
        </span>
        <div className="flex flex-col text-xs">
          <span className="font-semibold text-white">
            {isAr ? "⚡ سرعة رد فائقة: في أقل من ساعتين" : "⚡ Fast Response: Under 2 Hours"}
          </span>
          <span className="text-[11px] text-neutral-400 mt-0.5">
            {isAr ? "جاهز لبدء مشروعك ومتاح للتعاقد الفوري" : "Available for freelance contracts & new projects worldwide"}
          </span>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <ContactInfoCard
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect width="20" height="16" x="2" y="4" rx="2" strokeWidth="1.8" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeWidth="1.8" />
            </svg>
          }
          label={t.contact.emailLabel}
          value={CONTACT_EMAIL}
          href={`mailto:${CONTACT_EMAIL}`}
          copyText={CONTACT_EMAIL}
        />
        <ContactInfoCard
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
              <circle cx="12" cy="10" r="3" strokeWidth="1.8" />
            </svg>
          }
          label={t.contact.locationLabel}
          value={t.contact.locationValue}
        />
        <ContactInfoCard
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="12" cy="12" r="10" strokeWidth="1.8" />
              <polyline points="12 6 12 12 16 14" strokeWidth="1.8" />
            </svg>
          }
          label={t.contact.availabilityLabel}
          value={t.contact.availabilityValue}
        />
      </div>
    </motion.div>
  );
};
