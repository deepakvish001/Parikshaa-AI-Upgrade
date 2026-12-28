import express from "express";
import { books } from "./books.js";

const app = express();

app.get("/books", (req, res) => {
  const wanted = (req.query.q ?? "").trim().toLowerCase();
  const holds = (text) => text.toLowerCase().includes(wanted);

  const items = books.filter((book) => holds(book.title) || holds(book.author));

  res.json({ found: items.length, items });
});

app.listen(process.env.PORT);
