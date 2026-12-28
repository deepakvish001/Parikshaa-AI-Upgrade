import express from "express";
import { now } from "./clock.js";
import { load, save } from "./store.js";

export const links = express.Router();

links.get("/links/:code", async (req, res) => {
  const all = await load();
  const link = all.find((one) => one.code === req.params.code);
  if (!link) return res.status(404).json({ error: "No such link" });
  res.json(link);
});

// POST /links with its limit, GET /:code with its count, and the errors are yours.
