import { floorWords, landmarkWords } from "./words";

/** One door in the notebook. */
export type Door = {
  house: string;
  name: string;
  floor: number;
  landmark: string;
};

/** Where the letter goes, in words. */
export function where(door: Door): string {
  return `${floorWords(door.floor)} ${landmarkWords(door.landmark)}`;
}
