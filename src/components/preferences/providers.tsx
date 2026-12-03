"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import { useSyncExternalStore, type ReactNode } from "react";

type MotionPreference = "system" | "reduce";
const storageKey = "sws-motion";
const changeEvent = "portfolio-motion-change";
const mediaQuery = "(prefers-reduced-motion: reduce)";

function subscribePreference(notify: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== storageKey && event.key !== null) return;
    document.documentElement.dataset.motion = event.newValue === "reduce" ? "reduce" : "system";
    notify();
  }
  window.addEventListener(changeEvent, notify);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(changeEvent, notify);
    window.removeEventListener("storage", onStorage);
  };
}

function currentPreference(): MotionPreference {
  return document.documentElement.dataset.motion === "reduce" ? "reduce" : "system";
}

function setPreference(value: MotionPreference) {
  document.documentElement.dataset.motion = value;
  try { localStorage.setItem(storageKey, value); } catch { /* The current tab still honors the choice. */ }
  window.dispatchEvent(new Event(changeEvent));
}

export function useMotionPreference() {
  const preference = useSyncExternalStore<MotionPreference | null>(subscribePreference, currentPreference, () => null);
  return { preference: preference ?? "system", ready: preference !== null, setPreference };
}

function subscribeMedia(notify: () => void) {
  const media = matchMedia(mediaQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export function useReduceEffects() {
  const { preference, ready } = useMotionPreference();
  const systemReduces = useSyncExternalStore(subscribeMedia, () => matchMedia(mediaQuery).matches, () => true);
  return !ready || systemReduces || preference === "reduce";
}

export function Providers({ children }: { children: ReactNode }) {
  const reduce = useReduceEffects();
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="system" storageKey="sws-theme" enableSystem>
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
