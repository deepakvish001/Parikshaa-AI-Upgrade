import express from "express";
import { newBooks, shelf, timings } from "./data.js";

const app = express();

app.get("/shelf", (req, res) => {
  res.json(shelf);
});

app.get("/timings", (req, res) => {
  res.json(timings);
});

// An empty list is an answer too: it goes out as [].
app.get("/new-books", (req, res) => {
  res.json(newBooks);
});

app.listen(process.env.PORT, () => console.log("The library is open"));
