"use client";

import { useState, useEffect, type FC } from "react";
import { useLanguage } from "@/context/language-context";

export const LocalTime: FC = () => {
  const { t, isAr } = useLanguage();
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat(isAr ? "ar-YE" : "en-US", {
        timeZone: "Asia/Aden",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [isAr]);

  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-neutral-300 backdrop-blur-xl shadow-lg">
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
        <span className="relative rounded-full bg-mint h-2.5 w-2.5 shadow-[0_0_8px_rgba(87,219,150,0.8)]" />
      </span>
      <div className="flex flex-col text-start">
        <span className="font-semibold text-white text-xs">
          {t.footer.availableForContracts}
        </span>
        <span className="font-mono text-neutral-400 text-[11px] tabular-nums mt-0.5">
          {time ? `${time} (${isAr ? "عدن" : "Aden"} / UTC+3)` : isAr ? "جارٍ التحديث..." : "Loading..."}
        </span>
      </div>
    </div>
  );
};
