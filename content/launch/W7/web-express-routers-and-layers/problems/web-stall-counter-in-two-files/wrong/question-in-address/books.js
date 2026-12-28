import { Router } from "express";
import { add, all, find } from "./stock.js";

export const books = Router();

books.get("/", (req, res) => {
  res.json(all());
});

books.get("/:id", (req, res) => {
  const book = find(Number(req.params.id));
  if (!book) return res.status(404).json({ error: "No such book" });
  res.json(book);
});

books.post("/", (req, res) => {
  const book = add(req.body);
  res.status(201).location(`${req.originalUrl}/${book.id}`).json(book);
});
