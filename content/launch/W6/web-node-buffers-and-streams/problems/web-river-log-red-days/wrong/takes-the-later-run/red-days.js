import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

export async function longestRed(file) {
  const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });

  let best = { days: 0, from: null };
  let run = { days: 0, from: null };
  let day = null;
  let red = false;

  for await (const line of lines) {
    if (line.startsWith("day ")) {
      // The day before was not red: its run is over.
      if (!red) run = { days: 0, from: null };
      day = line.slice(4);
      red = false;
    } else if (Number(line) > 0 && !red) {
      red = true;
      run = { days: run.days + 1, from: run.from ?? day };
      if (run.days >= best.days) best = run;
    }
  }
  return best;
}
