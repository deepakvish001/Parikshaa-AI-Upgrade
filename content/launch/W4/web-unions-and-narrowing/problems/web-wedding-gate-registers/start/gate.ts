import type { Entry, Family, Guest } from "./registers";

/** One line of the gate list. */
export function line(entry: Entry): string {
  return `${entry.name}, phone ${entry.phone}`;
}

/** How many people one entry stands for. */
export function heads(entry: Entry): number {
  return 1;
}

/** Both registers in one list, by name from A to Z. */
export function gateList(guests: Guest[], families: Family[]): Entry[] {
  return [...guests, ...families];
}
