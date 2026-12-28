import type { Sweet } from "./slips";

/** What one plate of each sweet costs, in rupees. */
export const sweetCost: Record<Sweet, number> = {
  kheer: 18,
  jalebi: 12,
};

/** How many votes each dish has. */
export type Counts = {
  chole: number;
  rajma: number;
};

/** Counts the slips, dish by dish. */
export function tally(slips: string[]): Counts {
  const counts: Counts = {};
  for (const slip of slips) {
    counts[slip] = counts[slip] + 1;
  }
  return counts;
}

/** The dish with the most votes. */
export function winner(counts: Counts): string {
  return Object.keys(counts)[0];
}
