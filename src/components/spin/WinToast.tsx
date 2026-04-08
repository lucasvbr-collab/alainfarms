"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";

type Props = {
  open: boolean;
  prizeName: string | null;
  onClose: () => void;
};

export function WinToast({ open, prizeName, onClose }: Props) {
  const t = useTranslations("spin");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && prizeName ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="win-toast-title"
          aria-describedby="win-toast-prize"
          aria-live="assertive"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-md rounded-2xl border-2 border-gold bg-navy p-8 pt-12 shadow-2xl"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-br from-[#d4af37] to-[#8b6914] text-navy shadow-lg"
              aria-hidden
            >
              <svg
                className="h-7 w-7"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z" />
              </svg>
            </div>
            <h2
              id="win-toast-title"
              className="font-rakkas text-center text-2xl font-normal uppercase tracking-wide text-gold sm:text-3xl"
            >
              {t("congratulations")}
            </h2>
            <p className="mt-4 text-center text-sm text-white/90 sm:text-base">
              {t("youWon")}
            </p>
            <p
              id="win-toast-prize"
              className="mt-2 text-center text-lg font-semibold text-white sm:text-xl"
            >
              {prizeName}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 w-full rounded-full bg-gold py-3 text-sm font-semibold uppercase tracking-wide text-navy transition hover:bg-gold/90"
            >
              {t("closeToast")}
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
