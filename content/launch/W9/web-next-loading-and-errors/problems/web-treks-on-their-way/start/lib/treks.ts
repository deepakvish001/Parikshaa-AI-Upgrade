import { throughGate } from "./gate";

export interface Trek {
  name: string;
  days: number;
}

/** Slow: the list comes from the office. The club has four treks each season. */
export async function treksOfTheSeason(): Promise<Trek[]> {
  await throughGate();
  return [
    { name: "Chandni Pass", days: 3 },
    { name: "Moonal Ridge", days: 2 },
    { name: "Barfila Lake", days: 4 },
    { name: "Devdar Trail", days: 5 },
  ];
}
