import { randomBytes } from "node:crypto";

// Who is logged in: the id from the cookie → the person's id.
const sessions = new Map();

/** Starts a session for this person and gives back its id, for the cookie. */
export function start(personId) {
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, personId);
  return id;
}

/** The id of the person whose session this is, or undefined. */
export function find(id) {
  return sessions.get(id);
}

/** Ends this one session. */
export function end(id) {
  sessions.delete(id);
}
