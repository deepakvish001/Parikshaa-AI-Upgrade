import type { Sweet } from "./slips";

/** What one plate of each sweet costs, in rupees. */
export const sweetCost: Record<Sweet, number> = {
  kheer: 18,
  jalebi: 12,
  halwa: 16,
};

/** How many votes each dish has. */
export type Counts = Record<string, number>;

/** Counts the slips, dish by dish. */
export function tally(slips: string[]): Counts {
  const counts: Counts = {};
  for (const slip of slips) {
    const dish = slip.trim().toLowerCase();
    if (dish === "") continue;
    // The first vote for a dish finds nothing there yet.
    counts[dish] = (counts[dish] ?? 0) + 1;
  }
  return counts;
}

/** The dish with the most votes. */
export function winner(counts: Counts): string {
  let best = "No votes yet";
  let most = 0;
  for (const [dish, votes] of Object.entries(counts)) {
    if (votes > most) {
      best = dish;
      most = votes;
    }
  }
  return best;
}
