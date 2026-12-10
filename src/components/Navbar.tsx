"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawer";

export function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const { openQuoteDrawer } = useQuoteDrawer();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#catalog", label: t.navCatalog },
    { href: "#jotun-studio", label: t.navBrands },
    { href: "#locations", label: t.navLocations },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 rounded-full border border-hairline bg-travertine/85 px-5 py-2.5 shadow-[0_14px_34px_-20px_rgba(24,23,21,0.32)] backdrop-blur-xl">
        {/* Left: JCT Turquoise Dot + Jubail Corp */}
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-2.5 text-charcoal transition-opacity duration-150 hover:opacity-80"
        >
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full bg-turquoise shadow-[0_0_0_4px_rgba(0,158,142,0.18)]"
          />
          <span className="text-sm font-semibold tracking-tight sm:text-[15px]">
            {t.brandShort}
          </span>
        </a>

        {/* Center: Whisper-quiet links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal-muted transition-colors duration-150 hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: EN | العربية toggle + sleek dark pill Quote button */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            id="lang-toggle-btn"
            type="button"
            onClick={toggleLang}
            aria-label={t.langToggleAria}
            aria-pressed={lang === "ar"}
            className="inline-flex h-9 items-center rounded-full border border-hairline bg-travertine-light/80 px-3.5 text-xs font-medium text-charcoal transition-colors duration-150 hover:bg-travertine-deep"
          >
            <span dir="ltr">{t.langToggle}</span>
          </button>

          <button
            id="nav-quote-btn"
            type="button"
            onClick={() => openQuoteDrawer({ category: "hardware" })}
            className="inline-flex h-9 items-center justify-center rounded-full bg-charcoal px-4 text-xs font-semibold text-travertine-light transition-colors duration-150 hover:bg-turquoise hover:text-charcoal"
          >
            {t.navQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeLabel : t.menuLabel}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden />
            ) : (
              <Menu className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1160px] overflow-hidden rounded-3xl border border-hairline bg-travertine-light/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-travertine-deep"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
