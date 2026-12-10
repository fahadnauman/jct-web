"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawer";
import {
  SectionReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/SectionReveal";
import { type CorePillarId, corePillars } from "@/lib/i18n";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

function PillarBackdropArt({ id }: { id: CorePillarId }) {
  switch (id) {
    case "exterior":
      return (
        <div
          aria-hidden
          className="relative h-full w-full bg-[linear-gradient(155deg,#1D3435_0%,#0E5854_38%,#C7BFA9_72%,#E8E1D5_100%)]"
        >
          {/* Daylight architectural glaze + warm limestone wash */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(250,204,21,0.22),transparent_48%),radial-gradient(circle_at_24%_70%,rgba(0,158,142,0.28),transparent_55%)]" />
          {/* Subtle architectural elevation grid & modernist cantilevered facade SVG */}
          <svg
            viewBox="0 0 360 480"
            fill="none"
            className="absolute inset-0 h-full w-full opacity-90"
          >
            <g stroke="#FAF8F5" strokeOpacity="0.16" strokeWidth="1">
              <line x1="36" y1="0" x2="36" y2="480" />
              <line x1="180" y1="0" x2="180" y2="480" />
              <line x1="324" y1="0" x2="324" y2="480" />
              <line x1="0" y1="120" x2="360" y2="120" />
              <line x1="0" y1="240" x2="360" y2="240" />
              <line x1="0" y1="360" x2="360" y2="360" />
            </g>
            {/* Modernist tower silhouette */}
            <path
              d="M72 390V116h92V76h124v314"
              stroke="#FAF8F5"
              strokeOpacity="0.58"
              strokeWidth="1.5"
            />
            <path
              d="M104 162h148v54H104zM72 252h116v74H72zM206 238h82v116h-82z"
              fill="#009E8E"
              fillOpacity="0.22"
              stroke="#FAF8F5"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            {/* Solar reflection rays */}
            <circle
              cx="276"
              cy="98"
              r="34"
              stroke="#FACC15"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M276 52v14M322 98h-14M308 66l-10 10"
              stroke="#FACC15"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "interior":
      return (
        <div
          aria-hidden
          className="relative h-full w-full bg-[linear-gradient(155deg,#EFEAE0_0%,#DDD4C5_45%,#B9B0A0_78%,#181715_120%)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_28%,rgba(0,158,142,0.18),transparent_50%),radial-gradient(circle_at_75%_65%,rgba(250,204,21,0.18),transparent_50%)]" />
          <svg
            viewBox="0 0 360 480"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Gallery alcove arches */}
            <path
              d="M54 390V172c0-46 37-84 84-84s84 38 84 84v218"
              stroke="#181715"
              strokeOpacity="0.34"
              strokeWidth="1.5"
            />
            <path
              d="M150 390V196c0-42 34-76 76-76s76 34 76 76v194"
              stroke="#181715"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            {/* MultiColor architectural fan swatch blades */}
            <g transform="translate(182 238)">
              <rect
                x="-62"
                y="-116"
                width="54"
                height="138"
                rx="10"
                transform="rotate(-24)"
                fill="#E8E1D5"
                stroke="#181715"
                strokeOpacity="0.26"
                strokeWidth="1.2"
              />
              <rect
                x="-28"
                y="-124"
                width="54"
                height="144"
                rx="10"
                transform="rotate(-8)"
                fill="#009E8E"
                fillOpacity="0.82"
                stroke="#181715"
                strokeOpacity="0.25"
                strokeWidth="1.2"
              />
              <rect
                x="10"
                y="-118"
                width="54"
                height="140"
                rx="10"
                transform="rotate(11)"
                fill="#FACC15"
                fillOpacity="0.84"
                stroke="#181715"
                strokeOpacity="0.24"
                strokeWidth="1.2"
              />
              <rect
                x="44"
                y="-104"
                width="52"
                height="132"
                rx="10"
                transform="rotate(28)"
                fill="#262421"
                fillOpacity="0.86"
                stroke="#FAF8F5"
                strokeOpacity="0.3"
                strokeWidth="1.2"
              />
              <circle cx="8" cy="14" r="6" fill="#FAF8F5" stroke="#181715" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
      );

    case "mep":
      return (
        <div
          aria-hidden
          className="relative h-full w-full bg-[linear-gradient(155deg,#E2DAD0_0%,#C8C1B4_42%,#5E6A6B_82%,#181715_118%)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(0,158,142,0.22),transparent_52%),radial-gradient(circle_at_22%_64%,rgba(250,204,21,0.16),transparent_48%)]" />
          <svg
            viewBox="0 0 360 480"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Technical piping blueprint grid */}
            <g stroke="#181715" strokeOpacity="0.12" strokeWidth="1">
              <line x1="0" y1="96" x2="360" y2="96" />
              <line x1="0" y1="192" x2="360" y2="192" />
              <line x1="0" y1="288" x2="360" y2="288" />
              <line x1="90" y1="0" x2="90" y2="480" />
              <line x1="180" y1="0" x2="180" y2="480" />
              <line x1="270" y1="0" x2="270" y2="480" />
            </g>
            {/* Flanged 90-degree elbow conduit */}
            <path
              d="M66 138h118c38 0 68 30 68 68v132"
              stroke="#181715"
              strokeOpacity="0.62"
              strokeWidth="36"
              strokeLinecap="butt"
            />
            <path
              d="M66 138h118c38 0 68 30 68 68v132"
              stroke="#E8E1D5"
              strokeOpacity="0.65"
              strokeWidth="20"
              strokeLinecap="butt"
            />
            {/* Brushed brass gate valve silhouette */}
            <rect x="46" y="106" width="16" height="64" rx="4" fill="#181715" fillOpacity="0.72" />
            <rect x="220" y="330" width="64" height="16" rx="4" fill="#181715" fillOpacity="0.72" />
            <circle
              cx="148"
              cy="252"
              r="42"
              stroke="#009E8E"
              strokeWidth="3.2"
              fill="#FAF8F5"
              fillOpacity="0.18"
            />
            <circle cx="148" cy="252" r="14" stroke="#181715" strokeOpacity="0.7" strokeWidth="2.2" />
            <path
              d="M148 210v84M106 252h84"
              stroke="#181715"
              strokeOpacity="0.55"
              strokeWidth="2.2"
            />
          </svg>
        </div>
      );

    case "hardware":
      return (
        <div
          aria-hidden
          className="relative h-full w-full bg-[linear-gradient(155deg,#272623_0%,#181715_46%,#55524C_78%,#D8CFC0_118%)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_22%,rgba(0,158,142,0.28),transparent_48%),radial-gradient(circle_at_24%_70%,rgba(250,204,21,0.22),transparent_50%)]" />
          <svg
            viewBox="0 0 360 480"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Structural diagonal truss frame */}
            <path
              d="M28 320 180 96l152 224M68 262h224M112 198l136 122M248 198 112 320"
              stroke="#FAF8F5"
              strokeOpacity="0.2"
              strokeWidth="1.2"
            />
            {/* Large machined hex nut & fastener profile */}
            <polygon
              points="180,92 252,134 252,218 180,260 108,218 108,134"
              fill="#FAF8F5"
              fillOpacity="0.06"
              stroke="#009E8E"
              strokeOpacity="0.78"
              strokeWidth="2"
            />
            <polygon
              points="180,114 232,144 232,208 180,238 128,208 128,144"
              stroke="#FAF8F5"
              strokeOpacity="0.48"
              strokeWidth="1.4"
            />
            <circle
              cx="180"
              cy="176"
              r="30"
              stroke="#FACC15"
              strokeOpacity="0.78"
              strokeWidth="1.8"
            />
            <circle
              cx="180"
              cy="176"
              r="18"
              stroke="#FAF8F5"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Precision caliper ticks */}
            <path
              d="M64 316h232M92 308v16M136 310v12M180 306v20M224 310v12M268 308v16"
              stroke="#FAF8F5"
              strokeOpacity="0.42"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      );
  }
}

