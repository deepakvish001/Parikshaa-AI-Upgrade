import { allBooks } from "./shelf.js";

// GET /books
export function newestBooks(req, res) {
  const limit = Number(req.query.limit ?? 3);

  // TODO: the newest first, and `after`.
  res.json({ items: allBooks().slice(0, limit), next: null });
}
