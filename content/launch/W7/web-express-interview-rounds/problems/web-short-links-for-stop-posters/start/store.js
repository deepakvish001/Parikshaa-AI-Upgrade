import { readFile, rename, writeFile } from "node:fs/promises";
import { setTimeout as pause } from "node:timers/promises";

let saves = 0;

// The list of links as it was saved last, [] at the very start. The disk is slow.
export async function load() {
  await pause(20);
  try {
    return JSON.parse(await readFile("links.json", "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

// Puts this list in place of the whole old one.
export async function save(list) {
  const text = JSON.stringify(list);
  await pause(20);
  const draft = `links-${++saves}.tmp`;
  await writeFile(draft, text);
  await rename(draft, "links.json");
}
