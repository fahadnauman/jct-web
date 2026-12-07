"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  Crosshair,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { branches } from "@/lib/data";
import { useKsaOpenStatus } from "@/lib/ksaTime";

export function BranchesHub() {
  const { t, pick, isRtl } = useLanguage();
  const isOpen = useKsaOpenStatus();
  const reduceMotion = useReducedMotion();

  const [[selectedIndex, direction], setSelection] = useState<[number, number]>([
    0, 1,
  ]);

  const selectBranch = useCallback((idx: number) => {
    setSelection(([prev]) => {
      if (prev === idx) return [prev, 1];
      return [idx, idx > prev ? 1 : -1];
    });
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      const delta = isRtl ? -1 : 1;
      selectBranch((selectedIndex + delta + branches.length) % branches.length);
    } else if (e.key === "ArrowLeft") {
      const delta = isRtl ? 1 : -1;
      selectBranch((selectedIndex + delta + branches.length) % branches.length);
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      selectBranch(Number(e.key) - 1);
    }
  };

  const active = branches[selectedIndex];
  const dirX = direction * (isRtl ? -1 : 1);

  const statusKnown = isOpen !== null;
  const statusText = !statusKnown ? "—" : isOpen ? t.openNow : t.closedNow;
  const statusTextCompact = !statusKnown
    ? "—"
    : isOpen
      ? t.openShort
      : t.closedShort;

  return (
    <section
      id="branches"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      aria-label={t.stageHeading}
      className="relative overflow-hidden bg-carbon py-12 text-white outline-none lg:py-24"
    >
      {/* Subtle tactical grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Dynamic radial aura spotlight behind the active spotlight stage */}
      <motion.div
        aria-hidden
        animate={{ background: `radial-gradient(circle at 50% 45%, ${active.aura.glowRgba} 0%, rgba(10,10,10,0) 68%)` }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Arena Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-10">
          <div className="flex flex-col gap-1.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-accent">
              <Crosshair className="h-3.5 w-3.5" aria-hidden />
              <span>{t.stageEyebrow}</span>
            </span>
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-white md:text-4xl">
              {t.stageHeading}
            </h2>
            <p className="hidden text-sm text-on-carbon-muted lg:block">
              {t.stageHint}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-carbon-border bg-carbon-elevated px-4 py-2 text-white">
            <Clock className="h-4 w-4 text-brand" aria-hidden />
            <span className="font-mono text-xs tabular-nums">
              <span className="lg:hidden">{t.branchHoursCompact}</span>
              <span className="hidden lg:inline">{t.branchHours}</span>
            </span>
          </div>
        </div>

        {/* CENTER MAIN SPOTLIGHT STAGE */}
        <motion.div
          animate={{
            borderColor: active.aura.primary,
            boxShadow: `0 0 0 1px ${active.aura.primary}40, 0 28px 70px -24px ${active.aura.glowRgba}`,
          }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-3xl border bg-[#121313]/95 backdrop-blur-sm"
        >
          {/* Top Accent Energy Bar */}
          <motion.div
            animate={{
              background: `linear-gradient(90deg, ${active.aura.primary}, ${active.aura.secondary})`,
            }}
            transition={{ duration: 0.35 }}
            className="h-1.5 w-full"
          />

          <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            {/* LEFT STAGE PEDESTAL (5 cols) */}
            <div className="relative flex flex-col items-center justify-center rounded-2xl border border-carbon-border bg-[#0C0D0D] px-4 py-8 lg:col-span-5 lg:min-h-[380px]">
              {/* Tactical Corner Brackets */}
              <span
                className="pointer-events-none absolute start-3 top-3 h-5 w-5 border-s-2 border-t-2"
                style={{ borderColor: active.aura.primary }}
              />
              <span
                className="pointer-events-none absolute end-3 top-3 h-5 w-5 border-e-2 border-t-2"
                style={{ borderColor: active.aura.primary }}
              />
              <span
                className="pointer-events-none absolute bottom-3 start-3 h-5 w-5 border-b-2 border-s-2"
                style={{ borderColor: active.aura.primary }}
              />
              <span
                className="pointer-events-none absolute bottom-3 end-3 h-5 w-5 border-b-2 border-e-2"
                style={{ borderColor: active.aura.primary }}
              />

              {/* Slot Locked-In Tag */}
              <div
                className="mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider"
                style={{
                  backgroundColor: active.aura.badgeBg,
                  color: active.aura.badgeInk,
                }}
                dir="ltr"
              >
                <span>
                  {active.slotCode} {"//"} {t.lockedIn}
                </span>
              </div>

              {/* Animated 3D Product Entrance */}
              <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                <AnimatePresence mode="wait" custom={dirX}>
                  <motion.div
                    key={active.id}
                    custom={dirX}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: dirX * 72, scale: 0.84, rotate: -10 }
                    }
                    animate={{ opacity: 1, x: 0, scale: 1, rotate: -4 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: dirX * -56, scale: 0.88 }
                    }
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="relative z-10 flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56"
                  >
                    <motion.div
                      animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                      transition={{
                        duration: 4.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-full w-full items-center justify-center rounded-2xl bg-white p-4 shadow-2xl"
                    >
                      <Image
                        src={active.img}
                        alt={pick(active.name)}
                        width={220}
                        height={220}
                        className="h-full w-full select-none object-contain"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Pedestal Floor Glow */}
                <div
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-8 w-44 -translate-x-1/2 rounded-full blur-md"
                  style={{ backgroundColor: active.aura.glowRgba }}
                />
              </div>
            </div>

            {/* RIGHT TACTICAL INFO PANEL (7 cols) */}
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
              {/* Status & Specialty Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      isOpen === true
                        ? "bg-success-container text-on-success-container"
                        : "bg-carbon-elevated text-on-carbon-muted border border-carbon-border"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isOpen === true
                          ? "animate-pulse bg-whatsapp"
                          : "bg-on-carbon-muted"
                      }`}
                    />
                    <span className="lg:hidden">{statusTextCompact}</span>
                    <span className="hidden lg:inline">{statusText}</span>
                  </span>
                  <span
                    className="font-mono text-xs tabular-nums text-on-carbon-muted"
                    dir="ltr"
                  >
                    06:30–20:30
                  </span>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold"
                  style={{
                    borderColor: `${active.aura.primary}66`,
                    color:
                      active.aura.primary === "#FFFFFF"
                        ? "#FFFFFF"
                        : active.aura.primary,
                  }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                  <span>{pick(active.specialty)}</span>
                </span>
              </div>

              {/* Branch Title, Division & Address */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`info-${active.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="flex flex-col gap-1.5"
                >
                  <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {pick(active.rosterTitle)}
                  </h3>
                  <p className="text-base font-semibold text-white/90">
                    {pick(active.rosterSubtitle)}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-on-carbon-muted">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: active.aura.barColor }}
                      aria-hidden
                    />
                    <span>{pick(active.street)}</span>
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* 3 Industrial Spec Bars */}
              <div className="flex flex-col gap-3 rounded-2xl border border-carbon-border bg-[#0C0D0D]/90 p-4">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-on-carbon-muted">
                  {t.industrialSpecs}
                </span>

                <div className="flex flex-col gap-2.5">
                  {active.specs.map((spec) => (
                    <div key={spec.label.en} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-white">
                          {pick(spec.label)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-on-carbon-muted">
                            {pick(spec.note)}
                          </span>
                          <span
                            className="font-mono text-xs font-bold tabular-nums"
                            style={{ color: active.aura.barColor }}
                            dir="ltr"
                          >
                            {spec.value}%
                          </span>
                        </div>
                      </div>

                      <div className="h-2 w-full overflow-hidden rounded-full bg-carbon-elevated">
                        <motion.div
                          key={`${active.id}-${spec.label.en}`}
                          initial={reduceMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: spec.value / 100 }}
                          transition={{
                            type: "spring",
                            stiffness: 220,
                            damping: 26,
                          }}
                          style={{ backgroundColor: active.aura.barColor }}
                          className="h-full w-full origin-left rounded-full rtl:origin-right"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={active.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-carbon-border bg-carbon-elevated px-4 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white hover:text-ink sm:flex-initial sm:px-5 sm:text-sm"
                >
                  <MapPin className="h-4 w-4" aria-hidden />
                  <span>{t.mapsPinBtn}</span>
                </a>

                <a
                  href={`tel:${active.phone}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-xs font-semibold text-accent-ink transition-colors duration-150 hover:bg-brand-hover hover:text-white sm:flex-initial sm:px-5 sm:text-sm"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  <span>{t.directCallBtn}</span>
                </a>

                <a
                  href={`https://wa.me/${active.wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90 sm:w-auto sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  <span>{t.branchWaBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM ROSTER BAR (4 Selectable Cards) */}
        <div
          role="tablist"
          aria-label={t.stageHeading}
          className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {branches.map((b, idx) => {
            const isSelected = idx === selectedIndex;

            return (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectBranch(idx)}
                className={`group relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border p-3.5 text-start transition-all duration-150 lg:p-4 ${
                  isSelected
                    ? "border-transparent bg-carbon-elevated shadow-xl"
                    : "border-carbon-border bg-[#121313] hover:border-white/30 hover:bg-carbon-elevated/80"
                }`}
              >
                {/* Shared layoutId active glowing ring */}
                {isSelected && (
                  <motion.span
                    layoutId="active-branch-aura"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="pointer-events-none absolute inset-0 rounded-2xl border-2"
                    style={{
                      borderColor: b.aura.primary,
                      boxShadow: `inset 0 0 24px -10px ${b.aura.glowRgba}`,
                    }}
                  />
                )}

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: b.aura.barColor }}
                    dir="ltr"
                  >
                    {b.slotCode}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                    style={
                      isSelected
                        ? {
                            backgroundColor: b.aura.badgeBg,
                            color: b.aura.badgeInk,
                          }
                        : {
                            backgroundColor: "#1C1C1C",
                            color: "#A3A3A3",
                          }
                    }
                  >
                    {isSelected ? t.lockedIn : t.selectBranch}
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm lg:h-14 lg:w-14">
                    <Image
                      src={b.img}
                      alt={pick(b.rosterTitle)}
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-xs font-extrabold tracking-tight text-white lg:text-sm">
                      {pick(b.rosterTitle)}
                    </span>
                    <span className="line-clamp-2 text-[11px] leading-4 text-on-carbon-muted">
                      {pick(b.rosterSubtitle)}
                    </span>
                  </div>
                </div>

                {/* Bottom Aura Accent Bar */}
                <div
                  className="relative z-10 h-1 w-full rounded-full transition-opacity duration-150"
                  style={{
                    backgroundColor: b.aura.primary,
                    opacity: isSelected ? 1 : 0.3,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
