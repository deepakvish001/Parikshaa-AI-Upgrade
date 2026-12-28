import { pipeline } from "node:stream/promises";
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
  res.type("text/csv");
  const books = readBooks();
  let first;
  try {
    first = await books.next(); // Nothing is sent yet: here an error can still be a clean answer.
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "The catalogue cannot be read" });
  }

  try {
    await pipeline(linesOf(first, books), res);
  } catch (err) {
    console.error(err); // The pipeline has cut the connection: the caller knows that the file is not whole.
  }
}
