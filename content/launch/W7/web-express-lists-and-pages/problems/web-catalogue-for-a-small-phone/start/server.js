import express from "express";
import { findPage } from "./books.js";

const app = express();

// TODO: only the fields asked for, and the way to the pages before and after.
app.get("/books", (req, res) => {
  const result = findPage(req.query);

  const items = result.items.map(({ id, title, author, price }) => ({ id, title, author, price }));

  res.json({ ...result, items });
});

app.listen(process.env.PORT);
