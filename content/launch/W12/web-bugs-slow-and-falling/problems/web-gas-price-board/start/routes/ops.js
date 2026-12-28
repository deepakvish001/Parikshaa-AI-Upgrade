import { Router } from "express";
import { patience, setForward, setPatience } from "../clock.js";
import { company } from "../company.js";

const MODES = ["answers", "fails", "silent", "halfway"];

export const ops = Router();

ops.get("/company", (req, res) => res.json(company));

ops.post("/company", (req, res) => {
  const { mode = company.mode, rise = company.rise } = req.body ?? {};
  if (!MODES.includes(mode) || !Number.isInteger(rise)) return res.status(400).json({ error: `mode is one of ${MODES.join(", ")}` });
  Object.assign(company, { mode, rise });
  res.json(company);
});

ops.post("/clock", (req, res) => {
  const { minutes = 0, patience: wait = patience() } = req.body ?? {};
  if (![minutes, wait].every((n) => Number.isInteger(n) && n >= 0)) return res.status(400).json({ error: "minutes and patience are whole numbers" });
  setForward(minutes);
  setPatience(wait);
  res.status(204).end();
});
