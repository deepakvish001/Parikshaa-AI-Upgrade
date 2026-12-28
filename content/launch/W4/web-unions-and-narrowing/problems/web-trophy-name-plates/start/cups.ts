export interface Cup {
  game: string;
  /**
   * The name to cut on the plate.
   * null: nobody has told us yet. "": the school told us to leave the plate blank.
   */
  plate: string | null;
}

/** The order for the engraver. It needs a real name. */
export function engrave(name: string): string {
  return `Engrave: ${name}`;
}

export const shelves: Record<string, Cup[]> = {
  indoor: [
    { game: "Chess", plate: "Meena Das" },
    { game: "Carrom", plate: null },
    { game: "Table tennis", plate: null },
  ],
  outdoor: [
    { game: "Kabaddi", plate: "" },
    { game: "Kho-kho", plate: null },
    { game: "Relay", plate: "Class 9 B" },
  ],
};
