import { randomUUID } from "node:crypto";
import { findVolunteer } from "./volunteers.js";

const sessions = new Map();
const COOKIE = { httpOnly: true, sameSite: "lax" };

export function startSession(req, res, volunteer) {
  sessions.delete(req.cookies.seva);
  const key = randomUUID();
  sessions.set(key, volunteer.id);
  res.cookie("seva", key, COOKIE);
}

export function endSession(req, res) {
  sessions.delete(req.cookies.seva);
  res.clearCookie("seva", COOKIE);
}

export function signedIn(req, res, next) {
  req.me = findVolunteer(sessions.get(req.cookies.seva));
  if (!req.me) return res.status(401).json({ error: "Please sign in" });
  next();
}

export function storekeeperOnly(req, res, next) {
  if (req.me.role !== "storekeeper") return res.status(403).json({ error: "Storekeeper only" });
  next();
}
