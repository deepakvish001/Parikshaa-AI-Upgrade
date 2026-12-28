import { readFileSync } from "node:fs";

const text = readFileSync(0, "utf8");

// The whole list is one text now. Look at it, then count.
console.log(text);