export function CorePillarsSection() {
  const { lang, t } = useLanguage();
  const { openQuoteDrawer } = useQuoteDrawer();
  const pillars = corePillars[lang];

  return (
    <SectionReveal
      id="core-pillars"
      className="z-20 bg-travertine py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Editorial Split Header (Matching Stitch Section 3) */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <motion.span
              initial={{ y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-turquoise-hover uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
              <span>{t.pillarsEyebrow}</span>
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
                {t.pillarsHeadingLead}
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
                {t.pillarsHeadingAccent}
              </motion.span>
            </h2>
          </div>

          <motion.p
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.48, delay: 0.22, ease: ARCHITECTURAL_EASE }}
            className="max-w-sm text-sm leading-6 font-medium text-[#181715]/65 sm:text-[15px]"
          >
            {t.pillarsStatement}
          </motion.p>
        </div>

        {/* Four Tall Vertical Pillar Cards */}
        <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <StaggerCard key={pillar.id}>
              <motion.button
                type="button"
                onClick={() =>
                  openQuoteDrawer({
                    category: pillar.quoteCategory,
                    prefillNotes: pillar.prefillNote,
                  })
                }
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                data-media-slot={pillar.imageSlot}
                className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[24px] border border-hairline text-start shadow-[0_18px_42px_-26px_rgba(24,23,21,0.28)]"
              >
                {/* Architectural Media Backdrop with Smooth Hover Zoom */}
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <PillarBackdropArt id={pillar.id} />
                </div>

                {/* Top Corner Index & Division Tag */}
                <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#FAF8F5]/25 bg-charcoal/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-travertine-light backdrop-blur-md">
                    {pillar.number}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#181715]/10 bg-[#FAF8F5]/85 px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.14em] text-[#181715] backdrop-blur-md uppercase">
                    {pillar.tag}
                  </span>
                </div>

                {/* Exact Stitch Floating Bottom Frosted Card */}
                <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-[#181715]/10 bg-[#FAF8F5]/95 p-4 shadow-sm backdrop-blur-md">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-[#181715]">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#181715]/60">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#181715]/15 text-[#181715] transition-colors duration-200 group-hover:border-[#009E8E] group-hover:bg-[#009E8E] group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                </div>
              </motion.button>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </SectionReveal>
  );
}
