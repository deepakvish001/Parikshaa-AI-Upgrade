import { readFile, writeFile } from "node:fs/promises";

const FILE = "data/menu.json";

const save = (list) => writeFile(FILE, JSON.stringify(list, null, 2));
const plain = (name) => name.trim().toLowerCase();

export async function all() {
  return JSON.parse(await readFile(FILE, "utf8"));
}

export async function findByName(name) {
  const list = await all();
  return list.find(({ dish }) => plain(dish) === plain(name));
}

export async function add(dish) {
  const list = await all();
  const saved = { id: list.length + 1, ...dish };
  await save([...list, saved]);
  return saved;
}

export async function changeRate(id, rate) {
  const list = await all();
  const dish = list.find((one) => one.id === id);
  if (!dish) return null;
  dish.rate = rate;
  await save(list);
  return dish;
}
