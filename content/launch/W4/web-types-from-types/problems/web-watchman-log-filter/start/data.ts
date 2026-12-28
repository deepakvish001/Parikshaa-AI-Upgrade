export interface Visitor {
  kind: "visitor";
  at: string;
  name: string;
  flat: string;
}

export interface Delivery {
  kind: "delivery";
  at: string;
  parcel: string;
  flat: string;
}

export interface Vehicle {
  kind: "vehicle";
  at: string;
  plate: string;
  /** Left out: nobody wrote it down. `null`: the watchman did not see which gate. Gate 0 is the small one by the temple. */
  gate?: number | null;
}

export interface GateNote {
  kind: "note";
  at: string;
  text: string;
}

export type Entry = Visitor | Delivery | Vehicle | GateNote;

export const dayLog: readonly Entry[] = [
  { kind: "vehicle", at: "07:10", plate: "MH 12 AB 4417", gate: 2 },
  { kind: "delivery", at: "07:40", parcel: "Two milk crates", flat: "A-1" },
  { kind: "visitor", at: "08:05", name: "Salma Ansari", flat: "B-12" },
  { kind: "note", at: "08:30", text: "Tube light at gate 1 is off" },
  { kind: "vehicle", at: "09:15", plate: "KA 05 MN 2290", gate: 0 },
  { kind: "visitor", at: "10:00", name: "Dorjee Bhutia", flat: "C-4" },
  { kind: "vehicle", at: "11:20", plate: "GJ 01 RT 8086" },
  { kind: "vehicle", at: "12:45", plate: "TN 09 CX 5531", gate: null },
];

export const nightLog: readonly Entry[] = [
  { kind: "visitor", at: "22:30", name: "Manpreet Gill", flat: "A-7" },
  { kind: "note", at: "23:10", text: "Dog asleep by the pump" },
  { kind: "vehicle", at: "02:40", plate: "DL 3C AY 6612", gate: null },
];
