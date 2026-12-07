"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileDown, Mail, X } from "lucide-react";
import { useEffect } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

type ProfileModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-carbon/60 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-3xl border border-line bg-white p-6 text-ink shadow-2xl lg:p-8"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-hover">
                    {t.profileBadge}
                  </span>
                  <h2
                    id="profile-modal-title"
                    className="mt-1 text-2xl font-bold text-ink"
                  >
                    {t.profileModalTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-container"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>

              <p className="text-[15px] leading-6 text-ink-muted">
                {t.profileModalBody}
              </p>

              <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                <a
                  href="/jct-company-profile.pdf"
                  download
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-brand-hover hover:text-white"
                >
                  <FileDown className="h-4 w-4" aria-hidden />
                  <span>{t.downloadPdfBtn}</span>
                </a>

                <a
                  href="mailto:sales@jubailcorp.com?subject=Company%20Profile%20PDF%20Request"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface-low px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-container"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  <span>{t.requestPdfEmail}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
