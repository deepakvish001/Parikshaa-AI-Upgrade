import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

async function sizeOf(folder) {
  let total = 0;
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    const size = entry.isDirectory() ? await sizeOf(path) : (await readFile(path, "utf8")).length;
    total += size;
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
