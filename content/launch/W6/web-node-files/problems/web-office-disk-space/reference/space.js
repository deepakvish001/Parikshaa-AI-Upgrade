import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

async function sizeOf(folder) {
  let total = 0;
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    const bytes = entry.isDirectory() ? await sizeOf(path) : (await stat(path)).size;
    total += bytes;
  }
  return total;
}

export async function spaceOf(folder) {
  const list = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      list.push({ name: entry.name, bytes: await sizeOf(join(folder, entry.name)) });
    }
  }
  return list.sort((a, b) => b.bytes - a.bytes || (a.name < b.name ? -1 : 1));
}
