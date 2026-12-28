import { randomBytes } from "node:crypto";
import { sessions } from "./sessions.js";

const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };
const HOUR = 60 * 60_000;

/** Called when the password was right. remember is true or false. */
export function startSession(res, badge, remember) {
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, { badge, remember });
  res.cookie("sid", id, { ...cookie, maxAge: 12 * HOUR });
}

/** The badge of the guard whose session this is, or undefined. Runs at every request that needs a login. */
export function findSession(id) {
  return sessions.get(id)?.badge;
}
