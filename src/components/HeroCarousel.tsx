"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowDown, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useBrandTheme } from "@/components/providers/BrandThemeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { heroSlides, type BrandFilter } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

type HeroCarouselProps = {
  onSelectBrand: (brand: BrandFilter) => void;
};

export function HeroCarousel({ onSelectBrand }: HeroCarouselProps) {
  const { t, pick, isRtl } = useLanguage();
  const { themeId, theme, setThemeId } = useBrandTheme();
  const reduceMotion = useReducedMotion();

  const [direction, setDirection] = useState<number>(1);
  const count = heroSlides.length;

  // Derive active slide directly from the global brand theme
  const matchedIdx = heroSlides.findIndex((s) => s.themeId === themeId);
  const index = matchedIdx >= 0 ? matchedIdx : 0;
  const slide = heroSlides[index];

  const go = useCallback(
    (delta: number) => {
      setDirection(delta);
      const nextIdx = (index + delta + count) % count;
      setThemeId(heroSlides[nextIdx].themeId);
    },
    [index, count, setThemeId],
  );

  // Subtle 3D hover tilt for the transparent studio pail
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 140,
    damping: 18,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    mx.set(0);
    my.set(0);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x * (isRtl ? -1 : 1);
    if (swipe < -45) go(1);
    else if (swipe > 45) go(-1);
  };

  const dirX = direction * (isRtl ? -1 : 1);
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const counterLabel = `0${index + 1} / 0${count}`;
  const compactCounter = `0${index + 1}/0${count}`;

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="JCT Studio Coatings Showcase"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(isRtl ? -1 : 1);
        if (e.key === "ArrowLeft") go(isRtl ? 1 : -1);
      }}
      tabIndex={-1}
      className="relative w-full overflow-hidden px-5 pt-4 outline-none lg:px-0 lg:pt-0"
    >
      <div className="flex flex-col overflow-hidden rounded-xl shadow-sm lg:min-h-[640px] lg:flex-row lg:rounded-none lg:shadow-none">
        {/* Left 80% Studio Canvas */}
        <motion.div
          animate={{ backgroundColor: theme.canvas, color: "#0A0A0A" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex w-full flex-col justify-center px-6 py-8 lg:w-[80%] lg:px-16 lg:py-16"
        >
          <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Mobile-first top badge */}
            <div className="flex justify-center lg:hidden">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1 shadow-sm transition-colors duration-300"
                style={{
                  backgroundColor: theme.badgeBg,
                  color: theme.badgeInk,
                }}
              >
                <span className="font-mono text-[11px] font-bold" dir="ltr">
                  {pick(slide.brandTagCompact)}
                </span>
              </div>
            </div>

            {/* Big Floating Transparent-Cutout 3D Pail */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5">
              <motion.div
                onPointerMove={handlePointerMove}
                onPointerLeave={resetTilt}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                style={{ perspective: 950 }}
                className="relative flex h-52 w-52 cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing sm:h-72 sm:w-72 lg:h-96 lg:w-96"
              >
                <motion.div
                  style={
                    reduceMotion
                      ? undefined
                      : { rotateX, rotateY, transformStyle: "preserve-3d" }
                  }
                  className="flex h-full w-full items-center justify-center"
                >
                  <AnimatePresence mode="wait" custom={dirX}>
                    <motion.div
                      key={slide.id}
                      custom={dirX}
                      initial={{
                        opacity: 0,
                        x: dirX * 40,
                        rotate: -12,
                        scale: 0.94,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        rotate: -6,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        x: dirX * -40,
                        rotate: 2,
                        scale: 0.94,
                      }}
                      transition={{ duration: 0.45, ease: EASE }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { rotate: 0, y: -8, scale: 1.03 }
                      }
                      className="flex h-full w-full items-center justify-center"
                    >
                      <motion.div
                        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                        transition={{
                          duration: 4.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex h-[86%] w-[86%] items-center justify-center"
                      >
                        <Image
                          src={slide.img}
                          alt={pick(slide.title)}
                          width={380}
                          height={380}
                          priority
                          draggable={false}
                          className="h-full w-full select-none object-contain drop-shadow-[0_24px_30px_rgba(10,10,10,0.22)]"
                        />
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                <div className="studio-shadow pointer-events-none absolute bottom-0 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full lg:bottom-2 lg:h-10 lg:w-64" />
              </motion.div>
            </div>

            {/* Clean Studio Editorial Typography & Dual Pill Buttons */}
            <div className="flex min-w-0 flex-col items-center gap-3 text-center lg:col-span-7 lg:items-start lg:gap-4 lg:text-start">
              <div
                className="hidden items-center gap-2 rounded-full px-4 py-1.5 shadow-sm transition-colors duration-300 lg:inline-flex"
                style={{
                  backgroundColor: theme.badgeBg,
                  color: theme.badgeInk,
                }}
              >
                <span className="font-mono text-xs font-semibold">
                  {pick(slide.brandTag)}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.h1
                  key={`title-${slide.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="w-full min-w-0 text-balance text-[28px] leading-[1.18] font-extrabold tracking-tight text-ink md:text-5xl lg:text-[62px] lg:leading-[68px] lg:tracking-[-1.5px]"
                >
                  <span className="lg:hidden">{pick(slide.titleCompact)}</span>
                  <span className="hidden lg:inline">{pick(slide.title)}</span>
                </motion.h1>
              </AnimatePresence>

              <p className="text-balance text-base font-bold text-brand-hover lg:text-xl">
                {t.heroMotto}
              </p>

              <AnimatePresence mode="wait">
                <motion.p
                  key={`sub-${slide.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="hidden max-w-prose text-pretty text-lg leading-7 text-ink-muted lg:block"
                >
                  {pick(slide.sub)}
                </motion.p>
              </AnimatePresence>

              <div className="flex w-full items-center justify-center gap-2.5 pt-2 lg:w-auto lg:flex-wrap lg:justify-start lg:gap-4">
                <a
                  href="#catalog"
                  onClick={() => onSelectBrand(slide.brandFilter)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--theme-primary)] px-5 py-3 text-xs font-semibold text-[var(--theme-on-primary)] shadow-sm transition-colors duration-200 hover:bg-[var(--theme-primary-hover)] lg:flex-initial lg:px-8 lg:py-3.5 lg:text-sm"
                >
                  <span>{t.ctaCatalog}</span>
                  <ArrowDown
                    className="hidden h-[18px] w-[18px] lg:inline"
                    aria-hidden
                  />
                </a>

                <a
                  href="#branches"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-low lg:flex-initial lg:px-8 lg:py-3.5 lg:text-sm"
                >
                  <MapPin
                    className="hidden h-[18px] w-[18px] lg:inline"
                    aria-hidden
                  />
                  <span>{t.ctaBranches}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right 20% Contrasting Split-Peek Strip (Adapts to Active Brand Theme) */}
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={`${t.peekNext}: ${pick(slide.peekName)}`}
          onClick={() => go(1)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              go(1);
            }
          }}
          animate={{ backgroundColor: theme.peekBg, color: theme.peekInk }}
          transition={{ duration: 0.45, ease: EASE }}
          className="group flex w-full cursor-pointer items-center justify-between gap-2 overflow-hidden px-4 py-3 lg:min-h-[640px] lg:w-[20%] lg:flex-col lg:p-6"
        >
          {/* Desktop header label */}
          <div className="hidden flex-col gap-1 self-start lg:flex">
            <span className="font-mono text-xs uppercase opacity-80">
              {t.peekNext}
            </span>
            <span className="text-xl font-bold leading-7">
              {pick(slide.peekName)}
            </span>
          </div>

          {/* Mobile left cluster */}
          <div className="flex min-w-0 items-center gap-2.5 lg:hidden">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center">
              <Image
                src={slide.peekImg}
                alt={pick(slide.peekName)}
                width={44}
                height={44}
                className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.28)]"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-mono text-[11px] opacity-80">
                {t.peekNext}
              </span>
              <span className="truncate text-sm font-semibold">
                {pick(slide.peekName)}
              </span>
            </div>
          </div>

          {/* Desktop Seamless Peeking Pail */}
          <div className="relative hidden h-48 w-48 transition-transform duration-400 ease-studio ltr:lg:translate-x-10 rtl:lg:-translate-x-10 group-hover:ltr:lg:translate-x-4 group-hover:rtl:lg:-translate-x-4 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={`peek-${slide.id}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                className="flex h-full w-full items-center justify-center"
              >
                <Image
                  src={slide.peekImg}
                  alt={pick(slide.peekName)}
                  width={192}
                  height={192}
                  className="h-full w-full -rotate-6 object-contain drop-shadow-[0_22px_26px_rgba(0,0,0,0.34)]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls & Counter */}
          <div
            className="flex shrink-0 items-center justify-between gap-2 lg:w-full"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <span
              className="font-mono text-xs tabular-nums lg:hidden"
              dir="ltr"
            >
              {compactCounter}
            </span>
            <span
              className="hidden font-mono text-xs tabular-nums lg:inline"
              dir="ltr"
            >
              {counterLabel}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.prevSlide}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors duration-150 hover:bg-surface-container lg:h-11 lg:w-11"
              >
                <PrevIcon className="h-[18px] w-[18px]" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.nextSlide}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors duration-150 hover:bg-surface-container lg:h-11 lg:w-11"
              >
                <NextIcon className="h-[18px] w-[18px]" aria-hidden />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
