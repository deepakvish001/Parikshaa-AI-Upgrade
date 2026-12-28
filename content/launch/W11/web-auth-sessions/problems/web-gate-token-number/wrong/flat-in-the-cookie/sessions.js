/** Starts a session for this flat and gives back its id. The id goes into the cookie. */
export function startSession(flat) {
  return Buffer.from(JSON.stringify({ flat })).toString("base64url");
}

/** The flat whose session has this id, or undefined. */
export function findSession(id) {
  try {
    return JSON.parse(Buffer.from(id, "base64url").toString("utf8")).flat;
  } catch {
    return undefined;
  }
}
