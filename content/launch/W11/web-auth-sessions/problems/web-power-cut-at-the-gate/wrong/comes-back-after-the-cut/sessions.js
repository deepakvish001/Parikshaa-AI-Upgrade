import { createHash, randomBytes } from "node:crypto";
import { readRows, saveRows } from "./records.js";

const hashOf = (id) => createHash("sha256").update(typeof id === "string" ? id : "").digest("hex");
// Read once at the start, then kept in memory.
let rows = readRows();

/** Starts a session for this person and gives back its id, for the cookie. */
export function start(personId) {
  const id = randomBytes(32).toString("base64url");
  rows.push({ idHash: hashOf(id), personId, startedAt: Date.now() });
  saveRows(rows);
  return id;
}

/** The id of the person whose session this is, or undefined. */
export function find(id) {
  const idHash = hashOf(id);
  return rows.find((row) => row.idHash === idHash)?.personId;
}

/** Ends this one session. */
export function end(id) {
  const idHash = hashOf(id);
  rows = rows.filter((row) => row.idHash !== idHash);
}
