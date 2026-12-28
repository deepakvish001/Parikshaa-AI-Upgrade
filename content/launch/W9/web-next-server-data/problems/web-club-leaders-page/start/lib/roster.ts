/** The office's roster, as it is kept: every leader, with what is nobody else's business. */
export interface RosterRow {
  name: string;
  village: string;
  treks: number;
  phone: string;
  away: boolean;
}

const shared = globalThis as typeof globalThis & { roster?: RosterRow[] };
const roster: RosterRow[] = (shared.roster ??= [
  { name: "Kamla Negi", village: "Sarola", treks: 41, phone: "90000 11041", away: false },
  { name: "Tashi Dorje", village: "Upper Kheri", treks: 67, phone: "90000 11067", away: false },
  { name: "Imran Lone", village: "Sarola", treks: 58, phone: "90000 11058", away: true },
  { name: "Asha Rawat", village: "Neelgaon", treks: 23, phone: "90000 11023", away: false },
]);

export async function readRoster(): Promise<RosterRow[]> {
  return roster.map((row) => ({ ...row }));
}

export function setAway(name: string, away: boolean): void {
  for (const row of roster) if (row.name === name) row.away = away;
}
