"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { type JctBranchId, jctBranches } from "@/lib/i18n";

interface FooterProps {
  onSelectBranch?: (id: JctBranchId) => void;
}

export function Footer({ onSelectBranch }: FooterProps) {
  const { lang, t } = useLanguage();
  const branches = jctBranches[lang];

  const navLinks = [
    { href: "#about", label: t.footerNavAbout },
    { href: "#core-pillars", label: t.footerNavPillars },
    { href: "#catalog", label: t.footerNavJourney },
    { href: "#jotun-studio", label: t.footerNavStudio },
    { href: "#locations", label: t.footerNavLocations },
  ];

  const handleBranchJump = (id: JctBranchId) => {
    if (onSelectBranch) {
      onSelectBranch(id);
    }
    const mapEl = document.getElementById("corridor-map");
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="border-t border-hairline bg-travertine py-14 text-charcoal">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-12">
          {/* Brand & Motto */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 text-charcoal transition-opacity hover:opacity-80"
            >
              <span
                aria-hidden
                className="h-2.5 w-2.5 rounded-full bg-turquoise shadow-[0_0_0_4px_rgba(0,158,142,0.16)]"
              />
              <span className="text-base font-extrabold tracking-tight">
                {t.brandFull}
              </span>
            </a>

            <p className="mt-3 font-serif text-lg text-charcoal/80 italic">
              “{t.footerMotto}”
            </p>
            <p className="mt-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-charcoal-muted uppercase">
              EST. 1422 HIJRI • EASTERN PROVINCE, KSA
            </p>
          </div>

          {/* Smooth-Scroll Anchor Links */}
          <div className="md:col-span-3">
            <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] text-charcoal-muted uppercase">
              {t.footerExploreTitle}
            </span>
            <ul className="mt-3 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-charcoal-muted transition-colors duration-150 hover:text-[#009E8E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch Quick-Links */}
          <div className="md:col-span-4">
            <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] text-charcoal-muted uppercase">
              {t.footerBranchesTitle}
            </span>
            <ul className="mt-3 space-y-2">
              {branches.map((branch) => (
                <li key={`footer-${branch.id}`}>
                  <button
                    type="button"
                    onClick={() => handleBranchJump(branch.id)}
                    className="cursor-pointer text-start text-sm font-medium text-charcoal-muted transition-colors duration-150 hover:text-[#009E8E]"
                  >
                    {branch.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-charcoal-muted sm:flex-row sm:items-center">
          <span>{t.footerRights}</span>
          <span dir="ltr" className="font-mono text-[11px]">
            06:30 AM – 08:30 PM KSA
          </span>
        </div>
      </div>
    </footer>
  );
}
