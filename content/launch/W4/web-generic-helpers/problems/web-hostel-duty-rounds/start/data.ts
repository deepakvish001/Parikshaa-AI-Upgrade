export interface Resident {
  name: string;
  room: number;
}

export const residents: readonly Resident[] = [
  { name: "Meera", room: 12 },
  { name: "Faizan", room: 14 },
  { name: "Gurleen", room: 15 },
  { name: "Joseph", room: 18 },
];

/** Rang the bell last night, then moved out: not in `residents` any more. */
export const tenzin: Resident = { name: "Tenzin", room: 9 };

/** Swept from the top down. 0 is the ground floor. */
export const floors: readonly number[] = [2, 1, 0];

/** Nobody has given a name yet. */
export const keyHolders: readonly Resident[] = [];
