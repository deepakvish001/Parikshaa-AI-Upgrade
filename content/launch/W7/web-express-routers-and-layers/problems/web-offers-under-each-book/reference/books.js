import { Router } from "express";
import { offers } from "./offers.js";
import { bookById } from "./store.js";

export const books = Router();

books.get("/:bookId", (req, res) => {
  const book = bookById(Number(req.params.bookId));
  if (!book) return res.status(404).json({ error: "No such book" });
  res.json(book);
});

books.use("/:bookId/offers", offers);
