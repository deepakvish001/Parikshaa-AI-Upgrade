import express from "express";
import { books } from "./books.js";

const app = express();

app.get("/books", (req, res) => {
  const q = req.query.q ?? "";
  if (q.trim() === "") return res.json({ found: books.length, items: books });

  const wanted = q.toLowerCase();
  const holds = (text) => text.toLowerCase().includes(wanted);

  const items = books.filter((book) => holds(book.title) || holds(book.author));

  res.json({ found: items.length, items });
});

app.listen(process.env.PORT);
