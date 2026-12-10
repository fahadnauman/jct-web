"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import {
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useQuoteDrawer } from "@/components/QuoteDrawer";
import {
  SectionReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/SectionReveal";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

type PillarId = "care" | "heritage" | "jotun" | "franchises";

interface PillarCardProps {
  id: PillarId;
  num: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  quote?: string;
  body: string;
  spec: string;
  specsToggleLabel: string;
  isExpanded: boolean;
  onToggleExpand: (id: PillarId) => void;
  badges: ReactNode;
  action: ReactNode;
}

function PillarCard({
  id,
  num,
  imageSrc,
  imageAlt,
  title,
  quote,
  body,
  spec,
  specsToggleLabel,
  isExpanded,
  onToggleExpand,
  badges,
  action,
}: PillarCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2.8, 2.8]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [2.8, -2.8]), {
    stiffness: 220,
    damping: 24,
  });

  const showDetails = isHovered || isExpanded;

  const handlePointerMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <StaggerCard className="h-full [perspective:1100px]">
      <motion.article
        onClick={() => onToggleExpand(id)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        animate={{ y: showDetails ? -6 : 0 }}
        transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border bg-travertine transition-[border-color,box-shadow] duration-300 ${
          showDetails
            ? "border-turquoise/60 shadow-[0_24px_50px_-24px_rgba(24,23,21,0.28)]"
            : "border-hairline shadow-[0_12px_30px_-24px_rgba(24,23,21,0.16)]"
        }`}
      >
        <div>
          {/* 4:3 Editorial Photograph Frame */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-travertine-deep">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />

            {/* Soft edge vignette for pill readability */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-charcoal/20"
            />

            {/* Top Bar: Index Pill + Brand/Heritage Badge(s) */}
            <div className="absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-travertine/30 bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-travertine-light backdrop-blur-md">
                {num}
              </span>

              <div className="flex flex-wrap items-center justify-end gap-1.5">
                {badges}
              </div>
            </div>
          </div>

          {/* Card Content */}
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-charcoal">
                {title}
              </h3>
              <ChevronDown
                aria-hidden
                className={`mt-1 h-4 w-4 shrink-0 text-charcoal-muted transition-transform duration-300 ${
                  showDetails ? "rotate-180 text-turquoise-hover" : ""
                }`}
              />
            </div>

            {quote ? (
              <p className="mt-2 font-serif text-[17px] leading-snug text-turquoise-hover italic">
                {quote}
              </p>
            ) : null}

            <p className="mt-2.5 text-sm leading-6 text-charcoal-muted">
              {body}
            </p>

            {/* Expandable Technical Specification Panel */}
            <AnimatePresence initial={false}>
              {showDetails ? (
                <motion.div
                  key="spec-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-2xl border border-turquoise/25 bg-travertine-light/90 px-3.5 py-3">
                    <span className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-turquoise-hover uppercase">
                      {specsToggleLabel}
                    </span>
                    <p className="mt-1 text-xs leading-5 font-medium text-charcoal">
                      {spec}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer CTA / Interactive Anchor */}
        <div
          className="px-5 pb-5 sm:px-6 sm:pb-6"
          onClick={(e) => e.stopPropagation()}
        >
          {action}
        </div>
      </motion.article>
    </StaggerCard>
  );
}

export function AboutSection() {
  const { t } = useLanguage();
  const { openQuoteDrawer } = useQuoteDrawer();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [expandedCardId, setExpandedCardId] = useState<PillarId | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const elbowParallaxY = useTransform(scrollYProgress, [0, 1], [-36, 42]);
  const couplingParallaxY = useTransform(scrollYProgress, [0, 1], [44, -38]);
  const dropletsParallaxY = useTransform(scrollYProgress, [0, 1], [-22, 30]);

  const handleToggleExpand = (id: PillarId) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  return (
    <SectionReveal
      id="about"
      className="z-10 overflow-hidden bg-travertine-light py-20 lg:py-28"
    >
      <div ref={sectionRef} className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Subtle 3D Scroll-Parallax Background Depth Layer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 overflow-visible select-none"
        >
          {/* Blurred Brushed-Steel Elbow Top-End */}
          <motion.div
            style={{ y: elbowParallaxY }}
            className="absolute -top-6 end-4 h-36 w-52 opacity-20 blur-[3px] sm:h-44 sm:w-64"
          >
            <Image
              src="/images/hero-hardware/pipe-elbows.png"
              alt=""
              fill
              sizes="256px"
              className="object-contain"
            />
          </motion.div>

          {/* Blurred Stainless Couplings Bottom-Start */}
          <motion.div
            style={{ y: couplingParallaxY }}
            className="absolute -bottom-8 start-2 h-32 w-44 opacity-[0.18] blur-[3.5px] sm:h-40 sm:w-52"
          >
            <Image
              src="/images/hero-hardware/accent-couplings.png"
              alt=""
              fill
              sizes="208px"
              className="object-contain"
            />
          </motion.div>

          {/* Soft Glossy Paint Droplets (JCT Turquoise & Warm Industrial Yellow) */}
          <motion.div
            style={{ y: dropletsParallaxY }}
            className="absolute top-1/2 start-1/3 hidden lg:block"
          >
            <div className="relative h-14 w-14 rounded-full bg-[radial-gradient(circle_at_30%_30%,#4CE0CE_0%,#009E8E_58%,#006E63_100%)] opacity-20 blur-[2.5px]">
              <span className="absolute start-3 top-2.5 h-3 w-3 rounded-full bg-travertine-light/70" />
            </div>
            <div className="mt-8 ms-16 relative h-9 w-9 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FDE68A_0%,#FACC15_62%,#CA8A04_100%)] opacity-25 blur-[2px]">
              <span className="absolute start-2 top-1.5 h-2 w-2 rounded-full bg-travertine-light/70" />
            </div>
          </motion.div>
        </div>

        {/* Editorial Header & Frosted-Travertine Heritage Milestone Strip */}
        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Left: Eyebrow + Two-Tone Editorial Headline */}
          <div className="max-w-xl">
            <motion.span
              initial={{ y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-turquoise-hover uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
              <span>{t.aboutEyebrow}</span>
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
                {t.aboutHeadingLead}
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
                className="mt-0.5 block font-serif font-normal text-charcoal/65 italic"
              >
                <span className="decoration-turquoise/55 underline underline-offset-8">
                  {t.aboutHeadingAccent}
                </span>
              </motion.span>
            </h2>
          </div>

          {/* Right: Frosted-Travertine Milestone Bar */}
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.2, ease: ARCHITECTURAL_EASE }}
            className="grid grid-cols-3 divide-x divide-hairline rounded-3xl border border-hairline bg-travertine/80 px-2 py-4 shadow-[0_14px_34px_-24px_rgba(24,23,21,0.22)] backdrop-blur-md sm:px-4 lg:min-w-[460px] rtl:divide-x-reverse"
          >
            <div className="px-3 text-center sm:px-5">
              <div className="font-mono text-lg font-bold tracking-tight text-charcoal sm:text-2xl">
                {t.aboutMilestone1Value}
              </div>
              <div className="mt-1 text-[11px] leading-snug font-medium text-charcoal-muted">
                {t.aboutMilestone1Label}
              </div>
            </div>

            <div className="px-3 text-center sm:px-5">
              <div className="font-mono text-lg font-bold tracking-tight text-turquoise-hover sm:text-2xl">
                {t.aboutMilestone2Value}
              </div>
              <div className="mt-1 text-[11px] leading-snug font-medium text-charcoal-muted">
                {t.aboutMilestone2Label}
              </div>
            </div>

            <div className="px-3 text-center sm:px-5">
              <div className="font-mono text-lg font-bold tracking-tight text-charcoal sm:text-2xl">
                {t.aboutMilestone3Value}
              </div>
              <div className="mt-1 text-[11px] leading-snug font-medium text-charcoal-muted">
                {t.aboutMilestone3Label}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Interactive Visual Pillar Cards */}
        <StaggerGrid className="relative z-10 mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Card 01 — We Truly Care (Interactive Sourcing Anchor) */}
          <PillarCard
            id="care"
            num={t.aboutCard1Num}
            imageSrc="/images/about/pillar-care.jpg"
            imageAlt={t.aboutCard1ImgAlt}
            title={t.aboutCard1Title}
            quote={t.aboutCard1Quote}
            body={t.aboutCard1Body}
            spec={t.aboutCard1Spec}
            specsToggleLabel={t.aboutSpecsToggle}
            isExpanded={expandedCardId === "care"}
            onToggleExpand={handleToggleExpand}
            badges={
              <span className="inline-flex items-center gap-1.5 rounded-full bg-turquoise px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-charcoal shadow-sm uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-charcoal" />
                {t.aboutCard1Badge}
              </span>
            }
            action={
              <button
                id="about-custom-sourcing-btn"
                type="button"
                onClick={() => openQuoteDrawer({ category: "custom" })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-turquoise px-4 py-2.5 text-xs font-bold text-charcoal shadow-[0_12px_26px_-14px_rgba(0,158,142,0.65)] transition-colors duration-150 hover:bg-charcoal hover:text-travertine-light"
              >
                <span>{t.aboutCard1Cta}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  aria-hidden
                />
              </button>
            }
          />

          {/* Card 02 — Experienced & Reliable */}
          <PillarCard
            id="heritage"
            num={t.aboutCard2Num}
            imageSrc="/images/about/pillar-heritage.jpg"
            imageAlt={t.aboutCard2ImgAlt}
            title={t.aboutCard2Title}
            body={t.aboutCard2Body}
            spec={t.aboutCard2Spec}
            specsToggleLabel={t.aboutSpecsToggle}
            isExpanded={expandedCardId === "heritage"}
            onToggleExpand={handleToggleExpand}
            badges={
              <span className="inline-flex items-center rounded-full border border-charcoal/20 bg-gradient-to-br from-[#F2EDE4] via-[#DFD7C8] to-[#C8BFB0] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-charcoal shadow-sm uppercase">
                {t.aboutCard2Badge}
              </span>
            }
            action={
              <a
                href="#catalog"
                className="inline-flex w-full items-center justify-between rounded-full border border-hairline bg-travertine-light px-4 py-2.5 text-xs font-semibold text-charcoal transition-colors duration-150 hover:border-charcoal hover:bg-travertine-deep"
              >
                <span>{t.aboutCard2Cta}</span>
                <ArrowDown className="h-3.5 w-3.5 text-turquoise-hover" aria-hidden />
              </a>
            }
          />

          {/* Card 03 — Authorized Jotun Partner */}
          <PillarCard
            id="jotun"
            num={t.aboutCard3Num}
            imageSrc="/images/about/pillar-jotun.jpg"
            imageAlt={t.aboutCard3ImgAlt}
            title={t.aboutCard3Title}
            body={t.aboutCard3Body}
            spec={t.aboutCard3Spec}
            specsToggleLabel={t.aboutSpecsToggle}
            isExpanded={expandedCardId === "jotun"}
            onToggleExpand={handleToggleExpand}
            badges={
              <>
                <span className="inline-flex items-center rounded-full border border-hairline bg-travertine/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-charcoal shadow-sm backdrop-blur-md">
                  {t.aboutCard3Badge}
                </span>
                <span className="inline-flex items-center rounded-full bg-industrial-yellow px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-charcoal shadow-sm">
                  {t.aboutCard3SubBadge}
                </span>
              </>
            }
            action={
              <a
                href="#jotun-studio"
                className="inline-flex w-full items-center justify-between rounded-full border border-hairline bg-travertine-light px-4 py-2.5 text-xs font-semibold text-charcoal transition-colors duration-150 hover:border-turquoise hover:bg-turquoise/12"
              >
                <span>{t.aboutCard3Cta}</span>
                <ArrowDown className="h-3.5 w-3.5 text-turquoise-hover" aria-hidden />
              </a>
            }
          />

          {/* Card 04 — Dedicated Franchise Branches */}
          <PillarCard
            id="franchises"
            num={t.aboutCard4Num}
            imageSrc="/images/about/pillar-franchises.jpg"
            imageAlt={t.aboutCard4ImgAlt}
            title={t.aboutCard4Title}
            body={t.aboutCard4Body}
            spec={t.aboutCard4Spec}
            specsToggleLabel={t.aboutSpecsToggle}
            isExpanded={expandedCardId === "franchises"}
            onToggleExpand={handleToggleExpand}
            badges={
              <>
                <span className="inline-flex items-center rounded-full border border-hairline bg-travertine/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-charcoal shadow-sm backdrop-blur-md">
                  {t.aboutCard4Badge1}
                </span>
                <span className="inline-flex items-center rounded-full border border-hairline bg-charcoal/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-travertine-light shadow-sm backdrop-blur-md">
                  {t.aboutCard4Badge2}
                </span>
              </>
            }
            action={
              <a
                href="#locations"
                className="inline-flex w-full items-center justify-between rounded-full border border-hairline bg-travertine-light px-4 py-2.5 text-xs font-semibold text-charcoal transition-colors duration-150 hover:border-turquoise hover:bg-turquoise/12"
              >
                <span>{t.aboutCard4Cta}</span>
                <ArrowDown className="h-3.5 w-3.5 text-turquoise-hover" aria-hidden />
              </a>
            }
          />
        </StaggerGrid>
      </div>
    </SectionReveal>
  );
}
