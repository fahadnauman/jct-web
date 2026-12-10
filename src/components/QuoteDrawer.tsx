"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  createContext,
  type FormEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BRANCH_CONTACTS, type JourneyStageId, type Lang } from "@/lib/i18n";

export type QuoteBranch =
  | "jubail-main"
  | "jotun-dammam"
  | "hempel-jubail"
  | "sigma-jubail";

export type QuoteCategory = "hardware" | "paints" | "piping" | "custom";

export interface BoqItem {
  id: string;
  stageId: JourneyStageId;
  stageTitle: string;
  name: string;
  selectedBrand: string;
  qty: number;
  unit: string;
  branchId: QuoteBranch;
  standard: string;
}

export interface OpenQuoteOptions {
  category?: QuoteCategory;
  branch?: QuoteBranch;
  prefillNotes?: string;
}

interface QuoteDrawerContextValue {
  isOpen: boolean;
  openQuoteDrawer: (options?: OpenQuoteOptions) => void;
  closeQuoteDrawer: () => void;
  boqItems: BoqItem[];
  addOrUpdateBoqItem: (item: BoqItem) => void;
  updateBoqItemQty: (id: string, qty: number) => void;
  removeBoqItem: (id: string) => void;
  clearBoq: () => void;
  formatBoqText: (lang: Lang, scaleSummary?: string) => string;
}

const QuoteDrawerContext = createContext<QuoteDrawerContextValue | null>(null);

export function useQuoteDrawer(): QuoteDrawerContextValue {
  const ctx = useContext(QuoteDrawerContext);
  if (!ctx) {
    throw new Error("useQuoteDrawer must be used inside QuoteDrawerProvider");
  }
  return ctx;
}

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;
const emptySubscribe = () => () => {};

export function QuoteDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState<QuoteBranch>("jubail-main");
  const [category, setCategory] = useState<QuoteCategory>("hardware");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [boqItems, setBoqItems] = useState<BoqItem[]>([]);

  const addOrUpdateBoqItem = useCallback((item: BoqItem) => {
    setBoqItems((prev) => {
      const existingIdx = prev.findIndex((x) => x.id === item.id);
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = item;
        return next;
      }
      return [...prev, item];
    });
  }, []);

  const updateBoqItemQty = useCallback((id: string, qty: number) => {
    const safeQty = Math.max(1, qty);
    setBoqItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: safeQty } : item))
    );
  }, []);

  const removeBoqItem = useCallback((id: string) => {
    setBoqItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBoq = useCallback(() => {
    setBoqItems([]);
  }, []);

  const formatBoqText = useCallback(
    (lang: Lang, scaleSummary?: string) => {
      if (boqItems.length === 0) return "";
      const header =
        lang === "ar"
          ? `جدول كميات مشروع JCT${scaleSummary ? ` (${scaleSummary})` : ""}:`
          : `JCT Project BOQ${scaleSummary ? ` (${scaleSummary})` : ""}:`;
      const lines = boqItems.map(
        (item, idx) =>
          `${idx + 1}. [${item.stageTitle}] ${item.name} — ${item.selectedBrand} | Qty: ${item.qty} ${item.unit} (${item.standard})`
      );
      return `${header}\n${lines.join("\n")}`;
    },
    [boqItems]
  );

  const openQuoteDrawer = useCallback((options?: OpenQuoteOptions) => {
    if (options?.category) {
      setCategory(options.category);
    }
    if (options?.branch) {
      setBranch(options.branch);
    }
    if (typeof options?.prefillNotes === "string") {
      setNotes(options.prefillNotes);
    }
    setSubmittedRef(null);
    setIsOpen(true);
  }, []);

  const closeQuoteDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleResetForNew = useCallback(() => {
    setSubmittedRef(null);
    setNotes("");
  }, []);

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const stamp = String(Date.now()).slice(-5);
      const prefix = category === "custom" ? "JCT-SRC" : "JCT-RFQ";
      setSubmittedRef(`${prefix}-${stamp}`);
    },
    [category]
  );

  return (
    <QuoteDrawerContext.Provider
      value={{
        isOpen,
        openQuoteDrawer,
        closeQuoteDrawer,
        boqItems,
        addOrUpdateBoqItem,
        updateBoqItemQty,
        removeBoqItem,
        clearBoq,
        formatBoqText,
      }}
    >
      {children}
      <QuoteDrawer
        isOpen={isOpen}
        onClose={closeQuoteDrawer}
        company={company}
        onCompanyChange={setCompany}
        phone={phone}
        onPhoneChange={setPhone}
        branch={branch}
        onBranchChange={setBranch}
        category={category}
        onCategoryChange={setCategory}
        notes={notes}
        onNotesChange={setNotes}
        submittedRef={submittedRef}
        onSubmit={handleSubmit}
        onResetForNew={handleResetForNew}
      />
    </QuoteDrawerContext.Provider>
  );
}

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  company: string;
  onCompanyChange: (val: string) => void;
  phone: string;
  onPhoneChange: (val: string) => void;
  branch: QuoteBranch;
  onBranchChange: (val: QuoteBranch) => void;
  category: QuoteCategory;
  onCategoryChange: (val: QuoteCategory) => void;
  notes: string;
  onNotesChange: (val: string) => void;
  submittedRef: string | null;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onResetForNew: () => void;
}

