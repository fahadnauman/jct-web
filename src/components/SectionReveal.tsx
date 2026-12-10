"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

const gridVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.16,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    y: 26,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: ARCHITECTURAL_EASE,
    },
  },
};

interface SectionRevealProps {
  id: string;
  className?: string;
  children: ReactNode;
}

/**
 * Reusable architectural screen-to-screen scroll surface gliding smoothly
 * upward over the previous section with rounded top elevation.
 */
export function SectionReveal({
  id,
  className = "",
  children,
}: SectionRevealProps) {
  return (
    <motion.section
      id={id}
      initial={{ y: 64, opacity: 0.85 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.72, ease: ARCHITECTURAL_EASE }}
      className={`relative -mt-6 rounded-t-[32px] border-t border-hairline shadow-[0_-18px_48px_-24px_rgba(24,23,21,0.12)] will-change-transform ${className}`}
    >
      {children}
    </motion.section>
  );
}

interface SectionHeaderRevealProps {
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  line1: string;
  line2: string;
  subtext?: string;
  trailing?: ReactNode;
  className?: string;
  italicLine2?: boolean;
}

/**
 * Two-tone staggered editorial section header:
 * Line 1 enters in sharp Deep Charcoal (#181715), followed 120ms later by Line 2
 * in softer muted charcoal (#181715/45).
 */
export function SectionHeaderReveal({
  eyebrow,
  eyebrowIcon,
  line1,
  line2,
  subtext,
  trailing,
  className = "",
  italicLine2 = false,
}: SectionHeaderRevealProps) {
  return (
    <div
      className={`flex flex-col justify-between gap-4 md:flex-row md:items-end ${className}`}
    >
      <div className="flex max-w-2xl flex-col gap-2">
        <motion.span
          initial={{ y: 14, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
          className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-turquoise-hover"
        >
          {eyebrowIcon}
          <span>{eyebrow}</span>
        </motion.span>

        <h2 className="text-balance text-3xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-4xl">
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
            {line1}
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
            className={`block text-charcoal/45 ${
              italicLine2 ? "font-serif font-normal italic" : ""
            }`}
          >
            {line2}
          </motion.span>
        </h2>

        {subtext ? (
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.48,
              delay: 0.24,
              ease: ARCHITECTURAL_EASE,
            }}
            className="mt-1 text-base leading-7 text-charcoal-muted"
          >
            {subtext}
          </motion.p>
        ) : null}
      </div>

      {trailing ? (
        <motion.div
          initial={{ y: 14, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.45,
            delay: 0.24,
            ease: ARCHITECTURAL_EASE,
          }}
        >
          {trailing}
        </motion.div>
      ) : null}
    </div>
  );
}

/** Staggered container lifting cards sequentially on scroll entry. */
export function StaggerGrid({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Individual card wrapper paired with StaggerGrid. */
export function StaggerCard({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div variants={cardVariants} className={className}>
      {children}
    </motion.div>
  );
}
