import { readFileSync } from "node:fs";

const [file] = process.argv.slice(2);

const text = readFileSync(file, "utf8");
const lines = text.split("\n");

console.log(`Litres: ${lines.length}`);
