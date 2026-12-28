import { randomBytes } from "node:crypto";

// Who is signed in here: the id from the cookie sid → the person.
const sessions = new Map();

/** Signs a person in. The browser's old session, if any, ends. */
export function startSession(req, res, person) {
  sessions.delete(req.cookies.sid);
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, person);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

export const findSession = (req) => sessions.get(req.cookies.sid);