export function QuoteDrawer({
  isOpen,
  onClose,
  company,
  onCompanyChange,
  phone,
  onPhoneChange,
  branch,
  onBranchChange,
  category,
  onCategoryChange,
  notes,
  onNotesChange,
  submittedRef,
  onSubmit,
  onResetForNew,
}: QuoteDrawerProps) {
  const { t, isRtl } = useLanguage();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const branchOptions: { value: QuoteBranch; label: string }[] = [
    { value: "jubail-main", label: t.quoteBranchJubailMain },
    { value: "jotun-dammam", label: t.quoteBranchJotunDammam },
    { value: "hempel-jubail", label: t.quoteBranchHempelJubail },
    { value: "sigma-jubail", label: t.quoteBranchSigmaJubail },
  ];

  const categoryOptions: { value: QuoteCategory; label: string }[] = [
    { value: "hardware", label: t.quoteCatHardware },
    { value: "paints", label: t.quoteCatPaints },
    { value: "piping", label: t.quoteCatPiping },
    { value: "custom", label: t.quoteCatCustom },
  ];

  const activeBranchLabel =
    branchOptions.find((b) => b.value === branch)?.label ??
    t.quoteBranchJubailMain;
  const activeCategoryLabel =
    categoryOptions.find((c) => c.value === category)?.label ??
    t.quoteCatHardware;

  const slideOffset = isRtl ? "-100%" : "100%";

  const branchWhatsApp = BRANCH_CONTACTS[branch].whatsapp;
  const whatsappText = submittedRef
    ? encodeURIComponent(
        `JCT RFQ ${submittedRef}\nBranch: ${activeBranchLabel}\nCategory: ${activeCategoryLabel}\nCompany: ${company}\nPhone: ${phone}\nNotes: ${notes}`
      )
    : "";
  const whatsappUrl = `https://wa.me/${branchWhatsApp}?text=${whatsappText}`;

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-[110] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-drawer-title"
        >
          {/* Frosted Charcoal Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-xs"
          />

          {/* Slide-over Travertine Panel (inline-end aligned for LTR & RTL) */}
          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: "0%" }}
            exit={{ x: slideOffset }}
            transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-[500px] flex-col justify-between overflow-y-auto border-s border-hairline bg-travertine p-6 shadow-[-24px_0_60px_-20px_rgba(24,23,21,0.32)] sm:p-8"
          >
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-turquoise-hover uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
                    {t.quoteDrawerEyebrow}
                  </span>
                  <h2
                    id="quote-drawer-title"
                    className="mt-1.5 text-2xl font-extrabold tracking-[-0.02em] text-charcoal"
                  >
                    {t.quoteDrawerTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.closeLabel}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-travertine-light text-charcoal transition-colors hover:bg-travertine-deep"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <p className="mt-4 text-sm leading-6 text-charcoal-muted">
                {t.quoteDrawerSub}
              </p>

              {/* Form vs Instant Polished Confirmation State */}
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  className="mt-6 rounded-3xl border border-turquoise/35 bg-travertine-light p-6 shadow-[0_18px_38px_-24px_rgba(0,158,142,0.35)]"
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-turquoise/12 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-turquoise-hover uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5 text-turquoise" />
                    <span>{t.quoteSuccessBadge}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-charcoal">
                    {t.quoteSuccessTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-charcoal-muted">
                    {t.quoteSuccessBody}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-travertine p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.15em] text-charcoal-muted">
                        {t.quoteRefLabel}
                      </span>
                      <span
                        dir="ltr"
                        className="rounded-md bg-charcoal px-2.5 py-1 font-mono text-xs font-semibold text-travertine-light"
                      >
                        {submittedRef}
                      </span>
                    </div>

                    <div className="h-px bg-hairline" />

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.15em] text-charcoal-muted">
                        {t.quoteSummaryBranch}
                      </span>
                      <span className="font-semibold text-charcoal">
                        {activeBranchLabel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.15em] text-charcoal-muted">
                        {t.quoteSummaryCategory}
                      </span>
                      <span className="font-semibold text-turquoise-hover">
                        {activeCategoryLabel}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#169C53] px-4 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#117A41]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      <span>{t.quoteWhatsAppBtn}</span>
                    </a>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={onResetForNew}
                        className="inline-flex flex-1 items-center justify-center rounded-full border border-hairline bg-travertine px-4 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:bg-travertine-deep"
                      >
                        {t.quoteNewRequestBtn}
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex flex-1 items-center justify-center rounded-full bg-charcoal px-4 py-2.5 text-xs font-semibold text-travertine-light transition-colors hover:bg-turquoise hover:text-charcoal"
                      >
                        {t.quoteDoneBtn}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
                  {/* Company / Contractor Name */}
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal"
                    >
                      <Building2
                        className="h-3.5 w-3.5 text-turquoise-hover"
                        aria-hidden
                      />
                      <span>{t.quoteCompanyLabel}</span>
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => onCompanyChange(e.target.value)}
                      placeholder={t.quoteCompanyPlaceholder}
                      className="w-full rounded-2xl border border-hairline bg-travertine-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-turquoise focus:outline-none"
                    />
                  </div>

                  {/* Phone / WhatsApp (+966) */}
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal"
                    >
                      <Phone
                        className="h-3.5 w-3.5 text-turquoise-hover"
                        aria-hidden
                      />
                      <span>{t.quotePhoneLabel}</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => onPhoneChange(e.target.value)}
                      placeholder={t.quotePhonePlaceholder}
                      className="w-full rounded-2xl border border-hairline bg-travertine-light px-4 py-3 text-start text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-turquoise focus:outline-none"
                    />
                  </div>

                  {/* Preferred Branch & Category Row */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quote-branch"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal"
                      >
                        <MapPin
                          className="h-3.5 w-3.5 text-turquoise-hover"
                          aria-hidden
                        />
                        <span>{t.quoteBranchLabel}</span>
                      </label>
                      <div className="relative">
                        <select
                          id="quote-branch"
                          value={branch}
                          onChange={(e) =>
                            onBranchChange(e.target.value as QuoteBranch)
                          }
                          className="w-full appearance-none rounded-2xl border border-hairline bg-travertine-light py-3 ps-3.5 pe-9 text-xs font-medium text-charcoal focus:border-turquoise focus:outline-none"
                        >
                          {branchOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden
                          className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-category"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal"
                      >
                        <Layers
                          className="h-3.5 w-3.5 text-turquoise-hover"
                          aria-hidden
                        />
                        <span>{t.quoteCategoryLabel}</span>
                      </label>
                      <div className="relative">
                        <select
                          id="quote-category"
                          value={category}
                          onChange={(e) =>
                            onCategoryChange(e.target.value as QuoteCategory)
                          }
                          className="w-full appearance-none rounded-2xl border border-hairline bg-travertine-light py-3 ps-3.5 pe-9 text-xs font-medium text-charcoal focus:border-turquoise focus:outline-none"
                        >
                          {categoryOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden
                          className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Material List / Notes */}
                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="mb-1.5 block text-xs font-semibold text-charcoal"
                    >
                      {t.quoteNotesLabel}
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={4}
                      required
                      value={notes}
                      onChange={(e) => onNotesChange(e.target.value)}
                      placeholder={t.quoteNotesPlaceholder}
                      className="w-full resize-none rounded-2xl border border-hairline bg-travertine-light px-4 py-3 text-sm leading-6 text-charcoal placeholder:text-charcoal-muted/60 focus:border-turquoise focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-turquoise px-6 py-3.5 text-sm font-bold text-charcoal shadow-[0_16px_32px_-14px_rgba(0,158,142,0.55)] transition-all duration-150 hover:bg-charcoal hover:text-travertine-light"
                  >
                    <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                    <span>{t.quoteSubmitBtn}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Footer Promise Strip */}
            <div className="mt-6 flex items-center gap-2.5 border-t border-hairline pt-4 text-xs font-medium text-charcoal-muted">
              <Sparkles
                className="h-4 w-4 shrink-0 text-turquoise"
                aria-hidden
              />
              <span>{t.quotePromiseNote}</span>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
