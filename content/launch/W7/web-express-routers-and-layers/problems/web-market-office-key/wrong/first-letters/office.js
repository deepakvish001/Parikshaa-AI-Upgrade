import { Router } from "express";
import { stalls } from "./market.js";

export const office = Router();
let calls = 0;

export function countCall() {
  calls += 1;
}

office.get("/calls", (req, res) => {
  res.json({ calls });
});

office.get("/dues", (req, res) => {
  res.json(stalls.filter((stall) => stall.due > 0));
});

office.post("/dues/:id/paid", (req, res) => {
  const stall = stalls.find((one) => one.id === Number(req.params.id));
  if (!stall) return res.status(404).json({ error: "No such stall" });
  stall.due = 0;
  res.json(stall);
});
