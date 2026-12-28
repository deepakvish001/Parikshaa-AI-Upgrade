import express from "express";
import { books } from "./books.js";

export const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ stall: "Ravi Book Corner" });
});

app.use("/books", books);
