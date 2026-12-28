import { existsSync } from "node:fs";
import { mkdir, readdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";

const slip = /^(\d{4}-\d{2})-(\d{2}-.+\.txt)$/;

export async function putAway(folder) {
  const names = await readdir(folder);
  const slips = names.filter((name) => slip.test(name));
  const kept = join(folder, "kept");

  if (!existsSync(kept)) await mkdir(kept);
  for (const month of new Set(slips.map((name) => name.slice(0, 7)))) {
    await mkdir(join(kept, month));
  }

  for (const name of slips) await rename(join(folder, name), join(kept, name.slice(0, 7), name.slice(8)));
  for (const name of names.filter((one) => one.endsWith(".tmp"))) await rm(join(folder, name));
  return slips.length;
}
