import { Router } from "express";
import { stalls } from "./market.js";

export const office = Router();

// Anybody can use these two. The key and GET /calls are yours.

office.get("/dues", (req, res) => {
  res.json(stalls.filter((stall) => stall.due > 0));
});

office.post("/dues/:id/paid", (req, res) => {
  const stall = stalls.find((one) => one.id === Number(req.params.id));
  if (!stall) return res.status(404).json({ error: "No such stall" });
  stall.due = 0;
  res.json(stall);
});
