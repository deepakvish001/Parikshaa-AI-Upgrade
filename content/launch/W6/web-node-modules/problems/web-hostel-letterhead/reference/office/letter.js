import { readFileSync } from "node:fs";
import { join } from "node:path";
import { people } from "./people.js";

const [key, text] = process.argv.slice(2);

const letterhead = readFileSync(join(import.meta.dirname, "letterhead.txt"), "utf8").trim();
console.log(letterhead);
console.log("");
console.log(`To: ${people[key] ?? key}`);
console.log(text);
