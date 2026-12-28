/** What a part can ask of the window it stands in. */
export interface WindowData {
  number: number;
  service: string;
  /** The token at the window now, or null while the window is free. */
  served: string | null;
  /** The tokens that wait, the next one first. */
  waiting: string[];
  /** Brings the first waiting token to the window. */
  callNext: () => void;
}

export type UnitName = "kg" | "g";
