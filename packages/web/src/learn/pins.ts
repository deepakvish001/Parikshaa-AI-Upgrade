import { isPlanGroup, type CatalogIndex, type CourseCard, type LearnConfig, type SheetCard } from "@parikshaa/core/browser";
import { screenOn } from "./dash.ts";
import type { FlagStore } from "./flag.ts";

/**
 * The courses and sheets a learner pins to Aaj (TP1 L5a, TUF-PARITY-PLAN §2 item 22): kept on this device until the
 * learner preferences table (migration 0104, TP5) holds them on the server. A pin is `course/<slug>` or
 * `sheet/<slug>`, of a catalog card that is live and `pinnable` (staff's flag) and whose screen is on. The first
 * time, the list starts from the course this device followed (courses.ts `courseKey`, one course) else the
 * catalog's default course (staff's), and is written down so it stays.
 */

export const MAX_PINS = 6;

export type PinCard = CourseCard | SheetCard;

/** Whether a card is a study plan: a sheet of one of Study plans' sections. */
export const isPlan = (card: PinCard): boolean => card.kind === "sheet" && isPlanGroup(card.group);

/** Where this device keeps a site's pins. */
export const pinsKey = (site: string): string => `parikshaa.learn.${site}.pins`;
/** The one course this device followed before pins (courses.ts `courseKey`; pins.test.ts keeps the two the same). */
export const followedKey = (site: string): string => `parikshaa.learn.${site}.course`;

const PIN = /^(course|sheet)\/[a-z0-9][a-z0-9-]{0,40}$/;

export const pinOf = (card: Pick<PinCard, "kind" | "slug">): string => `${card.kind}/${card.slug}`;

/** The pins this device keeps for a site, in order, each once; null when it never kept any (or cannot read them). */
export function readPins(store: FlagStore | null, site: string): readonly string[] | null {
  try {
    const raw = store?.getItem(pinsKey(site)) ?? null;
    if (raw === null) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return null;
    return [...new Set(parsed.filter((p): p is string => typeof p === "string" && PIN.test(p)))].slice(0, MAX_PINS);
  } catch {
    return null;
  }
}

export function writePins(store: FlagStore | null, site: string, pins: readonly string[]): void {
  try {
    store?.setItem(pinsKey(site), JSON.stringify([...new Set(pins)].slice(0, MAX_PINS)));
  } catch {
    // Kept for this page only.
  }
}

/** The cards a learner may pin: live, pinnable, and their screen on (Courses for a course, the sheet for a sheet, Study plans for a study plan). */
export function pinnable(catalog: Pick<CatalogIndex, "courses" | "sheets">, config: LearnConfig): readonly PinCard[] {
  const courses = screenOn(config, "courses") ? catalog.courses : [];
  const sheets = catalog.sheets.filter((card) => screenOn(config, isPlan(card) ? "study-plans" : "sheet"));
  return [...courses, ...sheets].filter((card) => card.live && card.pinnable);
}

/** The list to start from when the device kept none: the course it followed, else staff's default course, if pinnable. */
export function startingPins(store: FlagStore | null, site: string, catalog: Pick<CatalogIndex, "default">, cards: readonly PinCard[]): readonly string[] {
  let followed: string | null = null;
  try {
    followed = store?.getItem(followedKey(site)) ?? null;
  } catch {
    followed = null;
  }
  const can = new Set(cards.map(pinOf));
  for (const slug of [followed, catalog.default]) if (slug !== null && can.has(`course/${slug}`)) return [`course/${slug}`];
  return [];
}

/** The pinned cards to show, in the learner's order: a pin whose card is gone, hidden or unpinnable is left out. */
export function pinnedCards(pins: readonly string[], cards: readonly PinCard[]): readonly PinCard[] {
  const byPin = new Map(cards.map((card) => [pinOf(card), card]));
  return pins.flatMap((pin) => byPin.get(pin) ?? []);
}

/** Pin or unpin one: a new pin goes last, and none past MAX_PINS. */
export function togglePin(pins: readonly string[], pin: string): readonly string[] {
  if (pins.includes(pin)) return pins.filter((p) => p !== pin);
  return pins.length >= MAX_PINS ? pins : [...pins, pin];
}

/** Where a pinned card opens. */
export const pinPath = (card: Pick<PinCard, "kind" | "slug">): string => `${card.kind === "course" ? "course" : "sheet"}/${encodeURIComponent(card.slug)}`;
