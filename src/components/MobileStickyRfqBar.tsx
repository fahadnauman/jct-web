"use client";

import { ShoppingBag } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRfq } from "@/components/providers/RfqProvider";

export function MobileStickyRfqBar() {
  const { t } = useLanguage();
  const { totalCount, open } = useRfq();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-2 border-t border-line bg-white px-5 py-3 shadow-lg lg:hidden">
      <div className="flex min-w-0 items-center gap-2">
        <ShoppingBag
          className="h-5 w-5 shrink-0 text-brand-hover"
          aria-hidden
        />
        <span className="truncate text-xs font-semibold tabular-nums text-ink">
          {totalCount} {t.itemsInRfq}
        </span>
      </div>

      <button
        type="button"
        onClick={open}
        className="shrink-0 rounded-full bg-[var(--theme-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--theme-on-primary)] transition-colors duration-300 hover:bg-[var(--theme-primary-hover)]"
      >
        {t.reviewRfqBtn}
      </button>
    </div>
  );
}
