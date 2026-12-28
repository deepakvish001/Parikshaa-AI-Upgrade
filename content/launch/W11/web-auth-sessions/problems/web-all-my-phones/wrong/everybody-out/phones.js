import { createHash } from "node:crypto";
import { Router } from "express";
import { changePassword } from "./people.js";
import { sessions, startSession } from "./store.js";

// needSession has run before every route here: req.sid and req.session are this device's.
export const phones = Router();

// A name for a session that may be shown: always the same for one session, and no way back to its secret id.
const publicId = (sid) => createHash("sha256").update(sid).digest("hex");
// All sessions of the person who asks, and nobody else's.
const mine = (req) => [...sessions].filter(([, one]) => one.personId === req.session.personId);

phones.get("/sessions", (req, res) => {
  res.json(mine(req).map(([sid, one]) => ({
    id: publicId(sid), device: one.device, lastUsed: one.usedAt, current: sid === req.sid,
  })));
});

phones.delete("/sessions/:id", (req, res) => {
  const found = mine(req).find(([sid]) => publicId(sid) === req.params.id);
  if (!found) return res.status(404).json({ error: "No such session" });
  sessions.delete(found[0]);
  res.sendStatus(204);
});

phones.post("/sessions/end-others", (req, res) => {
  for (const sid of sessions.keys()) if (sid !== req.sid) sessions.delete(sid);
  res.sendStatus(204);
});

phones.put("/password", async (req, res) => {
  const { current, next } = req.body ?? {};
  const { personId, device } = req.session;
  const changed = await changePassword(personId, current, next);
  if (!changed) return res.status(400).json({ error: "The password was not changed" });
  for (const [sid] of mine(req)) sessions.delete(sid);
  startSession(res, personId, device);
  res.sendStatus(204);
});
