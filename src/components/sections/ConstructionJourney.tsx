"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ClipboardList,
  Copy,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import {
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { type BoqItem, useQuoteDrawer } from "@/components/QuoteDrawer";
import { SectionHeaderReveal, SectionReveal } from "@/components/SectionReveal";
import {
  jctBranches,
  type JourneyHotspot,
  type JourneyStageData,
  type JourneyStageId,
  journeyStages,
  type ProjectScaleId,
  projectScales,
} from "@/lib/i18n";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;
const GUIDE_STEP_SECONDS = 6;
const emptySubscribe = () => () => {};

function calcEstQty(baseQty: number, multiplier: number): number {
  return Math.max(1, Math.round(baseQty * multiplier));
}

function StageVectorCutawayFallback({ stage }: { stage: JourneyStageData }) {
  return (
    <svg
      viewBox="0 0 800 600"
      aria-hidden
      className="h-full w-full select-none"
    >
      <polygon
        points="80,410 400,260 720,410 400,545"
        fill="#D2C7B4"
        stroke="#181715"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      <polygon
        points="150,380 400,262 400,115 150,232"
        fill="#DDD4C5"
        stroke="#181715"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      <polygon
        points="400,262 650,380 650,232 400,115"
        fill="#CFC4B2"
        stroke="#181715"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      <text
        x="400"
        y="310"
        textAnchor="middle"
        fill="#009E8E"
        fontSize="14"
        fontWeight="700"
        fontFamily="monospace"
      >
        {stage.eyebrow}
      </text>
    </svg>
  );
}

interface InteractiveCutawayCanvasProps {
  stage: JourneyStageData;
  imageAlt: string;
  activeHotspotIdx: number;
  isAutoFocused: boolean;
  onSelectHotspot: (index: number) => void;
  onResetZoom: () => void;
  resetZoomLabel: string;
  hasImageError: boolean;
  onImageError: (src: string) => void;
  imageClassName: string;
  zoomScale?: number;
  ringLayoutId: string;
}

/**
 * Interactive 3D cutaway viewport with smart auto-zoom focus toward the
 * selected miniature tool and dimmed unselected pins to avoid visual clutter.
 */
function InteractiveCutawayCanvas({
  stage,
  imageAlt,
  activeHotspotIdx,
  isAutoFocused,
  onSelectHotspot,
  onResetZoom,
  resetZoomLabel,
  hasImageError,
  onImageError,
  imageClassName,
  zoomScale = 1,
  ringLayoutId,
}: InteractiveCutawayCanvasProps) {
  const activeHotspot = stage.hotspots[activeHotspotIdx] ?? stage.hotspots[0];
  const effectiveScale = isAutoFocused ? Math.max(1.32, zoomScale) : zoomScale;
  const panXPercent = isAutoFocused ? (50 - activeHotspot.xPercent) * 0.42 : 0;
  const panYPercent = isAutoFocused ? (50 - activeHotspot.yPercent) * 0.42 : 0;
  const isZoomed = isAutoFocused || zoomScale !== 1;

  return (
    <div
      dir="ltr"
      className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl"
    >
      {isZoomed ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onResetZoom();
          }}
          className="absolute end-3 top-3 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#181715]/15 bg-[#FAF8F5]/95 px-3 py-1.5 font-mono text-[10px] font-bold text-[#181715] shadow-md backdrop-blur-md transition-colors hover:border-[#009E8E] hover:bg-[#009E8E] hover:text-white"
        >
          <RotateCcw className="h-3 w-3" aria-hidden />
          <span>{resetZoomLabel}</span>
        </button>
      ) : null}

      <motion.div
        animate={{
          scale: effectiveScale,
          x: `${panXPercent}%`,
          y: `${panYPercent}%`,
        }}
        transition={{ duration: 0.48, ease: ARCHITECTURAL_EASE }}
        className="relative inline-block max-w-full origin-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            className="relative"
          >
            {hasImageError ? (
              <div className="aspect-[4/3] w-full max-w-[700px]">
                <StageVectorCutawayFallback stage={stage} />
              </div>
            ) : (
              <Image
                src={stage.imageSrc}
                alt={imageAlt}
                width={1024}
                height={768}
                sizes="(min-width: 1024px) 780px, 94vw"
                onError={() => onImageError(stage.imageSrc)}
                className={imageClassName}
                priority
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Interactive Numbered Tool Pins (01-07) */}
        {stage.hotspots.map((hotspot, index) => {
          const isActive = index === activeHotspotIdx;
          const dimUnselected = isAutoFocused && !isActive;

          return (
            <button
              key={hotspot.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(index);
              }}
              aria-label={`${hotspot.number} ${hotspot.name}`}
              aria-pressed={isActive}
              style={{
                left: `${hotspot.xPercent}%`,
                top: `${hotspot.yPercent}%`,
              }}
              className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 focus:outline-none ${
                dimUnselected
                  ? "scale-90 opacity-40 hover:scale-105 hover:opacity-100"
                  : "opacity-100"
              }`}
            >
              {isActive ? (
                <>
                  <motion.span
                    initial={{ scale: 0.85, opacity: 0.75 }}
                    animate={{ scale: 1.85, opacity: 0 }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                    aria-hidden
                    className="absolute -inset-2 rounded-full border-2 border-[#009E8E]"
                  />
                  <motion.span
                    layoutId={ringLayoutId}
                    transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                    aria-hidden
                    className="absolute -inset-2 rounded-full border-2 border-[#009E8E] bg-[#009E8E]/15 shadow-[0_0_0_5px_rgba(0,158,142,0.18)]"
                  />
                </>
              ) : (
                <span
                  aria-hidden
                  className="absolute -inset-1.5 rounded-full border border-[#181715]/25 bg-[#FAF8F5]/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              )}

              <span
                className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[10px] font-bold shadow-md transition-all duration-200 sm:h-8 sm:w-8 sm:text-[11px] ${
                  isActive
                    ? "scale-110 border-[#009E8E] bg-[#009E8E] text-white"
                    : "border-[#181715]/20 bg-[#FAF8F5]/95 text-[#181715] group-hover:border-[#009E8E] group-hover:text-[#009E8E]"
                }`}
              >
                {hotspot.number}
              </span>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}

interface BoqBuilderCardProps {
  stage: JourneyStageData;
  hotspot: JourneyHotspot;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  qty: number;
  estQty: number;
  onQtyChange: (qty: number) => void;
  onUseEstQty: () => void;
  onAddToBoq: () => void;
  justAdded: boolean;
  branchShortName: string;
  compact?: boolean;
}

/**
 * Reusable B2B Estimator & BOQ Builder card rendered inside both the main
 * 3D viewport and the full-screen Explorer modal.
 */
function BoqBuilderCard({
  hotspot,
  selectedBrand,
  onSelectBrand,
  qty,
  estQty,
  onQtyChange,
  onUseEstQty,
  onAddToBoq,
  justAdded,
  branchShortName,
  compact = false,
}: BoqBuilderCardProps) {
  const { t } = useLanguage();

  return (
    <div
      className={`rounded-[22px] border border-[#181715]/12 bg-[#FAF8F5]/94 shadow-sm backdrop-blur-md ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      {/* Header Row: Index + Standard + Stocking Hub */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex rounded-full bg-[#009E8E] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
            {hotspot.number}
          </span>
          <span className="rounded-full border border-[#009E8E]/25 bg-[#009E8E]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#008274]">
            {hotspot.standard}
          </span>
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#181715]/60">
          {branchShortName}
        </span>
      </div>

      <h4
        className={`mt-2.5 font-extrabold tracking-tight text-[#181715] ${
          compact ? "text-base" : "text-lg sm:text-xl"
        }`}
      >
        {hotspot.name}
      </h4>
      <p className="mt-1 text-xs leading-5 text-[#181715]/72">
        {hotspot.summary}
      </p>

      {/* Brand / Spec Grade Selector Pills */}
      <div className="mt-3.5">
        <span className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#181715]/55 uppercase">
          {t.journeyBrandLabel}
        </span>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {hotspot.brandOptions.map((brand) => {
            const isSelected = brand === selectedBrand;
            return (
              <button
                key={`${hotspot.id}-${brand}`}
                type="button"
                onClick={() => onSelectBrand(brand)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  isSelected
                    ? "border-[#181715] bg-[#181715] text-white"
                    : "border-[#181715]/15 bg-[#E8E1D5]/70 text-[#181715] hover:border-[#009E8E]"
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity Stepper + Est. Qty Pill + Add to Project BOQ CTA */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#181715]/10 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-[#181715]/15 bg-[#E8E1D5]/65 p-0.5">
            <button
              type="button"
              onClick={() => onQtyChange(Math.max(1, qty - 1))}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#181715] transition-colors hover:bg-white"
            >
              <Minus className="h-3 w-3" aria-hidden />
            </button>
            <span
              dir="ltr"
              className="min-w-[36px] px-1.5 text-center font-mono text-xs font-bold text-[#181715]"
            >
              {qty}
            </span>
            <button
              type="button"
              onClick={() => onQtyChange(qty + 1)}
              aria-label="Increase quantity"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#181715] transition-colors hover:bg-white"
            >
              <Plus className="h-3 w-3" aria-hidden />
            </button>
          </div>

          <span className="font-mono text-[11px] font-semibold text-[#181715]/70">
            {hotspot.unit}
          </span>

          {qty !== estQty ? (
            <button
              type="button"
              onClick={onUseEstQty}
              className="cursor-pointer rounded-full border border-[#009E8E]/35 bg-[#009E8E]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#008274] hover:bg-[#009E8E] hover:text-white"
            >
              {t.journeyUseEstQtyBtn} ({estQty})
            </button>
          ) : (
            <span className="rounded-full bg-[#009E8E]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#008274]">
              {t.journeyEstQtyLabel}: {estQty}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onAddToBoq}
          className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-150 ${
            justAdded
              ? "bg-[#169C53]"
              : "bg-[#009E8E] hover:bg-[#008577]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden />
              <span>{t.journeyAddedToBoqBtn}</span>
            </>
          ) : (
            <span>{t.journeyAddToBoqBtn}</span>
          )}
        </button>
      </div>
    </div>
  );
}

export function ConstructionJourney() {
  const { lang, isRtl, t } = useLanguage();
  const {
    openQuoteDrawer,
    boqItems,
    addOrUpdateBoqItem,
    updateBoqItemQty,
    removeBoqItem,
    clearBoq,
    formatBoqText,
  } = useQuoteDrawer();

  const stages = journeyStages[lang];
  const scales = projectScales[lang];
  const branches = jctBranches[lang];

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [scaleId, setScaleId] = useState<ProjectScaleId>("villa");
  const [activeStageId, setActiveStageId] =
    useState<JourneyStageId>("stage-01");
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);
  const [isAutoFocused, setIsAutoFocused] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const [isBoqOpen, setIsBoqOpen] = useState(false);
  const [isGuideActive, setIsGuideActive] = useState(false);
  const [guideTick, setGuideTick] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [selectedBrands, setSelectedBrands] = useState<Record<string, string>>(
    {}
  );
  const [customQtys, setCustomQtys] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [copiedBoq, setCopiedBoq] = useState(false);

  // Interactive 3D Pointer-Tilt for Main Screen 3D Stage Card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMainCardMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMainCardLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const activeScale = scales.find((s) => s.id === scaleId) ?? scales[0];
  const activeStageIndex = Math.max(
    0,
    stages.findIndex((stage) => stage.id === activeStageId)
  );
  const activeStage = stages[activeStageIndex] ?? stages[0];
  const hotspots = activeStage.hotspots;
  const activeHotspot: JourneyHotspot =
    hotspots[activeHotspotIdx] ?? hotspots[0];
  const totalStageSeconds = hotspots.length * GUIDE_STEP_SECONDS;

  const estQty = calcEstQty(activeHotspot.baseQty, activeScale.multiplier);
  const currentBrand =
    selectedBrands[activeHotspot.id] ?? activeHotspot.brandOptions[0];
  const currentQty = customQtys[activeHotspot.id] ?? estQty;
  const activeBranchShort =
    branches.find((b) => b.id === activeHotspot.branchId)?.shortName ??
    branches[0].shortName;

  const markImageFailed = useCallback((src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const handleSelectScale = useCallback((nextScale: ProjectScaleId) => {
    setScaleId(nextScale);
    setCustomQtys({});
  }, []);

  const handleSelectStage = useCallback((stageId: JourneyStageId) => {
    setActiveStageId(stageId);
    setActiveHotspotIdx(0);
    setIsAutoFocused(false);
    setGuideTick(0);
  }, []);

  const handleNextStage = useCallback(() => {
    const nextStage = stages[(activeStageIndex + 1) % stages.length] ?? stages[0];
    setActiveStageId(nextStage.id);
    setActiveHotspotIdx(0);
    setIsAutoFocused(false);
    setGuideTick(0);
  }, [stages, activeStageIndex]);

  const openExplorer = useCallback((stageId?: JourneyStageId) => {
    if (stageId) {
      setActiveStageId(stageId);
    }
    setZoomScale(1);
    setGuideTick(0);
    setIsGuideActive(false);
    setIsExplorerOpen(true);
  }, []);

  const closeExplorer = useCallback(() => {
    setIsGuideActive(false);
    setIsExplorerOpen(false);
  }, []);

  const handleSelectHotspot = useCallback((index: number) => {
    setActiveHotspotIdx(index);
    setIsAutoFocused(true);
    setGuideTick(index * GUIDE_STEP_SECONDS);
  }, []);

  const handleResetZoom = useCallback(() => {
    setIsAutoFocused(false);
    setZoomScale(1);
  }, []);

  const handleToggleGuide = useCallback(() => {
    setIsGuideActive((prev) => !prev);
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomScale((prev) => Math.min(1.5, Number((prev + 0.15).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomScale((prev) => Math.max(0.85, Number((prev - 0.15).toFixed(2))));
  }, []);

  const handleAddToBoq = useCallback(() => {
    const item: BoqItem = {
      id: activeHotspot.id,
      stageId: activeStage.id,
      stageTitle: activeStage.tabLabel,
      name: activeHotspot.name,
      selectedBrand: currentBrand,
      qty: currentQty,
      unit: activeHotspot.unit,
      branchId: activeHotspot.branchId,
      standard: activeHotspot.standard,
    };
    addOrUpdateBoqItem(item);
    setJustAddedId(activeHotspot.id);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === activeHotspot.id ? null : prev));
    }, 1800);
  }, [
    activeHotspot,
    activeStage,
    currentBrand,
    currentQty,
    addOrUpdateBoqItem,
  ]);

  const handleCopyBoq = useCallback(async () => {
    const text = formatBoqText(
      lang,
      `${activeScale.label} ${activeScale.areaLabel}`
    );
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBoq(true);
      window.setTimeout(() => setCopiedBoq(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }, [formatBoqText, lang, activeScale]);

  const handleSubmitFullBoq = useCallback(() => {
    const summaryText = formatBoqText(
      lang,
      `${activeScale.label} ${activeScale.areaLabel}`
    );
    const primaryBranch = boqItems[0]?.branchId ?? "jubail-main";
    setIsBoqOpen(false);
    setIsGuideActive(false);
    setIsExplorerOpen(false);
    openQuoteDrawer({
      category: "custom",
      branch: primaryBranch,
      prefillNotes: summaryText || activeStage.prefillNote,
    });
  }, [
    formatBoqText,
    lang,
    activeScale,
    boqItems,
    openQuoteDrawer,
    activeStage.prefillNote,
  ]);

  // Body scroll lock & Esc handler while Explorer modal or BOQ panel is open
  useEffect(() => {
    if (!isExplorerOpen && !isBoqOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isBoqOpen) {
          setIsBoqOpen(false);
        } else {
          closeExplorer();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExplorerOpen, isBoqOpen, closeExplorer]);

  // Guide Me: auto-advance every 6s across all 7 tools, then transition to next stage
  useEffect(() => {
    if (!isExplorerOpen || !isGuideActive) return;

    const timer = window.setInterval(() => {
      setGuideTick((prev) => {
        const next = prev + 1;
        if (next >= totalStageSeconds) {
          const nextStage =
            stages[(activeStageIndex + 1) % stages.length] ?? stages[0];
          setActiveStageId(nextStage.id);
          setActiveHotspotIdx(0);
          setIsAutoFocused(true);
          return 0;
        }
        setActiveHotspotIdx(Math.floor(next / GUIDE_STEP_SECONDS));
        setIsAutoFocused(true);
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [
    isExplorerOpen,
    isGuideActive,
    totalStageSeconds,
    stages,
    activeStageIndex,
  ]);

  const progressPercent = Math.min(
    100,
    ((guideTick + (isGuideActive ? 1 : GUIDE_STEP_SECONDS)) /
      totalStageSeconds) *
      100
  );

  const stageBadgeNumber = String(activeStageIndex + 1).padStart(2, "0");
  const modalStageBadge = `${t.journeyStageBadgePrefix} ${stageBadgeNumber} ${t.journeyStageBadgeOf} • ${activeStage.tabLabel.replace(/^\d+\s*/, "")}`;

  // Group BOQ items by stage for the slide-over BOQ Summary Panel
  const groupedBoq = stages
    .map((st) => ({
      stage: st,
      items: boqItems.filter((item) => item.stageId === st.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <SectionReveal
      id="catalog"
      className="z-20 bg-travertine py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeaderReveal
          eyebrow={t.journeyEyebrow}
          eyebrowIcon={
            <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
          }
          line1={t.journeyHeadingLead}
          line2={t.journeyHeadingAccent}
          italicLine2
          className="mb-8"
        />

        {/* Top Bar: Stage Switcher Tabs + Project Scale Switcher + Project BOQ (N) */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#181715]/10 pb-6 lg:flex-row lg:items-center">
          {/* 3 Stage Switcher Tabs */}
          <div
            role="tablist"
            aria-label={t.journeyEyebrow}
            className="flex flex-wrap items-center gap-2"
          >
            {stages.map((stage) => {
              const isActive = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectStage(stage.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs font-semibold tracking-tight transition-all duration-200 ${
                    isActive
                      ? "border-charcoal bg-charcoal text-travertine-light shadow-sm"
                      : "border-hairline bg-travertine-light/70 text-charcoal-muted hover:border-turquoise/55 hover:text-charcoal"
                  }`}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Project Scale Switcher + Live Project BOQ (N) Pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-hairline bg-travertine-light/85 p-1">
              <span className="px-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-charcoal-muted uppercase">
                {t.journeyScaleLabel}
              </span>
              {scales.map((sc) => {
                const isScaleActive = sc.id === scaleId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScale(sc.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                      isScaleActive
                        ? "bg-[#009E8E] text-white shadow-xs"
                        : "text-charcoal-muted hover:text-charcoal"
                    }`}
                  >
                    {sc.label}{" "}
                    <span className="font-mono text-[10px] opacity-85">
                      ({sc.areaLabel})
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsBoqOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#181715]/15 bg-[#181715] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#009E8E]"
            >
              <ClipboardList className="h-3.5 w-3.5" aria-hidden />
              <span>
                {t.journeyProjectBoqBtn} ({boqItems.length})
              </span>
            </button>
          </div>
        </div>

        {/* 2-Column Interactive Split: Expanded 3D Viewport (lg:col-span-7) + Specs & 7-Tool Sync (lg:col-span-5) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column (lg:col-span-7): Expanded Live 3D Cutaway + Auto-Zoom + Floating BOQ Card + Next Stage */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleMainCardMove}
              onMouseLeave={handleMainCardLeave}
              className="[perspective:1200px]"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative overflow-hidden rounded-[26px] border border-[#181715]/10 bg-[#E3DACB]/70 p-3 shadow-[0_24px_56px_-30px_rgba(24,23,21,0.28)] sm:p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-2 px-1">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.15em] text-[#181715]/60 uppercase">
                    {activeStage.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={() => openExplorer(activeStage.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#181715]/15 bg-[#FAF8F5]/92 px-3.5 py-1.5 text-[11px] font-bold text-[#181715] backdrop-blur-md transition-colors duration-150 hover:border-[#009E8E] hover:bg-[#009E8E] hover:text-white"
                  >
                    <span>{t.journeyExplore3dCta}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 rtl:-scale-x-100"
                      aria-hidden
                    />
                  </button>
                </div>

                <InteractiveCutawayCanvas
                  stage={activeStage}
                  imageAlt={t.journeyStageCutawayAlt}
                  activeHotspotIdx={activeHotspotIdx}
                  isAutoFocused={isAutoFocused}
                  onSelectHotspot={handleSelectHotspot}
                  onResetZoom={handleResetZoom}
                  resetZoomLabel={t.journeyResetZoomBtn}
                  hasImageError={Boolean(failedSrcs[activeStage.imageSrc])}
                  onImageError={markImageFailed}
                  imageClassName="aspect-[4/3] w-full object-contain mix-blend-multiply select-none"
                  ringLayoutId="main-stage-target-ring"
                />

                {/* Compact Floating BOQ Builder Card Inside Main 3D Viewport */}
                <div className="mt-3">
                  <BoqBuilderCard
                    stage={activeStage}
                    hotspot={activeHotspot}
                    selectedBrand={currentBrand}
                    onSelectBrand={(brand) =>
                      setSelectedBrands((prev) => ({
                        ...prev,
                        [activeHotspot.id]: brand,
                      }))
                    }
                    qty={currentQty}
                    estQty={estQty}
                    onQtyChange={(q) =>
                      setCustomQtys((prev) => ({
                        ...prev,
                        [activeHotspot.id]: q,
                      }))
                    }
                    onUseEstQty={() =>
                      setCustomQtys((prev) => ({
                        ...prev,
                        [activeHotspot.id]: estQty,
                      }))
                    }
                    onAddToBoq={handleAddToBoq}
                    justAdded={justAddedId === activeHotspot.id}
                    branchShortName={activeBranchShort}
                    compact
                  />
                </div>
              </motion.div>
            </div>

            {/* Big Prominent Next Stage → Pill Directly Below 3D Model */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleNextStage}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#009E8E] px-8 py-4 text-base font-bold text-white shadow-xl shadow-[#009E8E]/25 transition-all hover:bg-[#008577]"
              >
                <span>{activeStage.nextStageCta}</span>
              </button>
            </div>
          </div>

          {/* Right Column (lg:col-span-5): Stage Specs + Synchronized 7-Tool Pill List + Primary CTAs */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${activeStage.id}-specs`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
              >
                <span className="block font-mono text-[11px] font-semibold tracking-[0.18em] text-[#009E8E] uppercase">
                  {activeStage.eyebrow}
                </span>

                <h3 className="mt-2.5 text-balance text-2xl leading-[1.16] font-extrabold tracking-[-0.025em] text-charcoal sm:text-[28px]">
                  {activeStage.headline}
                </h3>

                <hr className="my-5 border-[#181715]/10" />

                {/* 2-Column Spec Breakdown */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-charcoal-muted uppercase">
                      {t.journeyHardwareCol}
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {activeStage.hardwareBullets.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start gap-2 text-xs leading-5 font-medium text-charcoal"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#009E8E]"
                          />
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-charcoal-muted uppercase">
                      {t.journeyCoatingsCol}
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {activeStage.coatingsBullets.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-start gap-2 text-xs leading-5 font-medium text-charcoal"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal/50"
                          />
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Synchronized 7-Item Interactive Tool Pill List with Est. Qty */}
                <div className="mt-6">
                  <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-charcoal-muted uppercase">
                    {t.journeyToolsSelectLabel}
                  </span>

                  <div className="mt-2.5 flex flex-col gap-2">
                    {hotspots.map((hotspot, index) => {
                      const isActive = index === activeHotspotIdx;
                      const itemEstQty = calcEstQty(
                        hotspot.baseQty,
                        activeScale.multiplier
                      );
                      return (
                        <button
                          key={hotspot.id}
                          type="button"
                          onClick={() => handleSelectHotspot(index)}
                          className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 text-start text-xs font-semibold transition-all duration-150 ${
                            isActive
                              ? "border-[#009E8E] bg-[#009E8E] text-white shadow-sm"
                              : "border-hairline bg-travertine-light/85 text-charcoal hover:border-[#009E8E]/55"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                                isActive
                                  ? "bg-white text-[#009E8E]"
                                  : "bg-[#E8E1D5] text-[#181715]"
                              }`}
                            >
                              {hotspot.number}
                            </span>
                            <span className="truncate">{hotspot.name}</span>
                          </span>

                          <span
                            dir="ltr"
                            className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-[#E8E1D5] text-charcoal-muted"
                            }`}
                          >
                            {itemEstQty} {hotspot.unit.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mirrored Next Stage → Pill + Request Stage Supply Quote ↗ */}
                <div className="mt-7 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleNextStage}
                    className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#009E8E] px-8 py-4 text-base font-bold text-white shadow-xl shadow-[#009E8E]/25 transition-all hover:bg-[#008577]"
                  >
                    <span>{activeStage.nextStageCta}</span>
                  </button>

                  <button
                    id={`journey-stage-quote-btn-${activeStage.id}`}
                    type="button"
                    onClick={() =>
                      openQuoteDrawer({
                        category: activeStage.quoteCategory,
                        prefillNotes:
                          boqItems.length > 0
                            ? formatBoqText(
                                lang,
                                `${activeScale.label} ${activeScale.areaLabel}`
                              )
                            : activeStage.prefillNote,
                      })
                    }
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#181715] px-6 py-3.5 text-sm font-semibold text-travertine-light shadow-[0_14px_30px_-16px_rgba(24,23,21,0.55)] transition-colors duration-150 hover:bg-[#009E8E] hover:text-white"
                  >
                    <span>{t.journeyRequestStageCta}</span>
                    <ArrowUpRight
                      className="h-4 w-4 rtl:-scale-x-100"
                      aria-hidden
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Portaled Full-Screen Interactive 3D Cutaway Explorer Modal (z-[90]) */}
      {isClient && isExplorerOpen
        ? createPortal(
            <AnimatePresence>
              {isExplorerOpen ? (
                <motion.div
                  key="journey-3d-explorer"
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeStage.eyebrow}
                  dir={isRtl ? "rtl" : "ltr"}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                  className="fixed inset-0 z-[90] flex h-[100dvh] w-screen flex-col justify-between overflow-hidden bg-[#E8E1D5]"
                >
                  {/* Row 1 (shrink-0): Top Modal Header Bar */}
                  <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#181715]/10 px-6 pt-4 pb-3">
                    {/* Left: Stage Pill Badge + Project Scale Presets + Guide Me */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#181715]/12 bg-[#FAF8F5] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#181715] uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#009E8E]" />
                        {modalStageBadge}
                      </span>

                      <div className="hidden items-center gap-1 rounded-full border border-[#181715]/12 bg-[#FAF8F5] p-1 xl:inline-flex">
                        {scales.map((sc) => (
                          <button
                            key={`modal-scale-${sc.id}`}
                            type="button"
                            onClick={() => handleSelectScale(sc.id)}
                            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                              sc.id === scaleId
                                ? "bg-[#009E8E] text-white"
                                : "text-[#181715]/65 hover:text-[#181715]"
                            }`}
                          >
                            {sc.label} ({sc.areaLabel})
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleToggleGuide}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#009E8E] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#181715]"
                      >
                        {isGuideActive ? (
                          <>
                            <Pause className="h-3.5 w-3.5" aria-hidden />
                            <span>{t.journeyPauseGuideBtn}</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" aria-hidden />
                            <span>{t.journeyGuideMeBtn}</span>
                          </>
                        )}
                      </button>

                      {/* Tour Progress Bar */}
                      <div className="hidden items-center gap-2 sm:flex">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#181715]/12">
                          <motion.div
                            className="h-full rounded-full bg-[#009E8E]"
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 0.35, ease: "linear" }}
                          />
                        </div>
                        <span
                          dir="ltr"
                          className="font-mono text-[10px] font-semibold text-[#181715]/65"
                        >
                          {activeHotspotIdx + 1}/{hotspots.length}
                        </span>
                      </div>
                    </div>

                    {/* Right: + / - Zoom + Project BOQ (N) + Next Stage + × Close */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1 rounded-full border border-[#181715]/15 bg-[#FAF8F5] p-1">
                        <button
                          type="button"
                          onClick={handleZoomOut}
                          aria-label={t.journeyZoomOutAria}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#181715] transition-colors hover:bg-[#E8E1D5]"
                        >
                          <ZoomOut className="h-3.5 w-3.5" aria-hidden />
                        </button>
                        <span
                          dir="ltr"
                          className="px-1 font-mono text-[10px] font-semibold text-[#181715]"
                        >
                          {Math.round(
                            (isAutoFocused ? Math.max(1.32, zoomScale) : zoomScale) *
                              100
                          )}
                          %
                        </span>
                        <button
                          type="button"
                          onClick={handleZoomIn}
                          aria-label={t.journeyZoomInAria}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#181715] transition-colors hover:bg-[#E8E1D5]"
                        >
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsBoqOpen(true)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#181715]/15 bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-[#181715] shadow-xs transition-colors hover:border-[#009E8E] hover:bg-[#009E8E] hover:text-white"
                      >
                        <ClipboardList className="h-3.5 w-3.5" aria-hidden />
                        <span>
                          {t.journeyProjectBoqBtn} ({boqItems.length})
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextStage}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#181715] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#009E8E]"
                      >
                        <span>{t.journeyNextStageBtn}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden
                        />
                      </button>

                      <button
                        type="button"
                        onClick={closeExplorer}
                        aria-label={t.closeLabel}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#181715]/15 bg-[#FAF8F5] text-[#181715] transition-colors duration-150 hover:bg-[#181715] hover:text-white"
                      >
                        <X className="h-4.5 w-4.5" aria-hidden />
                      </button>
                    </div>
                  </div>

                  {/* Row 2 (flex-1 min-h-0): Center Workspace (lg:col-span-7 Cutaway + lg:col-span-5 BOQ Card) */}
                  <div className="flex min-h-0 flex-1 items-center overflow-y-auto px-6 py-3">
                    <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-6 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <InteractiveCutawayCanvas
                          stage={activeStage}
                          imageAlt={t.journeyStageCutawayAlt}
                          activeHotspotIdx={activeHotspotIdx}
                          isAutoFocused={isAutoFocused}
                          onSelectHotspot={handleSelectHotspot}
                          onResetZoom={handleResetZoom}
                          resetZoomLabel={t.journeyResetZoomBtn}
                          hasImageError={Boolean(failedSrcs[activeStage.imageSrc])}
                          onImageError={markImageFailed}
                          zoomScale={zoomScale}
                          imageClassName="max-h-[58vh] w-auto object-contain mix-blend-multiply select-none"
                          ringLayoutId="modal-stage-target-ring"
                        />
                      </div>

                      <div className="lg:col-span-5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeStage.id}-${activeHotspot.id}-modal`}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{
                              duration: 0.22,
                              ease: ARCHITECTURAL_EASE,
                            }}
                          >
                            <BoqBuilderCard
                              stage={activeStage}
                              hotspot={activeHotspot}
                              selectedBrand={currentBrand}
                              onSelectBrand={(brand) =>
                                setSelectedBrands((prev) => ({
                                  ...prev,
                                  [activeHotspot.id]: brand,
                                }))
                              }
                              qty={currentQty}
                              estQty={estQty}
                              onQtyChange={(q) =>
                                setCustomQtys((prev) => ({
                                  ...prev,
                                  [activeHotspot.id]: q,
                                }))
                              }
                              onUseEstQty={() =>
                                setCustomQtys((prev) => ({
                                  ...prev,
                                  [activeHotspot.id]: estQty,
                                }))
                              }
                              onAddToBoq={handleAddToBoq}
                              justAdded={justAddedId === activeHotspot.id}
                              branchShortName={activeBranchShort}
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Row 3 (shrink-0): Unclipped Wrapped 7-Item Material Dock with Est. Qty Badges */}
                  <div className="shrink-0 border-t border-[#181715]/10 bg-[#FAF8F5]/85 px-6 py-3 backdrop-blur-md">
                    <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-center gap-2">
                      {hotspots.map((hotspot, index) => {
                        const isActive = index === activeHotspotIdx;
                        const itemEstQty = calcEstQty(
                          hotspot.baseQty,
                          activeScale.multiplier
                        );
                        return (
                          <button
                            key={hotspot.id}
                            type="button"
                            onClick={() => handleSelectHotspot(index)}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                              isActive
                                ? "border-[#009E8E] bg-[#009E8E] text-white shadow-sm"
                                : "border-[#181715]/12 bg-[#E8E1D5]/80 text-[#181715] hover:border-[#009E8E]/55"
                            }`}
                          >
                            <span className="font-mono text-[10px] font-bold">
                              {hotspot.number}
                            </span>
                            <span>{hotspot.name}</span>
                            <span
                              dir="ltr"
                              className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                                isActive
                                  ? "bg-white/20 text-white"
                                  : "bg-[#FAF8F5] text-[#181715]/70"
                              }`}
                            >
                              {itemEstQty} {hotspot.unit.split(" ")[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}

      {/* Portaled Slide-Over Project BOQ Summary Panel (z-[100]) */}
      {isClient && isBoqOpen
        ? createPortal(
            <AnimatePresence>
              {isBoqOpen ? (
                <div
                  className="fixed inset-0 z-[100] flex justify-end"
                  role="dialog"
                  aria-modal="true"
                  aria-label={t.journeyBoqTitle}
                  dir={isRtl ? "rtl" : "ltr"}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    onClick={() => setIsBoqOpen(false)}
                    className="fixed inset-0 bg-[#181715]/45 backdrop-blur-xs"
                  />

                  <motion.aside
                    initial={{ x: isRtl ? "-100%" : "100%" }}
                    animate={{ x: "0%" }}
                    exit={{ x: isRtl ? "-100%" : "100%" }}
                    transition={{ duration: 0.36, ease: ARCHITECTURAL_EASE }}
                    className="relative z-10 flex h-full w-full max-w-[520px] flex-col justify-between overflow-y-auto border-s border-[#181715]/10 bg-[#E8E1D5] p-6 shadow-2xl sm:p-8"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 border-b border-[#181715]/10 pb-5">
                        <div>
                          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#008274] uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#009E8E]" />
                            {t.journeyBoqEyebrow}
                          </span>
                          <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#181715]">
                            {t.journeyBoqTitle} ({boqItems.length})
                          </h3>
                          <p className="mt-1 text-xs text-[#181715]/70">
                            {t.journeyBoqSubtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsBoqOpen(false)}
                          aria-label={t.closeLabel}
                          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#181715]/15 bg-[#FAF8F5] text-[#181715] transition-colors hover:bg-[#181715] hover:text-white"
                        >
                          <X className="h-4 w-4" aria-hidden />
                        </button>
                      </div>

                      {boqItems.length === 0 ? (
                        <div className="mt-8 rounded-3xl border border-[#181715]/10 bg-[#FAF8F5]/80 p-8 text-center">
                          <ClipboardList
                            className="mx-auto h-9 w-9 text-[#009E8E]"
                            aria-hidden
                          />
                          <p className="mt-3 text-sm leading-6 text-[#181715]/70">
                            {t.journeyBoqEmpty}
                          </p>
                        </div>
                      ) : (
                        <div className="mt-5 space-y-5">
                          {groupedBoq.map((group) => (
                            <div key={group.stage.id}>
                              <span className="block font-mono text-[10px] font-bold tracking-[0.14em] text-[#008274] uppercase">
                                {group.stage.tabLabel}
                              </span>

                              <div className="mt-2 space-y-2.5">
                                {group.items.map((item) => (
                                  <div
                                    key={`boq-${item.id}`}
                                    className="rounded-2xl border border-[#181715]/10 bg-[#FAF8F5]/90 p-3.5"
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <h4 className="text-sm font-bold text-[#181715]">
                                          {item.name}
                                        </h4>
                                        <p className="mt-0.5 font-mono text-[11px] font-medium text-[#008274]">
                                          {item.selectedBrand} • {item.standard}
                                        </p>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => removeBoqItem(item.id)}
                                        aria-label={t.journeyBoqRemoveAria}
                                        className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#181715]/50 transition-colors hover:bg-red-500/10 hover:text-red-700"
                                      >
                                        <Trash2
                                          className="h-3.5 w-3.5"
                                          aria-hidden
                                        />
                                      </button>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between gap-2">
                                      <div className="inline-flex items-center rounded-full border border-[#181715]/15 bg-[#E8E1D5]/65 p-0.5">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateBoqItemQty(
                                              item.id,
                                              item.qty - 1
                                            )
                                          }
                                          aria-label="Decrease BOQ quantity"
                                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#181715] hover:bg-white"
                                        >
                                          <Minus
                                            className="h-3 w-3"
                                            aria-hidden
                                          />
                                        </button>
                                        <span
                                          dir="ltr"
                                          className="min-w-[30px] px-1 text-center font-mono text-xs font-bold text-[#181715]"
                                        >
                                          {item.qty}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateBoqItemQty(
                                              item.id,
                                              item.qty + 1
                                            )
                                          }
                                          aria-label="Increase BOQ quantity"
                                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#181715] hover:bg-white"
                                        >
                                          <Plus
                                            className="h-3 w-3"
                                            aria-hidden
                                          />
                                        </button>
                                      </div>

                                      <span className="font-mono text-[11px] font-semibold text-[#181715]/70">
                                        {item.unit}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {boqItems.length > 0 ? (
                      <div className="mt-6 flex flex-col gap-2.5 border-t border-[#181715]/10 pt-5">
                        <button
                          type="button"
                          onClick={handleSubmitFullBoq}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#009E8E] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#181715]"
                        >
                          <span>{t.journeyBoqSubmitBtn}</span>
                          <ArrowUpRight
                            className="h-4 w-4 rtl:-scale-x-100"
                            aria-hidden
                          />
                        </button>

                        <div className="flex gap-2.5">
                          <button
                            type="button"
                            onClick={handleCopyBoq}
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#181715]/15 bg-[#FAF8F5] px-4 py-2.5 text-xs font-bold text-[#181715] transition-colors hover:bg-[#181715] hover:text-white"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden />
                            <span>
                              {copiedBoq
                                ? t.journeyBoqCopiedBtn
                                : t.journeyBoqCopyBtn}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={clearBoq}
                            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#181715]/15 bg-transparent px-4 py-2.5 text-xs font-semibold text-[#181715]/70 transition-colors hover:border-red-600 hover:text-red-700"
                          >
                            {t.journeyBoqClearBtn}
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </motion.aside>
                </div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </SectionReveal>
  );
}
