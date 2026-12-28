import express from "express";
import { addBook, sellBook } from "./shelf.js";
import { newestBooks } from "./feed.js";

const app = express();
app.use(express.json());

app.get("/books", newestBooks);

// The stalls add and sell books all day, also while a buyer scrolls.
app.post("/books", (req, res) => {
  res.status(201).json(addBook(req.body));
});

app.delete("/books/:id", (req, res) => {
  sellBook(Number(req.params.id));
  res.status(204).end();
});

app.listen(process.env.PORT);
