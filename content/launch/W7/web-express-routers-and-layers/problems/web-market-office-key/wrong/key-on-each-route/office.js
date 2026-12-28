import { Router } from "express";
import { stalls } from "./market.js";

export const office = Router();
let calls = 0;

function needsKey(req, res, next) {
  if (req.get("x-office-key") !== process.env.OFFICE_KEY) {
    return res.status(401).json({ error: "Office key needed" });
  }
  calls += 1;
  next();
}

office.get("/calls", needsKey, (req, res) => {
  res.json({ calls });
});

office.get("/dues", needsKey, (req, res) => {
  res.json(stalls.filter((stall) => stall.due > 0));
});

office.post("/dues/:id/paid", needsKey, (req, res) => {
  const stall = stalls.find((one) => one.id === Number(req.params.id));
  if (!stall) return res.status(404).json({ error: "No such stall" });
  stall.due = 0;
  res.json(stall);
});
