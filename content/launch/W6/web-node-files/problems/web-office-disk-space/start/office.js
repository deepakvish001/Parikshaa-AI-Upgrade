import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spaceOf } from "./space.js";

// Lays the tree of disk.json: a text is a file, an object is a folder.
function lay(folder, tree) {
  mkdirSync(folder);
  for (const [name, inside] of Object.entries(tree)) {
    const path = join(folder, name);
    if (typeof inside === "string") writeFileSync(path, inside);
    else lay(path, inside);
  }
}

const shared = join(import.meta.dirname, "shared");
rmSync(shared, { recursive: true, force: true });
lay(shared, JSON.parse(readFileSync(join(import.meta.dirname, "disk.json"), "utf8")));

let together = 0;
for (const { name, bytes } of await spaceOf(shared)) {
  console.log(`${name}: ${bytes} bytes`);
  together += bytes;
}
console.log(`Together: ${together} bytes`);
