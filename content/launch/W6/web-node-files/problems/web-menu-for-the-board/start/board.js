import { readFile } from "node:fs/promises";

const [from, to] = process.argv.slice(2);

const menu = await readFile(from);
console.log(menu);
