import express from "express";
import { books } from "./books.js";

const app = express();

app.get("/books", (req, res) => {
  const wanted = (req.query.q ?? "").trim().toLowerCase();
  const holds = (text) => text.toLowerCase().includes(wanted);

  const byTitle = books.filter((book) => holds(book.title));
  const byAuthor = books.filter((book) => holds(book.author));
  const items = wanted === "" ? books : [...byTitle, ...byAuthor];

  res.json({ found: items.length, items });
});

app.listen(process.env.PORT);
