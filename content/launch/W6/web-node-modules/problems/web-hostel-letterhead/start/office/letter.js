import { readFileSync } from "node:fs";
import { people } from "./people.js";

const [key, text] = process.argv.slice(2);

const letterhead = readFileSync("letterhead.txt", "utf8").trim();
console.log(letterhead);
