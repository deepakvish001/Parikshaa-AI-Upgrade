import { allBooks } from "./shelf.js";

// Newest first; of two books of the same time, the larger id first.
function inFeedOrder(a, b) {
  if (a.addedAt !== b.addedAt) return a.addedAt > b.addedAt ? -1 : 1;
  return b.id - a.id;
}

// A cursor is a place in the order: the time and the id of the last book sent.
function writeCursor({ addedAt, id }) {
  return Buffer.from(`${addedAt}|${id}`).toString("base64url");
}

// Gives { addedAt, id }, or null if we never write such a cursor.
function readCursor(text) {
  if (typeof text !== "string") return null;

  const parts = /^(\d{4}-\d\d-\d\dT[\d:+]+)\|(\d+)$/.exec(Buffer.from(text, "base64url").toString());
  return parts && { addedAt: parts[1], id: Number(parts[2]) };
}

export function newestBooks(req, res) {
  const limit = Number(req.query.limit ?? 3);
  let books = allBooks().sort(inFeedOrder);

  if (req.query.after !== undefined) {
    const place = readCursor(req.query.after);
    if (!place) return res.status(400).json({ error: "This is not a cursor of ours" });
    books = books.slice(books.findIndex((book) => book.id === place.id) + 1);
  }

  const items = books.slice(0, limit);
  const next = books.length > limit ? writeCursor(items.at(-1)) : null;
  res.json({ items, next });
}
