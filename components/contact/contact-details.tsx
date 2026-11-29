"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { Zap } from "lucide-react";
import { revealProps } from "@/animations/scroll-animations";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  WHATSAPP_URL,
} from "@/constants/portfolio-constants";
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
          <span className="font-semibold text-white inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-mint fill-mint/20 shrink-0" />
            {isAr ? "سرعة رد فائقة: في أقل من ساعتين" : "Fast Response: Under 2 Hours"}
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
            <svg className="h-5 w-5 text-mint" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8.01 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.99C16.32 13.86 15.12 13.27 14.89 13.19C14.67 13.11 14.51 13.06 14.34 13.31C14.18 13.56 13.71 14.11 13.56 14.27C13.42 14.44 13.27 14.46 13.03 14.34C12.78 14.21 11.98 13.95 11.04 13.11C10.3 12.45 9.8 11.64 9.66 11.39C9.51 11.14 9.64 11.02 9.77 10.89C9.88 10.78 10.02 10.6 10.14 10.45C10.27 10.31 10.31 10.2 10.39 10.04C10.47 9.87 10.43 9.73 10.37 9.61C10.31 9.49 9.84 8.32 9.64 7.85C9.45 7.39 9.25 7.45 9.11 7.44C8.97 7.44 8.81 7.44 8.65 7.44L8.53 7.33Z"/>
            </svg>
          }
          label={isAr ? "واتساب والمكالمات" : "WhatsApp & Phone"}
          value={CONTACT_PHONE}
          href={WHATSAPP_URL}
          copyText={CONTACT_PHONE}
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
