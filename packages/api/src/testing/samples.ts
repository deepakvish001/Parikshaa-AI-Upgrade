import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { zipSync, type Zippable } from "fflate";

/**
 * The content samples (`content/samples/`) as the upload gets them: one ZIP of
 * the folder, every file at its path below the folder. For tests that hold the
 * online gates to what the samples already pass offline.
 */

export const SAMPLES_DIR = fileURLToPath(new URL("../../../../content/samples", import.meta.url));

/** Every file of the samples folder, by its path below the folder. */
export function sampleFiles(): Record<string, Uint8Array> {
  const out: Record<string, Uint8Array> = {};
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else out[relative(SAMPLES_DIR, full).split("\\").join("/")] = readFileSync(full);
    }
  };
  walk(SAMPLES_DIR);
  return out;
}

/** The samples folder zipped, the way an author uploads it. */
export const samplesZip = (): Uint8Array => zipSync(sampleFiles() as Zippable);
