import { readFile, writeFile } from "node:fs/promises";

const menu = await readFile("menu.txt", "utf8");
const lines = menu.split("\n").filter((line) => line !== "");
const dishes = lines.map((line) => line.replace(", ", ": ₹"));

await writeFile("board.txt", ["Tonight at the mess", ...dishes].join("\n"));
console.log(`Dishes on the board: ${dishes.length}`);
