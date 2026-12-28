import { createWriteStream } from "node:fs";
import { rename } from "node:fs/promises";
import { pipeline } from "node:stream/promises";

export async function keep(source, name) {
  const part = `${name}.part`;
  await pipeline(source, createWriteStream(part));
  await rename(part, name);
}
