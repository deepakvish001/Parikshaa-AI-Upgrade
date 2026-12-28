import { Router } from "express";
import { staffOnly } from "../people.js";
import { stock, vans } from "../records.js";

export const office = Router();
office.use(staffOnly);

office.get("/", (req, res) => {
  res.json({ full: stock.full, vans });
});

office.put("/stock", (req, res) => {
  const full = req.body?.full;
  if (!Number.isInteger(full) || full < 0) return res.status(400).json({ error: "How many full cylinders?" });
  stock.full = full;
  res.json({ full });
});
