import { webcrypto } from "node:crypto";
import { promisify } from "node:util";
import { gunzip as gunzipCb, gzip as gzipCb } from "node:zlib";
import type { CodeQuestion, CodeTest, OrgId, StoredTests } from "@parikshaa/core";
import type { BlobStore } from "@parikshaa/store";

const gzip = promisify(gzipCb);
const gunzip = promisify(gunzipCb);

/**
 * A code problem's tests, kept out of Postgres when they are large (staging,
 * 2 Dec 2026: the content import's `content_items.built` held 1.27 GB for 922
 * items, and the database went read-only at the free plan's limit; the launch's
 * 3,617 problems would hold 15 GB a copy). The owner's decision that day:
 * tests in Supabase Storage, gzipped, and `built` dropped after publishing.
 *
 * A set over `INLINE_MAX` (64 KiB of canonical JSON) is one object in a
 * private bucket: the gzip of its canonical JSON, under
 * `<org>/tests/<sha256>.json.gz`. The key comes from the organisation and the
 * SHA-256 of the JSON, never from text a row holds, so a row cannot point the
 * judge at another object. The same set is the same object: a content item's
 * draft and its practice problem share one. A row keeps the reference
 * (`StoredTests`: the SHA-256, the counts, the size) and the visible tests, so
 * showing and running the examples never read storage. A set of 64 KiB or
 * less stays inline, as before. A lesson's hands-on tasks are kept the same
 * way: their tests are the item's own, not the gates', and are not small as
 * a rule (staging, 3 Dec 2026: 84 of 198 sets over 64 KiB), so the check
 * keeps each one and the draft's item holds its reference in place of the
 * tests (plan 142o, content-publish.ts storeHandsOn), and a task's row holds
 * the same reference like a problem's.
 *
 * Loading is for judging (a submission, an editorial's check): through an
 * in-process cache bounded by the sets' raw bytes (256 MiB unless set), the
 * least recently used set going first, and one fetch per set however many ask
 * at once. What comes back is checked against the reference (its size before
 * gunzip stops at `bytes`, then the SHA-256, the count and the hidden count)
 * before it is used or cached. Objects never change under a name, so the cache
 * needs no invalidation. When a set cannot be had (no storage, the object
 * missing or not what it should be, storage down) the caller gets
 * `TestsUnavailable`: the API answers 503 and records nothing.
 *
 * Nothing is deleted here: a draft replaced by a newer version leaves its
 * object behind until a later sweep compares the bucket with the rows.
 */

/** Sets up to this many bytes of canonical JSON stay inline in their row. */
export const INLINE_MAX = 64 * 1024;
/** The cache's bound, in raw bytes of the sets it keeps. */
export const CACHE_BYTES = 256 * 1024 * 1024;
/** Tries at a put, the wait growing between them (1 s, then 2 s). */
const PUT_TRIES = 3;
const SHA256 = /^[0-9a-f]{64}$/;

/** A test set the judge or the content worker could not keep or read: no storage, the object missing or wrong, storage down. */
export class TestsUnavailable extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TestsUnavailable";
  }
}

/** The tests as JSON, the same bytes for the same tests: each test's keys in one order, a weight always, an explanation only when it has one. */
export function canonicalTests(tests: readonly CodeTest[]): string {
  return JSON.stringify(
    tests.map((t) => ({ id: t.id, hidden: t.hidden, weight: t.weight, input: t.input, expected: t.expected, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) })),
  );
}

/** Where a set lives in the bucket: from the organisation and the SHA-256 alone. */
export function testsKey(orgId: OrgId, sha256: string): string {
  if (!SHA256.test(sha256)) throw new TestsUnavailable("A stored test set is named by a SHA-256, 64 lowercase hex");
  if (orgId === "" || orgId === "." || orgId === ".." || orgId.includes("/")) throw new TestsUnavailable("This organisation's id cannot name a folder of stored tests");
  return `${orgId}/tests/${sha256}.json.gz`;
}

/**
 * The SHA-256 of a set's bytes, off the event loop: Web Crypto's digest runs on libuv's pool, where a set of up to
 * 13 MB would otherwise hold every other request for its hash (about 7 ms for 8 MB, measured). JSON.parse stays on
 * the loop (about 13 ms for 8 MB), once a set, at a cache miss.
 */
