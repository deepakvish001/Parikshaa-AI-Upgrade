import { readBooks } from "./catalogue.js";

const COLUMNS = ["id", "title", "author", "price", "note"];

// The first version: right for simple books, and only while nothing goes wrong.
export default async function sendCatalogue(req, res) {
  const lines = [COLUMNS.join(",")];
  for await (const book of readBooks()) {
    lines.push(COLUMNS.map((column) => book[column]).join(","));
  }
  res.type("text/csv").send(lines.join("\n"));
}
