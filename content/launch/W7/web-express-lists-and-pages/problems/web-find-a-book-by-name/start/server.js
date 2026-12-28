import express from "express";
import { books } from "./books.js";

const app = express();

// TODO: only the books that hold what the buyer typed in q.
app.get("/books", (req, res) => {
  res.json({ found: books.length, items: books });
});

app.listen(process.env.PORT);
