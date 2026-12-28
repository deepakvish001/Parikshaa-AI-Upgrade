import { basename, extname, join, relative, resolve, sep } from "node:path";
import { kinds } from "./kinds.js";

const word = process.argv[2];

const project = join(import.meta.dirname, "..");
const photos = join(project, "photos");
const file = resolve(photos, word);

if (file.startsWith(photos + sep)) {
  const ending = extname(file);
  console.log(`Name: ${basename(file, ending)}`);
  console.log(`Kind: ${kinds[ending.toLowerCase()] ?? "unknown"}`);
  console.log(`File: ${relative(project, file)}`);
} else {
  console.error(`Not in photos: ${word}`);
  process.exitCode = 1;
}
