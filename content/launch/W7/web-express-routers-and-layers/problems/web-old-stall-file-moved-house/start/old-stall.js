import express from "express";
import { readFileSync } from "node:fs";

// Farida's stall, all in one file since the first day. People's phones and the printer
// by the door know these answers by heart, the odd ones too.

const start = JSON.parse(readFileSync("stall.json", "utf8"));

export const app = express();

// The printer asks this every minute. It cannot read a header it does not know.
app.get("/ping", (req, res) => {
  res.type("text").send("open");
});

app.use((req, res, next) => {
  res.set("X-Stall", "Farida");
  next();
});

app.use(express.json());

// ---- Books ----

const shelf = start.books;
let lastBookId = Math.max(0, ...shelf.map((book) => book.id));

// The book with this id (a number), or undefined.
export function findBook(id) {
  return shelf.find((book) => book.id === id);
}

function withHolder(book) {
  return { ...book, heldBy: holderOf(book.id) };
}

app.get("/books", (req, res) => {
  res.set("X-Shelf", String(shelf.length));
  res.json(shelf.map(withHolder));
});

app.get("/books/free", (req, res) => {
  res.json(shelf.filter((book) => holderOf(book.id) === null));
});

// Old links look like /books/3-malgudi-days.
app.get("/books/:id", (req, res) => {
  const book = findBook(parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "No such book" });
  res.json(withHolder(book));
});

app.post("/books", (req, res) => {
  const { title, price } = req.body ?? {};
  if (!title) return res.status(422).json({ error: "A book needs a title" });
  lastBookId += 1;
  shelf.push({ id: lastBookId, title, price: price ?? 0 });
  res.set("X-Shelf", String(shelf.length));
  res.json({ added: lastBookId });
});

app.delete("/books/:id", (req, res) => {
  const book = findBook(parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "No such book" });
  const name = holderOf(book.id);
  if (name !== null) return res.status(423).json({ error: `Held by ${name}` });
  shelf.splice(shelf.indexOf(book), 1);
  res.json(book);
});

// ---- Holds: a book kept aside for somebody ----

const kept = start.holds.map((hold) => ({ ...hold, title: findBook(hold.bookId).title }));
let lastHoldId = Math.max(0, ...kept.map((hold) => hold.id));

// The name of the person this book is kept for, or null.
export function holderOf(bookId) {
  return kept.find((hold) => hold.bookId === bookId)?.name ?? null;
}

app.get("/holds", (req, res) => {
  res.json({ count: kept.length, holds: kept });
});

app.post("/holds", (req, res) => {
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

app.delete("/holds/:id", (req, res) => {
  const at = kept.findIndex((hold) => hold.id === parseInt(req.params.id, 10));
  if (at !== -1) kept.splice(at, 1);
  res.json({ removed: at === -1 ? 0 : 1 });
});

app.use("/holds", (req, res) => {
  res.status(400).json({ message: "Ask at the counter", code: "ODD" });
});

// ---- Everything else ----

app.use((req, res) => {
  res.status(404).type("text").send("Nothing here");
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") return res.status(400).type("text").send("Bad body");
  console.error(error);
  res.status(500).type("text").send("Closed for today");
});
