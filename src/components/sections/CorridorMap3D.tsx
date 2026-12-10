"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawer";
import { SectionReveal } from "@/components/SectionReveal";
import { type JctBranchId, jctBranches } from "@/lib/i18n";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

const DIORAMA_PIN_COORDS: Record<
  JctBranchId,
  { left: string; top: string; panX: number; panY: number }
> = {
  "jubail-main": { left: "58%", top: "22%", panX: -24, panY: 28 },
  "hempel-jubail": { left: "54%", top: "31%", panX: -16, panY: 20 },
  "sigma-jubail": { left: "46%", top: "44%", panX: 4, panY: 4 },
  "jotun-dammam": { left: "34%", top: "66%", panX: 26, panY: -24 },
};

interface CorridorMap3DProps {
  selectedBranchId: JctBranchId;
  onSelectBranch: (id: JctBranchId) => void;
}

export function CorridorMap3D({
  selectedBranchId,
  onSelectBranch,
}: CorridorMap3DProps) {
  const { lang, t } = useLanguage();
  const { openQuoteDrawer } = useQuoteDrawer();
  const branches = jctBranches[lang];

  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) ?? branches[0];
  const activeCamera = DIORAMA_PIN_COORDS[activeBranch.id];

  return (
    <SectionReveal
      id="corridor-map"
      className="z-30 bg-travertine py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header Layout Matching Daylight 3D Store Diorama Reference */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="block font-mono text-xs font-semibold tracking-wide text-[#009E8E]">
              {t.mapEyebrow}
            </span>
            <h2 className="mt-1.5 text-balance text-2xl font-extrabold tracking-[-0.025em] text-[#181715] sm:text-3xl lg:text-[36px]">
              {t.mapHeadline}
            </h2>
          </div>

          <span
            dir="ltr"
            className="font-mono text-xs font-medium text-[#181715]/60"
          >
            {t.mapHoursHeader}
          </span>
        </div>

        {/* 3D Scale-Model Diorama Canvas & Interactive Branch Pins */}
        <div
          dir="ltr"
          className="relative h-[520px] w-full overflow-hidden rounded-[28px] border border-[#181715]/10 bg-[#ECEAE4] shadow-sm"
        >
          {/* Smooth Camera Focus Glide Container (No 3D Slab Distortion) */}
          <motion.div
            animate={{
              scale: 1.04,
              x: activeCamera.panX,
              y: activeCamera.panY,
            }}
            transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
            className="relative h-full w-full"
          >
            <Image
              src="/images/map/corridor-diorama.png"
              alt={t.mapDioramaAlt}
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="h-full w-full object-cover"
              priority
            />

            {/* 4 Interactive Branch Label + Dot Markers */}
            {branches.map((branch) => {
              const isActive = branch.id === activeBranch.id;
              const isJubailMain = branch.id === "jubail-main";
              const coords = DIORAMA_PIN_COORDS[branch.id];

              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => onSelectBranch(branch.id)}
                  aria-label={branch.pinLabel}
                  aria-pressed={isActive}
                  style={{
                    left: coords.left,
                    top: coords.top,
                  }}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                >
                  {/* Pill Label Above Dot */}
                  <span
                    dir={lang === "ar" ? "rtl" : "ltr"}
                    className={`absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 ${
                      isActive
                        ? "border-[#009E8E] bg-[#009E8E] text-white shadow-md"
                        : "border-[#181715]/10 bg-[#FAF8F5]/95 text-[#181715] shadow-sm backdrop-blur-md group-hover:border-[#009E8E]/60"
                    }`}
                  >
                    {branch.pinLabel}
                  </span>

                  {/* Pin Dot + Active Pulsing Beacon Ring */}
                  <span className="relative flex h-4 w-4 items-center justify-center">
                    {isActive ? (
                      <motion.span
                        initial={{ scale: 0.8, opacity: 0.85 }}
                        animate={{ scale: 2.3, opacity: 0 }}
                        transition={{
                          duration: 1.7,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        aria-hidden
                        className={`absolute inset-0 rounded-full border-2 ${
                          isJubailMain
                            ? "border-[#FACC15]"
                            : "border-[#009E8E]"
                        }`}
                      />
                    ) : null}

                    <span
                      className={`relative z-10 h-3.5 w-3.5 rounded-full border-2 border-white transition-transform duration-200 group-hover:scale-125 ${
                        isJubailMain
                          ? "bg-[#FACC15] shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                          : "bg-[#009E8E] shadow-[0_0_12px_rgba(0,158,142,0.85)]"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* Bottom-Right Floating Glassmorphic Card */}
          <div
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="absolute right-6 bottom-6 z-30 w-[410px] max-w-[calc(100%-3rem)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${activeBranch.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
                className="rounded-[22px] border border-white/60 bg-[#ECE8E0]/92 p-5 shadow-lg backdrop-blur-xl"
              >
                {/* Top Row: Open Now + Hours */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#009E8E]/14 px-2.5 py-1 text-[11px] font-bold text-[#008274]">
                    {t.mapOpenNowBadge}
                  </span>

                  <span
                    dir="ltr"
                    className="font-mono text-xs font-semibold text-[#181715]/70"
                  >
                    {t.mapCompactHours}
                  </span>
                </div>

                {/* Branch Details */}
                <h3 className="mt-3 text-base font-extrabold tracking-tight text-[#181715] sm:text-lg">
                  {activeBranch.dioramaTitle}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#181715]/70">
                  {activeBranch.address}
                </p>

                {/* 3 Action Buttons */}
                <div className="mt-4 grid grid-cols-[1.25fr_0.85fr_1fr] gap-2.5">
                  <a
                    href={activeBranch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FAF8F5] px-2.5 py-2.5 text-xs font-bold text-[#181715] shadow-xs transition-colors duration-150 hover:bg-[#181715] hover:text-white"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span>{t.mapGoogleMapsBtn}</span>
                  </a>

                  <a
                    href={`tel:${activeBranch.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#181715] px-2.5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors duration-150 hover:bg-[#009E8E]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span>{t.mapCallBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      openQuoteDrawer({
                        category: activeBranch.quoteCategory,
                        branch: activeBranch.id,
                      })
                    }
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#169C53] px-2.5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors duration-150 hover:bg-[#117A41]"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden
                    />
                    <span>{t.mapWhatsAppBtn}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
