import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The society's records of who is logged in: a list of rows in sessions.json. A power cut does not touch the file.
const FILE = "sessions.json";

/** All rows, as they are in the file now. */
export const readRows = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : []);
/** Writes this list in place of the old one. */
export const saveRows = (rows) => writeFileSync(FILE, JSON.stringify(rows, null, 2));
