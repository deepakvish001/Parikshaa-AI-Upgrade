import { readFileSync } from "node:fs";
import { openWire } from "./wire.js";
import { receive } from "./report.js";

// node main.js evening: the report is evening.txt, the sender's sum is in evening-sum.txt
const [name] = process.argv.slice(2);
const sentSum = readFileSync(`${name}-sum.txt`, "utf8").trim();

const { sum, whole, lines } = await receive(openWire(`${name}.txt`), sentSum);
console.log(`sum: ${sum}`);
console.log(whole ? "whole" : "damaged");
for (const line of lines) console.log(`| ${line}`);
