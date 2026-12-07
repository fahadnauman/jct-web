"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, Globe, Layers, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRfq } from "@/components/providers/RfqProvider";

type NavbarProps = {
  onOpenProfile: () => void;
};

export function Navbar({ onOpenProfile }: NavbarProps) {
  const { t, lang, toggleLang } = useLanguage();
  const { totalCount, open: openRfq } = useRfq();

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full border-b border-line bg-white/95 backdrop-blur-md"
    >
      <div className="h-0.5 w-full bg-[var(--theme-primary)] transition-colors duration-300" />
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-5 lg:h-20 lg:gap-4 lg:px-8">
        {/* JCT Brand Logo */}
        <a href="#hero" className="flex shrink-0 items-center gap-2 lg:gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--theme-logo-bg)] text-[var(--theme-logo-ink)] shadow-sm transition-colors duration-300 lg:h-10 lg:w-10">
            <Layers className="h-5 w-5 lg:h-[22px] lg:w-[22px]" aria-hidden />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] leading-none font-bold tracking-tight text-ink lg:text-base">
              {t.brandName}
            </span>
            <span className="mt-0.5 hidden text-[11px] font-semibold tracking-wider text-ink-muted sm:block">
              {t.brandSub}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-wider text-ink-muted sm:hidden">
              {t.brandSubMobile}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          <a
            href="#catalog"
            className="text-sm font-semibold text-ink-muted transition-colors duration-150 hover:text-[var(--theme-primary)]"
          >
            {t.navCatalog}
          </a>
          <a
            href="#divisions"
            className="text-sm font-semibold text-ink-muted transition-colors duration-150 hover:text-[var(--theme-primary)]"
          >
            {t.navBrands}
          </a>
          <a
            href="#branches"
            className="text-sm font-semibold text-ink-muted transition-colors duration-150 hover:text-[var(--theme-primary)]"
          >
            {t.navBranches}
          </a>
          <button
            type="button"
            onClick={onOpenProfile}
            className="text-sm font-semibold text-ink-muted transition-colors duration-150 hover:text-[var(--theme-primary)]"
          >
            {t.navProfile}
          </button>
        </nav>

        {/* Right Cluster: RFQ Basket (Yellow Badge), Download Profile (PDF), EN | العربية */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            id="open-rfq-btn"
            type="button"
            onClick={openRfq}
            aria-label={`${t.rfqBasket} (${totalCount})`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors duration-150 hover:bg-surface-container lg:h-11 lg:w-11"
          >
            <ShoppingBag className="h-[18px] w-[18px] lg:h-5 lg:w-5" aria-hidden />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={totalCount}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: "spring", stiffness: 550, damping: 24 }}
                className="absolute -top-1 -end-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--theme-badge-bg)] px-1.5 font-mono text-[11px] font-bold tabular-nums text-[var(--theme-badge-ink)] transition-colors duration-300"
              >
                {totalCount}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Compact Mobile Profile Icon Button */}
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={t.navProfile}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-low text-ink transition-colors duration-150 hover:bg-surface-container sm:hidden"
          >
            <FileText className="h-[18px] w-[18px]" aria-hidden />
          </button>

          {/* Desktop / Tablet Profile Pill */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="hidden h-11 items-center justify-center gap-1.5 rounded-full border border-line bg-surface-low px-4 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-container sm:inline-flex"
          >
            <FileText className="h-[18px] w-[18px]" aria-hidden />
            <span>{t.btnProfile}</span>
          </button>

          {/* EN | العربية Toggle */}
          <button
            id="lang-toggle-btn"
            type="button"
            onClick={toggleLang}
            aria-label={t.switchLangAria}
            aria-pressed={lang === "ar"}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-carbon px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-carbon-elevated lg:h-11 lg:px-4"
          >
            <Globe className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline" dir="ltr">
              {t.langLabel}
            </span>
            <span className="sm:hidden" dir="ltr">
              {t.langLabelShort}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
