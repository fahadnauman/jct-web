"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawer";
import { SectionReveal } from "@/components/SectionReveal";
import { type JctBranchId, jctBranches } from "@/lib/i18n";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

interface BranchShowcaseProps {
  selectedBranchId: JctBranchId;
  onSelectBranch: (id: JctBranchId) => void;
}

export function BranchShowcase({
  selectedBranchId,
  onSelectBranch,
}: BranchShowcaseProps) {
  const { lang, t } = useLanguage();
  const { openQuoteDrawer } = useQuoteDrawer();
  const branches = jctBranches[lang];

  const flagship =
    branches.find((b) => b.id === "jubail-main") ?? branches[0];
  const rightBranches = branches.filter((b) => b.id !== "jubail-main");

  // Subtle 3D tilt for the flagship charcoal card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2.5, 2.5]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [2.5, -2.5]), {
    stiffness: 200,
    damping: 22,
  });

  const handleFlagshipMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFlagshipLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const scrollToCorridorMap = (branchId: JctBranchId) => {
    onSelectBranch(branchId);
    const mapEl = document.getElementById("corridor-map");
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const flagshipSelected = selectedBranchId === flagship.id;

  const getCardStyle = (id: JctBranchId) => {
    switch (id) {
      case "hempel-jubail":
        return {
          surface: "bg-[#009E8E] text-white border-[#008577]",
          badge: "bg-white/16 text-white border-white/25",
          mutedText: "text-white/85",
          actionPill:
            "border-white/30 bg-white/12 text-white hover:bg-white hover:text-[#181715]",
          ringOffset: "ring-offset-[#EFEAE0]",
        };
      case "jotun-dammam":
        return {
          surface: "bg-[#FACC15] text-[#181715] border-[#E5B80B]",
          badge: "bg-[#181715]/10 text-[#181715] border-[#181715]/15",
          mutedText: "text-[#181715]/80",
          actionPill:
            "border-[#181715]/20 bg-[#181715]/8 text-[#181715] hover:bg-[#181715] hover:text-[#FAF8F5]",
          ringOffset: "ring-offset-[#EFEAE0]",
        };
      default:
        return {
          surface: "bg-[#DFD6C5] text-[#181715] border-[#181715]/12",
          badge: "bg-[#EFEAE0]/90 text-[#181715] border-[#181715]/12",
          mutedText: "text-[#181715]/72",
          actionPill:
            "border-[#181715]/18 bg-[#EFEAE0]/80 text-[#181715] hover:border-[#009E8E] hover:bg-[#009E8E] hover:text-white",
          ringOffset: "ring-offset-[#EFEAE0]",
        };
    }
  };

  return (
    <SectionReveal
      id="locations"
      className="z-30 bg-travertine-light py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.span
              initial={{ y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-turquoise-hover uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
              <span>{t.branchesEyebrow}</span>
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
                {t.branchesHeadingLead}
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
                {t.branchesHeadingAccent}
              </motion.span>
            </h2>
          </div>

          <a
            href="#corridor-map"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-travertine px-4 py-2 text-xs font-semibold text-charcoal transition-colors duration-150 hover:border-[#009E8E] hover:text-[#009E8E]"
          >
            <span>{t.branchesSelectHint}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#009E8E]" aria-hidden />
          </a>
        </div>

        {/* Asymmetric Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left (lg:col-span-5): Deep Charcoal Flagship Card */}
          <div className="lg:col-span-5 [perspective:1100px]">
            <motion.article
              onClick={() => onSelectBranch(flagship.id)}
              onMouseMove={handleFlagshipMove}
              onMouseLeave={handleFlagshipLeave}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className={`flex h-full cursor-pointer flex-col justify-between rounded-[26px] border bg-[#181715] p-6 text-travertine-light transition-shadow duration-300 sm:p-8 ${
                flagshipSelected
                  ? "border-[#009E8E] ring-2 ring-[#009E8E] ring-offset-4 ring-offset-[#EFEAE0] shadow-[0_26px_60px_-24px_rgba(0,158,142,0.35)]"
                  : "border-charcoal/20 shadow-[0_22px_50px_-28px_rgba(24,23,21,0.45)]"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FACC15] uppercase">
                    <span
                      aria-hidden
                      className={`h-2 w-2 rounded-full ${
                        flagshipSelected
                          ? "bg-[#009E8E] shadow-[0_0_0_4px_rgba(0,158,142,0.28)]"
                          : "bg-white/40"
                      }`}
                    />
                    {flagship.badge}
                  </span>

                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-medium text-travertine-deep"
                  >
                    {flagship.hours}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl leading-tight font-extrabold tracking-[-0.02em] text-travertine-light sm:text-[26px]">
                  {flagship.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-travertine-deep/85">
                  {flagship.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {flagship.tags.map((tag) => (
                    <span
                      key={`${flagship.id}-${tag}`}
                      className="rounded-full border border-white/12 bg-white/6 px-3 py-1 font-mono text-[10px] font-semibold text-travertine-light/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/12 pt-5">
                <p className="flex items-start gap-2 text-xs leading-5 text-travertine-deep/80">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#009E8E]"
                    aria-hidden
                  />
                  <span>{flagship.address}</span>
                </p>

                <div
                  className="mt-5 flex flex-wrap items-center gap-2.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => scrollToCorridorMap(flagship.id)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#009E8E] px-5 py-2.5 text-xs font-bold text-[#181715] transition-colors duration-150 hover:bg-travertine-light"
                  >
                    <span>{t.branchesInspectMap}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 rtl:-scale-x-100"
                      aria-hidden
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openQuoteDrawer({
                        category: flagship.quoteCategory,
                        branch: flagship.id,
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 py-2.5 text-xs font-semibold text-travertine-light transition-colors duration-150 hover:border-white/50 hover:bg-white/15"
                  >
                    <span>{t.branchesRequestQuote}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          </div>

          {/* Right (lg:col-span-7): 3 Stacked Color-Coded Branch Cards */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {rightBranches.map((branch) => {
              const isSelected = selectedBranchId === branch.id;
              const style = getCardStyle(branch.id);

              return (
                <motion.article
                  key={branch.id}
                  onClick={() => onSelectBranch(branch.id)}
                  whileHover={{ y: -3 }}
                  animate={{ scale: isSelected ? 1.008 : 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className={`flex flex-1 cursor-pointer flex-col justify-between rounded-[24px] border p-5 transition-shadow duration-200 sm:p-6 ${style.surface} ${
                    isSelected
                      ? `ring-2 ring-[#181715] ring-offset-2 ${style.ringOffset} shadow-[0_20px_44px_-24px_rgba(24,23,21,0.3)]`
                      : "shadow-[0_12px_28px_-22px_rgba(24,23,21,0.2)]"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${style.badge}`}
                        >
                          {isSelected ? (
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 rounded-full bg-current"
                            />
                          ) : null}
                          {branch.badge}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-extrabold tracking-[-0.015em] sm:text-xl">
                        {branch.name}
                      </h3>
                      <p className={`mt-1.5 text-sm leading-6 ${style.mutedText}`}>
                        {branch.summary}
                      </p>
                    </div>

                    <div
                      className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToCorridorMap(branch.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors duration-150 ${style.actionPill}`}
                      >
                        <span>{t.branchesInspectMap}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openQuoteDrawer({
                            category: branch.quoteCategory,
                            branch: branch.id,
                          })
                        }
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors duration-150 ${style.actionPill}`}
                      >
                        <span>{t.branchesRequestQuote}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/12 pt-3 text-xs">
                    <span className={`flex items-center gap-1.5 ${style.mutedText}`}>
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span>{branch.address}</span>
                    </span>
                    <span dir="ltr" className={`font-mono text-[11px] font-semibold ${style.mutedText}`}>
                      {branch.hours}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
