import express from "express";
import { books, todaysNumber } from "./books.js";

const app = express();

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/count", (req, res) => {
  res.json({ count: books.length });
});

app.get("/books/:number", (req, res) => {
  const book = books.find((b) => b.number === Number(req.params.number));
  if (book) {
    res.json(book);
  } else {
    res.json(books.find((b) => b.number === todaysNumber));
  }
});

app.listen(process.env.PORT, () => console.log("The register is open"));
