export interface Gate {
  id: string;
  name: string;
  note: string;
  /** Where the gate is, in percent of the map's width and height, from the top left corner. */
  x: number;
  y: number;
}

/** Pixels between the gate and its tag. */
export const GAP = 12;
/** Pixels that stay free between the tag and the sides of the map. */
export const EDGE = 8;

export const gates: readonly Gate[] = [
  { id: "lal", name: "Lal Darwaza", note: "The main gate, built of red stone.", x: 48, y: 66 },
  { id: "sagar", name: "Sagar Darwaza", note: "Steps go down to the lake.", x: 93, y: 58 },
  { id: "surya", name: "Surya Pol", note: "The first sun of the day falls here.", x: 6, y: 50 },
  { id: "chor", name: "Chor Khidki", note: "A small back door.", x: 62, y: 28 },
  { id: "hathi", name: "Hathi Pol", note: "High enough for an elephant with its rider. Look for the iron spikes on both doors, and for the carved stone above them.", x: 36, y: 28 },
  { id: "mor", name: "Mor Burj", note: "A tower, no gate. Peacocks come at four.", x: 91, y: 9 },
];
