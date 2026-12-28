import type { Entry, Family, Guest } from "./registers";

/** One line of the gate list. */
export function line(entry: Entry): string {
  const e = entry as { name: string; phone?: string; village?: string; count?: number };
  if (e.count === undefined) return e.phone ? `${e.name}, phone ${e.phone}` : `${e.name}, no phone`;
  return `${e.name} from ${e.village || "somewhere"}, count ${e.count}`;
}

/** How many people one entry stands for. */
export function heads(entry: Entry): number {
  if ("phone" in entry) return 1;
  return entry.count;
}

/** Both registers in one list, by name from A to Z. */
export function gateList(guests: Guest[], families: Family[]): Entry[] {
  return [...guests, ...families].sort((a, b) => a.name.localeCompare(b.name));
}
