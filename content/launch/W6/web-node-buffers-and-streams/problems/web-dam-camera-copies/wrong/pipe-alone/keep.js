import { once } from "node:events";
import { createWriteStream } from "node:fs";
import { rename, rm } from "node:fs/promises";

export async function keep(source, name) {
  const part = `${name}.part`;
  try {
    const file = createWriteStream(part);
    source.pipe(file);
    await once(file, "finish");
    await rename(part, name);
  } catch (error) {
    await rm(part, { force: true });
    throw error;
  }
}
