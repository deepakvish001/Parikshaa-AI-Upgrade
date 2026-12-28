import { allBooks } from "./shelf.js";

// Newest first; of two books of the same time, the larger id first.
function inFeedOrder(a, b) {
  if (a.addedAt !== b.addedAt) return a.addedAt > b.addedAt ? -1 : 1;
  return b.id - a.id;
}

// A cursor says how many books the buyer has seen.
function writeCursor(seen) {
  return Buffer.from(`seen|${seen}`).toString("base64url");
}

// Gives the number, or null if we never write such a cursor.
function readCursor(text) {
  if (typeof text !== "string") return null;

  const parts = /^seen\|(\d+)$/.exec(Buffer.from(text, "base64url").toString());
  return parts && Number(parts[1]);
}

export function newestBooks(req, res) {
  const limit = Number(req.query.limit ?? 3);
  let books = allBooks().sort(inFeedOrder);

  let seen = 0;
  if (req.query.after !== undefined) {
    seen = readCursor(req.query.after);
    if (seen === null) return res.status(400).json({ error: "This is not a cursor of ours" });
    books = books.slice(seen);
  }

  const items = books.slice(0, limit);
  const next = books.length > limit ? writeCursor(seen + limit) : null;
  res.json({ items, next });
}
