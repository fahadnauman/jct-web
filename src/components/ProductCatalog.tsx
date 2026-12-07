"use client";

import { motion } from "framer-motion";
import { FileSpreadsheet, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useBrandTheme, type BrandThemeId } from "@/components/providers/BrandThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRfq } from "@/components/providers/RfqProvider";
import {
  products,
  type BrandFilter,
  type CategoryFilter,
} from "@/lib/data";

type ProductCatalogProps = {
  activeBrand: BrandFilter;
  onBrandChange: (brand: BrandFilter) => void;
  activeCat: CategoryFilter;
  onCatChange: (cat: CategoryFilter) => void;
};

export function ProductCatalog({
  activeBrand,
  onBrandChange,
  activeCat,
  onCatChange,
}: ProductCatalogProps) {
  const { t, pick } = useLanguage();
  const { setThemeId } = useBrandTheme();
  const { totalCount, open: openRfq, addItem } = useRfq();

  const brandToTheme: Partial<Record<BrandFilter, BrandThemeId>> = {
    Jotun: "jotun",
    Hempel: "hempel",
    Sigma: "sigma",
    Chemicals: "chemicals",
    Hardware: "hardware",
  };

  const handleBrandClick = (brand: BrandFilter) => {
    onBrandChange(brand);
    const mappedTheme = brandToTheme[brand];
    if (mappedTheme) setThemeId(mappedTheme);
  };

  const brandChips: { value: BrandFilter; label: string }[] = [
    { value: "All", label: t.filterAll },
    { value: "Jotun", label: "Jotun" },
    { value: "Hempel", label: "Hempel" },
    { value: "Sigma", label: "Sigma" },
    { value: "Chemicals", label: t.filterChem },
    { value: "Hardware", label: t.filterHardware },
  ];

  const catChips: { value: CategoryFilter; label: string }[] = [
    { value: "All", label: t.catAll },
    { value: "Protective", label: t.catProtective },
    { value: "Architectural", label: t.catArch },
    { value: "Waterproofing", label: t.catWater },
    { value: "Supplies", label: t.catSupplies },
  ];

  const filtered = products.filter(
    (p) =>
      (activeBrand === "All" || p.brand === activeBrand) &&
      (activeCat === "All" || p.category === activeCat),
  );

  return (
    <section id="catalog" className="bg-white py-10 text-ink lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Header */}
        <div className="mb-4 flex flex-col justify-between gap-4 lg:mb-8 lg:flex-row lg:items-end lg:gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-ink md:text-4xl">
              <span className="lg:hidden">{t.catalogHeadingMobile}</span>
              <span className="hidden lg:inline">{t.catalogHeading}</span>
            </h2>
            <p className="hidden max-w-prose text-[15px] leading-6 text-ink-muted lg:block">
              {t.catalogSub}
            </p>
          </div>

          <button
            type="button"
            onClick={openRfq}
            className="hidden items-center justify-center gap-2 self-start rounded-full bg-carbon px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-carbon-elevated lg:inline-flex lg:self-auto"
          >
            <FileSpreadsheet className="h-[18px] w-[18px]" aria-hidden />
            <span>{t.viewRfqBtn}</span>
            <span className="rounded-full bg-[var(--theme-badge-bg)] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[var(--theme-badge-ink)] transition-colors duration-300">
              {totalCount}
            </span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="mb-4 flex flex-col gap-3 lg:mb-8 lg:gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 lg:gap-2"
            role="group"
            aria-label="Filter by Brand"
          >
            <span className="me-1 hidden text-xs font-semibold text-ink-muted lg:inline">
              {t.filterBrandLabel}
            </span>
            {brandChips.map((chip) => {
              const active = activeBrand === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => handleBrandClick(chip.value)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 lg:px-4 lg:py-2 ${
                    active
                      ? "bg-[var(--theme-primary)] text-[var(--theme-on-primary)] shadow-xs"
                      : "border border-line bg-surface-low text-ink hover:bg-surface-container"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div
            className="hidden flex-wrap items-center gap-2 lg:flex"
            role="group"
            aria-label="Filter by Category"
          >
            <span className="me-1 text-xs font-semibold text-ink-muted">
              {t.filterCatLabel}
            </span>
            {catChips.map((chip) => {
              const active = activeCat === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => onCatChange(chip.value)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? "bg-carbon text-white"
                      : "border border-line bg-surface-low text-ink hover:bg-surface-container"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface-low p-10 text-center text-sm text-ink-muted">
            {t.emptyCatalog}
          </div>
        ) : (
          <div className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-4 lg:grid-cols-3 lg:gap-6">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between gap-2 rounded-xl border border-line bg-surface-low p-3 lg:gap-4 lg:rounded-2xl lg:p-6"
              >
                <div className="flex flex-col gap-2 lg:gap-4">
                  <div className="flex h-28 items-center justify-center rounded-md bg-white p-2 lg:h-44 lg:rounded-xl lg:p-4">
                    <Image
                      src={p.img}
                      alt={pick(p.name)}
                      width={160}
                      height={160}
                      className="h-24 w-24 object-contain drop-shadow-[0_10px_14px_rgba(10,10,10,0.12)] lg:h-36 lg:w-36"
                    />
                  </div>

                  <header className="flex flex-col gap-0.5 lg:gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="hidden font-mono text-xs font-semibold text-ink-muted lg:inline"
                        dir="ltr"
                      >
                        {p.brand.toUpperCase()}
                      </span>
                      <span
                        className="font-mono text-[11px] tabular-nums text-ink-muted lg:text-xs"
                        dir="ltr"
                      >
                        {p.pack}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold leading-snug text-ink lg:text-base">
                      <span className="lg:hidden">{pick(p.compactName)}</span>
                      <span className="hidden lg:inline">{pick(p.name)}</span>
                    </h3>

                    <p
                      className="hidden font-mono text-xs text-secondary lg:block"
                      dir="ltr"
                    >
                      {p.spec}
                    </p>
                  </header>

                  <p className="hidden text-[13px] leading-5 text-ink-muted lg:block">
                    {pick(p.desc)}
                  </p>
                </div>

                <footer className="pt-1">
                  {/* Mobile quick-add button (stays on grid for multi-item selection) */}
                  <button
                    type="button"
                    onClick={() => addItem(p, false)}
                    className="w-full rounded-full bg-[var(--theme-primary)] py-2 text-xs font-semibold text-[var(--theme-on-primary)] transition-colors duration-200 hover:bg-[var(--theme-primary-hover)] lg:hidden"
                  >
                    {t.quotePill}
                  </button>

                  {/* Desktop full button (opens RFQ Drawer) */}
                  <button
                    type="button"
                    onClick={() => addItem(p, true)}
                    className="hidden w-full items-center justify-center gap-2 rounded-full bg-[var(--theme-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--theme-on-primary)] transition-colors duration-200 hover:bg-[var(--theme-primary-hover)] lg:inline-flex"
                  >
                    <ShoppingCart className="h-[18px] w-[18px]" aria-hidden />
                    <span>{t.addToQuote}</span>
                  </button>
                </footer>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
