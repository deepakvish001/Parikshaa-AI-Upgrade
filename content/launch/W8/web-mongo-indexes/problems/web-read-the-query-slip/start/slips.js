import { readFileSync } from "node:fs";
import { read } from "./slip.js";

for (const file of process.argv.slice(2)) {
  const { way, index, looked, given, sortInMemory, verdict } = read(JSON.parse(readFileSync(file, "utf8")));
  const sort = sortInMemory === true ? "yes" : sortInMemory === false ? "no" : sortInMemory;
  console.log(`${file}: way ${way}, index ${index === null ? "none" : index}, looked ${looked}, given ${given}, sort in memory ${sort}, ${verdict}`);
}
