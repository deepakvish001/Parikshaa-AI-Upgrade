import { open, rename, rm } from "node:fs/promises";
import { pipeline } from "node:stream/promises";

export async function keep(source, name) {
  const part = `${name}.part`;
  const file = await open(part, "w");
  try {
    await pipeline(source, file.createWriteStream());
    await rename(part, name);
  } catch (error) {
    await rm(part, { force: true });
    throw error;
  }
}
