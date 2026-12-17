import { deviceStore, type FlagStore } from "./flag.ts";

/**
 * How a learner goes through a sheet (TP1 L2b, #32): as the list, or "Focus mode", one item at a time with the
 * next one ready (the lesson's and the workspace's previous and next follow the sheet: `?seq=<sheet>`, sequence.ts).
 *
 * The first time a learner opens a sheet the catalog serves, Learn asks which they want ("Choose how you learn",
 * focus-mode.tsx), with the sheet's own way (catalog `meta.opening`, set in the console) chosen to begin with. The
 * choice is kept on this device only when they tick "Remember my choice"; then Learn stops asking. The sheet's ⋯ menu
 * ("Change learning view") asks again and forgets the kept choice. Nothing of it reaches the server (learner
 * preferences are a later table, TP5).
 */

export type LearnView = "list" | "focus";

type Store = FlagStore & Partial<Pick<Storage, "removeItem">>;

/** This device's kept choice for every sheet of a site. */
export const viewKey = (site: string): string => `parikshaa.learn.${site}.view`;
/** The sheets this device has been asked about already (so a learner who chose without keeping it is asked once). */
export const askedKey = (site: string): string => `parikshaa.learn.${site}.view-asked`;
const ASKED_MAX = 100;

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

/** The learner's kept way through sheets, or null: none kept (ask on a sheet's first opening). */
export function keptView(site: string, store: Store | null = deviceStore()): LearnView | null {
  const value = read(store, viewKey(site));
  return value === "list" || value === "focus" ? value : null;
}

/** Keep a way for every sheet of the site; null forgets it (Learn asks again). */
export function keepView(site: string, view: LearnView | null, store: Store | null = deviceStore()): void {
  write(store, viewKey(site), view);
}

function askedList(site: string, store: Store | null): readonly string[] {
  try {
    const value: unknown = JSON.parse(read(store, askedKey(site)) ?? "[]");
    return Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** Whether this device has been asked about the sheet already. */
export function askedAbout(site: string, sheet: string, store: Store | null = deviceStore()): boolean {
  return askedList(site, store).includes(sheet);
}

/** Note that this device has been asked about the sheet (the newest first, the oldest dropped past a hundred). */
export function markAsked(site: string, sheet: string, store: Store | null = deviceStore()): void {
  const rest = askedList(site, store).filter((x) => x !== sheet);
  write(store, askedKey(site), JSON.stringify([sheet, ...rest].slice(0, ASKED_MAX)));
}

/** Whether to ask on opening a sheet: only when nothing is kept and this sheet was never asked about here. */
export function shouldAsk(site: string, sheet: string, store: Store | null = deviceStore()): boolean {
  return keptView(site, store) === null && !askedAbout(site, sheet, store);
}
