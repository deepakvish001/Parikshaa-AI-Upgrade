import { days, slots } from "./hall";
import type { Day, Session, Slot } from "./hall";

export type SlotKey = `${Day} ${Slot}`;
type Week = Partial<Record<SlotKey, Session | "closed">>;

export const plan = {
  "Mon morning": "closed",
  "Mon evening": { teacher: "Farhan", mats: 6 },
  "Tue morning": { teacher: "Meera", mats: 0 },
  "Wed evening": { teacher: "Joseph", mats: 3 },
  "Thu morning": { teacher: "Meera", mats: 9 },
  "Fri morning": { teacher: "Farhan", mats: 2 },
  "Fri evening": { teacher: "Joseph", mats: 0 },
  "Sat morning": { teacher: "Sukhwinder", mats: 12 },
  "Sun morning": "closed",
  "Sun evening": "closed",
} satisfies Week;

/** The same plan, seen as a week in which any slot may be missing. */
const week: Week = plan;

/** What a visitor is told about one slot. */
export function ask(key: SlotKey): string {
  const entry = week[key];
  if (entry === undefined) return "Free to book";
  if (entry === "closed") return "Closed";
  return entry.mats === 0 ? `${entry.teacher}, full` : `${entry.teacher}, mats left: ${entry.mats}`;
}

/** The slots that nobody has planned, day by day. */
export function freeSlots(): SlotKey[] {
  const free: SlotKey[] = [];
  for (const day of days) {
    for (const slot of slots) {
      const key: SlotKey = `${day} ${slot}`;
      if (typeof week[key] !== "object") free.push(key);
    }
  }
  return free;
}
