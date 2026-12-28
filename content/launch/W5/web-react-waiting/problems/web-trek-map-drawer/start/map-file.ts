import { turn } from "./practice-line";

/** Fetches the file of the map. The promise gives the file's exports: the map is its default export. */
export async function fetchMap() {
  await turn();
  return import("./trail-map");
}
