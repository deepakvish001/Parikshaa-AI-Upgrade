import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { putAway } from "./tidy.js";

const drawer = join(import.meta.dirname, "drawer");

function lay(name, text) {
  const file = join(drawer, name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

// Only the first run finds no drawer, and fills it from slips.json.
if (!existsSync(drawer)) {
  mkdirSync(drawer);
  const slips = JSON.parse(readFileSync(join(import.meta.dirname, "slips.json"), "utf8"));
  for (const [name, text] of Object.entries(slips)) lay(name, text);
}

// Words after drawer.js are slips that came since then.
for (const name of process.argv.slice(2)) lay(name, "Came later");

console.log(`Put away: ${await putAway(drawer)}`);

for (const name of readdirSync(drawer, { recursive: true }).sort()) {
  const file = join(drawer, name);
  if (statSync(file).isFile()) console.log(`${name}: ${readFileSync(file, "utf8")}`);
}
