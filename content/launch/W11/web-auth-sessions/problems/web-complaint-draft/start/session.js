import { randomBytes } from "node:crypto";

// The id from the cookie → { draft, flat }. flat is null until the visitor logs in.
const sessions = new Map();
const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };

/** Gives every visitor a session, in req.session. */
export function withSession(req, res, next) {
  const id = req.cookies.sid ?? randomBytes(32).toString("base64url");
  if (!sessions.has(id)) sessions.set(id, { draft: "", flat: null });
  res.cookie("sid", id, cookie);
  req.session = sessions.get(id);
  next();
}

/** Called when the password was right. */
export function logIn(req, res, flat) {
  const id = req.cookies.sid ?? randomBytes(32).toString("base64url");
  sessions.set(id, { draft: "", flat });
  res.cookie("sid", id, cookie);
}
