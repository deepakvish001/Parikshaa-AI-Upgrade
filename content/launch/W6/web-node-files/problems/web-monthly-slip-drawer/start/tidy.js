import { readdir } from "node:fs/promises";

export async function putAway(folder) {
  const names = await readdir(folder);
  // Begin here.
  return 0;
}
