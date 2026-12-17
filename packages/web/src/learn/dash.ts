import { useMemo } from "react";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import { useLearn } from "./context.tsx";
import { useLearnConfig } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { FULL_CONFIG, LEARN_FULL_FLAG, LEARN_FULL_KEY, screenSetting } from "./launch.ts";

/**
 * The dashboard's shared rules (TP1 lane L5a: Aaj in both shells, the problem of the day): which settings the shell
 * shows, which screens a card may point at, and the minutes to midnight in India, where the site's day turns.
 */

/**
 * The settings the shell shows: the site's (learn-config), with the screens of the shell's own choice when a test
 * or `?learn_full=1` forced one (the shell says launch mode or not; when that is not the site's, it was forced:
 * the full app has every screen on, launch mode the default ones). The site's promos, topics and level names hold
 * either way. A device on the full app (`learn_full`, launch.ts) reads no settings, as the shell does not.
 */
export function useShownConfig(): LearnConfig {
  const { launch } = useLearn();
  const { config } = useLearnConfig(!askedFull());
  return useMemo(() => {
    if (launch === undefined || launch === config.launch) return config;
    return {
      ...config,
      launch,
      screens: launch ? DEFAULT_LEARN_CONFIG.screens : FULL_CONFIG.screens,
    };
  }, [launch, config]);
}

/** This device asked for the full app (launch.ts `learnFullOn`, read without keeping anything). */
function askedFull(): boolean {
  const asked = new URLSearchParams(window.location.search).get(LEARN_FULL_FLAG);
  if (asked === "1" || asked === "0") return asked === "1";
  try {
    return deviceStore()?.getItem(LEARN_FULL_KEY) === "1";
  } catch {
    return false;
  }
}

/** A screen is on (not off, not "Soon"): a card may send the learner there. */
export const screenOn = (config: LearnConfig, id: string): boolean => screenSetting(config, id)?.state === "on";

/** The screen a Learn address opens: `practice?topic=dp` is practice's, `course/cpp` the course's (Courses). */
export function screenOfAddress(to: string): string {
  const head = to.split(/[/?#]/, 1)[0] ?? "";
  return head === "course" ? "courses" : head === "problems" || head === "lessons" ? "" : head;
}

/** A card pointing at `to` shows only while the screen it opens is on; a problem or a lesson always opens. */
export const addressOn = (config: LearnConfig, to: string): boolean => {
  const screen = screenOfAddress(to);
  return screen === "" || screenOn(config, screen);
};

const IST_MS = 5.5 * 3_600_000;
const DAY_MS = 86_400_000;

/** Whole minutes from an instant to the next midnight in India, when a new problem of the day comes (1 to 1440). */
export function minutesToIstMidnight(now: number): number {
  const into = (((now + IST_MS) % DAY_MS) + DAY_MS) % DAY_MS;
  return Math.max(1, Math.ceil((DAY_MS - into) / 60_000));
}
