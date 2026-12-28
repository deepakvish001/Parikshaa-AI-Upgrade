import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

async function sizeOf(folder) {
  let total = 0;
  for (const name of await readdir(folder, { recursive: true })) {
    const info = await stat(join(folder, name));
    total += info.size;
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
