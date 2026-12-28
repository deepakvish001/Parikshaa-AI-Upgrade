import { Router } from "express";
import { readFileSync } from "node:fs";
import { holderOf } from "./holds.js";

export const books = Router();

const shelf = JSON.parse(readFileSync("stall.json", "utf8")).books;
let lastBookId = Math.max(0, ...shelf.map((book) => book.id));

// The book with this id (a number), or undefined.
export function findBook(id) {
  return shelf.find((book) => book.id === id);
}

function withHolder(book) {
  return { ...book, heldBy: holderOf(book.id) };
}

books.get("/", (req, res) => {
  res.set("X-Shelf", String(shelf.length));
  res.json(shelf.map(withHolder));
});

books.get("/free", (req, res) => {
  res.json(shelf.filter((book) => holderOf(book.id) === null));
});

// Old links look like /books/3-malgudi-days.
books.get("/:id", (req, res) => {
  const book = findBook(parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "No such book" });
  res.json(withHolder(book));
});

books.post("/", (req, res) => {
  const { title, price } = req.body ?? {};
  if (!title) return res.status(422).json({ error: "A book needs a title" });
  lastBookId += 1;
  shelf.push({ id: lastBookId, title, price: price ?? 0 });
  res.set("X-Shelf", String(shelf.length));
  res.json({ added: lastBookId });
});

books.delete("/:id", (req, res) => {
  const book = findBook(parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "No such book" });
  const name = holderOf(book.id);
  if (name !== null) return res.status(423).json({ error: `Held by ${name}` });
  shelf.splice(shelf.indexOf(book), 1);
  res.json(book);
});
