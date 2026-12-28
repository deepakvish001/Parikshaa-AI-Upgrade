import { randomUUID } from "node:crypto";
import { findPerson } from "./store.js";

// Who is signed in: the cookie's value, and the number of the person it was given to.
const sessions = new Map();

export function signIn(req, res, person) {
  sessions.delete(req.cookies.sid);
  const id = randomUUID();
  sessions.set(id, person.number);
  res.cookie("sid", id, { httpOnly: true, sameSite: "lax" });
}

export function signOut(req, res) {
  sessions.delete(req.cookies.sid);
  res.clearCookie("sid", { httpOnly: true, sameSite: "lax" });
}

export function signedIn(req, res, next) {
  const person = findPerson(sessions.get(req.cookies.sid));
  if (!person) return res.status(401).json({ error: "Please sign in" });
  req.person = person;
  next();
}
