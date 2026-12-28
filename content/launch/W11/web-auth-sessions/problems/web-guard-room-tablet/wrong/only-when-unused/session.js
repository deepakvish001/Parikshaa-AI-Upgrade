import { randomBytes } from "node:crypto";
import { now } from "./clock.js";
import { sessions } from "./sessions.js";

const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// How long a session may lie unused.
const SHORT = { idle: 30 * MINUTE, whole: 12 * HOUR };
const LONG = { idle: 7 * DAY, whole: 30 * DAY };

/** Called when the password was right. remember is true or false. */
export function startSession(res, badge, remember) {
  const id = randomBytes(32).toString("base64url");
  const limits = remember ? LONG : SHORT;
  sessions.set(id, { badge, limits, usedAt: now() });
  res.cookie("sid", id, remember ? { ...cookie, maxAge: limits.whole } : cookie);
}

/** The badge of the guard whose session this is, or undefined. Runs at every request that needs a login. */
export function findSession(id) {
  const session = sessions.get(id);
  if (!session) return undefined;
  const { limits, usedAt } = session;
  if (now() - usedAt >= limits.idle) {
    sessions.delete(id);
    return undefined;
  }
  session.usedAt = now();
  return session.badge;
}
