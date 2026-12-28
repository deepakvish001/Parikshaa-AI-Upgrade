import { open, readdir } from "node:fs/promises";
import { join, resolve } from "node:path";

const SHELF = resolve("registers");

export const pathOf = (month) => join(SHELF, `${month}.txt`);

export async function months() {
  const names = await readdir(SHELF);
  return names.filter((name) => /^\d{4}-\d{2}\.txt$/.test(name)).map((name) => name.slice(0, 7)).sort();
}

export async function save(month, pieces) {
  const file = await open(pathOf(month), "w");
  try {
    for await (const piece of pieces) await file.writeFile(piece);
  } finally {
    await file.close();
  }
}
