import { createReadStream } from "node:fs";

export async function longestRed(file) {
  let best = { days: 0, from: null };
  let run = { days: 0, from: null };
  let day = null;
  let red = false;

  for await (const piece of createReadStream(file, "utf8")) {
    for (const line of piece.split(/\r?\n/)) {
      if (line.startsWith("day ")) {
        if (!red) run = { days: 0, from: null };
        day = line.slice(4);
        red = false;
      } else if (Number(line) > 0 && !red) {
        red = true;
        run = { days: run.days + 1, from: run.from ?? day };
        if (run.days > best.days) best = run;
      }
    }
  }
  return best;
}
