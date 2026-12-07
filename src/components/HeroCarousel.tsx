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
import { useLanguage } from "@/components/providers/LanguageProvider";
import { heroSlides, type BrandFilter } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

type HeroCarouselProps = {
  onSelectBrand: (brand: BrandFilter) => void;
};

export function HeroCarousel({ onSelectBrand }: HeroCarouselProps) {
  const { t, pick, isRtl } = useLanguage();
  const reduceMotion = useReducedMotion();

  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const count = heroSlides.length;
  const slide = heroSlides[index];

  const go = useCallback(
    (delta: number) => {
      setSlide(([prev]) => [(prev + delta + count) % count, delta]);
    },
    [count],
  );

  // Subtle 3D hover tilt for the photorealistic studio pail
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

  const handleExplore = () => {
    onSelectBrand(slide.brandFilter);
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
      <div className="flex flex-col overflow-hidden rounded-xl shadow-sm lg:min-h-[680px] lg:flex-row lg:rounded-none lg:shadow-none">
        {/* Left 80% Studio Canvas (Desktop) / Top Studio Card (Mobile) */}
        <motion.div
          animate={{ backgroundColor: slide.canvasBg, color: slide.canvasInk }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex w-full flex-col justify-center px-6 py-6 lg:w-[80%] lg:px-16 lg:py-16"
        >
          <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Mobile-first top badge (hidden on desktop where badge sits above H1) */}
            <div className="flex justify-center lg:hidden">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1 text-accent-ink shadow-sm">
                <span className="font-mono text-[11px] font-bold" dir="ltr">
                  {pick(slide.brandTagCompact)}
                </span>
              </div>
            </div>

            {/* Floating Photorealistic Studio Pail */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5">
              <motion.div
                onPointerMove={handlePointerMove}
                onPointerLeave={resetTilt}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                style={{ perspective: 950 }}
                className="relative flex h-44 w-44 cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing sm:h-72 sm:w-72 lg:h-80 lg:w-80"
              >
                <motion.div
                  style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="flex h-full w-full items-center justify-center"
                >
                  <AnimatePresence mode="wait" custom={dirX}>
                    <motion.div
                      key={slide.id}
                      custom={dirX}
                      initial={{
                        opacity: 0,
                        x: dirX * 36,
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
                        x: dirX * -36,
                        rotate: 2,
                        scale: 0.94,
                      }}
                      transition={{ duration: 0.45, ease: EASE }}
                      whileHover={reduceMotion ? undefined : { rotate: 0, y: -8, scale: 1.02 }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      <motion.div
                        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                        transition={{
                          duration: 4.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex h-4/5 w-4/5 items-center justify-center"
                      >
                        <Image
                          src={slide.img}
                          alt={pick(slide.title)}
                          width={320}
                          height={320}
                          priority
                          draggable={false}
                          className={
                            slide.isDark
                              ? "h-full w-full select-none rounded-xl bg-white p-2.5 object-contain shadow-2xl lg:p-3"
                              : "h-full w-full select-none object-contain mix-blend-multiply"
                          }
                        />
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                <div
                  className={`pointer-events-none absolute bottom-0 left-1/2 h-6 w-36 -translate-x-1/2 rounded-full lg:bottom-1 lg:h-10 lg:w-60 ${
                    slide.isDark ? "studio-shadow-dark" : "studio-shadow"
                  }`}
                />
              </motion.div>
            </div>

            {/* Studio Editorial Typography & JCT Taglines */}
            <div className="flex min-w-0 flex-col items-center gap-3 text-center lg:col-span-7 lg:items-start lg:gap-4 lg:text-start">
              <div className="hidden items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-accent-ink shadow-sm lg:inline-flex">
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
                  className="w-full min-w-0 text-balance text-[28px] leading-[1.18] font-extrabold tracking-tight md:text-5xl lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.5px]"
                >
                  <span className="lg:hidden">{pick(slide.titleCompact)}</span>
                  <span className="hidden lg:inline">{pick(slide.title)}</span>
                </motion.h1>
              </AnimatePresence>

              <p className="text-balance text-base font-semibold text-brand-hover lg:text-xl lg:font-bold lg:text-brand">
                {t.heroMotto}
              </p>

              <AnimatePresence mode="wait">
                <motion.p
                  key={`sub-${slide.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="hidden max-w-prose text-pretty text-lg leading-7 lg:block"
                >
                  {pick(slide.sub)}
                </motion.p>
              </AnimatePresence>

              <div className="flex w-full items-center justify-center gap-2 pt-1 lg:w-auto lg:flex-wrap lg:justify-start lg:gap-4 lg:pt-2">
                <a
                  href="#catalog"
                  onClick={handleExplore}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-xs font-semibold text-accent-ink shadow-sm transition-opacity duration-150 hover:opacity-90 lg:flex-initial lg:px-8 lg:py-3.5 lg:text-sm"
                >
                  <span>{t.ctaCatalog}</span>
                  <ArrowDown className="hidden h-[18px] w-[18px] lg:inline" aria-hidden />
                </a>

                <a
                  href="#branches"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-low lg:flex-initial lg:px-8 lg:py-3.5 lg:text-sm"
                >
                  <MapPin className="hidden h-[18px] w-[18px] lg:inline" aria-hidden />
                  <span>{t.ctaBranches}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right 20% Contrasting Split-Peek Strip (Desktop) / Bottom Strip (Mobile) */}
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
          animate={{ backgroundColor: slide.peekBg, color: slide.peekInk }}
          transition={{ duration: 0.4, ease: EASE }}
          className="group flex w-full cursor-pointer items-center justify-between gap-2 overflow-hidden px-4 py-3 lg:min-h-[680px] lg:w-[20%] lg:flex-col lg:p-6"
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

          {/* Mobile left cluster: peeking thumbnail + NEXT UP */}
          <div className="flex min-w-0 items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white p-1">
              <Image
                src={slide.peekImg}
                alt={pick(slide.peekName)}
                width={40}
                height={40}
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-mono text-[11px] opacity-80">{t.peekNext}</span>
              <span className="truncate text-sm font-semibold">
                {pick(slide.peekName)}
              </span>
            </div>
          </div>

          {/* Desktop Peeking Pail Card */}
          <div className="relative hidden h-44 w-44 transition-transform duration-400 ease-studio ltr:lg:translate-x-8 rtl:lg:-translate-x-8 group-hover:ltr:lg:translate-x-3 group-hover:rtl:lg:-translate-x-3 lg:block">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-white p-2 shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`peek-${slide.id}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  className="h-full w-full"
                >
                  <Image
                    src={slide.peekImg}
                    alt={pick(slide.peekName)}
                    width={160}
                    height={160}
                    className="h-full w-full -rotate-6 object-contain mix-blend-multiply"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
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
