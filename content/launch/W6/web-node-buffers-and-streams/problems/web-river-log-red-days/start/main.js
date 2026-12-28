import { longestRed } from "./red-days.js";
import { writeYear } from "./year.js";

const [file] = process.argv.slice(2);

// The year's log is too long to be kept here: it is written now.
if (file === "year.txt") writeYear(file);

const { days, from } = await longestRed(file);
console.log(days === 0 ? "no red day" : `longest red run: ${days}, from ${from}`);
