"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  rollerDivisions,
  type BrandFilter,
  type RollerDivision,
} from "@/lib/data";

type PaintRollerDivisionsProps = {
  onSelectBrand: (brand: BrandFilter) => void;
};

function PaintRollerSvg({ division }: { division: RollerDivision }) {
  return (
    <svg
      viewBox="0 0 160 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full drop-shadow-lg"
      aria-hidden="true"
    >
      <rect
        x="18"
        y="8"
        width="124"
        height="36"
        rx="8"
        fill={division.rollerColor}
        stroke={division.hasBorder ? "#E5E5E5" : undefined}
        strokeWidth={division.hasBorder ? 2 : undefined}
      />
      {!division.hasBorder && (
        <rect
          x="18"
          y="8"
          width="124"
          height="10"
          rx="5"
          fill={division.rollerHighlight}
          opacity="0.65"
        />
      )}
      <rect
        x="18"
        y="34"
        width="124"
        height="10"
        rx="5"
        fill={division.rollerShadow}
        opacity={division.hasBorder ? "0.7" : "0.55"}
      />
      <path
        d="M142 26H152V50H80V64"
        stroke={division.wireColor}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="70"
        y="60"
        width="20"
        height="24"
        rx="5"
        fill={division.handleColor}
      />
    </svg>
  );
}

function RollerStripColumn({
  division,
  index,
  smoothProgress,
  reduceMotion,
  onSelectBrand,
}: {
  division: RollerDivision;
  index: number;
  smoothProgress: MotionValue<number>;
  reduceMotion: boolean | null;
  onSelectBrand: (brand: BrandFilter) => void;
}) {
  const { pick } = useLanguage();

  // Stagger each column's roll-down window within [0, 1]
  const start = index * 0.08;
  const end = Math.min(1, 0.72 + index * 0.08);

  const revealPct = useTransform(smoothProgress, [start, end], [72, 0]);
  const clipPath = useTransform(
    revealPct,
    (bottom) => `inset(0% 0% ${bottom}% 0% round 0px 0px 12px 12px)`,
  );

  // Roller rides down along the advancing bottom edge of the paint strip
  const rollerY = useTransform(smoothProgress, [start, end], [-160, 0]);
  const rollerScale = useTransform(smoothProgress, [start, end], [0.95, 1]);

  return (
    <div className="relative flex flex-col items-center pt-2 lg:pt-6">
      <motion.div
        style={{
          backgroundColor: division.stripBg,
          color: division.stripInk,
          clipPath: reduceMotion ? undefined : clipPath,
        }}
        onClick={() => onSelectBrand(division.brandFilter)}
        className={`paint-strip-3d flex min-h-[195px] w-full cursor-pointer flex-col justify-between gap-2 rounded-b-lg p-3 pt-4 lg:min-h-[380px] lg:cursor-default lg:gap-4 lg:rounded-b-xl lg:p-6 lg:pt-12 ${
          division.hasBorder ? "border border-line" : ""
        }`}
      >
        <div className="flex flex-col gap-1">
          <span
            className="font-mono text-[11px] font-semibold lg:text-xs"
            style={{
              color: division.eyebrowColor ?? "inherit",
              opacity: division.eyebrowColor ? 1 : 0.85,
            }}
            dir="ltr"
          >
            <span className="lg:hidden">{division.compactCode}</span>
            <span className="hidden lg:inline">{division.code}</span>
          </span>

          <h3 className="text-base font-bold leading-snug lg:text-2xl">
            <span className="lg:hidden">{pick(division.compactTitle)}</span>
            <span className="hidden lg:inline">{pick(division.title)}</span>
          </h3>

          <p
            className="hidden text-[13px] leading-5 lg:block"
            style={{
              color:
                division.stripBg === "#0A0A0A"
                  ? "#A3A3A3"
                  : division.hasBorder
                    ? "#404849"
                    : "inherit",
              opacity: division.stripBg === "#0A0A0A" || division.hasBorder ? 1 : 0.9,
            }}
          >
            {pick(division.desc)}
          </p>
        </div>

        {/* Photorealistic Studio Pail / Drum Frame */}
        <div
          className={`flex h-16 items-center justify-center rounded-md p-1.5 lg:h-32 lg:rounded-lg lg:p-3 ${
            division.hasBorder
              ? "bg-surface-low"
              : division.isPngAlpha
                ? "bg-white"
                : "bg-white/95"
          }`}
        >
          <Image
            src={division.img}
            alt={pick(division.title)}
            width={112}
            height={112}
            className={`h-14 w-14 object-contain lg:h-24 lg:w-24 ${
              division.isPngAlpha ? "" : "mix-blend-multiply"
            }`}
          />
        </div>

        {/* Desktop Filter CTA */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectBrand(division.brandFilter);
          }}
          className={`hidden w-full rounded-full px-4 py-2.5 text-xs font-semibold transition-opacity duration-150 hover:opacity-90 lg:block ${
            division.buttonVariant === "turquoise"
              ? "bg-brand text-ink"
              : "bg-carbon text-white"
          }`}
        >
          {pick(division.cta)}
        </button>
      </motion.div>

      {/* Studio-Shaded Paint Roller SVG */}
      <motion.div
        style={reduceMotion ? undefined : { y: rollerY, scale: rollerScale }}
        className="pointer-events-none z-10 -mt-3 w-24 lg:-mt-6 lg:w-36"
      >
        <PaintRollerSvg division={division} />
      </motion.div>
    </div>
  );
}

export function PaintRollerDivisions({ onSelectBrand }: PaintRollerDivisionsProps) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.5,
  });

  return (
    <section
      ref={sectionRef}
      id="divisions"
      className="overflow-hidden border-y border-line bg-roller-canvas py-8 text-ink lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-8">
          <div className="flex flex-col gap-1 lg:gap-2">
            <span className="font-mono text-xs font-semibold text-brand-hover">
              <span className="lg:hidden">{t.rollerBadgeMobile}</span>
              <span className="hidden lg:inline">{t.rollerBadge}</span>
            </span>
            <h2 className="text-balance text-2xl font-bold tracking-tight text-ink md:text-4xl">
              <span className="lg:hidden">{t.brandsHeadingMobile}</span>
              <span className="hidden lg:inline">{t.brandsHeading}</span>
            </h2>
          </div>

          <p className="hidden max-w-md text-[15px] leading-6 text-ink-muted md:block">
            {t.brandsSub}
          </p>
        </div>

        {/* 4 Vertical Paint Roller Strips */}
        <div className="grid grid-cols-2 items-start gap-2 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {rollerDivisions.map((division, idx) => (
            <RollerStripColumn
              key={division.id}
              division={division}
              index={idx}
              smoothProgress={smoothProgress}
              reduceMotion={reduceMotion}
              onSelectBrand={onSelectBrand}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
