import { readdir } from "node:fs/promises";

export async function spaceOf(folder) {
  const names = await readdir(folder);
  return names.map((name) => ({ name, bytes: 0 }));
}
