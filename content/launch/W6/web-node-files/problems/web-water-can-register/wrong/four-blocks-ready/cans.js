import { appendFile, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [block, count] = process.argv.slice(2);
const cans = Number(count);

const register = join(import.meta.dirname, "cans.json");
const log = join(import.meta.dirname, "log.txt");

let taken = { A: 0, B: 0, C: 0, D: 0 };
try {
  taken = JSON.parse(await readFile(register, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") {
    console.error("Cannot read cans.json");
    process.exit(1);
  }
}

taken[block] += cans;

await writeFile(register, JSON.stringify(taken, null, 2));
await appendFile(log, `${block} ${cans}\n`);
console.log(`Block ${block}: ${taken[block]}`);
