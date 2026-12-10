"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { HeroHardwareLayer } from "@/components/HeroHardwareLayer";
import { useLanguage } from "@/components/providers/LanguageProvider";

const EASE_ARCHITECTURAL = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-travertine"
    >
      {/* Phases 1-2 (0.0s-2.0s+): Feathered Diagonal Collision -> 42s Endless Paint Flow + Hardware */}
      <HeroHardwareLayer ariaLabel={t.heroCanvasAria} />

      {/* Phase 3 (2.0s-3.4s): Anchored Bottom Typography & CTA Reveal Last */}
      <div className="pointer-events-none relative z-30 mx-auto w-full max-w-[1440px] px-6 pb-8 pt-24 sm:px-10 sm:pb-11 lg:px-16 lg:pb-14">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Bottom-Start (Primary Anchor): Eyebrow + Grotesque Headline + Pill CTAs */}
          <div className="pointer-events-auto flex flex-col items-start text-start lg:col-span-7">
            <motion.p
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.4,
                delay: 2.15,
                ease: EASE_ARCHITECTURAL,
              }}
              className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] text-charcoal-muted uppercase sm:text-[11px]"
            >
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-turquoise"
              />
              <span>{t.heroEyebrow}</span>
            </motion.p>

            <h1 className="mt-3 text-[36px] leading-[1.02] font-extrabold tracking-[-0.04em] text-charcoal sm:text-5xl lg:text-[60px] xl:text-[64px]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.46,
                    delay: 2.25,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="block"
                >
                  {t.heroHeadlineLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.46,
                    delay: 2.38,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="block"
                >
                  {t.heroHeadlineLine2}
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 2.88,
                ease: EASE_ARCHITECTURAL,
              }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-travertine-light shadow-[0_14px_30px_-14px_rgba(24,23,21,0.5)] transition-colors duration-150 hover:bg-turquoise hover:text-charcoal"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 rtl:-scale-x-100"
                  aria-hidden
                />
              </a>

              <a
                href="#locations"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-travertine-light/65 px-5 py-3 text-sm font-semibold text-charcoal backdrop-blur-md transition-colors duration-150 hover:bg-travertine-deep"
              >
                <MapPin className="h-4 w-4 text-turquoise" aria-hidden />
                <span>{t.heroSecondaryCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Bottom-End: Crisp Two-Tone Editorial Supporting Statement */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.52,
              delay: 2.74,
              ease: EASE_ARCHITECTURAL,
            }}
            className="pointer-events-auto text-start lg:col-span-5 lg:pb-1"
          >
            <p className="max-w-md text-pretty text-base leading-relaxed font-medium sm:text-lg lg:ms-auto">
              <span className="text-charcoal/60">{t.heroStatementMuted}</span>
              <span className="font-semibold text-turquoise">
                {t.heroStatementHighlight}
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
