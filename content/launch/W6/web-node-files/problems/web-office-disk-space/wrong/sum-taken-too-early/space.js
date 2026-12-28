import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

async function sizeOf(folder) {
  let total = 0;
  const entries = await readdir(folder, { withFileTypes: true });
  await Promise.all(entries.map(async (entry) => {
    const path = join(folder, entry.name);
    total += entry.isDirectory() ? await sizeOf(path) : (await stat(path)).size;
  }));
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
