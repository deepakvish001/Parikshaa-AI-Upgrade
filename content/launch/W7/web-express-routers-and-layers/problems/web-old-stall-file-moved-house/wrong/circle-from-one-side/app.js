import express from "express";
// This order matters: the other way round it does not start.
import { holds } from "./holds.js";
import { books } from "./books.js";

export const app = express();

// Before the header, on purpose: the printer cannot read one it does not know.
app.get("/ping", (req, res) => {
  res.type("text").send("open");
});

app.use((req, res, next) => {
  res.set("X-Stall", "Farida");
  next();
});

app.use(express.json());

app.use("/books", books);
app.use("/holds", holds);

app.use((req, res) => {
  res.status(404).type("text").send("Nothing here");
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") return res.status(400).type("text").send("Bad body");
  console.error(error);
  res.status(500).type("text").send("Closed for today");
});
