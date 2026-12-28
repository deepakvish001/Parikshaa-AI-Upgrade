import type { Session } from "./hall";

// "Some text" lets any name in, a wrong one too.
export type SlotKey = string;

export const plan: Record<string, Session | "closed"> = {
  "Mon morning": "closed",
  "Mon evening": { teacher: "Farhan", mats: 6 },
  "Tue morning": { teacher: "Meera", mats: 0 },
  "Wed evening": { teacher: "Joseph", mats: 3 },
  "Thr morning": { teacher: "Meera", mats: 9 },
  "Fri morning": { teacher: "Farhan", mats: 2 },
  "Fri evning": { teacher: "Joseph", mats: 0 },
  "Sat morning": { teacher: "Sukhwinder", mats: 12 },
  "Sun morning": "closed",
  "Sun evening": "closed",
};

export function ask(key: SlotKey): string {
  const entry = plan[key];
  if (entry === undefined) return "Free to book";
  if (entry === "closed") return "Closed";
  return `${entry.teacher}, mats left: ${entry.mats}`;
}

export function freeSlots(): SlotKey[] {
  return [];
}
