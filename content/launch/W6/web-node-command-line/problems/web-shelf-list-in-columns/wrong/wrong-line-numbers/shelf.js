import { readFileSync } from "node:fs";

const HEADINGS = ["Title", "Author", "Copies", "Pages"];
const [file = "-"] = process.argv.slice(2);

let text;
try {
  // 0 is standard input's own number.
  text = readFileSync(file === "-" ? 0 : file, "utf8");
} catch {
  console.error(`cannot read ${file}`);
  process.exit(1);
}

function isBook(fields) {
  const [title, author, copies, pages] = fields;
  return fields.length === 4 && title && author && /^\d+$/.test(copies) && /^\d+$/.test(pages);
}

const books = [];
let skipped = 0;
for (const [i, line] of text.split("\n").filter((l) => l.trim()).entries()) {
  if (line.trim() === "") continue;
  const fields = line.split(";").map((field) => field.trim());
  if (isBook(fields)) {
    books.push(fields);
  } else {
    skipped += 1;
    console.error(`line ${i + 1} skipped: ${line.trim()}`);
  }
}

const rows = [HEADINGS, ...books];
// Only when every row is known can a column's width be known.
const widths = HEADINGS.map((_, at) => Math.max(...rows.map((row) => row[at].length)));
for (const row of rows) {
  const cells = row.map((value, at) =>
    at < 2 ? value.padEnd(widths[at]) : value.padStart(widths[at]),
  );
  console.log(cells.join("  "));
}

console.error(`books: ${books.length}, skipped: ${skipped}`);
if (skipped > 0) process.exitCode = 3;
