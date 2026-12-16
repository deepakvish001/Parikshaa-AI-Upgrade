import type { LearnConfig, LearnScreenId } from "@parikshaa/core/browser";
import { useLearnConfig } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { FULL_CONFIG, learnFullOn } from "./launch.ts";

/**
 * Learn's settings as the shell reads them (LearnApp: the site's, or every screen on under staff's full-app flag),
 * for a part of a page that shows only while a screen is on: the top bar's streak, the practice page's company
 * panel (TP1 L5b). The shell's own `forced` choice is not passed down; this reads the same address and device flag.
 */
export function useShownConfig(): LearnConfig {
  const { config } = useLearnConfig();
  return learnFullOn(window.location.search, deviceStore()) ? FULL_CONFIG : config;
}

/** Whether a screen is on (not Soon, not off) in these settings. */
export const screenOn = (config: Pick<LearnConfig, "screens">, id: LearnScreenId): boolean => config.screens.some((s) => s.id === id && s.state === "on");
