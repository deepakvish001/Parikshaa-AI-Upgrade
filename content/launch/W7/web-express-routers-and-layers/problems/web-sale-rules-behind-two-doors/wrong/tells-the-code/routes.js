import { Router } from "express";
import { books, sell } from "./service.js";

export const counter = Router();

counter.get("/books", async (req, res) => {
  res.json(await books());
});

counter.post("/sales", async (req, res) => {
  res.status(201).json(await sell(req.body?.lines));
});

// The one place that knows which broken rule is which status.
const statuses = new Map([
  ["empty-sale", 400],
  ["bad-copies", 400],
  ["no-such-book", 404],
  ["not-enough", 409],
]);

counter.use((error, req, res, next) => {
  const status = statuses.get(error.code) ?? 500;
  if (status === 500) console.error(error);
  res.status(status).json({ error: error.code ?? "trouble" });
});
