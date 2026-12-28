import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const slip = /^(\d{4}-\d{2})-(\d{2}-.+\.txt)$/;

export async function putAway(folder) {
  let count = 0;
  for (const name of await readdir(folder)) {
    const parts = name.match(slip);
    if (parts) {
      const [, month, rest] = parts;
      await mkdir(join(folder, "kept", month), { recursive: true });
      const text = await readFile(join(folder, name), "utf8");
      await writeFile(join(folder, "kept", month, rest), text);
      count += 1;
    } else if (name.endsWith(".tmp")) {
      await rm(join(folder, name));
    }
  }
  return count;
}
