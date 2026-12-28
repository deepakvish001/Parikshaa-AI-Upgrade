import { readFileSync } from "node:fs";
import { look, packCaption } from "./photos.js";

// node main.js <a JSON list of photos: name, data, and for some a caption>
const [file] = process.argv.slice(2);

for (const photo of JSON.parse(readFileSync(file, "utf8"))) {
  const { kind, size, start } = look(photo);
  console.log(`${photo.name}: ${kind}, ${size} bytes, starts "${start}"`);
  if (photo.caption !== undefined) console.log(`  caption sent: ${packCaption(photo.caption)}`);
}
