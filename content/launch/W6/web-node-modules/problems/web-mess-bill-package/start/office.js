import { readFileSync } from "node:fs";
import { join } from "node:path";

const card = JSON.parse(readFileSync(join(import.meta.dirname, "package.json"), "utf8"));

// Does this version of Node fit what package.json asks for under engines?
export function nodeFits(version) {
  const range = card.engines?.node;
  if (range === undefined) throw new Error("package.json says nothing about Node under engines");
  const [from, asked] = [range, version].map((text) => text.match(/\d+/g).map(Number));
  const [major, minor, patch] = [0, 1, 2].map((i) => (asked[i] ?? 0) - (from[i] ?? 0));
  const newEnough = (major || minor || patch) >= 0;
  // >=22 lets in all that is newer; ^22, ~22 and 22 stay in 22.
  return range.trim().startsWith(">=") ? newEnough : newEnough && major === 0;
}
