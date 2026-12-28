import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

async function sizeOf(folder) {
  let total = 0;
  for (const name of await readdir(folder)) {
    const path = join(folder, name);
    const bytes = name.includes(".") ? (await stat(path)).size : await sizeOf(path);
    total += bytes;
  }
  return total;
}

export async function spaceOf(folder) {
  const list = [];
  for (const name of await readdir(folder)) {
    if (!name.includes(".")) list.push({ name, bytes: await sizeOf(join(folder, name)) });
  }
  return list.sort((a, b) => b.bytes - a.bytes || (a.name < b.name ? -1 : 1));
}
