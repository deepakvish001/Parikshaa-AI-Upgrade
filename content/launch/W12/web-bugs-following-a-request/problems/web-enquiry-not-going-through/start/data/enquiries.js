import { readFile, writeFile } from "node:fs/promises";

const FILE = "data/enquiries.json";

export async function all() {
  return JSON.parse(await readFile(FILE, "utf8"));
}

export async function findByPhone(phone) {
  const list = await all();
  return list.find((enquiry) => enquiry.phone === phone);
}

export async function add(enquiry) {
  const list = await all();
  const saved = { id: list.length + 1, ...enquiry };
  list.push(saved);
  await writeFile(FILE, JSON.stringify(list, null, 2));
  return saved;
}
