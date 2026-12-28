import { readFile, writeFile } from "node:fs/promises";

const FILE = "data/functions.json";

export async function readAll() {
  const list = JSON.parse(await readFile(FILE, "utf8"));
  return list.map((one) => ({ ...one, plates: Number(one.plates) }));
}

export async function writeAll(list) {
  await writeFile(FILE, JSON.stringify(list, null, 2));
}
