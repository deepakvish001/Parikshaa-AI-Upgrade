import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

// The shelf is the folder reports/. At the start it is filled from shelf.json: { "p1/blood.txt": "…" }
const SHELF = path.resolve("reports");

for (const [name, text] of Object.entries(JSON.parse(readFileSync("shelf.json", "utf8")))) {
  mkdirSync(path.dirname(path.join(SHELF, name)), { recursive: true });
  writeFileSync(path.join(SHELF, name), text);
}

/** The whole path of a patient's own folder, as in /…/reports/p1 */
export const folderOf = (patientId) => path.join(SHELF, patientId);
