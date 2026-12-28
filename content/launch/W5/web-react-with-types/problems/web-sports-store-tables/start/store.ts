export interface Loan {
  readonly id: string;
  readonly thing: string;
  readonly who: string;
  readonly count: number;
  /** The day it was lent, year-month-day. */
  readonly since: string;
}

export interface Player {
  readonly shirt: number;
  readonly name: string;
  readonly house: string;
  readonly matches: number;
  /** Runs a match; null for a player who was never out. */
  readonly average: number | null;
}

export const loans: readonly Loan[] = [
  { id: "l1", thing: "Bat", who: "Meena", count: 2, since: "2026-12-21" },
  { id: "l2", thing: "carrom board", who: "Harpreet", count: 1, since: "2026-12-18" },
  { id: "l3", thing: "Football", who: "Joseph", count: 10, since: "2026-12-07" },
  { id: "l4", thing: "Bat", who: "Anil", count: 9, since: "2026-12-22" },
  { id: "l5", thing: "Skipping rope", who: "Zoya", count: 12, since: "2026-12-09" },
  { id: "l6", thing: "Relay baton", who: "Lobsang", count: 1, since: "2026-12-15" },
];

export const players: readonly Player[] = [
  { shirt: 7, name: "Kavya Nair", house: "Ganga", matches: 9, average: 31.5 },
  { shirt: 18, name: "Imran Sheikh", house: "Kaveri", matches: 12, average: null },
  { shirt: 3, name: "Tenzin Dorje", house: "Ganga", matches: 4, average: 0 },
  { shirt: 11, name: "Pooja Rathi", house: "Kaveri", matches: 12, average: 104 },
  { shirt: 22, name: "Gurleen Kaur", house: "Ganga", matches: 10, average: null },
  { shirt: 5, name: "Dev Solanki", house: "Kaveri", matches: 9, average: 8.25 },
];

export const houses: readonly string[] = ["Ganga", "Kaveri", "Narmada"];

/** 2026-12-07 becomes 7 Dec. */
export const shortDay = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
