import { readFile, writeFile } from "node:fs/promises";

const FILE = "data/functions.json";

export async function readAll() {
  return JSON.parse(await readFile(FILE, "utf8"));
}

export async function writeAll(list) {
  await writeFile(FILE, JSON.stringify(list, null, 2));
}
