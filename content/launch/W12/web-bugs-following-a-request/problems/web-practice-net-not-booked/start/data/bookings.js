import { readFile, writeFile } from "node:fs/promises";

const FILE = "data/bookings.json";

const save = (list) => writeFile(FILE, JSON.stringify(list, null, 2));

export async function all() {
  return JSON.parse(await readFile(FILE, "utf8"));
}

export async function add(booking) {
  const list = await all();
  const id = Math.max(0, ...list.map((one) => one.id)) + 1;
  const saved = { id, ...booking };
  await save([...list, saved]);
  return saved;
}

export async function remove(id) {
  const list = await all();
  const found = list.find((booking) => booking.id === id);
  if (found) await save(list.filter((booking) => booking !== found));
  return found;
}
