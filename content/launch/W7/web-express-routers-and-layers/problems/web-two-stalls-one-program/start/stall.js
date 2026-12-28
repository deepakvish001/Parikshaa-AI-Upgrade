import express from "express";
import { readFileSync } from "node:fs";

// Written when there was one stall only. Everything here is made once, for the whole program.
const books = JSON.parse(readFileSync("box.json", "utf8"));
const sales = [];
let lastId = Math.max(0, ...books.map((book) => book.id));

const stall = express();
stall.use(express.json());

stall.get("/", (req, res) => {
  res.json({ stall: "Ravi Book Corner", sold: sales.length });
});

stall.get("/books", (req, res) => {
  res.json(books.filter((book) => !book.soldOn));
});

stall.post("/books", (req, res) => {
  lastId += 1;
  const book = { id: lastId, title: req.body.title, price: req.body.price };
  books.push(book);
  res.status(201).json(book);
});

stall.post("/books/:id/sold", (req, res) => {
  const book = books.find((one) => one.id === Number(req.params.id) && !one.soldOn);
  if (!book) return res.status(404).json({ error: "No such book" });
  book.soldOn = new Date().toISOString().slice(0, 10);
  sales.push(book);
  console.log(`Ravi Book Corner: ${book.title}`);
  res.json(book);
});

stall.get("/sales", (req, res) => {
  res.json(sales);
});

export function makeStall({ name, books, today, tell }) {
  return stall;
}
