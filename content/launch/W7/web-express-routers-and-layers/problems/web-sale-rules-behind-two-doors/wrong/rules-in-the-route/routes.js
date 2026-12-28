import { Router } from "express";
import { books, sell } from "./service.js";

export const counter = Router();

counter.get("/books", async (req, res) => {
  res.json(await books());
});

counter.post("/sales", async (req, res) => {
  const lines = req.body?.lines;
  if (!Array.isArray(lines) || lines.length === 0) return res.status(400).json({ error: "empty-sale" });
  if (!lines.every((line) => Number.isInteger(line.copies) && line.copies > 0)) {
    return res.status(400).json({ error: "bad-copies" });
  }
  res.status(201).json(await sell(lines));
});

// The one place that knows which broken rule is which status.
const statuses = new Map([
  ["no-such-book", 404],
  ["not-enough", 409],
]);

counter.use((error, req, res, next) => {
  const status = statuses.get(error.code);
  if (status) return res.status(status).json({ error: error.code });
  console.error(error);
  res.status(500).json({ error: "trouble" });
});
