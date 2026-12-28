import { readFileSync } from "node:fs";
import { measure, receive } from "./bulletin.js";

// node main.js <file, one bulletin a line> <most bytes the radio carries>
const [file, most] = process.argv.slice(2);
const limit = Number(most);

for (const text of readFileSync(file, "utf8").replace(/\n$/, "").split("\n")) {
  const { letters, bytes, fits } = measure(text, limit);
  if (!fits) {
    console.log(`${letters} letters, ${bytes} bytes: too long by ${bytes - limit}`);
    continue;
  }
  console.log(`${letters} letters, ${bytes} bytes: sent`);
  // The air carries bytes only. The set in the valley gets them as a Buffer.
  const air = Buffer.from(text, "utf8");
  console.log("  heard:", receive(air));
}
