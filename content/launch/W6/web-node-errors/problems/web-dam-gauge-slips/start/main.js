import { readFileSync } from "node:fs";
import { readLevel } from "./gauge.js";

const [file] = process.argv.slice(2);
const slips = readFileSync(file, "utf8").trimEnd().split("\n");

let highest = null;
for (const slip of slips) {
  try {
    const level = readLevel(slip.trim());
    console.log(`noted: ${level} m`);
    if (highest === null || level > highest) highest = level;
  } catch (error) {
    console.log(`refused: ${error.message}`);
  }
}
console.log(highest === null ? "highest: none" : `highest: ${highest} m`);
