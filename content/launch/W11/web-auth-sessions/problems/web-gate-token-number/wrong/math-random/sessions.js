// Who is logged in: from the id in the cookie to the flat.
const sessions = new Map();

/** Starts a session for this flat and gives back its id. The id goes into the cookie. */
export function startSession(flat) {
  const id = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  sessions.set(id, flat);
  return id;
}

/** The flat whose session has this id, or undefined. */
export function findSession(id) {
  return sessions.get(id);
}
