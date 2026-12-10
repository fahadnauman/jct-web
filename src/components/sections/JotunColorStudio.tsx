"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { type QuoteBranch, useQuoteDrawer } from "@/components/QuoteDrawer";
import { SectionReveal } from "@/components/SectionReveal";
import {
  type JotunSwatchItem,
  jotunSwatches,
  type SwatchCategory,
} from "@/lib/i18n";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

type FilterTab = "all" | SwatchCategory;
type ViewMode = "exterior" | "interior";
type FinishKey = "extreme" | "matt" | "silk";

interface ArchitecturalVisualizerProps {
  hex: string;
  viewMode: ViewMode;
  finish: FinishKey;
}

/**
 * Pure CSS/SVG Saudi architectural facade & interior lobby visualizer
 * whose primary wall planes transition smoothly to the selected Jotun hex.
 */
function ArchitecturalVisualizer({
  hex,
  viewMode,
  finish,
}: ArchitecturalVisualizerProps) {
  const sheenOpacity =
    finish === "silk"
      ? "opacity-45"
      : finish === "extreme"
        ? "opacity-25"
        : "opacity-5";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#D9D0C1]">
      {viewMode === "exterior" ? (
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="saudi-sky" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#DCE6EA" />
              <stop offset="55%" stopColor="#EAE3D7" />
              <stop offset="100%" stopColor="#DFD4C2" />
            </linearGradient>
            <linearGradient id="glass-mullion" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263338" />
              <stop offset="45%" stopColor="#415860" />
              <stop offset="100%" stopColor="#1B2326" />
            </linearGradient>
            <linearGradient id="sun-sweep" x1="0" y1="0" x2="1" y2="0.7">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="55%" stopColor="#FFF8E7" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#181715" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          {/* Desert Daylight Sky */}
          <rect width="800" height="500" fill="url(#saudi-sky)" />

          {/* Honed Travertine Courtyard Ground & Plinth */}
          <polygon points="0,378 800,352 800,500 0,500" fill="#CFC4B2" />
          <polygon points="90,374 715,356 735,388 70,406" fill="#C4B8A4" />

          {/* Rear Shaded Recessed Wall Volume */}
          <rect
            x="118"
            y="112"
            width="230"
            height="266"
            style={{
              fill: hex,
              transition: "fill 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          <rect
            x="118"
            y="112"
            width="230"
            height="266"
            fill="#181715"
            fillOpacity="0.16"
          />

          {/* Primary Sunlit Villa Cantilever & Main Wall Plane */}
          <path
            d="M270 84h392v284H494V228H352v144H270V84Z"
            style={{
              fill: hex,
              transition: "fill 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />

          {/* Upper Architectural Parapet Cap & Travertine Stone Band */}
          <rect x="266" y="76" width="400" height="12" fill="#E6DDD0" />
          <rect x="114" y="106" width="160" height="8" fill="#E0D6C7" />
          <rect x="352" y="226" width="142" height="12" fill="#181715" fillOpacity="0.12" />

          {/* Recessed Dark Bronze Window Mullions & Courtyard Glazing */}
          <rect x="148" y="148" width="96" height="196" fill="url(#glass-mullion)" />
          <rect x="193" y="148" width="4" height="196" fill="#181715" />
          <rect x="366" y="114" width="114" height="88" fill="url(#glass-mullion)" />
          <rect x="421" y="114" width="4" height="88" fill="#181715" />
          <rect x="526" y="114" width="104" height="224" fill="url(#glass-mullion)" />
          <rect x="576" y="114" width="4" height="224" fill="#181715" />

          {/* Shaded Courtyard Portal & Pergola Shadows */}
          <rect x="352" y="238" width="142" height="134" fill="#2A2622" fillOpacity="0.82" />
          <polygon
            points="352,238 494,238 456,372 312,372"
            fill="#181715"
            fillOpacity="0.18"
          />
          {/* Subtle Warm Interior Glow */}
          <rect x="378" y="264" width="88" height="108" fill="#F2E7D5" fillOpacity="0.22" />

          {/* Soft Palm Frond Diagonal Architectural Shadow */}
          <g fill="#181715" fillOpacity="0.08">
            <path d="M580 388c38-28 96-36 168-14-56 14-112 22-168 14Z" />
            <path d="M610 404c42-22 104-22 162 4-54 10-108 10-162-4Z" />
          </g>

          {/* Dynamic Finish Sheen Sweep */}
          <rect
            x="270"
            y="84"
            width="392"
            height="284"
            fill="url(#sun-sweep)"
            className={`transition-opacity duration-500 ${sheenOpacity}`}
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="lobby-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C9BFA9" />
              <stop offset="100%" stopColor="#DFD6C7" />
            </linearGradient>
            <linearGradient id="lobby-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#181715" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Ceiling Plane */}
          <polygon points="0,0 800,0 680,82 120,82" fill="#E8E1D5" />
          {/* Linear Cove Lighting */}
          <rect x="148" y="70" width="504" height="5" rx="2.5" fill="#FFF7DF" />

          {/* Left & Right Perspective Side Walls */}
          <polygon
            points="0,0 120,82 120,390 0,500"
            style={{
              fill: hex,
              transition: "fill 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          <polygon points="0,0 120,82 120,390 0,500" fill="#181715" fillOpacity="0.14" />

          <polygon
            points="800,0 680,82 680,390 800,500"
            style={{
              fill: hex,
              transition: "fill 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          <polygon points="800,0 680,82 680,390 800,500" fill="#181715" fillOpacity="0.22" />

          {/* Main Painted Feature Wall */}
          <rect
            x="120"
            y="82"
            width="560"
            height="308"
            style={{
              fill: hex,
              transition: "fill 500ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />

          {/* Recessed Architectural Arch Alcove */}
          <path
            d="M275 390V205c0-69 56-125 125-125s125 56 125 125v185H275Z"
            fill="#181715"
            fillOpacity="0.14"
          />
          <path
            d="M300 390V212c0-55 45-100 100-100s100 45 100 100v178H300Z"
            fill="#E8E1D5"
            fillOpacity="0.34"
          />

          {/* Honed Travertine Reception Bench & Plinth */}
          <polygon points="0,500 120,390 680,390 800,500" fill="url(#lobby-floor)" />
          <rect x="292" y="346" width="216" height="44" rx="4" fill="#CFC4B2" />
          <rect x="292" y="346" width="216" height="8" fill="#EAE3D7" />

          {/* Dynamic Finish Sheen Overlay */}
          <rect
            x="120"
            y="82"
            width="560"
            height="308"
            fill="url(#lobby-sheen)"
            className={`transition-opacity duration-500 ${sheenOpacity}`}
          />
        </svg>
      )}
    </div>
  );
}

export function JotunColorStudio() {
  const { lang, t } = useLanguage();
  const { openQuoteDrawer } = useQuoteDrawer();

  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [selectedSwatchId, setSelectedSwatchId] = useState<string>(
    jotunSwatches[0].id
  );
  const [viewMode, setViewMode] = useState<ViewMode>("exterior");
  const [finishIdx, setFinishIdx] = useState(0);
  const [systemIdx, setSystemIdx] = useState(0);
  const [branchIdx, setBranchIdx] = useState(0);

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: t.studioFilterAll },
    { id: "exterior", label: t.studioFilterExterior },
    { id: "interior", label: t.studioFilterInterior },
    { id: "industrial", label: t.studioFilterIndustrial },
  ];

  const visibleSwatches: JotunSwatchItem[] =
    activeFilter === "all"
      ? jotunSwatches
      : jotunSwatches.filter((sw) => sw.category === activeFilter);

  const activeSwatch =
    jotunSwatches.find((sw) => sw.id === selectedSwatchId) ?? jotunSwatches[0];

  const finishes: { key: FinishKey; label: string }[] = [
    { key: "extreme", label: t.studioFinishExtreme },
    { key: "matt", label: t.studioFinishRichMatt },
    { key: "silk", label: t.studioFinishSilk },
  ];

  const systems = [t.studioSystemMultiColor, t.studioSystemHeatReflective];

  const branches: { value: QuoteBranch; label: string }[] = [
    { value: "jubail-main", label: t.studioBranchJubail },
    { value: "jotun-dammam", label: t.studioBranchDammam },
  ];

  const activeFinish = finishes[finishIdx] ?? finishes[0];
  const activeSystem = systems[systemIdx] ?? systems[0];
  const activeBranch = branches[branchIdx] ?? branches[0];

  const handleFilterChange = (tabId: FilterTab) => {
    setActiveFilter(tabId);
    if (tabId !== "all") {
      const firstInCategory = jotunSwatches.find((sw) => sw.category === tabId);
      if (firstInCategory && activeSwatch.category !== tabId) {
        setSelectedSwatchId(firstInCategory.id);
      }
    }
  };

  return (
    <SectionReveal
      id="jotun-studio"
      className="z-30 bg-travertine py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Editorial Split Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl">
            <motion.span
              initial={{ y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-turquoise-hover uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
              <span>{t.studioEyebrow}</span>
            </motion.span>

            <h2 className="mt-3 text-balance text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.5,
                  delay: 0.05,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="block text-charcoal"
              >
                {t.studioHeadingLead}
              </motion.span>
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.5,
                  delay: 0.17,
                  ease: ARCHITECTURAL_EASE,
                }}
                className="mt-0.5 block font-serif font-normal text-charcoal/70 italic"
              >
                {t.studioHeadingAccent}
              </motion.span>
            </h2>
          </div>

          <motion.div
            initial={{ y: 14, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.22, ease: ARCHITECTURAL_EASE }}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-hairline bg-travertine-light/85 px-4 py-2.5 shadow-sm backdrop-blur-md"
          >
            <span
              aria-hidden
              className="h-2 w-2 shrink-0 rounded-full bg-[#009E8E]"
            />
            <span className="text-xs font-semibold text-charcoal">
              {t.studioPaletteLabel}
            </span>
          </motion.div>
        </div>

        {/* 2-Column Interactive Studio Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column (lg:col-span-6): Category Tabs & 20-Swatch Architectural Grid */}
          <div className="lg:col-span-6">
            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label={t.studioEyebrow}
              className="mb-5 flex flex-wrap items-center gap-2"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-150 ${
                      isActive
                        ? "border-[#181715] bg-[#181715] text-travertine-light shadow-sm"
                        : "border-hairline bg-travertine-light/70 text-charcoal-muted hover:border-turquoise/55 hover:text-charcoal"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 4 x 5 Architectural Swatch Grid */}
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
              {visibleSwatches.map((swatch) => {
                const isSelected = swatch.id === activeSwatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedSwatchId(swatch.id)}
                    aria-pressed={isSelected}
                    aria-label={`${swatch.name[lang]} ${swatch.code}`}
                    className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-travertine-light text-start transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? "border-[#009E8E] ring-2 ring-[#009E8E] ring-offset-2 ring-offset-[#E8E1D5]"
                        : "border-[#181715]/10 hover:border-[#009E8E]/55"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="block h-14 w-full sm:h-16"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="flex flex-1 flex-col justify-between px-2 py-2">
                      <span className="line-clamp-1 text-[10px] leading-tight font-semibold text-charcoal">
                        {swatch.name[lang]}
                      </span>
                      <span
                        dir="ltr"
                        className="mt-0.5 block font-mono text-[9px] font-medium text-charcoal-muted"
                      >
                        {swatch.code}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column (lg:col-span-6): Live Surface Visualizer, Spec Selectors & Quote CTA */}
          <div className="lg:col-span-6">
            {/* Interactive Architectural Visualizer */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-hairline shadow-[0_24px_54px_-30px_rgba(24,23,21,0.3)]">
              <ArchitecturalVisualizer
                hex={activeSwatch.hex}
                viewMode={viewMode}
                finish={activeFinish.key}
              />

              {/* Top-End Pill Toggle: Exterior Facade vs Interior Lobby */}
              <div className="absolute end-3.5 top-3.5 z-10 inline-flex items-center rounded-full border border-[#181715]/12 bg-[#FAF8F5]/90 p-1 shadow-sm backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setViewMode("exterior")}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                    viewMode === "exterior"
                      ? "bg-[#181715] text-travertine-light"
                      : "text-charcoal-muted hover:text-charcoal"
                  }`}
                >
                  {t.studioViewExterior}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("interior")}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                    viewMode === "interior"
                      ? "bg-[#181715] text-travertine-light"
                      : "text-charcoal-muted hover:text-charcoal"
                  }`}
                >
                  {t.studioViewInterior}
                </button>
              </div>

              {/* Floating Bottom-Start Active Shade, Code & SRI Tag */}
              <div className="absolute start-3.5 bottom-3.5 z-10 flex items-center gap-2.5 rounded-2xl border border-[#181715]/12 bg-[#FAF8F5]/92 px-3.5 py-2 shadow-sm backdrop-blur-md">
                <span
                  aria-hidden
                  className="h-5 w-5 shrink-0 rounded-full border border-[#181715]/15 transition-colors duration-300"
                  style={{ backgroundColor: activeSwatch.hex }}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-xs font-bold text-[#181715]">
                      {activeSwatch.name[lang]}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] font-semibold text-charcoal-muted"
                    >
                      {activeSwatch.code}
                    </span>
                  </div>
                  <span className="block font-mono text-[10px] font-semibold text-[#009E8E]">
                    {t.studioSriLabel} {activeSwatch.sri}
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Interactive Spec Pills Beneath the Preview */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {/* FINISH */}
              <button
                type="button"
                onClick={() =>
                  setFinishIdx((prev) => (prev + 1) % finishes.length)
                }
                title={t.studioClickHint}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-hairline bg-travertine-light p-3.5 text-start transition-colors duration-150 hover:border-[#009E8E]/60"
              >
                <span className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-charcoal-muted uppercase">
                  <span>{t.studioSpecFinishLabel}</span>
                  <RefreshCw
                    aria-hidden
                    className="h-3 w-3 text-charcoal-muted transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#009E8E]"
                  />
                </span>
                <span className="mt-1.5 text-xs font-bold text-charcoal">
                  {activeFinish.label}
                </span>
              </button>

              {/* SYSTEM */}
              <button
                type="button"
                onClick={() =>
                  setSystemIdx((prev) => (prev + 1) % systems.length)
                }
                title={t.studioClickHint}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-hairline bg-travertine-light p-3.5 text-start transition-colors duration-150 hover:border-[#009E8E]/60"
              >
                <span className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-charcoal-muted uppercase">
                  <span>{t.studioSpecSystemLabel}</span>
                  <RefreshCw
                    aria-hidden
                    className="h-3 w-3 text-charcoal-muted transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#009E8E]"
                  />
                </span>
                <span className="mt-1.5 text-xs font-bold text-charcoal">
                  {activeSystem}
                </span>
              </button>

              {/* BRANCH */}
              <button
                type="button"
                onClick={() =>
                  setBranchIdx((prev) => (prev + 1) % branches.length)
                }
                title={t.studioClickHint}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-hairline bg-travertine-light p-3.5 text-start transition-colors duration-150 hover:border-[#009E8E]/60"
              >
                <span className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-charcoal-muted uppercase">
                  <span>{t.studioSpecBranchLabel}</span>
                  <RefreshCw
                    aria-hidden
                    className="h-3 w-3 text-charcoal-muted transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#009E8E]"
                  />
                </span>
                <span className="mt-1.5 text-xs font-bold text-charcoal">
                  {activeBranch.label}
                </span>
              </button>
            </div>

            {/* Primary Action Pill */}
            <button
              id="studio-order-quote-btn"
              type="button"
              onClick={() =>
                openQuoteDrawer({
                  category: "paints",
                  branch: activeBranch.value,
                  prefillNotes: `${activeSwatch.name[lang]} (${activeSwatch.code}) — ${activeFinish.label} · ${activeSystem} · ${activeBranch.label}`,
                })
              }
              className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#181715] px-6 py-3.5 text-sm font-semibold text-travertine-light shadow-[0_14px_30px_-16px_rgba(24,23,21,0.55)] transition-colors duration-150 hover:bg-[#009E8E] hover:text-[#181715]"
            >
              <span>{t.studioOrderCta}</span>
              <ArrowUpRight
                className="h-4 w-4 rtl:-scale-x-100"
                aria-hidden
              />
            </button>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
