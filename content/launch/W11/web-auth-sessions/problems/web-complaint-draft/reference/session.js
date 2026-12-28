import { randomBytes } from "node:crypto";

// The id from the cookie → { draft, flat }. flat is null until the visitor logs in.
const sessions = new Map();
const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };

// The only place where an id is made, and it is always made here, never taken from outside.
function begin(res, session) {
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, session);
  res.cookie("sid", id, cookie);
  return session;
}

/** Gives every visitor a session, in req.session. */
export function withSession(req, res, next) {
  req.session = sessions.get(req.cookies.sid) ?? begin(res, { draft: "", flat: null });
  next();
}

/** Called when the password was right. */
export function logIn(req, res, flat) {
  const old = sessions.get(req.cookies.sid);
  // A draft from an open login belongs to that person, not to the one who logs in now.
  const draft = old && !old.flat ? old.draft : "";
  sessions.delete(req.cookies.sid);
  begin(res, { draft, flat });
}
