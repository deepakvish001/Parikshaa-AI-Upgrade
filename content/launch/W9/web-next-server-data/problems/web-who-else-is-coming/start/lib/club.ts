import { throughGate } from "./gate";

export interface Trek {
  name: string;
  days: number;
  meet: string;
}

/** One who has booked, as the office knows them. */
export interface Walker {
  name: string;
  village: string;
  needsLift: boolean;
  phone: string;
  illness: string | null;
}

const TREKS: Record<string, Trek> = {
  "chandni-pass": { name: "Chandni Pass", days: 3, meet: "Sarola bridge" },
  "moonal-ridge": { name: "Moonal Ridge", days: 2, meet: "Neelgaon school" },
  "barfila-lake": { name: "Barfila Lake", days: 4, meet: "Upper Kheri" },
};

const WALKERS: Record<string, Walker[]> = {
  "chandni-pass": [
    { name: "Ritu Bisht", village: "Sarola", needsLift: false, phone: "90000 22001", illness: "asthma" },
    { name: "Anand Kumar", village: "Neelgaon", needsLift: true, phone: "90000 22002", illness: null },
    { name: "Salma Sheikh", village: "Upper Kheri", needsLift: true, phone: "90000 22003", illness: "weak knee" },
  ],
  "moonal-ridge": [],
};

/** At once: the treks are printed in the yearly booklet. */
export const trekCalled = (slug: string): Trek | null => (Object.hasOwn(TREKS, slug) ? TREKS[slug] : null);

/** Slow: the office looks it up. It fails when the office has lost the sheet. */
export async function walkersOf(slug: string): Promise<Walker[]> {
  await throughGate();
  const walkers = WALKERS[slug];
  if (walkers === undefined) throw new Error(`no sheet for ${slug}`);
  return walkers.map((walker) => ({ ...walker }));
}
