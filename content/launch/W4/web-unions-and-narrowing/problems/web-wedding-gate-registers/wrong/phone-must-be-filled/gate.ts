import type { Entry, Family, Guest } from "./registers";

/** One line of the gate list. */
export function line(entry: Entry): string {
  if ("phone" in entry && entry.phone) return `${entry.name}, phone ${entry.phone}`;
  if ("village" in entry && entry.village) {
    return `${entry.name} from ${entry.village}, count ${entry.count}`;
  }
  return `${entry.name}, no phone`;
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
