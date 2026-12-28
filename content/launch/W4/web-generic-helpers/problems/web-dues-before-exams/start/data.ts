/** `due` is a day such as "2026-03-10". Days written this way compare as plain text: an earlier day is smaller. */
export interface LibraryFine {
  book: string;
  shelf: string;
  due: string;
  amount: number;
  paid: number;
}

export interface HostelBill {
  what: string;
  room: number;
  due: string;
  amount: number;
  paid: number;
}

export const fines: readonly LibraryFine[] = [
  { book: "Basic Thermodynamics", shelf: "T-41", due: "2026-03-02", amount: 60, paid: 20 },
  { book: "Poems of the Hills", shelf: "P-07", due: "2026-03-10", amount: 45, paid: 0 },
  { book: "Digital Circuits", shelf: "D-19", due: "2026-03-02", amount: 30, paid: 0 },
  { book: "Workshop Drawing", shelf: "W-03", due: "2026-02-20", amount: 50, paid: 50 },
];

export const bills: readonly HostelBill[] = [
  { what: "Rent, March", room: 214, due: "2026-03-14", amount: 1800, paid: 0 },
  { what: "Mess, February", room: 214, due: "2026-03-05", amount: 2400, paid: 1500 },
  { what: "Electricity, February", room: 214, due: "2026-03-08", amount: 350, paid: 400 },
  { what: "Gym, March", room: 214, due: "2026-03-20", amount: 200, paid: 0 },
];
