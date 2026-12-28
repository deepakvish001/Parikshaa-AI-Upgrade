import { randomBytes } from "node:crypto";
import { findPerson } from "./store.js";

// Who is logged in: the id from the cookie → the person's id and their role.
const sessions = new Map();

/** Called when the password was right. */
export function startSession(res, person) {
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, { personId: person.id, role: person.role });
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

/** Puts the person who is logged in into req.person. Nobody else gets past it. */
export function needPerson(req, res, next) {
  const session = sessions.get(req.cookies.sid);
  const person = findPerson(session?.personId);
  if (!person) return res.status(401).json({ error: "Please log in" });
  req.person = { ...person, role: session.role };
  next();
}
