import { Router } from "express";
import { findPrint, printer, startPrint } from "./printer.js";

export const prints = Router();

prints.post("/prints", (req, res) => {
  const { school, passes } = req.body ?? {};
  // Not everything that is sent can be printed.
  res.json(startPrint(school, passes));
});

prints.get("/prints/:id", (req, res) => {
  res.json(findPrint(Number(req.params.id)));
});

// GET /prints/:id/events is yours. The printer says: printer.on("progress", (print) => …)