const shaOf = async (bytes: Buffer) => Buffer.from(await webcrypto.subtle.digest("SHA-256", bytes as Uint8Array<ArrayBuffer>)).toString("hex");
const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** What `keep` gives: the tests to keep inline, or the reference to keep in their place. */
export type KeptTests = { readonly tests: readonly CodeTest[] } | { readonly storedTests: StoredTests };

/** Whether these parsed bytes are tests, in the shape `canonicalTests` writes. */
function isTests(value: unknown): value is CodeTest[] {
  return (
    Array.isArray(value) &&
    value.every(
      (t) =>
        typeof t === "object" &&
        t !== null &&
        typeof (t as CodeTest).id === "string" &&
        typeof (t as CodeTest).input === "string" &&
        typeof (t as CodeTest).expected === "string" &&
        typeof (t as CodeTest).hidden === "boolean" &&
        typeof (t as CodeTest).weight === "number" &&
        ((t as CodeTest).explanation === undefined || typeof (t as CodeTest).explanation === "string"),
    )
  );
}

export class TestSets {
  readonly #blobs: BlobStore | null;
  readonly #requireStorage: boolean;
  readonly #inlineMax: number;
  readonly #cacheBytes: number;
  readonly #sleep: (ms: number) => Promise<void>;
  /** Key to tests, in the order they were last used (a Map keeps insertion order). */
  readonly #cache = new Map<string, { readonly tests: readonly CodeTest[]; readonly bytes: number }>();
  #cachedBytes = 0;
  /** One fetch per set at a time: the others wait on it. */
  readonly #loading = new Map<string, Promise<readonly CodeTest[]>>();

  constructor(options: {
    /** The bucket; null when storage is not configured (large sets then stay inline, unless `requireStorage`). */
    readonly blobs: BlobStore | null;
    /** Production: a large set with no storage is refused, never kept inline. */
    readonly requireStorage?: boolean;
    readonly cacheBytes?: number;
    readonly inlineMax?: number;
    readonly sleep?: (ms: number) => Promise<void>;
  }) {
    this.#blobs = options.blobs;
    this.#requireStorage = options.requireStorage ?? false;
    this.#inlineMax = options.inlineMax ?? INLINE_MAX;
    this.#cacheBytes = Math.max(0, options.cacheBytes ?? CACHE_BYTES);
    this.#sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms).unref?.()));
  }

  /** Whether a bucket is configured. */
  get stored(): boolean {
    return this.#blobs !== null;
  }

