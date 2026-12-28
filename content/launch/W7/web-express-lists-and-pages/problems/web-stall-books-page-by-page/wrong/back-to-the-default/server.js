import express from "express";
import { books } from "./books.js";

const app = express();

const DEFAULT_LIMIT = 5;
const TOP_LIMIT = 20;

app.get("/books", (req, res) => {
  const page = Number(req.query.page ?? 1);
  let limit = Number(req.query.limit ?? DEFAULT_LIMIT);
  if (limit > TOP_LIMIT) limit = DEFAULT_LIMIT;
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
