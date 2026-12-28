import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";

// The stall's old computer: each read and each write takes a moment.

// The text of a file. Throws an error with the code "ENOENT" if there is no such file.
export async function readText(path) {
  await wait(20);
  return readFile(path, "utf8");
}

// Puts this text in the file, in place of what was there. Makes the file if there is none.
export async function writeText(path, text) {
  await wait(20);
  await writeFile(path, text);
}
