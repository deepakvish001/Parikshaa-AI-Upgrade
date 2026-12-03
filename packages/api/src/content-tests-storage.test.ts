import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";
import { orgId, type CodeQuestion, type CodeTest, type StoredTests } from "@parikshaa/core";
import { ContentStore, MemoryBlobs, PracticeStore, pgliteExecutor, practiceStaff, type BlobStore } from "@parikshaa/store";
import type { CodeRunner } from "@parikshaa/runner";
import { formatMove, moveInlineTests } from "./content-tests-move.js";
import type { ContentUploads } from "./content-uploads.js";
import type { JudgeOptions } from "./judge-queue.js";
import { canonicalTests, testsKey, TestSets } from "./test-sets.js";
import { ADD, bundleJson, dsaItem, fakeRunner, lessonItem, MANIFEST, sqlItem, SUM } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * A content problem's tests out of Postgres (staging, 2 Dec 2026: the
 * database went read-only at 1.4 GB, 1.27 GB of it drafts' tests). Through
 * the API: an upload whose tests are over 64 KiB keeps them in storage and
 * the draft keeps a reference; publishing copies the reference to the
 * practice problem and drops the bytes from the item; learners see the
 * samples and run them without storage, and a submission loads every test,
 * once, through the cache. Storage down: the item fails at a gate, a
 * submission gets 503 and nothing is recorded. Rows an earlier server kept
 * inline move with `moveInlineTests`.
 */

const ORG = orgId("org-a");
/** The fixture's DSA problem with one test of 20,000 values: its tests come to about 130 KB of JSON. */
const bigDsa = (over: Record<string, unknown> = {}) =>
  dsaItem({
    test_plan: (dsaItem().test_plan as { group: string }[]).map((g) => (g.group === "random_large" ? { ...g, args: [[2000, 1], [3000, 2], [20000, 3]] } : g)),
    ...over,
  });

class CountingBlobs implements BlobStore {
  readonly inner = new MemoryBlobs();
  puts = 0;
  gets = 0;
  failPuts = 0;
  failGets = 0;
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

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;

async function setUp(tests: { testBlobs?: BlobStore; requireTestStorage?: boolean; testCacheBytes?: number; runner?: CodeRunner; judge?: JudgeOptions }) {
  db = await freshDatabase();
  let identity;
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run }, ...tests, testSleep: async () => undefined }));
  await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, ORG, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  expect((await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true })).statusCode).toBe(200);
}

afterEach(async () => {
  await app?.close();
  await db?.close();
});

