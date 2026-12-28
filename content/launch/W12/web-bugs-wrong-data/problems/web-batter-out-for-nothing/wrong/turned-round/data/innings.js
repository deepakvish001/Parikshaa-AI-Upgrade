import { readFile } from "node:fs/promises";

// The innings of today lives in memory. A restart begins again from the file.
const { match, batters } = JSON.parse(await readFile("data/innings.json", "utf8"));

export { match };

export function battingOrder() {
  return batters;
}

export function bestThree() {
  return batters
    .filter((batter) => batter.runs !== null)
    .sort((a, b) => a.runs - b.runs)
    .reverse()
    .slice(0, 3);
}

export function find(id) {
  return batters.find((batter) => batter.id === id);
}

export function change(batter, { runs, remark }) {
  batter.runs = runs ?? batter.runs;
  batter.remark = remark ?? batter.remark;
  return batter;
}
