"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Palette, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useBrandTheme } from "@/components/providers/BrandThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  fanDeckDivisions,
  type BrandFilter,
  type FanDeckDivision,
} from "@/lib/data";

type PaintRollerDivisionsProps = {
  onSelectBrand: (brand: BrandFilter) => void;
};

function FanDeckBlade({
  division,
  idx,
  selectedIdx,
  hoveredIdx,
  isRtl,
  reduceMotion,
  onHover,
  onSelect,
}: {
  division: FanDeckDivision;
  idx: number;
  selectedIdx: number;
  hoveredIdx: number | null;
  isRtl: boolean;
  reduceMotion: boolean | null;
  onHover: (idx: number | null) => void;
  onSelect: (division: FanDeckDivision) => void;
}) {
  const { pick } = useLanguage();
  const isSelected = idx === selectedIdx;
  const isHovered = idx === hoveredIdx;
  const dir = isRtl ? -1 : 1;

  // Fan the other 4 blades behind the active blade around the pivot rivet
  const rel = idx - selectedIdx;
  const rotateDeg = isSelected ? 0 : rel * 13 * dir;
  const xOffset = isSelected ? 0 : rel * 32 * dir;
  const yOffset = isSelected
    ? -28
    : Math.abs(rel) * 8 - (isHovered ? 12 : 0);
  const scale = isSelected
    ? 1.06
    : Math.max(0.84, 0.94 - Math.abs(rel) * 0.025) + (isHovered ? 0.02 : 0);
  const zIndex = isSelected ? 40 : (isHovered ? 35 : 30 - Math.abs(rel) * 4);

  return (
    <motion.button
      type="button"
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(idx)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(division)}
      aria-pressed={isSelected}
      aria-label={pick(division.title)}
      animate={
        reduceMotion
          ? { scale: isSelected ? 1.04 : 0.96, opacity: 1 }
          : {
              rotate: rotateDeg,
              x: xOffset,
              y: yOffset,
              scale,
            }
      }
      transition={{ type: "spring", stiffness: 250, damping: 24 }}
      style={{
        originX: 0.5,
        originY: 0.92,
        zIndex,
        backgroundColor: division.swatchHex,
        color: division.inkHex,
      }}
      className={`absolute bottom-8 left-1/2 flex h-[345px] w-[198px] -translate-x-1/2 flex-col justify-between overflow-hidden rounded-2xl p-4 text-start shadow-[0_22px_42px_-16px_rgba(10,10,10,0.3)] transition-shadow duration-200 ${
        division.hasBorder ? "border border-line" : ""
      } ${
        isSelected
          ? "ring-2 ring-[var(--theme-primary)] ring-offset-2 ring-offset-[#F7F5F0]"
          : ""
      }`}
    >
      {/* Top 3-Tone Swatch Graduation Bars */}
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-1">
          {division.chipTones.map((tone) => (
            <span
              key={tone}
              className="h-3 rounded-sm border border-black/10"
              style={{ backgroundColor: tone }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-1 pt-1">
          <span
            className="font-mono text-[10px] font-bold tracking-wider opacity-80"
            dir="ltr"
          >
            {division.code}
          </span>
          <span
            className="font-mono text-[11px] font-bold"
            style={{ color: division.accentHex }}
            dir="ltr"
          >
            {division.slot}
          </span>
        </div>

        <h3 className="text-base font-extrabold leading-tight">
          {pick(division.compactTitle)}
        </h3>
      </div>

      {/* Seamless Transparent Studio Pail */}
      <div className="flex h-36 items-center justify-center">
        <Image
          src={division.img}
          alt={pick(division.title)}
          width={140}
          height={140}
          className="h-32 w-32 object-contain drop-shadow-[0_12px_16px_rgba(10,10,10,0.22)]"
        />
      </div>

      {/* Bottom Pivot Clearance Label */}
      <div className="flex items-center justify-between border-t border-current/15 pb-4 pt-2 font-mono text-[10px] font-bold uppercase opacity-80">
        <span>{division.brandFilter}</span>
        <span>JCT</span>
      </div>
    </motion.button>
  );
}

export function PaintRollerDivisions({
  onSelectBrand,
}: PaintRollerDivisionsProps) {
  const { t, pick, isRtl } = useLanguage();
  const { themeId, setThemeId } = useBrandTheme();
  const reduceMotion = useReducedMotion();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Sync active blade directly with global brand theme
  const matchedIdx = fanDeckDivisions.findIndex((d) => d.themeId === themeId);
  const selectedIdx = matchedIdx >= 0 ? matchedIdx : 0;
  const activeDivision = fanDeckDivisions[selectedIdx];

  const handleSelectDivision = (division: FanDeckDivision) => {
    setThemeId(division.themeId);
  };

  return (
    <section
      id="divisions"
      className="overflow-hidden border-y border-line-subtle bg-[#F7F5F0] py-12 text-ink lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-12">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-brand-hover">
              <Palette className="h-3.5 w-3.5" aria-hidden />
              <span>{t.fanDeckBadge}</span>
            </span>
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
              {t.fanDeckHeading}
            </h2>
            <p className="text-[15px] leading-6 text-ink-muted">
              {t.fanDeckSub}
            </p>
          </div>

          <span className="hidden rounded-full border border-line bg-white px-4 py-2 font-mono text-xs font-semibold text-ink-muted lg:inline-flex">
            {t.fanDeckHint}
          </span>
        </div>

        {/* Mobile Interactive 5-Chip Swatch Tabs */}
        <div
          role="tablist"
          aria-label={t.fanDeckHeading}
          className="mb-6 flex flex-wrap gap-2 lg:hidden"
        >
          {fanDeckDivisions.map((d, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectDivision(d)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-150 ${
                  active
                    ? "border-transparent bg-[var(--theme-primary)] text-[var(--theme-on-primary)] shadow-sm"
                    : "border-line bg-white text-ink"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: d.swatchHex }}
                />
                <span>{pick(d.compactTitle)}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Desktop Physical Paint Chip Fan-Deck (7 cols) */}
          <div className="hidden flex-col items-center lg:col-span-7 lg:flex">
            <div className="relative h-[435px] w-full max-w-[620px]">
              {fanDeckDivisions.map((division, idx) => (
                <FanDeckBlade
                  key={division.id}
                  division={division}
                  idx={idx}
                  selectedIdx={selectedIdx}
                  hoveredIdx={hoveredIdx}
                  isRtl={isRtl}
                  reduceMotion={reduceMotion}
                  onHover={setHoveredIdx}
                  onSelect={handleSelectDivision}
                />
              ))}

              {/* Machined Metallic Pivot Rivet */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-10 left-1/2 z-50 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-carbon shadow-lg"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--theme-primary)] transition-colors duration-300" />
              </div>
            </div>

            {/* Numbered Brand Swatch Selector Pills */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              {fanDeckDivisions.map((d, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleSelectDivision(d)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold transition-all duration-200 ${
                      active
                        ? "border-transparent bg-[var(--theme-primary)] text-[var(--theme-on-primary)] shadow-sm"
                        : "border-line bg-white text-ink-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: d.swatchHex }}
                    />
                    <span dir="ltr">{d.slot}</span>
                    <span className="font-sans">{pick(d.compactTitle)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Division Spec Sheet Panel (5 cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeDivision.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden rounded-3xl border border-line bg-white shadow-md"
              >
                {/* Swatch Color Accent Bar */}
                <div
                  className="h-2.5 w-full border-b border-black/5"
                  style={{ backgroundColor: activeDivision.swatchHex }}
                />

                <div className="flex flex-col gap-5 p-6 lg:p-7">
                  {/* Top Info + Seamless Product Cutout */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono text-xs font-bold text-brand-hover"
                          dir="ltr"
                        >
                          {activeDivision.slot} • {activeDivision.code}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--theme-badge-bg)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[var(--theme-badge-ink)]">
                          <Sparkles className="h-3 w-3" aria-hidden />
                          {t.activeThemeBadge}
                        </span>
                      </div>

                      <h3 className="text-2xl font-extrabold tracking-tight text-ink">
                        {pick(activeDivision.title)}
                      </h3>
                    </div>

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[var(--theme-tint)] p-2 transition-colors duration-300">
                      <Image
                        src={activeDivision.img}
                        alt={pick(activeDivision.title)}
                        width={80}
                        height={80}
                        className="h-full w-full object-contain drop-shadow-[0_8px_12px_rgba(10,10,10,0.16)]"
                      />
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-ink-muted">
                    {pick(activeDivision.desc)}
                  </p>

                  {/* Key Technical Specs */}
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-ink-muted">
                      {t.keySpecsLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeDivision.keySpecs.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--theme-tint)] px-3 py-1 font-mono text-[11px] font-bold text-ink"
                          dir="ltr"
                        >
                          <ShieldCheck className="h-3 w-3 text-brand-hover" aria-hidden />
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Authorized Brands & Product Lines */}
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-ink-muted">
                      {t.authorizedLinesLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeDivision.authorizedBrands.map((brandName) => (
                        <span
                          key={brandName}
                          className="rounded-lg border border-line-subtle bg-card px-2.5 py-1 text-xs font-semibold text-ink"
                          dir="ltr"
                        >
                          {brandName}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Filter Catalog CTA */}
                  <button
                    type="button"
                    onClick={() => onSelectBrand(activeDivision.brandFilter)}
                    className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--theme-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--theme-on-primary)] transition-colors duration-200 hover:bg-[var(--theme-primary-hover)]"
                  >
                    <span>
                      {t.filterCatalogBtn} ({pick(activeDivision.compactTitle)})
                    </span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden
                    />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
