import { randomBytes } from "node:crypto";
import { findPerson } from "./store.js";

// Who is logged in: the id from the cookie → the person's id. Nothing that can change is kept here.
const sessions = new Map();

/** Called when the password was right. */
export function startSession(res, person) {
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, person.id);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

/** Puts the person who is logged in into req.person. Nobody else gets past it. */
export function needPerson(req, res, next) {
  const person = findPerson(sessions.get(req.cookies.sid));
  if (!person) return res.status(401).json({ error: "Please log in" });
  req.person = person;
  next();
}
