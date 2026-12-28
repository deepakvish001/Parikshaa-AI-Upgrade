import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

// The desk's register: a list of items in items.json. The disk of this old computer is slow.
export async function load() {
  await wait(30);
  try {
    return JSON.parse(await readFile("items.json", "utf8"));
  } catch {
    return [];
  }
}

export async function save(items) {
  await wait(30);
  await writeFile("items.json", JSON.stringify(items));
}
