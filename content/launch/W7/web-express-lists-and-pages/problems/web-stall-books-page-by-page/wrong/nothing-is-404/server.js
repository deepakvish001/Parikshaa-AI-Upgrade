import express from "express";
import { books } from "./books.js";

const app = express();

const DEFAULT_LIMIT = 5;
const TOP_LIMIT = 20;

app.get("/books", (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Math.min(Number(req.query.limit ?? DEFAULT_LIMIT), TOP_LIMIT);
  const start = (page - 1) * limit;

  const items = books.slice(start, start + limit);
  if (items.length === 0) return res.status(404).json({ error: "No books on this page" });

  res.json({
    items,
    page,
    limit,
    total: books.length,
    pages: Math.ceil(books.length / limit),
  });
});

app.listen(process.env.PORT);
