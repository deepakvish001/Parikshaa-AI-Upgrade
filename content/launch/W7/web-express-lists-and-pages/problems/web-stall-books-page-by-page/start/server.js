import express from "express";
import { books } from "./books.js";

const app = express();

// TODO: give one page, not the whole stall.
app.get("/books", (req, res) => {
  res.json({ items: books });
});

app.listen(process.env.PORT);
