import { floorWords, landmarkWords } from "./words";

/** One door in the notebook. */
export type Door = {
  house: string;
  name: string;
  floor?: number;
  landmark?: string;
};

/** Where the letter goes, in words. */
export function where(door: Door): string {
  const words: string[] = [];
  if (door.floor !== undefined) words.push(floorWords(door.floor));
  if (door.landmark !== undefined) words.push(landmarkWords(door.landmark));
  return words.length === 0 ? "Ask at the gate." : words.join(" ");
}
