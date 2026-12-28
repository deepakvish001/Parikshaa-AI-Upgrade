import { createWriteStream } from "node:fs";
import { rename, rm } from "node:fs/promises";
import { pipeline } from "node:stream/promises";

export async function keep(source, name) {
  const part = `${name}.part`;
  try {
    await pipeline(source, createWriteStream(part));
    // One step: whoever looks sees the old photo or the new one, never a half.
    await rename(part, name);
  } catch (error) {
    await rm(part, { force: true });
    await rm(name, { force: true });
    throw error;
  }
}
