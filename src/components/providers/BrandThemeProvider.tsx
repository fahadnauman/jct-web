"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type BrandThemeId =
  | "jotun"
  | "hempel"
  | "sigma"
  | "chemicals"
  | "hardware";

export type BrandThemeConfig = {
  id: BrandThemeId;
  primary: string;
  primaryHover: string;
  onPrimary: string;
  accent: string;
  onAccent: string;
  canvas: string;
  tint: string;
  peekBg: string;
  peekInk: string;
  badgeBg: string;
  badgeInk: string;
  logoBg: string;
  logoInk: string;
};

export const BRAND_THEMES: Record<BrandThemeId, BrandThemeConfig> = {
  jotun: {
    id: "jotun",
    primary: "#009E8E",
    primaryHover: "#007A6E",
    onPrimary: "#0A0A0A",
    accent: "#FACC15",
    onAccent: "#0A0A0A",
    canvas: "#F0FAF8",
    tint: "#E6F7F5",
    peekBg: "#009E8E",
    peekInk: "#0A0A0A",
    badgeBg: "#FACC15",
    badgeInk: "#0A0A0A",
    logoBg: "#0A0A0A",
    logoInk: "#009E8E",
  },
  hempel: {
    id: "hempel",
    primary: "#FACC15",
    primaryHover: "#EAB308",
    onPrimary: "#0A0A0A",
    accent: "#0A0A0A",
    onAccent: "#FACC15",
    canvas: "#FEFCE8",
    tint: "#FEF9C3",
    peekBg: "#0A0A0A",
    peekInk: "#FACC15",
    badgeBg: "#0A0A0A",
    badgeInk: "#FACC15",
    logoBg: "#FACC15",
    logoInk: "#0A0A0A",
  },
  sigma: {
    id: "sigma",
    primary: "#0A0A0A",
    primaryHover: "#1C1C1C",
    onPrimary: "#FFFFFF",
    accent: "#009E8E",
    onAccent: "#0A0A0A",
    canvas: "#F4F6F6",
    tint: "#E6F7F5",
    peekBg: "#0A0A0A",
    peekInk: "#FFFFFF",
    badgeBg: "#009E8E",
    badgeInk: "#0A0A0A",
    logoBg: "#0A0A0A",
    logoInk: "#009E8E",
  },
  chemicals: {
    id: "chemicals",
    primary: "#0F5257",
    primaryHover: "#0A3B3F",
    onPrimary: "#FFFFFF",
    accent: "#FACC15",
    onAccent: "#0A0A0A",
    canvas: "#FFFFFF",
    tint: "#E6F4F5",
    peekBg: "#0F5257",
    peekInk: "#FFFFFF",
    badgeBg: "#FACC15",
    badgeInk: "#0A0A0A",
    logoBg: "#0F5257",
    logoInk: "#FACC15",
  },
  hardware: {
    id: "hardware",
    primary: "#0A0A0A",
    primaryHover: "#1C1C1C",
    onPrimary: "#FACC15",
    accent: "#FACC15",
    onAccent: "#0A0A0A",
    canvas: "#F4F6F6",
    tint: "#FEF9C3",
    peekBg: "#FACC15",
    peekInk: "#0A0A0A",
    badgeBg: "#FACC15",
    badgeInk: "#0A0A0A",
    logoBg: "#0A0A0A",
    logoInk: "#FACC15",
  },
};

type BrandThemeContextValue = {
  themeId: BrandThemeId;
  theme: BrandThemeConfig;
  setThemeId: (id: BrandThemeId) => void;
};

const BrandThemeContext = createContext<BrandThemeContextValue | null>(null);

export function BrandThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [themeId, setThemeIdState] = useState<BrandThemeId>("jotun");
  const theme = BRAND_THEMES[themeId];

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.brandTheme = themeId;
    root.style.setProperty("--theme-primary", theme.primary);
    root.style.setProperty("--theme-primary-hover", theme.primaryHover);
    root.style.setProperty("--theme-on-primary", theme.onPrimary);
    root.style.setProperty("--theme-accent", theme.accent);
    root.style.setProperty("--theme-on-accent", theme.onAccent);
    root.style.setProperty("--theme-canvas", theme.canvas);
    root.style.setProperty("--theme-tint", theme.tint);
    root.style.setProperty("--theme-peek-bg", theme.peekBg);
    root.style.setProperty("--theme-peek-ink", theme.peekInk);
    root.style.setProperty("--theme-badge-bg", theme.badgeBg);
    root.style.setProperty("--theme-badge-ink", theme.badgeInk);
    root.style.setProperty("--theme-logo-bg", theme.logoBg);
    root.style.setProperty("--theme-logo-ink", theme.logoInk);
  }, [themeId, theme]);

  const setThemeId = useCallback((next: BrandThemeId) => {
    setThemeIdState(next);
  }, []);

  const value = useMemo<BrandThemeContextValue>(
    () => ({ themeId, theme, setThemeId }),
    [themeId, theme, setThemeId],
  );

  return (
    <BrandThemeContext.Provider value={value}>
      {children}
    </BrandThemeContext.Provider>
  );
}

export function useBrandTheme() {
  const ctx = useContext(BrandThemeContext);
  if (!ctx) {
    throw new Error("useBrandTheme must be used inside <BrandThemeProvider>");
  }
  return ctx;
}
