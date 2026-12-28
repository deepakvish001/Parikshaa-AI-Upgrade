import { Router } from "express";
import { changePassword } from "./people.js";
import { sessions } from "./store.js";

// needSession has run before every route here: req.sid and req.session are this device's.
export const phones = Router();

phones.get("/sessions", (req, res) => {
  const mine = [...sessions].filter(([, one]) => one.personId === req.session.personId);
  res.json(mine.map(([sid, one]) => ({ id: sid, device: one.device, lastUsed: one.usedAt, current: sid === req.sid })));
});

phones.delete("/sessions/:id", (req, res) => {
  sessions.delete(req.params.id);
  res.sendStatus(204);
});

phones.post("/sessions/end-others", (req, res) => {
  res.sendStatus(204);
});

phones.put("/password", async (req, res) => {
  const { current, next } = req.body ?? {};
  const changed = await changePassword(req.session.personId, current, next);
  if (!changed) return res.status(400).json({ error: "The password was not changed" });
  res.sendStatus(204);
});
