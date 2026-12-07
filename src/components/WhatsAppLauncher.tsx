"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { branches } from "@/lib/data";

export function WhatsAppLauncher() {
  const { t, pick } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div
      id="wa-launcher"
      className="fixed bottom-20 end-4 z-50 flex flex-col items-end gap-2 lg:bottom-6 lg:end-6"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="flex w-64 flex-col gap-1 rounded-2xl border border-line bg-white p-3 text-ink shadow-xl lg:w-72 lg:p-4"
          >
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="text-xs font-semibold text-ink">
                <span className="lg:hidden">{t.waMenuTitleMobile}</span>
                <span className="hidden lg:inline">{t.waMenuTitle}</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="text-ink-muted transition-colors hover:text-ink"
              >
                <X className="h-[18px] w-[18px]" aria-hidden />
              </button>
            </div>

            <div className="flex flex-col gap-1 pt-1">
              {branches.map((b) => (
                <a
                  key={b.id}
                  href={`https://wa.me/${b.wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-[13px] text-ink transition-colors hover:bg-surface-low"
                >
                  <span className="truncate">{pick(b.name)}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-whatsapp rtl:-scale-x-100"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.waMenuTitle}
        className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2.5 text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:opacity-95 lg:gap-2 lg:px-6 lg:py-3.5"
      >
        <MessageCircle className="h-5 w-5 lg:h-[22px] lg:w-[22px]" aria-hidden />
        <span className="text-xs font-semibold lg:text-sm">{t.waFab}</span>
      </button>
    </div>
  );
}
