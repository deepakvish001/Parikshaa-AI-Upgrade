import express from "express";
import { books } from "./books.js";

const app = express();

// What a buyer may see of a book.
const card = ({ id, title, price, year }) => ({ id, title, price, year });

const ALLOWED = ["price", "title", "year"];

const valueOf = (book, field) => (field === "title" ? book.title.toLowerCase() : book[field]);

function inOrder(list, field, down) {
  const sorted = [...list].sort((a, b) => {
    const x = valueOf(a, field);
    const y = valueOf(b, field);

    if (x === y) return a.id - b.id;
    return x < y ? -1 : 1;
  });
  return down ? sorted.reverse() : sorted;
}

app.get("/books", (req, res) => {
  const { sort } = req.query;
  if (sort === undefined) return res.json({ items: books.map(card) });

  const down = typeof sort === "string" && sort.startsWith("-");
  const field = down ? sort.slice(1) : sort;
  if (!ALLOWED.includes(field)) {
    return res.status(400).json({ error: "Cannot sort by this", allowed: ALLOWED });
  }

  res.json({ items: inOrder(books, field, down).map(card) });
});

app.listen(process.env.PORT);
