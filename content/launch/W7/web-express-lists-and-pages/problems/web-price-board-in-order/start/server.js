import express from "express";
import { books } from "./books.js";

const app = express();

// What a buyer may see of a book.
const card = ({ id, title, price, year }) => ({ id, title, price, year });

// TODO: the order that the buyer asks for in `sort`.
app.get("/books", (req, res) => {
  res.json({ items: books.map(card) });
});

app.listen(process.env.PORT);
