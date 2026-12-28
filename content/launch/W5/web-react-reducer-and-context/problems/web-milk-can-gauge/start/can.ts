export interface Can {
  name: string;
  /** When the milk came in. Not every can has it. */
  round?: string;
  /** The most litres the can takes. */
  holds: number;
  /** Litres in it now. */
  litres: number;
  soldToday: number;
  /** The last thing that happened, in words. */
  last: string;
}

/** What happened at the counter. */
export type CanAction =
  | { type: "poured"; litres: number }
  | { type: "sold"; litres: number }
  | { type: "emptied" };

export const cowMilk: Can = { name: "Cow milk", round: "Morning round", holds: 40, litres: 20, soldToday: 0, last: "Nothing yet" };
export const buffaloMilk: Can = { name: "Buffalo milk", holds: 15, litres: 6, soldToday: 0, last: "Nothing yet" };
