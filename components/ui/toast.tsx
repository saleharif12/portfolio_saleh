"use client";

import { useState, useEffect, type FC } from "react";
import { motion, AnimatePresence } from "motion/react";

const TOAST_EVENT = "portfolio:toast";

export const showToast = (message: string) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
  }
};

export const ToastContainer: FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleToast = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setToastMessage(customEvent.detail);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setToastMessage(null);
      }, 2600);
    };

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 max-w-[calc(100vw-2rem)] rounded-full border border-white/20 bg-[#080c1a]/95 px-4 sm:px-5 py-2.5 text-xs md:text-sm font-medium text-white shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl pointer-events-none"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-mint text-[10px] font-bold text-neutral-900 shadow-[0_0_8px_rgba(87,219,150,0.8)]">
            ✓
          </span>
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
