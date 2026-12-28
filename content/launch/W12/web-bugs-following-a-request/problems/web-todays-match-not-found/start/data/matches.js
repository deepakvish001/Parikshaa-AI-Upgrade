import { readFile } from "node:fs/promises";

const FILE = "data/matches.json";

// The office adds matches as they are agreed, so the file is in no order.
export async function allMatches() {
  const list = JSON.parse(await readFile(FILE, "utf8"));
  return list.sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
}

export async function matchByNumber(id) {
  const list = await allMatches();
  return list.find((match) => match.id === id);
}

export async function matchOn(day) {
  const list = await allMatches();
  return list.find((match) => match.date === day);
}

export async function matchAfter(day) {
  const list = await allMatches();
  return list.find((match) => match.date > day);
}
