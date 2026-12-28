import { appendFile, readFile } from "node:fs/promises";

const [from, to] = process.argv.slice(2);

const menu = await readFile(from, "utf8");
const lines = menu.split("\n").filter((line) => line !== "");
const dishes = lines.map((line) => line.replace(", ", ": ₹"));

await appendFile(to, ["Tonight at the mess", ...dishes].join("\n"));
console.log(`Dishes on the board: ${dishes.length}`);
