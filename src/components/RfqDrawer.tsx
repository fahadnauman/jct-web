"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileSpreadsheet, Mail, MessageCircle, X } from "lucide-react";
import { useEffect } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRfq } from "@/components/providers/RfqProvider";

export function RfqDrawer() {
  const { t, pick, isRtl } = useLanguage();
  const {
    items,
    companyName,
    setCompanyName,
    isOpen,
    close,
    updateQty,
  } = useRfq();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  const trimmedCompany = companyName.trim();
  const lines = items
    .map((item) => `- ${item.name.en} (${item.pack}) x ${item.qty}`)
    .join("\n");
  const header = trimmedCompany
    ? `RFQ from ${trimmedCompany}:\n`
    : "RFQ (jubailcorp.com):\n";
  const body = encodeURIComponent(header + (lines || "General Inquiry"));

  const whatsappHref = `https://wa.me/966500000001?text=${body}`;
  const emailHref = `mailto:sales@jubailcorp.com?subject=${encodeURIComponent(
    "B2B RFQ — Jubail Corp",
  )}&body=${body}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-carbon/60 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-rfq-title"
            initial={{ x: isRtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? "-100%" : "100%" }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            className="fixed inset-y-0 end-0 z-[70] flex w-full max-w-md flex-col bg-white text-ink shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-4">
              <div className="flex items-center gap-2">
                <FileSpreadsheet
                  className="h-[22px] w-[22px] text-brand-hover"
                  aria-hidden
                />
                <h2 id="drawer-rfq-title" className="text-xl font-bold text-ink">
                  {t.rfqTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label={t.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-container"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </header>

            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
              <div>
                <label
                  htmlFor="rfq-company-input"
                  className="mb-1.5 block text-xs font-semibold text-ink-muted"
                >
                  {t.rfqCompanyLabel}
                </label>
                <input
                  id="rfq-company-input"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder={t.rfqCompanyPlaceholder}
                  className="w-full rounded-xl border border-line bg-surface-low px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-hover focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-2">
                {items.length === 0 ? (
                  <p className="py-8 text-center text-sm text-ink-muted">
                    <span className="lg:hidden">{t.rfqEmptyMobile}</span>
                    <span className="hidden lg:inline">{t.rfqEmpty}</span>
                  </p>
                ) : (
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: isRtl ? -30 : 30 }}
                        className="flex items-center justify-between gap-2 rounded-xl bg-surface-low p-4"
                      >
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate text-base font-semibold text-ink">
                            {pick(item.name)}
                          </span>
                          <span
                            className="font-mono text-xs text-ink-muted"
                            dir="ltr"
                          >
                            {item.brand} • {item.pack}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label={`Decrease quantity for ${pick(item.name)}`}
                            className="h-8 w-8 rounded-full border border-line bg-white font-mono text-xs font-semibold transition-colors hover:bg-surface-container"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-mono text-xs tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label={`Increase quantity for ${pick(item.name)}`}
                            className="h-8 w-8 rounded-full border border-line bg-white font-mono text-xs font-semibold transition-colors hover:bg-surface-container"
                          >
                            +
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            <footer className="flex flex-col gap-2 border-t border-line bg-surface-low p-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden />
                <span>{t.sendWhatsapp}</span>
              </a>

              <a
                href={emailHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-carbon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-carbon-elevated"
              >
                <Mail className="h-[18px] w-[18px]" aria-hidden />
                <span>{t.sendEmail}</span>
              </a>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
