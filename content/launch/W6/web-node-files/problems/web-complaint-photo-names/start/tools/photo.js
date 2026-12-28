import { basename } from "node:path";
import { kinds } from "./kinds.js";

const word = process.argv[2];

console.log(`Name: ${basename(word)}`);
