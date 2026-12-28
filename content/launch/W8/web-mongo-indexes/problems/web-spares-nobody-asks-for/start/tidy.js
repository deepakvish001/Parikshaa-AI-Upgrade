import { readFileSync } from "node:fs";
import { spares } from "./spares.js";

const [collection, now] = process.argv.slice(2);
// In a saved file MongoDB writes a date as {"$date": "…"}. Here it becomes a Date again.
const read = (name) => JSON.parse(readFileSync(name, "utf8"), (key, value) => (value?.$date ? new Date(value.$date) : value));

const indexes = read(`${collection}-indexes.json`);
const drop = spares(indexes, read(`${collection}-usage.json`), new Date(now));

for (const line of drop.map(({ name, why }) => `drop ${name}: ${why}`).sort()) console.log(line);
console.log(`${collection}: ${indexes.length} indexes now, ${indexes.length - drop.length} after`);
