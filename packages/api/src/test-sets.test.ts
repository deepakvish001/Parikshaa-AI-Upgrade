import { createHash } from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { orgId, type CodeTest } from "@parikshaa/core";
import { MemoryBlobs, type BlobStore } from "@parikshaa/store";
import { canonicalTests, INLINE_MAX, testsKey, TestSets, TestsUnavailable } from "./test-sets.js";

/**
 * Large test sets out of Postgres (staging, 2 Dec 2026: content_items.built
 * held 1.27 GB for 922 items): a set over 64 KiB goes to storage, gzipped,
 * under a key of its organisation and its SHA-256; the row keeps a reference
 * and the samples. The judge loads it back through a cache bounded by bytes,
 * one fetch per set at a time, and checks every byte against the reference.
 */

const ORG = orgId("org-a");
const test = (i: number, size = 10, hidden = i > 0): CodeTest => ({ id: `t-${i}`, input: `${i}\n${"x".repeat(size)}\n`, expected: `${i}\n`, hidden, weight: 1 });
/** A set over 64 KiB, every test hidden. */
const big = (n = 12, size = 8_000) => Array.from({ length: n }, (_, i) => test(i + 1, size));
const sha = (text: string) => createHash("sha256").update(text).digest("hex");

/** A bucket that counts what it is asked, and fails as told. */
class CountingBlobs implements BlobStore {
  readonly inner = new MemoryBlobs();
  puts = 0;
  gets = 0;
  failPuts = 0;
  failGets = 0;
  getDelay: Promise<void> | null = null;
  async put(key: string, bytes: Buffer) {
    this.puts++;
    if (this.failPuts > 0) {
      this.failPuts--;
      throw new Error("Storage answered 503 when keeping an object");
    }
    await this.inner.put(key, bytes);
  }
  async get(key: string) {
    this.gets++;
    if (this.getDelay !== null) await this.getDelay;
    if (this.failGets > 0) {
      this.failGets--;
      throw new Error("Storage could not be reached: timeout");
    }
    return this.inner.get(key);
  }
  async remove(keys: readonly string[]) {
    await this.inner.remove(keys);
  }
}

const quick = { sleep: async () => undefined };

