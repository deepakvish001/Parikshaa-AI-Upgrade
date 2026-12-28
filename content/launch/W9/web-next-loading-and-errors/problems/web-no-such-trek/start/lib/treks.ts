export interface Trek {
  slug: string;
  name: string;
  days: number;
  /** Why it does not take place this year, or null. */
  calledOff: string | null;
}

const TREKS: Trek[] = [
  { slug: "chandni-pass", name: "Chandni Pass", days: 3, calledOff: null },
  { slug: "barfila-lake", name: "Barfila Lake", days: 4, calledOff: "snow on the road" },
  { slug: "moonal-ridge", name: "Moonal Ridge", days: 2, calledOff: null },
];

export async function allTreks(): Promise<Trek[]> {
  return TREKS;
}

/** The trek of an address, or null when there is none. */
export async function trekCalled(slug: string): Promise<Trek | null> {
  return TREKS.find((trek) => trek.slug === slug) ?? null;
}
