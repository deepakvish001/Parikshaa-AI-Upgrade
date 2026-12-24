import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { TestInfo } from "@playwright/test";

/**
 * A file's setup, made once in a run. After a failed test Playwright starts a new worker, which runs `beforeAll` again:
 * on the same database that ran into the site, the emails and the sign-ins the first one made, so one changed image hid
 * every image after it. What `make` answers is kept beside the run's results (a folder Playwright empties as a run
 * starts) and given to the next worker as it was.
 *
 * `make` answers with plain data: it goes through JSON. What a test uses up (a recovery code) is that test's by number,
 * never the next one of a list kept in memory.
 */
export async function setupOnce<T>(info: TestInfo, make: () => Promise<T>): Promise<T> {
  const kept = join(info.project.outputDir, `.setup-${basename(info.file)}.json`);
  if (existsSync(kept)) {
    const { made, failed } = JSON.parse(readFileSync(kept, "utf8")) as { made?: T; failed?: string };
    // The first worker's own error, not what its half-made site answers to a second try.
    if (failed !== undefined) throw new Error(`The setup of ${basename(info.file)} failed: ${failed}`);
    return made as T;
  }
  const keep = (what: object) => {
    mkdirSync(info.project.outputDir, { recursive: true });
    writeFileSync(kept, JSON.stringify(what));
  };
  try {
    const made = await make();
    keep({ made });
    return made;
  } catch (error) {
    keep({ failed: error instanceof Error ? error.message : String(error) });
    throw error;
  }
}
