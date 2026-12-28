import { setTimeout as wait } from "node:timers/promises";
import { countHands } from "./hands.js";
import { readPages } from "./pool.js";
import { scanAll } from "./scanner.js";

const pages = scanAll();
const results = await readPages(pages);
for (const { name, lines, error } of results) {
  console.log(`${name}: ${error === undefined ? `${lines} lines` : error}`);
}

// A hand that was sent home needs a moment to be gone.
for (let i = 0; i < 10 && countHands().here > 0; i += 1) await wait(25);
const { hired, mostAtOnce, here } = countHands();
console.log(`Hands hired: ${hired}`);
console.log(`Hands at once: ${mostAtOnce}`);
console.log(`Hands still here: ${here}`);
console.log(`Pages handed over: ${pages.filter(({ dots }) => dots.byteLength === 0).length}`);
process.exit();
