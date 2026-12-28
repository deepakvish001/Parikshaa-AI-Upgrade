import { randomUUID } from "node:crypto";
import { findGuest } from "./guests.js";

// The cookie's value, and the room it was given to.
const sessions = new Map();
const COOKIE = { httpOnly: true, sameSite: "lax", path: "/stay" };

export function startSession(res, guest) {
  const id = randomUUID();
  sessions.set(id, guest.room);
  res.cookie("room", guest.room, { httpOnly: true, sameSite: "lax" });
  res.cookie("stay", id, COOKIE);
}

export function endSession(req, res) {
  sessions.delete(req.cookies.stay);
  res.clearCookie("room", { httpOnly: true, sameSite: "lax" });
  res.clearCookie("stay", COOKIE);
}

export function guestOnly(req, res, next) {
  req.guest = findGuest(sessions.get(req.cookies.stay));
  if (!req.guest) return res.status(401).json({ error: "Please sign in" });
  next();
}

export function roomOnly(req, res, next) {
  req.guest = findGuest(req.cookies.room);
  if (!req.guest) return res.status(401).json({ error: "Please sign in" });
  next();
}
