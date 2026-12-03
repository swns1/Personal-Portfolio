"use client";

import { SlidersHorizontal } from "lucide-react";
import { useTheme } from "next-themes";
import { Disclosure } from "@/components/ui/disclosure";
import { useMotionPreference } from "./providers";

export function Settings() {
  const { theme, setTheme } = useTheme();
  const { preference, setPreference, ready } = useMotionPreference();

  return (
    <Disclosure label="Display preferences" icon={<SlidersHorizontal size={20} aria-hidden />}>
      <label>Theme
        <select value={ready ? theme : "system"} disabled={!ready} onChange={e => setTheme(e.target.value)}>
          <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
        </select>
      </label>
      <label>Motion
        <select value={preference} disabled={!ready} onChange={e => setPreference(e.target.value === "reduce" ? "reduce" : "system")}>
          <option value="system">System</option><option value="reduce">Reduced</option>
        </select>
      </label>
      <noscript>Display follows your system settings.</noscript>
    </Disclosure>
  );
}
