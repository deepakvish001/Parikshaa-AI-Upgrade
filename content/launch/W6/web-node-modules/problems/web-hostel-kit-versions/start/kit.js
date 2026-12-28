import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (name) => JSON.parse(readFileSync(join(import.meta.dirname, name), "utf8"));

const kit = read("package.json");
const lock = read("package-lock.json");
const published = read("published.json");

// The three files are read. Go on from here.
for (const [name, range] of Object.entries(kit.dependencies)) {
  console.log(`${name} ${range}`);
}
