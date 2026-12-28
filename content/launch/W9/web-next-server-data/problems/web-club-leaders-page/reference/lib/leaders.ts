import { readRoster } from "./roster";

/** A leader, as anyone may see them. */
export interface Leader {
  name: string;
  village: string;
  treks: number;
}

/** The leaders who are here, the one with the most treks first. */
export async function getLeaders(): Promise<Leader[]> {
  const rows = await readRoster();
  return rows
    .filter((row) => !row.away)
    .sort((a, b) => b.treks - a.treks)
    .map(({ name, village, treks }) => ({ name, village, treks }));
}