  /**
   * Keep a set: inline when it is 64 KiB or less (or there is no storage,
   * outside production), else in storage, the reference given back. The put
   * is tried three times, `heartbeat` called between tries (the content
   * worker's claim); it may throw to stop. TestsUnavailable when storage did
   * not take it, or there is none in production.
   */
  async keep(orgId: OrgId, tests: readonly CodeTest[], heartbeat: () => Promise<void> = async () => undefined): Promise<KeptTests> {
    const raw = Buffer.from(canonicalTests(tests));
    if (raw.length <= this.#inlineMax) return { tests };
    if (this.#blobs === null) {
      if (this.#requireStorage) throw new TestsUnavailable(`These tests are ${raw.length} bytes, over ${this.#inlineMax}, and no test storage is configured (SUPABASE_URL, SUPABASE_SECRET_KEY): they are not kept in the database`);
      return { tests };
    }
    const sha256 = await shaOf(raw);
    const key = testsKey(orgId, sha256);
    const object = await gzip(raw, { level: 6 });
    let last: unknown = null;
    for (let attempt = 1; attempt <= PUT_TRIES; attempt++) {
      if (attempt > 1) {
        await this.#sleep(1000 * 2 ** (attempt - 2));
        await heartbeat();
      }
      try {
        await this.#blobs.put(key, object);
        last = null;
        break;
      } catch (error) {
        last = error;
      }
    }
    if (last !== null) throw new TestsUnavailable(`Storage did not keep the tests after ${PUT_TRIES} tries: ${messageOf(last)}`);
    const hidden = tests.filter((t) => t.hidden).length;
    return { storedTests: { sha256, count: tests.length, hidden, bytes: raw.length, samples: tests.filter((t) => !t.hidden) } };
  }

  /** A question's tests: inline, or loaded from storage. */
  async testsOf(orgId: OrgId, question: CodeQuestion): Promise<readonly CodeTest[]> {
    return question.storedTests === undefined ? (question.tests ?? []) : this.load(orgId, question.storedTests);
  }

  /** A stored set, every test, checked against its reference. TestsUnavailable when it cannot be had. */
  async load(orgId: OrgId, ref: StoredTests): Promise<readonly CodeTest[]> {
    const key = testsKey(orgId, typeof ref.sha256 === "string" ? ref.sha256 : "");
    const hit = this.#cache.get(key);
    if (hit !== undefined) {
      // Used now: to the end of the order.
      this.#cache.delete(key);
      this.#cache.set(key, hit);
      return hit.tests;
    }
    const waiting = this.#loading.get(key);
    if (waiting !== undefined) return waiting;
    const loading = this.#fetch(key, ref).finally(() => this.#loading.delete(key));
    this.#loading.set(key, loading);
    return loading;
  }

  /**
   * Whether a set's object is in storage still, without fetching it: for one read and checked before (an object never
   * changes under its name). False when that is not known for sure: `load` then says.
   */
  async there(orgId: OrgId, ref: StoredTests): Promise<boolean> {
    if (this.#blobs?.has === undefined) return false;
    try {
      return await this.#blobs.has(testsKey(orgId, ref.sha256));
    } catch {
      return false;
    }
  }

  async #fetch(key: string, ref: StoredTests): Promise<readonly CodeTest[]> {
    if (this.#blobs === null) throw new TestsUnavailable("This problem's tests are kept in storage, and no test storage is configured on this server");
    if (!Number.isInteger(ref.bytes) || ref.bytes < 1) throw new TestsUnavailable(`The stored tests ${key} have no size`);
    let object: Buffer | null;
    try {
      object = await this.#blobs.get(key);
    } catch (error) {
      throw new TestsUnavailable(`The stored tests ${key} could not be fetched: ${messageOf(error)}`);
    }
    if (object === null) throw new TestsUnavailable(`The stored tests ${key} are missing from storage`);
    let raw: Buffer;
    try {
      // Never more than the reference says: a larger object stops here rather than fill the memory.
      raw = await gunzip(object, { maxOutputLength: ref.bytes });
    } catch (error) {
      throw new TestsUnavailable(`The stored tests ${key} are not gzip of ${ref.bytes} bytes: ${messageOf(error)}`);
    }
    if (raw.length !== ref.bytes || (await shaOf(raw)) !== ref.sha256) throw new TestsUnavailable(`The stored tests ${key}: what storage gave does not match their SHA-256`);
    let tests: unknown;
    try {
      tests = JSON.parse(raw.toString("utf8"));
    } catch {
      throw new TestsUnavailable(`The stored tests ${key} are not JSON`);
    }
    if (!isTests(tests)) throw new TestsUnavailable(`The stored tests ${key} are not a list of tests`);
    if (tests.length !== ref.count) throw new TestsUnavailable(`The stored tests ${key} have ${tests.length} tests; the reference's count is ${ref.count}`);
    if (tests.filter((t) => t.hidden).length !== ref.hidden) throw new TestsUnavailable(`The stored tests ${key} do not have the reference's ${ref.hidden} hidden tests`);
    this.#remember(key, tests, raw.length);
    return tests;
  }

  #remember(key: string, tests: readonly CodeTest[], bytes: number): void {
    if (bytes > this.#cacheBytes) return;
    while (this.#cachedBytes + bytes > this.#cacheBytes) {
      const oldest = this.#cache.keys().next();
      if (oldest.done === true) break;
      this.#cachedBytes -= this.#cache.get(oldest.value)!.bytes;
      this.#cache.delete(oldest.value);
    }
    this.#cache.set(key, { tests, bytes });
    this.#cachedBytes += bytes;
  }

  /** What the cache holds now: how many sets, and their raw bytes. */
  cached(): { readonly sets: number; readonly bytes: number } {
    return { sets: this.#cache.size, bytes: this.#cachedBytes };
  }
}

/**
 * Whether a hidden test's time and memory may be told: once every test has passed. A program's time and memory follow
 * what it reads, so until then they would say something of a test that is kept hidden. The shown tests' are always told.
 */
export function hiddenCostTold(tests: readonly { readonly id: string }[], results: readonly { readonly id: string; readonly status: string }[]): boolean {
  const passed = new Set(results.filter((r) => r.status === "passed").map((r) => r.id));
  return tests.every((t) => passed.has(t.id));
}
