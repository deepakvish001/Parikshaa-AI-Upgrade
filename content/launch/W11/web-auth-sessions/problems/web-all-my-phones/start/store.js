import { randomBytes } from "node:crypto";
import { now } from "./clock.js";

// Who is logged in, the oldest login first: the secret id from the cookie → { personId, device, usedAt }.
export const sessions = new Map();

/** Starts a session under a new secret id and sends the cookie. */
export function startSession(res, personId, device) {
  const sid = randomBytes(32).toString("base64url");
  sessions.set(sid, { personId, device, usedAt: now() });
  res.cookie("sid", sid, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

/** Lets only people with a session pass. The routes behind it find req.sid and req.session. */
export function needSession(req, res, next) {
  const session = sessions.get(req.cookies.sid);
  if (!session) return res.status(401).json({ error: "Please log in" });
  session.usedAt = now();
  req.sid = req.cookies.sid;
  req.session = session;
  next();
}
