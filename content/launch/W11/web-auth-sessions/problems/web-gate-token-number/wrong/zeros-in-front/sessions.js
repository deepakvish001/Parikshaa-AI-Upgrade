// Who is logged in: from the id in the cookie to the flat.
const sessions = new Map();
let last = 0;

/** Starts a session for this flat and gives back its id. The id goes into the cookie. */
export function startSession(flat) {
  last += 1;
  const id = String(last).padStart(32, "0");
  sessions.set(id, flat);
  return id;
}

/** The flat whose session has this id, or undefined. */
export function findSession(id) {
  return sessions.get(id);
}