describe("keeping a test set", () => {
  it("keeps a small set inline, as it is: S0 and S1 never touch storage", async () => {
    const blobs = new CountingBlobs();
    const sets = new TestSets({ blobs, ...quick });
    const small = [test(0, 10, false), test(1)];
    expect(await sets.keep(ORG, small)).toEqual({ tests: small });
    expect(blobs.puts).toBe(0);
  });

  it("puts a set over 64 KiB in storage, gzipped, under its organisation and SHA-256, and gives the reference with the samples", async () => {
    const blobs = new CountingBlobs();
    const sets = new TestSets({ blobs, ...quick });
    const tests = [{ ...test(0, 10, false), explanation: "Why." }, ...big()];
    const json = canonicalTests(tests);
    expect(Buffer.byteLength(json)).toBeGreaterThan(INLINE_MAX);
    const kept = await sets.keep(ORG, tests);
    expect(kept).toEqual({ storedTests: { sha256: sha(json), count: 13, hidden: 12, bytes: Buffer.byteLength(json), samples: [{ ...test(0, 10, false), explanation: "Why." }] } });
    const key = testsKey(ORG, sha(json));
    expect(key).toBe(`org-a/tests/${sha(json)}.json.gz`);
    const object = blobs.inner.objects.get(key)!;
    expect(object.length).toBeLessThan(Buffer.byteLength(json) / 10);
    expect(gunzipSync(object).toString()).toBe(json);
  });

  it("keeps a set of exactly 64 KiB of canonical JSON inline, and one byte more in storage", async () => {
    const blobs = new CountingBlobs();
    const sets = new TestSets({ blobs, ...quick });
    /** A sample and a hidden test, their canonical JSON exactly `bytes`. */
    const sized = (bytes: number) => {
      const base = [test(0, 0, false), { ...test(1), input: "" }];
      return [base[0]!, { ...base[1]!, input: "x".repeat(bytes - Buffer.byteLength(canonicalTests(base))) }];
    };
    const at = sized(INLINE_MAX);
    expect(Buffer.byteLength(canonicalTests(at))).toBe(INLINE_MAX);
    expect(await sets.keep(ORG, at)).toEqual({ tests: at });
    expect(blobs.puts).toBe(0);
    const over = sized(INLINE_MAX + 1);
    expect(await sets.keep(ORG, over)).toMatchObject({ storedTests: { bytes: INLINE_MAX + 1, count: 2, hidden: 1 } });
    expect(blobs.puts).toBe(1);
  });

  it("writes the canonical JSON: fixed key order, weight given, explanation only when there is one", () => {
    const json = canonicalTests([{ expected: "6\n", weight: 2, hidden: false, input: "1\n", id: "a", explanation: "E." } as CodeTest, { id: "b", input: "2\n", expected: "7\n", hidden: true, weight: 1 }]);
    expect(json).toBe('[{"id":"a","hidden":false,"weight":2,"input":"1\\n","expected":"6\\n","explanation":"E."},{"id":"b","hidden":true,"weight":1,"input":"2\\n","expected":"7\\n"}]');
  });

  it("stores the same set once under one name, whoever keeps it", async () => {
    const blobs = new CountingBlobs();
    const sets = new TestSets({ blobs, ...quick });
    const a = await sets.keep(ORG, big());
    const b = await sets.keep(ORG, big());
    expect(a).toEqual(b);
    expect(blobs.inner.objects.size).toBe(1);
  });

  it("tries a put three times, beating the heart between tries, and says so when storage never takes it", async () => {
    const blobs = new CountingBlobs();
    const beats: number[] = [];
    const sets = new TestSets({ blobs, ...quick });
    blobs.failPuts = 2;
    expect("storedTests" in (await sets.keep(ORG, big(), async () => void beats.push(1)))).toBe(true);
    expect(blobs.puts).toBe(3);
    expect(beats).toHaveLength(2);
    blobs.failPuts = 3;
    await expect(sets.keep(ORG, big(3, 30_000))).rejects.toBeInstanceOf(TestsUnavailable);
    expect(blobs.puts).toBe(6);
  });

  it("without storage keeps a large set inline, except in production, where it refuses rather than fill the database", async () => {
    expect(await new TestSets({ blobs: null }).keep(ORG, big())).toEqual({ tests: big() });
    await expect(new TestSets({ blobs: null, requireStorage: true }).keep(ORG, big())).rejects.toThrow(/storage/i);
    // Small sets need no storage, production or not.
    expect(await new TestSets({ blobs: null, requireStorage: true }).keep(ORG, [test(0, 1, false), test(1)])).toEqual({ tests: [test(0, 1, false), test(1)] });
  });

  it("refuses an organisation that cannot be a key's first part", async () => {
    const sets = new TestSets({ blobs: new MemoryBlobs(), ...quick });
    for (const bad of ["", "..", "a/b"]) await expect(sets.keep(orgId(bad), big())).rejects.toBeInstanceOf(TestsUnavailable);
    expect(() => testsKey(ORG, "../x")).toThrow(TestsUnavailable);
  });
});

