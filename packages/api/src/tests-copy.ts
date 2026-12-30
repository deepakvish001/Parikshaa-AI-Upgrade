import { webcrypto } from "node:crypto";
import { mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { promisify } from "node:util";
import { gunzip as gunzipCb } from "node:zlib";
import { S3Bucket } from "./s3-bucket.js";

const gunzip = promisify(gunzipCb);

/**
 * A second copy of the hidden tests (docs/OPERATIONS.md, "The hidden tests' copy"; Learn launch plan §8 R4).
 *
 * Sets over 64 KiB lie in a private bucket (test-sets.ts) that no backup of Postgres holds. Every object is named by
 * the SHA-256 of what is in it and never changes, so a copy is simple and safe: what is missing is added, nothing is
 * ever replaced or deleted, and each object can be proved right by its own name. An object that is not what its name
 * says is not copied: a copy must never spread damage.
 *
 * The photos' bucket (`proctor-media`) is left out on purpose: photos are deleted on a promise to the people in
 * them, and a copy would break it.
 */

export interface CopyPlace {
  list(): AsyncIterable<{ readonly key: string; readonly bytes: number }>;
  get(key: string): Promise<Buffer | null>;
  put(key: string, bytes: Buffer): Promise<void>;
}

/** `<org>/tests/<sha256>.json.gz`, as testsKey writes it; nothing else is touched, whatever a listing says. */
const KEY = /^(?!\.{1,2}\/)[^/\\\0]+\/tests\/([0-9a-f]{64})\.json\.gz$/;
/** A set's JSON is bounded by the content gates far below this; a small object that unpacks to more is not one. */
const MAX_RAW = 256 * 1024 * 1024;

/** Whether an object is what its name says: the SHA-256 of what it unpacks to. */
export async function isWhole(key: string, bytes: Buffer): Promise<boolean> {
  const named = KEY.exec(key)?.[1];
  if (named === undefined) return false;
  try {
    // Both off the event loop (test-sets.ts): the nightly copy runs beside learners' requests.
    const raw = (await gunzip(bytes, { maxOutputLength: MAX_RAW })) as Uint8Array<ArrayBuffer>;
    return Buffer.from(await webcrypto.subtle.digest("SHA-256", raw)).toString("hex") === named;
  } catch {
    return false;
  }
}

/** A folder on a disk: for a drill, or a machine that copies its disk elsewhere. */
export class FolderPlace implements CopyPlace {
  constructor(readonly root: string) {}

  async *list(): AsyncGenerator<{ readonly key: string; readonly bytes: number }> {
    const names = await readdir(this.root, { recursive: true, withFileTypes: true }).catch((error: unknown) => {
      if ((error as { code?: unknown }).code === "ENOENT") return [];
      throw error;
    });
    for (const entry of names) {
      if (!entry.isFile() || entry.name.endsWith(".partial")) continue;
      const path = join(entry.parentPath, entry.name);
      yield { key: relative(this.root, path).split(sep).join("/"), bytes: (await stat(path)).size };
    }
  }

  async get(key: string): Promise<Buffer | null> {
    return readFile(join(this.root, key)).catch((error: unknown) => {
      if ((error as { code?: unknown }).code === "ENOENT") return null;
      throw error;
    });
  }

  /** Written beside its place and then named, so one cut off never passes for a whole one. */
  async put(key: string, bytes: Buffer): Promise<void> {
    const path = join(this.root, key);
    await mkdir(dirname(path), { recursive: true, mode: 0o700 });
    await writeFile(`${path}.partial`, bytes, { mode: 0o600 });
    await rename(`${path}.partial`, path);
  }
}

export interface CopyReport {
  /** Sets there are to copy, and their size. */
  readonly sets: number;
  readonly bytes: number;
  /** Copied now, and what was there already. */
  readonly copied: number;
  readonly copiedBytes: number;
  readonly there: number;
  /** Not what their name says, or gone between the listing and the fetch: not copied. */
  readonly bad: readonly string[];
}

/** `work` on every item, `slots` at a time; the first failure stops the rest from starting. */
async function each<T>(items: readonly T[], slots: number, work: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  let failed = false;
  await Promise.all(
    Array.from({ length: Math.min(slots, items.length) }, async () => {
      while (!failed && next < items.length) {
        try {
          await work(items[next++]!);
        } catch (error) {
          failed = true;
          throw error;
        }
      }
    }),
  );
}

const listed = async (place: CopyPlace) => {
  const all = new Map<string, number>();
  for await (const { key, bytes } of place.list()) if (KEY.test(key)) all.set(key, bytes);
  return all;
};

/**
 * Copy what `to` does not have (or has in another size: cut off) from `from`. The same function brings the tests
 * back: `from` is then the copy and `to` the bucket.
 */
export async function copyTests(from: CopyPlace, to: CopyPlace, options: { readonly dryRun?: boolean; readonly slots?: number; readonly log?: (line: string) => void } = {}): Promise<CopyReport> {
  const [source, target] = [await listed(from), await listed(to)];
  const missing = [...source].filter(([key, bytes]) => target.get(key) !== bytes);
  const bad: string[] = [];
  let copied = 0;
  let copiedBytes = 0;
  await each(missing, options.slots ?? 6, async ([key, size]) => {
    if (options.dryRun !== true) {
      const bytes = await from.get(key);
      if (bytes === null || !(await isWhole(key, bytes))) {
        bad.push(key);
        return;
      }
      await to.put(key, bytes);
    }
    copied += 1;
    copiedBytes += size;
    if (copied % 500 === 0) options.log?.(`${copied} of ${missing.length}`);
  });
  return { sets: source.size, bytes: [...source.values()].reduce((a, b) => a + b, 0), copied, copiedBytes, there: source.size - missing.length, bad: bad.sort() };
}

/** Fetch every set of a copy and hold it to its name: the only proof that it could be brought back. */
export async function verifyTests(place: CopyPlace, options: { readonly slots?: number; readonly log?: (line: string) => void } = {}): Promise<{ readonly sets: number; readonly bad: readonly string[] }> {
  const all = [...(await listed(place)).keys()];
  const bad: string[] = [];
  let done = 0;
  await each(all, options.slots ?? 6, async (key) => {
    const bytes = await place.get(key);
    if (bytes === null || !(await isWhole(key, bytes))) bad.push(key);
    done += 1;
    if (done % 500 === 0) options.log?.(`${done} of ${all.length}`);
  });
  return { sets: all.length, bad: bad.sort() };
}

/** The server's own copy, once a day and soon after each start; what went wrong stays for the watch to say (ops-watch.ts). */
export class DailyTestsCopy {
  readonly #from: CopyPlace;
  readonly #to: CopyPlace;
  readonly #log: (report: CopyReport) => void;
  #wrong: string | null = null;
  #busy = false;

  constructor(options: { readonly from: CopyPlace; readonly to: CopyPlace; readonly log?: (report: CopyReport) => void }) {
    this.#from = options.from;
    this.#to = options.to;
    this.#log = options.log ?? (() => undefined);
  }

  /** What was wrong with the last copy; null while none has failed. */
  get wrong(): string | null {
    return this.#wrong;
  }

  /** Two at a time: learners' submissions read the same bucket. A copy still running is not started again. */
  async run(): Promise<void> {
    if (this.#busy) return;
    this.#busy = true;
    try {
      const report = await copyTests(this.#from, this.#to, { slots: 2 });
      this.#wrong = report.bad.length === 0 ? null : `${report.bad.length} sets in the bucket are not what their name says, and were not copied`;
      this.#log(report);
    } catch (error) {
      this.#wrong = `The last copy stopped: ${error instanceof Error ? error.message : typeof error}`;
    } finally {
      this.#busy = false;
    }
  }
}

const S3_NAMES = ["TESTS_COPY_S3_ENDPOINT", "TESTS_COPY_S3_REGION", "TESTS_COPY_S3_BUCKET", "TESTS_COPY_S3_ACCESS_KEY", "TESTS_COPY_S3_SECRET"] as const;

/** Where the copy goes: `TESTS_COPY_S3_*` (all five), or the folder given; null when neither is set. */
export function copyPlaceFromEnv(env: Readonly<Record<string, string | undefined>>, folder?: string): CopyPlace | null {
  if (folder !== undefined) return new FolderPlace(folder);
  const values = S3_NAMES.map((name) => (env[name] ?? "").trim());
  if (values.every((v) => v === "")) return null;
  const unset = S3_NAMES.filter((_, i) => values[i] === "");
  if (unset.length > 0) throw new Error(`The copy of the tests needs ${unset.join(", ")} too`);
  const [endpoint, region, bucket, accessKey, secret] = values as [string, string, string, string, string];
  if (!/^https:\/\/[A-Za-z0-9.-]+$/.test(endpoint.replace(/\/+$/, ""))) throw new Error("TESTS_COPY_S3_ENDPOINT should be https:// and a host, with nothing after it");
  return new S3Bucket({ endpoint, region, bucket, accessKey, secret });
}
