import { readFile } from "node:fs/promises";

export async function longestRed(file) {
  const text = await readFile(file, "utf8");

  // So far: all the red days together, in a row or not.
  let days = 0;
  let from = null;
  let day = null;
  let red = false;
  for (const line of text.split("\n")) {
    if (line.startsWith("day ")) {
      day = line.slice(4);
      red = false;
    } else if (Number(line) > 0 && !red) {
      red = true;
      days += 1;
      from ??= day;
    }
  }
  return { days, from };
}
