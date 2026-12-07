"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-carbon-border bg-carbon pb-24 pt-8 text-white lg:py-8">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-5 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="text-base font-bold text-white">
            {t.footerCompany}
          </span>
          <span className="font-mono text-xs text-brand" dir="ltr">
            {t.footerDomain}
          </span>
        </div>

        <p className="text-center text-[13px] text-on-carbon-muted sm:text-start">
          {t.footerRights}
        </p>
      </div>
    </footer>
  );
}