const call = (method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) =>
  app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function upload(items: readonly unknown[]) {
  const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, MANIFEST)).toString("base64") });
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle(ORG);
  return (await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`)).json();
}
async function learner() {
  const res = await call("POST", null, "/practice/learn/signup", { name: "Ravi", email: "ravi@example.com", password: "a long enough password" });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json().token as string;
}
const content = () => new ContentStore(pgliteExecutor(db));
const practice = () => new PracticeStore(pgliteExecutor(db));
const problem = async (slug: string) => (await practice().problemBySlug(practiceStaff(ORG), slug))!;
const builtOf = async (slug: string) => (await content().item(ORG, "problem", slug))!.built as { tests?: unknown[]; storedTests?: StoredTests };

describe("a content problem whose tests are over 64 KiB", () => {
  it("keeps them in storage from the check on, publishes the reference, and judges by every test, read once", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs });
    const done = await upload([bigDsa(), sqlItem()]);
    expect(done.items.map((i: { slug: string; status: string }) => [i.slug, i.status])).toEqual([
      ["list-total", "passed"],
      ["sql-customer-totals", "passed"],
    ]);
    // The draft keeps a reference and the samples; the small SQL set stays inline.
    const draft = await builtOf("list-total");
    expect(draft.tests).toBeUndefined();
    expect(draft.storedTests).toMatchObject({ count: 25, hidden: 23, samples: [{ id: "samples-1", hidden: false, weight: 1 }, { id: "samples-2" }] });
    expect(draft.storedTests!.bytes).toBeGreaterThan(64 * 1024);
    expect((await builtOf("sql-customer-totals")).tests!.length).toBeGreaterThan(0);
    const key = testsKey(ORG, draft.storedTests!.sha256);
    expect([...blobs.inner.objects.keys()]).toEqual([key]);
    const stored = JSON.parse(gunzipSync(blobs.inner.objects.get(key)!).toString()) as CodeTest[];
    expect(stored).toHaveLength(25);
    expect(stored.find((t) => t.id === "random_large-3")!.input.length).toBeGreaterThan(60_000);

    expect(blobs.gets).toBe(0);
    const published = await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    expect(published.json().refused).toEqual([]);
    // Publishing read the set back once, checked, before the problem went live.
    expect(blobs.gets).toBe(1);
    // The practice row names the same object; the item keeps the pointer, no bytes.
    const row = await problem("list-total");
    expect(row.question).toMatchObject({ kind: "code", storedTests: draft.storedTests });
    expect("tests" in row.question).toBe(false);
    expect(await builtOf("list-total")).toEqual({ storedTests: draft.storedTests });
    expect(blobs.inner.objects.size).toBe(1);
    expect(JSON.stringify(row.question).length).toBeLessThan(10_000);

    // A learner sees the samples, and runs them, without storage.
    const token = await learner();
    const shown = (await call("GET", token, "/practice/learn/problems/list-total")).json();
    expect(shown.question.samples).toEqual([
      { input: "3\n1 2 3\n", output: "6\n", explanation: "1 + 2 + 3 = 6." },
      expect.objectContaining({ input: "2\n-5 5\n" }),
    ]);
    expect(JSON.stringify(shown)).not.toContain(draft.storedTests!.sha256);
    const ran = await call("POST", token, "/practice/learn/problems/list-total/run", { language: "python", source: SUM.python });
    expect(ran.statusCode, ran.payload).toBe(200);
    expect(ran.json().results).toHaveLength(2);
    expect(blobs.gets).toBe(1);

    // A submission is judged on every test, the set from the cache publishing filled.
    const first = await call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.python, language: "python" });
    expect(first.statusCode, first.payload).toBe(200);
    expect(first.json()).toMatchObject({ status: "passed", passed: 25, total: 25 });
    const wrong = await call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.wrongLast, language: "python" });
    expect(wrong.json()).toMatchObject({ status: "wrong_answer", total: 25 });
    expect(blobs.gets).toBe(1);
  });

  it("answers 503 and records nothing when the tests cannot be read: storage down, or the object gone", async () => {
    const blobs = new CountingBlobs();
    // No cache: each submission reads storage.
    await setUp({ testBlobs: blobs, testCacheBytes: 0 });
    const done = await upload([bigDsa()]);
    await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    const token = await learner();
    blobs.failGets = 1;
    const down = await call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.python, language: "python" });
    expect(down.statusCode, down.payload).toBe(503);
    expect(down.json().error).toBe("tests_unavailable");
    blobs.inner.objects.clear();
    expect((await call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.python, language: "python" })).statusCode).toBe(503);
    expect((await call("GET", token, "/practice/learn/problems/list-total/submissions")).json()).toMatchObject({ submissions: [] });
    // Examples still run: they are in the row.
    expect((await call("POST", token, "/practice/learn/problems/list-total/run", { language: "python", source: SUM.python })).statusCode).toBe(200);
  });

  it("turns a submission away before fetching its stored tests when the judge has no room for it", async () => {
    const blobs = new CountingBlobs();
    const fake = fakeRunner();
    let release: () => void = () => undefined;
    let held: Promise<void> | null = null;
    let started = 0;
    const runner: CodeRunner = {
      run: async (request) => {
        started++;
        await held;
        return fake.run(request);
      },
    };
    // One program at a time, none waiting: a second submission while one runs is turned away at once.
    await setUp({ testBlobs: blobs, testCacheBytes: 0, runner, judge: { concurrency: 1, maxWaiting: 0 } });
    const done = await upload([bigDsa()]);
    await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    const token = await learner();
    held = new Promise((resolve) => (release = resolve));
    const before = started;
    const first = call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.python, language: "python" });
    await expect.poll(() => started).toBeGreaterThan(before);
    const fetched = blobs.gets;
    const busy = await call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.python, language: "python" });
    expect(busy.statusCode, busy.payload).toBe(503);
    expect(busy.json().error).toBe("judge_busy");
    expect(blobs.gets).toBe(fetched);
    release();
    expect((await first).json()).toMatchObject({ status: "passed", total: 25 });
  });

  it("publishes a problem only once its stored tests read back: storage down refuses it until storage answers", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs, testCacheBytes: 0 });
    const done = await upload([bigDsa()]);
    blobs.failGets = 1;
    const down = (await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json();
    expect(down).toMatchObject({ published: [], refused: [{ slug: "list-total", message: expect.stringContaining("cannot be read from storage") }] });
    expect(await problem("list-total")).toBeNull();
    expect(await content().item(ORG, "problem", "list-total")).toMatchObject({ state: "draft" });
    const again = (await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json();
    expect(again).toMatchObject({ published: [{ slug: "list-total", version: 1 }], refused: [] });
    expect((await problem("list-total")).question).toMatchObject({ storedTests: expect.objectContaining({ count: 25 }) });
  });

  it("refuses to publish a problem whose object is gone from the bucket, or on a server with no test storage", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs });
    const done = await upload([bigDsa()]);
    // A server on the same database with no test storage could judge none of it: it does not publish it.
    const other = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run } });
    try {
      const none = await other.app.inject({ method: "POST", url: "/practice-admin/content/publish", headers: bearer(owner), payload: { upload: done.id } });
      expect(none.statusCode, none.payload).toBe(200);
      expect(none.json()).toMatchObject({ published: [], refused: [{ slug: "list-total", message: expect.stringContaining("no test storage is configured") }] });
    } finally {
      await other.app.close();
    }
    // The bucket emptied by hand (or another LEARN_TESTS_BUCKET): nothing goes live that every submission would 503.
    blobs.inner.objects.clear();
    const gone = (await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json();
    expect(gone).toMatchObject({ published: [], refused: [{ slug: "list-total", message: expect.stringContaining("missing from storage") }] });
    expect(await problem("list-total")).toBeNull();
  });

  it("fails the item at gate storage when storage does not take its tests, and keeps nothing of it", async () => {
    const blobs = new CountingBlobs();
    blobs.failPuts = 3;
    await setUp({ testBlobs: blobs });
    const done = await upload([bigDsa()]);
    expect(done.items[0]).toMatchObject({ status: "failed", problems: [{ gate: "storage", message: expect.stringContaining("3 tries") }] });
    expect(await content().item(ORG, "problem", "list-total")).toBeNull();
  });

  it("in production without storage, fails a large set rather than keep it in the database; a small one passes", async () => {
    await setUp({ requireTestStorage: true });
    const done = await upload([bigDsa(), sqlItem()]);
    expect(done.items.map((i: { status: string; problems: { gate: string }[] }) => [i.status, i.problems.map((p) => p.gate)])).toEqual([
      ["failed", ["storage"]],
      ["passed", []],
    ]);
  });

  it("without storage outside production, keeps the tests inline as before", async () => {
    await setUp({});
    const done = await upload([bigDsa()]);
    expect(done.items[0].status).toBe("passed");
    expect((await builtOf("list-total")).tests).toHaveLength(25);
    await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    expect((await problem("list-total")).question).toMatchObject({ tests: expect.any(Array) });
    const token = await learner();
    expect((await call("POST", token, "/practice/learn/problems/list-total/submit", { answer: SUM.python, language: "python" })).json()).toMatchObject({ status: "passed", total: 25 });
  });
});

describe("a lesson's hands-on task whose tests are over 64 KiB", () => {
  /** The fixture's lesson, its hands-on task given a hidden test of 35,000 numbers: its tests come to about 70 KB of JSON. */
  const bigLesson = () => {
    const lesson = lessonItem();
    const task = lesson.hands_on[0]!;
    return lessonItem({ hands_on: [{ ...task, tests: [...task.tests, { id: "t4", input: `${"1 ".repeat(35_000)}\n`, expected: "35000\n", hidden: true }] }] });
  };
  const TASK = "os-what-a-process-is-add-two";
  const taskTests = (item: ReturnType<typeof lessonItem>): CodeTest[] => item.hands_on[0]!.tests.map((t) => ({ ...t, weight: 1 }));

  it("keeps them in storage when the lesson is published, as a problem's, and judges by every test", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs });
    const done = await upload([bigLesson()]);
    expect(done.items.map((i: { slug: string; status: string }) => [i.slug, i.status])).toEqual([["os-what-a-process-is", "passed"]]);
    const published = await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    expect(published.json()).toMatchObject({ published: [{ slug: "os-what-a-process-is" }], refused: [] });

    // The task's row names one object, by the SHA-256 of its tests' canonical JSON, and keeps the sample alone inline.
    const row = (await problem(TASK)).question as CodeQuestion;
    expect("tests" in row).toBe(false);
    const raw = canonicalTests(taskTests(bigLesson()));
    expect(raw.length).toBeGreaterThan(64 * 1024);
    expect(row.storedTests).toEqual({
      sha256: createHash("sha256").update(raw).digest("hex"),
      count: 4,
      hidden: 3,
      bytes: raw.length,
      samples: [{ id: "t1", input: "1 2\n", expected: "3\n", hidden: false, weight: 1 }],
    });
    const key = testsKey(ORG, row.storedTests!.sha256);
    expect([...blobs.inner.objects.keys()]).toEqual([key]);
    expect(gunzipSync(blobs.inner.objects.get(key)!).toString()).toBe(raw);
    expect(JSON.stringify(row).length).toBeLessThan(10_000);
    // Publishing read it back once, checked, before the task went live.
    expect(blobs.gets).toBe(1);

    // A learner sees the sample and is judged on all four, the stored set from the cache publishing filled.
    const token = await learner();
    const shown = (await call("GET", token, `/practice/learn/problems/${TASK}`)).json();
    expect(shown.question.samples).toEqual([expect.objectContaining({ input: "1 2\n", output: "3\n" })]);
    const passed = await call("POST", token, `/practice/learn/problems/${TASK}/submit`, { answer: ADD.solution, language: "python" });
    expect(passed.json()).toMatchObject({ status: "passed", passed: 4, total: 4 });
    expect((await call("POST", token, `/practice/learn/problems/${TASK}/submit`, { answer: ADD.starter, language: "python" })).json()).toMatchObject({ status: "wrong_answer", total: 4 });
    expect(blobs.gets).toBe(1);

    // Nothing is left inline for the move to find.
    const left = await moveInlineTests({ content: content(), practice: practice(), tests: new TestSets({ blobs: null }), orgId: ORG, dryRun: true });
    expect(left.practice.rows).toBe(0);
  });

  it("keeps a set of 64 KiB or less inline, as before", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs });
    const done = await upload([lessonItem()]);
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json()).toMatchObject({ refused: [] });
    const row = (await problem(TASK)).question as CodeQuestion;
    expect(row.tests).toEqual(taskTests(lessonItem()));
    expect(row.storedTests).toBeUndefined();
    expect(blobs.puts + blobs.gets).toBe(0);
  });

  it("in production without storage, fails the lesson at gate storage rather than keep the set in the database; a small one passes", async () => {
    await setUp({ requireTestStorage: true });
    const done = await upload([bigLesson()]);
    expect(done.items[0]).toMatchObject({ status: "failed", problems: [{ gate: "storage", message: expect.stringContaining("no test storage is configured") }] });
    expect(await content().item(ORG, "lesson", "os-what-a-process-is")).toBeNull();
    const small = await upload([lessonItem()]);
    expect(small.items[0].status).toBe("passed");
  });

  it("refuses to publish the lesson while storage does not take the set or cannot read it back, and publishes it after", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs, testCacheBytes: 0 });
    const done = await upload([bigLesson()]);
    expect(done.items[0].status).toBe("passed");
    blobs.failPuts = 3;
    const notKept = (await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json();
    expect(notKept).toMatchObject({ published: [], refused: [{ slug: "os-what-a-process-is", message: expect.stringContaining("could not be kept in storage") }] });
    expect(await problem(TASK)).toBeNull();
    blobs.failGets = 1;
    const notRead = (await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json();
    expect(notRead).toMatchObject({ published: [], refused: [{ slug: "os-what-a-process-is", message: expect.stringContaining("cannot be read from storage") }] });
    expect(await problem(TASK)).toBeNull();
    // A server on the same database with no test storage would keep the set in the database: it does not publish it.
    const other = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run }, requireTestStorage: true });
    try {
      const none = await other.app.inject({ method: "POST", url: "/practice-admin/content/publish", headers: bearer(owner), payload: { upload: done.id } });
      expect(none.json()).toMatchObject({ published: [], refused: [{ slug: "os-what-a-process-is", message: expect.stringContaining("no test storage is configured") }] });
    } finally {
      await other.app.close();
    }
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json()).toMatchObject({ published: [{ slug: "os-what-a-process-is" }], refused: [] });
    expect((await problem(TASK)).question).toMatchObject({ storedTests: expect.objectContaining({ count: 4 }) });
  });
});

describe("rows an earlier server kept inline", () => {
  /** As owner, outside the row policies: write a row as an older server left it. */
  async function asOwner(text: string, params: unknown[]) {
    await db.exec(`RESET ROLE`);
    await db.query(text, params);
    await db.exec(`SET ROLE parikshaa_app`);
  }
  /** The built an older worker kept: every test inline. */
  const inlineBuilt = (tests: readonly CodeTest[]) => JSON.stringify({ tests: tests.map(({ weight: _, ...t }) => ({ ...t, group: t.id.replace(/-\d+$/, "") })) });

  /** The big problem checked, then its draft put back as an older worker kept it, the bucket empty: what staging has now. */
  async function legacy(blobs: CountingBlobs) {
    await setUp({ testBlobs: blobs });
    const done = await upload([bigDsa()]);
    const ref = (await builtOf("list-total")).storedTests!;
    const tests = JSON.parse(gunzipSync(blobs.inner.objects.get(testsKey(ORG, ref.sha256))!).toString()) as CodeTest[];
    blobs.inner.objects.clear();
    await asOwner(`UPDATE content_items SET built = $1 WHERE slug = 'list-total'`, [inlineBuilt(tests)]);
    expect((await builtOf("list-total")).tests).toHaveLength(25);
    return { done, ref, tests };
  }

  it("moves a legacy draft's tests to storage when it is published", async () => {
    const blobs = new CountingBlobs();
    const { done, ref } = await legacy(blobs);
    const published = await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    expect(published.json().refused).toEqual([]);
    // The same set, the same name: the reference the check made.
    expect((await problem("list-total")).question).toMatchObject({ storedTests: ref });
    expect(await builtOf("list-total")).toEqual({ storedTests: ref });
    expect(blobs.inner.objects.has(testsKey(ORG, ref.sha256))).toBe(true);
  });

  it("refuses to publish a legacy draft while storage does not take its tests, and publishes it after", async () => {
    const blobs = new CountingBlobs();
    const { done, ref } = await legacy(blobs);
    blobs.failPuts = 3;
    const refused = await call("POST", owner, "/practice-admin/content/publish", { upload: done.id });
    expect(refused.json()).toMatchObject({ published: [], refused: [{ slug: "list-total", message: expect.stringContaining("storage") }] });
    expect((await builtOf("list-total")).tests).toHaveLength(25);
    expect(await problem("list-total")).toBeNull();
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: done.id })).json().published).toHaveLength(1);
    expect((await problem("list-total")).question).toMatchObject({ storedTests: ref });
  });

  it("moves drafts and practice rows with the one-off command, a dry run first, resumable, and repairs a problem an older server published bare", async () => {
    const blobs = new CountingBlobs();
    const { ref, tests } = await legacy(blobs);
    // A practice problem an older server published with the same tests inline (the console, or a publish before storage).
    const copy = await practice().addProblem(ORG, {
      slug: "list-total-copy",
      title: "Total of a list, again",
      question: { id: "q" as never, kind: "code", stem: "Add them up.", maxScore: 10, rubric: [], language: "python", tests },
      difficulty: "easy",
      tags: [],
      editorial: "",
      fromBank: null,
      position: 0,
      published: true,
    });
    // A problem an older server published bare: its draft named stored tests, it read built.tests, found none.
    const sql = await upload([sqlItem()]);
    await call("POST", owner, "/practice-admin/content/publish", { upload: sql.id });
    const bare = await problem("sql-customer-totals");
    await asOwner(`UPDATE content_items SET built = $1 WHERE slug = 'sql-customer-totals'`, [JSON.stringify({ storedTests: ref })]);
    await asOwner(`UPDATE practice_problems SET question = $1 WHERE id = $2`, [JSON.stringify({ ...bare.question, tests: [] }), bare.id]);
    const stores = { content: content(), practice: practice() };

    // A dry run needs no storage, has Postgres measure the tests of the rows it reads, and changes nothing.
    const dry = await moveInlineTests({ ...stores, tests: new TestSets({ blobs: null }), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({ dryRun: true, content: { rows: 1, moved: 0 }, practice: { rows: 1, moved: 0 }, bare: 1, repaired: 0 });
    expect(dry.content.storedBytes).toBeGreaterThan(10_000);
    expect(dry.practice.storedBytes).toBeGreaterThan(10_000);
    expect((await builtOf("list-total")).tests).toHaveLength(25);
    expect(blobs.inner.objects.size).toBe(0);

    const lines: string[] = [];
    const moved = await moveInlineTests({ ...stores, tests: new TestSets({ blobs, sleep: async () => undefined }), orgId: ORG, dryRun: false, pageSize: 1, log: (l) => lines.push(l) });
    expect(moved).toMatchObject({ dryRun: false, content: { rows: 1, moved: 1, changed: 0 }, practice: { rows: 1, moved: 1, changed: 0 }, bare: 1, repaired: 1 });
    expect(lines.join("\n")).toContain("list-total");
    expect(await builtOf("list-total")).toEqual({ storedTests: ref });
    const copied = (await problem("list-total-copy")).question;
    expect(copied).toMatchObject({ storedTests: ref });
    expect("tests" in copied).toBe(false);
    // The draft and the practice row: one object.
    expect([...blobs.inner.objects.keys()]).toEqual([testsKey(ORG, ref.sha256)]);
    const repaired = (await problem("sql-customer-totals")).question;
    expect(repaired).toMatchObject({ storedTests: ref });
    expect("tests" in repaired).toBe(false);

    // Run again: nothing left.
    const again = await moveInlineTests({ ...stores, tests: new TestSets({ blobs, sleep: async () => undefined }), orgId: ORG, dryRun: false });
    expect(again).toMatchObject({ content: { rows: 0 }, practice: { rows: 0 }, bare: 0, repaired: 0 });
    // The moved problem is judged from storage.
    const token = await learner();
    expect((await call("POST", token, "/practice/learn/problems/list-total-copy/submit", { answer: SUM.python, language: "python" })).json()).toMatchObject({ status: "passed", total: 25 });
    expect(copy.id).toBe((await problem("list-total-copy")).id);
  });

  it("reports a problem an older server published bare whose item has a newer draft since, and publishing that draft gives it tests", async () => {
    const blobs = new CountingBlobs();
    await setUp({ testBlobs: blobs });
    const v1 = await upload([bigDsa()]);
    await call("POST", owner, "/practice-admin/content/publish", { upload: v1.id });
    // As an older server publishes it: no tests in the practice row.
    const live = await problem("list-total");
    const { storedTests: _, ...question } = live.question as CodeQuestion;
    await asOwner(`UPDATE practice_problems SET question = $1 WHERE id = $2`, [JSON.stringify({ ...question, tests: [] }), live.id]);
    // Version 2 comes in as a draft: the item's built is v2's now, v1's reference gone with it.
    const v2 = await upload([bigDsa({ version: 2, title: "Total of a list, again" })]);
    expect(v2.items[0].status).toBe("passed");
    const stores = { content: content(), practice: practice() };
    const lines: string[] = [];
    const moved = await moveInlineTests({ ...stores, tests: new TestSets({ blobs, sleep: async () => undefined }), orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(moved).toMatchObject({ bare: 1, repaired: 0, toPublish: 1 });
    expect(lines.join("\n")).toContain("list-total v1 is live with no tests, and its item holds v2 as a draft now: publish v2");
    expect(formatMove(ORG, moved)).toContain("1 need their newer draft published");
    expect((await problem("list-total")).question).toMatchObject({ tests: [] });
    // Publishing v2 gives the problem its tests; then nothing is left to report.
    expect((await call("POST", owner, "/practice-admin/content/publish", { upload: v2.id })).json()).toMatchObject({ published: [{ slug: "list-total", version: 2 }], refused: [] });
    expect((await problem("list-total")).question).toMatchObject({ storedTests: expect.objectContaining({ count: 25 }) });
    expect(await moveInlineTests({ ...stores, tests: new TestSets({ blobs: null }), orgId: ORG, dryRun: true })).toMatchObject({ bare: 0, toPublish: 0 });
  });

  it("leaves a row another writer changed while it was being moved", async () => {
    const blobs = new CountingBlobs();
    const { ref } = await legacy(blobs);
    const stores = { content: content(), practice: practice() };
    // The draft is replaced by a new upload between the read and the write: the guard is its version and hash.
    const racing = new ContentStore(pgliteExecutor(db));
    const slim = racing.slimBuilt.bind(racing);
    let raced = false;
    racing.slimBuilt = async (org, key, built) => {
      if (!raced) {
        raced = true;
        await asOwner(`UPDATE content_items SET hash = $1 WHERE slug = 'list-total'`, ["f".repeat(64)]);
      }
      return slim(org, key, built);
    };
    const moved = await moveInlineTests({ ...stores, content: racing, tests: new TestSets({ blobs, sleep: async () => undefined }), orgId: ORG, dryRun: false });
    expect(moved.content).toMatchObject({ rows: 1, moved: 0, changed: 1 });
    expect((await builtOf("list-total")).tests).toHaveLength(25);
    expect(ref.count).toBe(25);
  });
});
