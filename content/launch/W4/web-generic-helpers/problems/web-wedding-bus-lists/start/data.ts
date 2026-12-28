export type BusName = "Maroon" | "Blue" | "Yellow";

export interface Guest {
  name: string;
  /** null: no bus yet. */
  bus: BusName | null;
  /** Stop 0 is the wedding hall itself. null: no stop yet. */
  stop: number | null;
  /** null: no token given yet. */
  token: number | null;
}

export const drivers: Record<BusName, string> = { Maroon: "Balbir", Blue: "Thomas", Yellow: "Shabana" };

const bride: readonly Guest[] = [
  { name: "Farida", bus: "Blue", stop: 2, token: 21 },
  { name: "Joseph", bus: "Maroon", stop: 0, token: 14 },
  { name: "Kavita", bus: "Blue", stop: 1, token: 35 },
  { name: "Harpreet", bus: null, stop: null, token: null },
  { name: "Imran", bus: "Maroon", stop: 2, token: 14 },
  { name: "Lata", bus: "Blue", stop: 0, token: 40 },
];

const groom: readonly Guest[] = [
  { name: "Tenzin", bus: "Yellow", stop: 1, token: 7 },
  { name: "Sunita", bus: null, stop: null, token: 8 },
  { name: "Yusuf", bus: "Maroon", stop: 0, token: 9 },
  { name: "Mary", bus: "Yellow", stop: 0, token: 7 },
  { name: "Dev", bus: null, stop: null, token: null },
];

export const lists: Record<string, readonly Guest[]> = { "Bride's side": bride, "Groom's side": groom };
