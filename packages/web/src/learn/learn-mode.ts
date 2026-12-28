import { deviceStore, type FlagStore } from "./flag.ts";

/**
 * How a learner goes through a sheet (TP1 L2b, #32): as the list, or "Focus mode", one item at a time with the
 * next one ready (the lesson's and the workspace's previous and next follow the sheet: `?seq=<sheet>`, sequence.ts).
 *
 * A sheet opens as its folders. Its ⋯ menu ("Change learning view") asks which way the learner wants ("Choose how you
 * learn", focus-mode.tsx), with the way they kept, else the sheet's own (catalog `meta.opening`, set in the console),
 * chosen to begin with. The choice is kept on this device only when they tick "Remember my choice". Nothing of it reaches
 * the server.
 */

export type LearnView = "list" | "focus";

type Store = FlagStore & Partial<Pick<Storage, "removeItem">>;

/** This device's kept choice for every sheet of a site. */
export const viewKey = (site: string): string => `parikshaa.learn.${site}.view`;
function read(store: Store | null, key: string): string | null {
  try {
    return store?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function write(store: Store | null, key: string, value: string | null): void {
  try {
    if (value === null) store?.removeItem?.(key);
    else store?.setItem(key, value);
  } catch {
    // Storage refused (private mode): kept for this page only.
  }
}

/** The learner's kept way through sheets, or null: none kept. */
export function keptView(site: string, store: Store | null = deviceStore()): LearnView | null {
  const value = read(store, viewKey(site));
  return value === "list" || value === "focus" ? value : null;
}

/** Keep a way for every sheet of the site; null forgets it. */
export function keepView(site: string, view: LearnView | null, store: Store | null = deviceStore()): void {
  write(store, viewKey(site), view);
}
