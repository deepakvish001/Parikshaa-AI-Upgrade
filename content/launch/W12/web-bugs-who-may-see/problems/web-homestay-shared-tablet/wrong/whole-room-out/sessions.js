import { randomUUID } from "node:crypto";
import { findGuest } from "./guests.js";

// The cookie's value, and the room it was given to.
const sessions = new Map();
const COOKIE = { httpOnly: true, sameSite: "lax", path: "/" };

export function startSession(res, guest) {
  const id = randomUUID();
  sessions.set(id, guest.room);
  res.cookie("stay", id, COOKIE);
}

export function endSession(req, res) {
  const room = sessions.get(req.cookies.stay);
  for (const [id, of] of sessions) if (of === room) sessions.delete(id);
  res.clearCookie("stay", COOKIE);
}

export function guestOnly(req, res, next) {
  req.guest = findGuest(sessions.get(req.cookies.stay));
  if (!req.guest) return res.status(401).json({ error: "Please sign in" });
  next();
}
