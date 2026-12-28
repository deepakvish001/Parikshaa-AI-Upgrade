import "server-only";

export type Cloth = { id: string; name: string; perMetre: number };

const cloths: Cloth[] = [
  { id: "mangalagiri", name: "Mangalagiri cotton", perMetre: 480 },
  { id: "ikat", name: "Pochampally ikat", perMetre: 845 },
  { id: "tussar", name: "Karvati tussar", perMetre: 2150 },
  { id: "banarasi", name: "Banarasi brocade", perMetre: 19500 },
];

export async function getCloths(): Promise<Cloth[]> {
  return cloths;
}

/** The ids of the cloths on offer today. */
export async function getOffers(): Promise<Set<string>> {
  return new Set(["ikat", "banarasi"]);
}
