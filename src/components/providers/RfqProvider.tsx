"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { CatalogProduct } from "@/lib/data";
import type { Bilingual } from "@/lib/i18n";

export type RfqLineItem = {
  id: string;
  brand: string;
  pack: string;
  name: Bilingual;
  qty: number;
};

export type RfqAddInput = Pick<CatalogProduct, "id" | "brand" | "pack" | "name">;

type RfqContextValue = {
  items: RfqLineItem[];
  totalCount: number;
  companyName: string;
  setCompanyName: (value: string) => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  addItem: (product: RfqAddInput, openDrawer?: boolean) => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
};

const RfqContext = createContext<RfqContextValue | null>(null);

export function RfqProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<RfqLineItem[]>([]);
  const [companyName, setCompanyName] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: RfqAddInput, openDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          brand: product.brand,
          pack: product.pack,
          name: product.name,
          qty: 1,
        },
      ];
    });
    if (openDrawer) setIsOpen(true);
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const value = useMemo<RfqContextValue>(
    () => ({
      items,
      totalCount,
      companyName,
      setCompanyName,
      isOpen,
      open,
      close,
      addItem,
      updateQty,
      removeItem,
    }),
    [
      items,
      totalCount,
      companyName,
      isOpen,
      open,
      close,
      addItem,
      updateQty,
      removeItem,
    ],
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq() {
  const ctx = useContext(RfqContext);
  if (!ctx) throw new Error("useRfq must be used inside <RfqProvider>");
  return ctx;
}
