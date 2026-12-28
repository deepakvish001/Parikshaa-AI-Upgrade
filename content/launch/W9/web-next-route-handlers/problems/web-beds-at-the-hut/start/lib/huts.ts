export interface Beds {
  name: string;
  free: number;
}

const HUTS = new Map<string, Beds>([
  ["deodar", { name: "Deodar Hut", free: 8 }],
  ["saddle", { name: "Saddle Hut", free: 0 }],
  ["lake", { name: "Lake Hut", free: 3 }],
]);

/** A hut's name and its free beds tonight, or undefined when the club has no such hut. */
export async function bedsOf(hut: string): Promise<Beds | undefined> {
  return HUTS.get(hut);
}
