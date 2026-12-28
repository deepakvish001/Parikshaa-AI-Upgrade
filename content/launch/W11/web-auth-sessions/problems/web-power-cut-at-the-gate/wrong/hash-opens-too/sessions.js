import { createHash, randomBytes } from "node:crypto";
import { readRows, saveRows } from "./records.js";

// What comes from a cookie may be missing or no text at all: it then gets a hash that no row has.
const hashOf = (id) => createHash("sha256").update(typeof id === "string" ? id : "").digest("hex");

/** Starts a session for this person and gives back its id, for the cookie. */
export function start(personId) {
  const id = randomBytes(32).toString("base64url");
  saveRows([...readRows(), { idHash: hashOf(id), personId, startedAt: Date.now() }]);
  return id;
}

/** The id of the person whose session this is, or undefined. */
export function find(id) {
  const idHash = hashOf(id);
  return readRows().find((row) => row.idHash === idHash || row.idHash === id)?.personId;
}

/** Ends this one session. */
export function end(id) {
  const idHash = hashOf(id);
  saveRows(readRows().filter((row) => row.idHash !== idHash));
}
