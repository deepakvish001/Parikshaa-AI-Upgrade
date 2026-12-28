import { Router } from "express";
import { endSession, signedIn, startSession } from "../sessions.js";
import { findByPhone, passwordIsRight, problemWith, shown } from "../volunteers.js";

export const account = Router();

account.post("/sign-in", (req, res) => {
  const { phone, password } = req.body ?? {};
  const volunteer = findByPhone(phone);
  if (!volunteer || !passwordIsRight(volunteer, password)) {
    return res.status(401).json({ error: "Wrong phone number or password" });
  }
  startSession(req, res, volunteer);
  res.json(shown(volunteer));
});

account.post("/sign-out", (req, res) => {
  endSession(req, res);
  res.status(204).end();
});

account.get("/me", signedIn, (req, res) => {
  res.json(shown(req.me));
});

account.patch("/me", signedIn, (req, res) => {
  const extra = Object.keys(req.body ?? {}).find((key) => !["name", "phone", "days"].includes(key));
  if (extra) return res.status(400).json({ error: `You cannot send ${extra}` });
  const { name = req.me.name, phone = req.me.phone, days = req.me.days } = req.body ?? {};
  const changed = { name, phone, days };
  const problem = problemWith(changed);
  if (problem) return res.status(400).json({ error: problem });
  const other = findByPhone(changed.phone);
  if (other && other !== req.me) return res.status(409).json({ error: "This phone number is taken" });
  Object.assign(req.me, changed);
  res.json(shown(req.me));
});
