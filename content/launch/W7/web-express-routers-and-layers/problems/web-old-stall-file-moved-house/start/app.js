import express from "express";
import { books } from "./books.js";
import { holds } from "./holds.js";

export const app = express();

app.get("/ping", (req, res) => {
  res.type("text").send("open");
});

app.use("/books", books);
app.use("/holds", holds);

// The rest of what old-stall.js does for the whole stall belongs here.
