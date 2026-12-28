import express from "express";
import { newBooks, shelf, timings } from "./data.js";

const app = express();

app.get("/shelf", (req, res) => {
  res.send(`${shelf.length} books`);
});

app.get("/timings", (req, res) => {
  res.send(`${timings.opens} to ${timings.closes}`);
});

app.get("/new-books", (req, res) => {
  res.send(`${newBooks.length} new books`);
});

app.listen(process.env.PORT, () => console.log("The library is open"));
