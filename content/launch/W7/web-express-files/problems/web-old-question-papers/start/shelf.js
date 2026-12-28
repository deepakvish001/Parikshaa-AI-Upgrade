import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

// Puts the papers of shelf.json on the disk, each in its folder, when the server starts.
const papers = JSON.parse(readFileSync("shelf.json", "utf8"));
for (const [file, text] of Object.entries(papers)) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
}

/** The whole path of the only folder that may be read. */
export const root = path.resolve("papers");
