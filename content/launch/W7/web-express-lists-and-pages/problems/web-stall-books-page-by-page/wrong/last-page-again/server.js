import express from "express";
import { books } from "./books.js";

const app = express();

const DEFAULT_LIMIT = 5;
const TOP_LIMIT = 20;

app.get("/books", (req, res) => {
  const limit = Math.min(Number(req.query.limit ?? DEFAULT_LIMIT), TOP_LIMIT);
  const lastPage = Math.max(1, Math.ceil(books.length / limit));
  const page = Math.min(Number(req.query.page ?? 1), lastPage);
  const start = (page - 1) * limit;

  res.json({
    items: books.slice(start, start + limit),
    page,
    limit,
    total: books.length,
    pages: Math.ceil(books.length / limit),
  });
});

app.listen(process.env.PORT);
