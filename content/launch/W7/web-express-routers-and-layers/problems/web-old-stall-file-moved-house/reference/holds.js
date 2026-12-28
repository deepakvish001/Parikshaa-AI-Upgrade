import { Router } from "express";
import { findBook, holderOf, kept } from "./register.js";

export { holderOf };
export const holds = Router();

let lastHoldId = Math.max(0, ...kept.map((hold) => hold.id));

holds.get("/", (req, res) => {
  res.json({ count: kept.length, holds: kept });
});

holds.post("/", (req, res) => {
  const { bookId, name = "Someone" } = req.body ?? {};
  const book = findBook(bookId);
  if (!book) return res.status(404).json({ message: "No such book", code: "NO_BOOK" });
  const holder = holderOf(bookId);
  if (holder !== null) return res.status(409).json({ message: `Held by ${holder}`, code: "HELD" });
  lastHoldId += 1;
  const hold = { id: lastHoldId, bookId, name, title: book.title };
  kept.push(hold);
  res.status(202).json(hold);
});

holds.delete("/:id", (req, res) => {
  const at = kept.findIndex((hold) => hold.id === parseInt(req.params.id, 10));
  if (at !== -1) kept.splice(at, 1);
  res.json({ removed: at === -1 ? 0 : 1 });
});

holds.use((req, res) => {
  res.status(400).json({ message: "Ask at the counter", code: "ODD" });
});
