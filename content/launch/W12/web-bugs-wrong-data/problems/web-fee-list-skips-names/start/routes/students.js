import { Router } from "express";
import { onePage, summary } from "../data/students.js";

export const students = Router();

students.get("/", async (req, res) => {
  const page = Number(req.query.page ?? 1);
  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).json({ error: "Pages are counted from 1" });
  }
  const q = String(req.query.q ?? "").trim();
  res.json(await onePage({ page, q, due: req.query.due === "yes" }));
});

students.get("/summary", async (req, res) => {
  res.json(await summary());
});
