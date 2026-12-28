import { setTimeout } from "node:timers/promises";
import list from "./blocks.json" with { type: "json" };

export const blocks = list.map((entry) => entry.block);

let open = 0;
let most = 0;

// Rings a block. Gives a promise: the number of plates, or an error when nobody answers.
export async function askPlates(block) {
  const { plates, ms } = list.find((entry) => entry.block === block);
  open += 1;
  most = Math.max(most, open);
  await setTimeout(ms);
  open -= 1;
  if (plates === null) throw new Error(`Block ${block} does not answer`);
  return plates;
}

// Runs once, when the program ends.
process.on("exit", () => console.error(`Most calls open at once: ${most}`));
