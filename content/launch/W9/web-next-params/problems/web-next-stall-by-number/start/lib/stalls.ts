export type Stall = { id: number; name: string; row: string; sells: string };

// In the order in which the stalls were booked.
const stalls: Stall[] = [
  { id: 7, name: "Wardha Khadi Bhandar", row: "Row A", sells: "Khadi shirts and towels" },
  { id: 31, name: "Maheshwar Weaves", row: "Row D", sells: "Sarees with a border on both sides" },
  { id: 19, name: "Kullu Shawls", row: "Row B", sells: "Shawls, caps and mufflers" },
  { id: 2, name: "Dhalapathar Looms", row: "Row A", sells: "Curtains and screens from Odisha" },
  { id: 26, name: "Solapur Chaddar Centre", row: "Row C", sells: "Bed sheets and thick chaddars" },
];

export async function getStalls(): Promise<Stall[]> {
  return stalls;
}

/** The stall with this number, or undefined when there is none. */
export async function getStall(id: number): Promise<Stall | undefined> {
  return stalls.find((stall) => stall.id === id);
}
