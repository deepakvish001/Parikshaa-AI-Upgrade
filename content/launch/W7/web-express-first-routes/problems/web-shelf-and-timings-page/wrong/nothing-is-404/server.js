import express from "express";
import { newBooks, shelf, timings } from "./data.js";

const app = express();

app.get("/shelf", (req, res) => {
  res.json(shelf);
});

app.get("/timings", (req, res) => {
  res.json(timings);
});

app.get("/new-books", (req, res) => {
  if (newBooks.length === 0) {
    res.status(404).json({ error: "No new books" });
  } else {
    res.json(newBooks);
  }
});

app.listen(process.env.PORT, () => console.log("The library is open"));
