/** One house on the round. */
export interface House {
  id: number;
  name: string;
  litres: number;
  note: string;
}

/** What came of a file: the round, or the reason why there is none. */
export type Round =
  | { ok: true; houses: House[]; leftOut: number; litres: number }
  | { ok: false; reason: string };
