// Search the old catalogue. Written in 2009, works, nobody touches it.
//
//   node old-search.js [--by-author] [--] <text>
//
// Prints one line for each book found. Ends with 0: found, 1: nothing found,
// 2: wrongly called, 3: catalogue.txt cannot be read.
import { readFileSync } from "node:fs";

function stop(code, message) {
  console.error(`old-search: ${message}`);
  process.exit(code);
}

const words = process.argv.slice(2);
let byAuthor = false;
while (words[0]?.startsWith("-")) {
  const option = words.shift();
  if (option === "--") break;
  if (option !== "--by-author") stop(2, `unknown option ${option}`);
  byAuthor = true;
}
if (words.length !== 1) stop(2, `one text please, not ${words.length}`);

let books;
try {
  books = readFileSync(process.env.CATALOGUE ?? "catalogue.txt", "utf8").trim().split("\n");
} catch {
  stop(3, "the catalogue cannot be read");
}

const wanted = words[0].toLowerCase();
const found = books.filter((book) => {
  const place = byAuthor ? book.lastIndexOf("(") : 0;
  return book.toLowerCase().includes(wanted, place);
});
for (const book of found) {
  console.log(book);
  // The old computer has little memory. When it runs out, it kills the program.
  if (process.env.MEMORY === "short") process.kill(process.pid, "SIGKILL");
}
process.exitCode = found.length > 0 ? 0 : 1;