describe("loading a stored set", () => {
  async function kept(blobs: BlobStore = new MemoryBlobs()) {
    const sets = new TestSets({ blobs, ...quick });
    const k = await sets.keep(ORG, big());
    if (!("storedTests" in k)) throw new Error("expected a stored set");
    return { sets, ref: k.storedTests };
  }

  it("gives every test back, as kept", async () => {
    const { sets, ref } = await kept();
    expect(await sets.load(ORG, ref)).toEqual(big());
    expect(await sets.testsOf(ORG, { id: "q" as never, kind: "code", stem: "s", maxScore: 10, rubric: [], language: "python", storedTests: ref })).toEqual(big());
    expect(await sets.testsOf(ORG, { id: "q" as never, kind: "code", stem: "s", maxScore: 10, rubric: [], language: "python", tests: [test(1)] })).toEqual([test(1)]);
  });

  it("fetches a set once while many ask, and keeps it for the next", async () => {
    const blobs = new CountingBlobs();
    const { ref } = await kept(blobs);
    const sets = new TestSets({ blobs, ...quick });
    let open!: () => void;
    blobs.getDelay = new Promise((resolve) => (open = resolve));
    const many = Array.from({ length: 20 }, () => sets.load(ORG, ref));
    open();
    for (const got of await Promise.all(many)) expect(got).toHaveLength(12);
    expect(blobs.gets).toBe(1);
    blobs.getDelay = null;
    await sets.load(ORG, ref);
    expect(blobs.gets).toBe(1);
    expect(sets.cached()).toEqual({ sets: 1, bytes: ref.bytes });
  });

  it("keeps no more than its bytes allow, the least recently used going first", async () => {
    const blobs = new CountingBlobs();
    const writer = new TestSets({ blobs, ...quick });
    const refs = [];
    for (const n of [10, 11, 12]) {
      const k = await writer.keep(ORG, big(n));
      if (!("storedTests" in k)) throw new Error("expected a stored set");
      refs.push(k.storedTests);
    }
    const sets = new TestSets({ blobs, cacheBytes: refs[0]!.bytes + refs[2]!.bytes + 10, ...quick });
    await sets.load(ORG, refs[0]!);
    await sets.load(ORG, refs[1]!);
    await sets.load(ORG, refs[0]!); // 0 is the most recent now
    await sets.load(ORG, refs[2]!); // 1 goes
    expect(sets.cached().sets).toBe(2);
    const before = blobs.gets;
    await sets.load(ORG, refs[0]!);
    expect(blobs.gets).toBe(before);
    await sets.load(ORG, refs[1]!);
    expect(blobs.gets).toBe(before + 1);
    // A set larger than the whole cache is not kept at all.
    const tiny = new TestSets({ blobs, cacheBytes: 100, ...quick });
    await tiny.load(ORG, refs[0]!);
    expect(tiny.cached()).toEqual({ sets: 0, bytes: 0 });
  });

  it("says the tests are unavailable, and caches nothing, when the object is missing, corrupt, other than named, or storage is down", async () => {
    const blobs = new CountingBlobs();
    const { ref } = await kept(blobs);
    const key = testsKey(ORG, ref.sha256);
    const fresh = () => new TestSets({ blobs, ...quick });

    blobs.failGets = 1;
    await expect(fresh().load(ORG, ref)).rejects.toThrow(TestsUnavailable);

    const good = blobs.inner.objects.get(key)!;
    blobs.inner.objects.set(key, Buffer.from("not gzip"));
    await expect(fresh().load(ORG, ref)).rejects.toThrow(TestsUnavailable);
    // Other tests under its name: the SHA-256 does not match.
    blobs.inner.objects.set(key, gzipSync(canonicalTests(big().map((t) => ({ ...t, expected: "0\n" })))));
    await expect(fresh().load(ORG, ref)).rejects.toThrow(/does not match/);
    // More bytes than the reference says: stopped at its size, not read to the end.
    blobs.inner.objects.set(key, gzipSync(canonicalTests(big(13))));
    await expect(fresh().load(ORG, ref)).rejects.toThrow(TestsUnavailable);
    // Counts that do not agree.
    blobs.inner.objects.set(key, good);
    await expect(fresh().load(ORG, { ...ref, count: 13 })).rejects.toThrow(/count/);
    await expect(fresh().load(ORG, { ...ref, hidden: 3 })).rejects.toThrow(/hidden/);
    // A reference that is not one is never fetched.
    const gets = blobs.gets;
    await expect(fresh().load(ORG, { ...ref, sha256: "../../proctor-media/x" })).rejects.toThrow(TestsUnavailable);
    expect(blobs.gets).toBe(gets);

    blobs.inner.objects.delete(key);
    const sets = fresh();
    await expect(sets.load(ORG, ref)).rejects.toThrow(/missing/);
    expect(sets.cached().sets).toBe(0);
    blobs.inner.objects.set(key, good);
    expect(await sets.load(ORG, ref)).toHaveLength(12);
  });

  it("without storage, a stored set cannot be judged", async () => {
    const { ref } = await kept();
    await expect(new TestSets({ blobs: null }).load(ORG, ref)).rejects.toThrow(TestsUnavailable);
  });
});
