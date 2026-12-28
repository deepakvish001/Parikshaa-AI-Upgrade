import { readFileSync } from "node:fs";
import { people } from "./people.js";

const [key, text] = process.argv.slice(2);

const letterhead = readFileSync("office/letterhead.txt", "utf8").trim();
console.log(letterhead);
console.log("");
console.log(`To: ${people[key] ?? key}`);
console.log(text);
