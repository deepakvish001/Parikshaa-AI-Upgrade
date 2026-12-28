import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { gunzipSync } from "node:zlib";
import { InMillimetres, pack } from "./book.js";

const [command, file, size = "16"] = process.argv.slice(2);

// The book comes in pieces of so many bytes.
const source = createReadStream(file, { highWaterMark: Number(size) });

if (command === "lines") {
  await pipeline(source, new InMillimetres(), process.stdout, { end: false });
}

if (command === "pack") {
  try {
    await pack(source, "book.gz");
    console.log(await look("book.gz"));
  } catch (error) {
    console.log(`not packed: ${error.code ?? error.message}`);
    process.exitCode = 1;
  }
}

// Reads the packed file the moment pack() says that it is ready.
async function look(name) {
  const bytes = await readFile(name).catch(() => Buffer.alloc(0));
  if (bytes.length === 0) return `${name}: nothing in it yet`;
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) return `${name}: not gzip`;
  try {
    const text = gunzipSync(bytes).toString();
    return `${name}: gzip, ${text.split("\n").length - 1} lines\n${text}`;
  } catch {
    return `${name}: gzip, but its end is missing`;
  }
}
