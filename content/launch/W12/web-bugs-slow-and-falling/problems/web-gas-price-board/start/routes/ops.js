import { Router } from "express";
import { setForward } from "../clock.js";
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
  const { minutes } = req.body ?? {};
  if (!Number.isInteger(minutes) || minutes < 0) return res.status(400).json({ error: "minutes is a whole number" });
  setForward(minutes);
  res.status(204).end();
});
