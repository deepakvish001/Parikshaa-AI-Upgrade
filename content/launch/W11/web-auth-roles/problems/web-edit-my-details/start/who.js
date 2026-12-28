import { randomBytes } from "node:crypto";

// Who is logged in: the id from the cookie → the person.
const sessions = new Map();

/** Called when the password was right. */
export function startSession(res, person) {
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, person);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

/** Puts the person who is logged in into req.person. Nobody else gets past it. */
export function needPerson(req, res, next) {
  const person = sessions.get(req.cookies.sid);
  if (!person) return res.status(401).json({ error: "Please log in" });
  req.person = person;
  next();
}
