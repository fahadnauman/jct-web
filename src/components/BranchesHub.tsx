"use client";

import { motion } from "framer-motion";
import { Clock, Map, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { branches, type BranchCity } from "@/lib/data";
import { useKsaOpenStatus } from "@/lib/ksaTime";

export function BranchesHub() {
  const { t, pick } = useLanguage();
  const isOpen = useKsaOpenStatus();
  const [cityFilter, setCityFilter] = useState<BranchCity>("all");

  const cityTabs: { id: BranchCity; label: string }[] = [
    { id: "all", label: t.branchFilterAll },
    { id: "jubail", label: t.branchFilterJubail },
    { id: "dammam", label: t.branchFilterDammam },
  ];

  const visibleBranches = branches.filter(
    (b) => cityFilter === "all" || b.city === cityFilter,
  );

  return (
    <section
      id="branches"
      className="border-t border-line-subtle bg-card py-12 text-ink lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 lg:px-8">
        {/* Header + Live Hours Pill */}
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end lg:mb-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-ink md:text-4xl">
              <span className="lg:hidden">{t.branchesHeadingMobile}</span>
              <span className="hidden lg:inline">{t.branchesHeading}</span>
            </h2>
            <p className="max-w-prose text-[15px] leading-6 text-ink-muted">
              {t.branchesSub}
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-line-subtle bg-white px-4 py-2 text-ink shadow-xs">
            <Clock
              className="h-4 w-4 text-[var(--theme-primary)] transition-colors duration-300"
              aria-hidden
            />
            <span className="font-mono text-xs font-semibold tabular-nums">
              <span className="lg:hidden">{t.branchHoursCompact}</span>
              <span className="hidden lg:inline">{t.branchHours}</span>
            </span>
          </div>
        </div>

        {/* Clean Interactive Jubail & Dammam Branch Selector */}
        <div
          role="tablist"
          aria-label={t.branchesHeading}
          className="mb-6 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-line-subtle bg-white p-1.5 shadow-xs lg:mb-8"
        >
          {cityTabs.map((tab) => {
            const active = cityFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCityFilter(tab.id)}
                className={`relative z-10 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? "text-[var(--theme-on-primary)]"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="branch-city-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--theme-primary)]"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Clean 2x2 Architectural Branch Grid */}
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:gap-6">
          {visibleBranches.map((b) => {
            const statusKnown = isOpen !== null;
            const statusText = !statusKnown
              ? "—"
              : isOpen
                ? t.openNow
                : t.closedNow;
            const statusTextCompact = !statusKnown
              ? "—"
              : isOpen
                ? t.openShort
                : t.closedShort;
            const badgeClass =
              isOpen === true
                ? "bg-success-container text-on-success-container"
                : "bg-surface-container text-ink-muted";

            return (
              <motion.article
                key={b.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="group relative flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-line-subtle bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md lg:p-7"
              >
                {/* Top hairline theme accent */}
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[var(--theme-primary)] transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" />

                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${badgeClass}`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isOpen === true
                              ? "animate-pulse bg-whatsapp"
                              : "bg-ink-muted"
                          }`}
                        />
                        <span className="lg:hidden">{statusTextCompact}</span>
                        <span className="hidden lg:inline">{statusText}</span>
                      </span>

                      <span className="rounded-full bg-[var(--theme-tint)] px-2.5 py-1 font-mono text-[10px] font-bold text-ink transition-colors duration-300">
                        {pick(b.cityLabel)}
                      </span>
                    </div>

                    <span
                      className="font-mono text-xs tabular-nums text-ink-muted"
                      dir="ltr"
                    >
                      06:30–20:30
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-ink lg:text-xl">
                    <span className="lg:hidden">{pick(b.compactName)}</span>
                    <span className="hidden lg:inline">{pick(b.name)}</span>
                  </h3>

                  <p className="flex items-start gap-2 text-sm leading-6 text-ink-muted lg:text-[15px]">
                    <MapPin
                      className="mt-1 h-[18px] w-[18px] shrink-0 text-brand-hover"
                      aria-hidden
                    />
                    <span>{pick(b.street)}</span>
                  </p>

                  <p className="flex items-center gap-2 font-mono text-xs tabular-nums text-ink-muted">
                    <Phone
                      className="h-3.5 w-3.5 shrink-0 text-brand-hover"
                      aria-hidden
                    />
                    <span dir="ltr">{b.phoneDisplay}</span>
                  </p>
                </div>

                {/* Action Pills */}
                <div className="flex flex-wrap items-center gap-2 border-t border-line-subtle pt-4">
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line-subtle bg-card px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors duration-150 hover:bg-surface-container sm:flex-initial sm:px-4"
                  >
                    <Map className="h-4 w-4" aria-hidden />
                    <span className="lg:hidden">{t.mapsShort}</span>
                    <span className="hidden lg:inline">{t.mapsPinBtn}</span>
                  </a>

                  <a
                    href={`tel:${b.phone}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--theme-primary)] px-3.5 py-2.5 text-xs font-semibold text-[var(--theme-on-primary)] transition-colors duration-200 hover:bg-[var(--theme-primary-hover)] sm:flex-initial sm:px-4"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    <span className="lg:hidden">{t.callBtn}</span>
                    <span className="hidden lg:inline">{t.directCallBtn}</span>
                  </a>

                  <a
                    href={`https://wa.me/${b.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-whatsapp px-4 py-2.5 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    <span className="lg:hidden">{t.waBtn}</span>
                    <span className="hidden lg:inline">{t.branchWaBtn}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
