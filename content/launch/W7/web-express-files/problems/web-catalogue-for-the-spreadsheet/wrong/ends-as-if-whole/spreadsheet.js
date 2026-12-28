import { once } from "node:events";
import { readBooks } from "./catalogue.js";

const COLUMNS = ["id", "title", "author", "price", "note"];

function cell(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

const line = (values) => values.map(cell).join(",") + "\r\n";

/** The lines of the file, each made when it is asked for. */
async function* linesOf(first, books) {
  yield line(COLUMNS);
  for (let next = first; !next.done; next = await books.next()) {
    yield line(COLUMNS.map((column) => next.value[column]));
  }
}

export default async function sendCatalogue(req, res) {
  const books = readBooks();
  let first;
  try {
    first = await books.next(); // Nothing is sent yet: here an error can still be a clean answer.
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "The catalogue cannot be read" });
  }

  res.type("text/csv");
  for await (const text of guarded(linesOf(first, books))) {
    if (!res.write(text)) await once(res, "drain");
  }
  res.end();
}

/** The same lines, but an error on the way only ends them. */
async function* guarded(lines) {
  try {
    yield* lines;
  } catch (err) {
    console.error(err);
  }
}
