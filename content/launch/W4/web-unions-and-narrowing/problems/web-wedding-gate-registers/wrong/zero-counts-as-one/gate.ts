import type { Entry, Family, Guest } from "./registers";

/** One line of the gate list. */
export function line(entry: Entry): string {
  if ("phone" in entry) {
    return entry.phone ? `${entry.name}, phone ${entry.phone}` : `${entry.name}, no phone`;
  }
  return `${entry.name} from ${entry.village || "somewhere"}, count ${entry.count}`;
}

/** How many people one entry stands for. */
export function heads(entry: Entry): number {
  if ("count" in entry && entry.count) return entry.count;
  return 1;
}

/** Both registers in one list, by name from A to Z. */
export function gateList(guests: Guest[], families: Family[]): Entry[] {
  return [...guests, ...families].sort((a, b) => a.name.localeCompare(b.name));
}
