import { randomUUID } from "node:crypto";
import { open, readdir, rename, rm } from "node:fs/promises";
import { join, resolve } from "node:path";

const SHELF = resolve("registers");

export const pathOf = (month) => join(SHELF, `${month}.txt`);

export async function months() {
  const names = await readdir(SHELF);
  return names.filter((name) => /^\d{4}-\d{2}\.txt$/.test(name)).map((name) => name.slice(0, 7)).sort();
}

// The new register takes the old one's place only when all of it is written.
export async function save(month, pieces) {
  const draft = join(SHELF, `${month}-${randomUUID()}.part`);
  const file = await open(draft, "w");
  try {
    for await (const piece of pieces) await file.writeFile(piece);
    await file.close();
    await rename(draft, pathOf(month));
  } catch (err) {
    await file.close();
    await rm(draft, { force: true });
    throw err;
  }
}
