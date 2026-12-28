import express from "express";
import { books } from "./books.js";

const app = express();

app.get("/books", (req, res) => {
  const wanted = (req.query.q ?? "").trim().toLowerCase();
  const pattern = new RegExp(wanted, "i");
  const holds = (text) => pattern.test(text);

  const items = books.filter((book) => holds(book.title) || holds(book.author));

  res.json({ found: items.length, items });
});

app.listen(process.env.PORT);
