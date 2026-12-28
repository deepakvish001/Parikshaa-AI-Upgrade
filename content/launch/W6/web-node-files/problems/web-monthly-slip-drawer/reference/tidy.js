import { mkdir, readdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";

const slip = /^(\d{4}-\d{2})-(\d{2}-.+\.txt)$/;

export async function putAway(folder) {
  let count = 0;
  for (const name of await readdir(folder)) {
    const parts = name.match(slip);
    if (parts) {
      const [, month, rest] = parts;
      await mkdir(join(folder, "kept", month), { recursive: true });
      await rename(join(folder, name), join(folder, "kept", month, rest));
      count += 1;
    } else if (name.endsWith(".tmp")) {
      await rm(join(folder, name));
    }
  }
  return count;
}
