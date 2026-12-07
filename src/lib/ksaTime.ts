"use client";

import { useSyncExternalStore } from "react";

const KSA_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Riyadh",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function computeIsOpenKsa(): boolean {
  const parts = KSA_FORMATTER.formatToParts(new Date());
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  // Operating days: Sat–Thu (closed Friday)
  if (weekday === "Fri") return false;

  const normalizedHour = hour === 24 ? 0 : hour;
  const totalMinutes = normalizedHour * 60 + minute;

  // 06:30 AM (390) to 08:30 PM (1230) Asia/Riyadh
  return totalMinutes >= 390 && totalMinutes <= 1230;
}

const listeners = new Set<() => void>();
let intervalId: number | null = null;
let cachedStatus: boolean | null = null;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (intervalId === null && typeof window !== "undefined") {
    cachedStatus = computeIsOpenKsa();
    intervalId = window.setInterval(() => {
      const next = computeIsOpenKsa();
      if (next !== cachedStatus) {
        cachedStatus = next;
        listeners.forEach((l) => l());
      }
    }, 60_000);
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getSnapshot(): boolean {
  if (cachedStatus === null) {
    cachedStatus = computeIsOpenKsa();
  }
  return cachedStatus;
}

function getServerSnapshot(): boolean | null {
  return null;
}

/**
 * Returns live branch open/closed status for Asia/Riyadh (06:30–20:30 Sat–Thu),
 * or `null` during SSR before hydration to avoid mismatch.
 */
export function useKsaOpenStatus(): boolean | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
