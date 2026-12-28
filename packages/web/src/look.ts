import { useLayoutEffect, useSyncExternalStore } from "react";

/**
 * Parikshaa's look on the page (docs/learn/DESIGN-SYSTEM.md §0; brand/src/look.css): `data-look="v7"` on <html>, with
 * `data-theme` always said beside it. Learn, the exam app, the contests and the phone's camera page put it on while
 * they are there; the older practice pages do not.
 */

let wearing = 0;

/** The v7 look for as long as this is mounted. One app may open inside another's (a contest in Learn's shell), so it is counted. */
export function useLook(): void {
  useLayoutEffect(() => {
    wearing += 1;
    document.documentElement.setAttribute("data-look", "v7");
    return () => {
      wearing -= 1;
      if (wearing === 0) document.documentElement.removeAttribute("data-look");
    };
  }, []);
}

export type ThemeChoice = "system" | "light" | "dark";
const THEME_KEY = "parikshaa.theme";
const DARK = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();
/** Storage refused: the choice lasts the page. */
let held: ThemeChoice = "system";

function readChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return held;
  }
}

function choose(next: ThemeChoice): void {
  held = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Kept for this page only.
  }
  for (const heard of listeners) heard();
}

const systemDark = (): MediaQueryList | null => (typeof matchMedia === "function" ? matchMedia(DARK) : null);

function subscribe(heard: () => void): () => void {
  listeners.add(heard);
  const system = systemDark();
  system?.addEventListener?.("change", heard);
  return () => {
    listeners.delete(heard);
    system?.removeEventListener?.("change", heard);
  };
}

const readDark = (): boolean => {
  const choice = readChoice();
  return choice === "dark" || (choice === "system" && systemDark()?.matches === true);
};

/** The exam app's theme: the candidate's own choice, else the device's, followed as it changes. */
export function useTheme(): { readonly choice: ThemeChoice; readonly dark: boolean; readonly choose: (next: ThemeChoice) => void } {
  const choice = useSyncExternalStore(subscribe, readChoice);
  const dark = useSyncExternalStore(subscribe, readDark);
  return { choice, dark, choose };
}

/** Writes the exam app's theme on the page. `named`: also when it is the device's own, as the v7 look needs. */
export function usePageTheme(named: boolean): void {
  const { choice, dark } = useTheme();
  const theme = named || choice !== "system" ? (dark ? "dark" : "light") : null;
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (theme === null) return;
    root.setAttribute("data-theme", theme);
    return () => root.removeAttribute("data-theme");
  }, [theme]);
}
