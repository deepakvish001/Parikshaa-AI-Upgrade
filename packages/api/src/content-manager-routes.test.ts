import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { IdentityStore } from "@parikshaa/store";
import { pgliteExecutor } from "@parikshaa/store";
import { locate } from "./content-manager.js";
import { INTAKE_LIMITS, type ContentUploads } from "./content-uploads.js";
import { BILINGUAL_MANIFEST, bilingualMcq, withHinglish } from "./testing/bilingual-fixtures.js";
import { bundleJson, fakeRunner, lessonItem, MANIFEST, mcqItem, storyMcq } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The console's content manager (TP1 L6: P17, P26, P29a-lite), through the API: the list and its counts over what
 * uploads keep, an item's page, and the editor's check and save, a one-item upload through every gate. The runner is
 * the fixtures' fake. As `parikshaa_app`, so row-level security is live.
 */

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let identity: IdentityStore;
let owner: string;
let viewer: string;

type Method = "GET" | "POST" | "PUT";
const call = (method: Method, token: string | null, url: string, payload?: object) =>
  app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await call(method, owner, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.json();
}
/** Upload a bundle as the owner and wait for the runner's gates. */
async function upload(items: readonly unknown[], manifest: Record<string, unknown> = MANIFEST) {
  const res = await ok("POST", "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, manifest)).toString("base64") });
  await uploads.idle("org-a" as never);
  return res.id as string;
}
const idle = () => uploads.idle("org-a" as never);
/** A save's item as it answers: waiting for the runner, or on it already (the worker starts at once). */
const WAITS = /^(pending|checking)$/;
const uploadCount = async () => (await ok("GET", "/practice-admin/content/uploads")).uploads.length as number;

beforeEach(async () => {
  db = await freshDatabase();
  const fake = fakeRunner();
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fake.run } }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await addStaff(identity, org, "viewer@parikshaa.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  viewer = await signIn(app, "viewer@parikshaa.test");
  expect((await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true })).statusCode).toBe(200);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the list and its counts", () => {
  it("pages what uploads keep, newest first, filtered by type, state, a missing Hinglish and a few letters", async () => {
    const first = await upload([storyMcq(0), storyMcq(1), storyMcq(2), lessonItem()]);
    await ok("POST", "/practice-admin/content/publish", { upload: first, items: [{ namespace: "problem", slug: "apt-story-0" }] }, 200);
    await upload([bilingualMcq({ slug: "apt-two-piles-hg", title: "Two piles, in both languages" })], BILINGUAL_MANIFEST);

    const all = await ok("GET", "/practice-admin/content/items?limit=2");
    expect(all.items).toHaveLength(2);
    expect(all.items[0]).toMatchObject({ namespace: "problem", slug: "apt-two-piles-hg", type: "mcq", state: "draft", languages: ["en", "hi-Latn"], version: 1, publishedVersion: null });
    const rest = await ok("GET", `/practice-admin/content/items?limit=50&after=${encodeURIComponent(all.next)}`);
    expect(rest.next).toBeNull();
    expect([...all.items, ...rest.items].map((i: { slug: string }) => i.slug).sort()).toEqual(["apt-story-0", "apt-story-1", "apt-story-2", "apt-two-piles-hg", "os-what-a-process-is"]);

    const slugs = async (query: string) => (await ok("GET", `/practice-admin/content/items?${query}`)).items.map((i: { slug: string }) => i.slug).sort();
    expect(await slugs("type=lesson")).toEqual(["os-what-a-process-is"]);
    expect(await slugs("state=published")).toEqual(["apt-story-0"]);
    expect(await slugs("lang=missing-hi-Latn&type=mcq")).toEqual(["apt-story-0", "apt-story-1", "apt-story-2"]);
    expect(await slugs("q=STORY-1")).toEqual(["apt-story-1"]);
    expect((await call("GET", owner, "/practice-admin/content/items?after=nonsense")).statusCode).toBe(400);

    expect(await ok("GET", "/practice-admin/content/items/summary")).toEqual({
      counts: [
        { type: "lesson", state: "draft", n: 1 },
        { type: "mcq", state: "draft", n: 3 },
        { type: "mcq", state: "published", n: 1 },
      ],
      missingHinglish: 4,
    });
    expect((await call("GET", viewer, "/practice-admin/content/items")).statusCode).toBe(403);
    expect((await call("GET", null, "/practice-admin/content/items/summary")).statusCode).toBe(401);
  });
});

describe("an item's page", () => {
  it("gives the latest version whole, where it is placed, and the upload to publish it from", async () => {
    const id = await upload([lessonItem()]);
    const page = await ok("GET", "/practice-admin/content/items/lesson/os-what-a-process-is");
    expect(page).toMatchObject({
      slug: "os-what-a-process-is",
      type: "lesson",
      state: "draft",
      uploadId: id,
      item: { title: "What a process is" },
      places: [{ track: "os-basics", module: "Processes", position: 0 }],
      problems: [],
      report: { uploadId: id, status: "passed", version: 1 },
    });
    expect((await call("GET", owner, "/practice-admin/content/items/lesson/no-such-lesson")).statusCode).toBe(404);
    expect((await call("GET", viewer, "/practice-admin/content/items/lesson/os-what-a-process-is")).statusCode).toBe(403);
  });
});

describe("the editor", () => {
  it("saves a draft through the gates, publishes it from its upload, and raises the version past a live one", async () => {
    await upload([mcqItem()]);
    const read = await ok("GET", "/practice-admin/content/items/problem/apt-quant-two-numbers");
    const url = "/practice-admin/content/items/problem/apt-quant-two-numbers/draft";

    // Never published: the draft is replaced at its version.
    const edited = { ...read.item, title: "Two piles of ripe mangoes" };
    const saved = await ok("PUT", url, { item: edited, expect: { version: read.version, hash: read.hash } });
    expect(saved).toMatchObject({ namespace: "problem", slug: "apt-quant-two-numbers", version: 1, status: expect.stringMatching(WAITS), problems: [] });
    expect(saved.hash).not.toBe(read.hash);
    await idle();
    const report = await ok("GET", `/practice-admin/content/uploads/${saved.uploadId}`);
    expect(report).toMatchObject({ bundleId: "editor-problem-apt-quant-two-numbers", state: "done", counts: { passed: 1 }, createdBy: { name: "Asha Rao" } });
    expect(report.manifest).toMatchObject({ author: { name: "Asha Rao" }, licence: MANIFEST.licence, originality: MANIFEST.originality });
    const draft = await ok("GET", "/practice-admin/content/items/problem/apt-quant-two-numbers");
    expect(draft).toMatchObject({ title: "Two piles of ripe mangoes", version: 1, hash: saved.hash, uploadId: saved.uploadId, state: "draft" });

    // A reviewer publishes it from its upload.
    const published = await ok("POST", "/practice-admin/content/publish", { upload: draft.uploadId, items: [{ namespace: "problem", slug: "apt-quant-two-numbers" }] }, 200);
    expect(published).toEqual({ published: [{ namespace: "problem", slug: "apt-quant-two-numbers", version: 1 }], refused: [] });
    const live = await ok("GET", "/practice-admin/content/items/problem/apt-quant-two-numbers");
    expect(live).toMatchObject({ state: "published", publishedVersion: 1, publishedBy: "Asha Rao" });

    // Live now: the next save is version 2, and version 1 stays live until it is published.
    const next = await ok("PUT", url, { item: { ...live.item, title: "Two piles of mangoes, again" }, expect: { version: 1, hash: live.hash } });
    expect(next).toMatchObject({ version: 2, status: expect.stringMatching(WAITS) });
    await idle();
    expect(await ok("GET", "/practice-admin/content/items/problem/apt-quant-two-numbers")).toMatchObject({ state: "changed", version: 2, publishedVersion: 1 });
  });

  it("refuses a stale save, another address or type, and skips an unchanged one", async () => {
    await upload([mcqItem()]);
    const read = await ok("GET", "/practice-admin/content/items/problem/apt-quant-two-numbers");
    const url = "/practice-admin/content/items/problem/apt-quant-two-numbers/draft";
    const expect1 = { version: read.version, hash: read.hash };
    const before = await uploadCount();

    const stale = await call("PUT", owner, url, { item: { ...read.item, title: "Changed" }, expect: { version: 1, hash: "0".repeat(64) } });
    expect(stale.statusCode).toBe(409);
    expect(stale.json()).toMatchObject({ error: "stale" });
    expect((await call("PUT", owner, url, { item: { ...read.item, slug: "apt-other" }, expect: expect1 })).json()).toMatchObject({ error: "slug_fixed" });
    const retyped = await call("PUT", owner, url, { item: { ...read.item, schema: "parikshaa.content/dsa-problem@1" }, expect: expect1 });
    expect(retyped.statusCode).toBe(422);
    expect(retyped.json()).toMatchObject({ error: "type_fixed" });
    expect((await call("PUT", owner, url, { item: { title: "no schema" }, expect: expect1 })).json()).toMatchObject({ error: "invalid" });

    expect(await ok("PUT", url, { item: read.item, expect: expect1 })).toMatchObject({ status: "unchanged", version: 1, hash: read.hash, uploadId: read.uploadId });
    expect(await uploadCount()).toBe(before);

    // A save still on the runner: a second one waits for it.
    const first = await ok("PUT", url, { item: { ...read.item, title: "Two piles, first edit" }, expect: expect1 });
    expect(first.status).toMatch(WAITS);
    const second = await call("PUT", owner, url, { item: { ...read.item, title: "Two piles, second edit" }, expect: expect1 });
    expect(second.statusCode).toBe(409);
    expect(second.json()).toMatchObject({ error: "stale" });
    await idle();

    // People only, with content:edit.
    expect((await call("PUT", viewer, url, { item: read.item, expect: expect1 })).statusCode).toBe(403);
  });

  it("saves a Hinglish-only edit, with its language rules", async () => {
    await upload([bilingualMcq()], BILINGUAL_MANIFEST);
    const slug = (bilingualMcq() as { slug: string }).slug;
    const read = await ok("GET", `/practice-admin/content/items/problem/${slug}`);
    expect(read.languages).toEqual(["en", "hi-Latn"]);
    const hi = read.item.translations["hi-Latn"] as { title: string };
    const saved = await ok("PUT", `/practice-admin/content/items/problem/${slug}/draft`, {
      item: withHinglish(read.item, { title: `${hi.title}, naya` }),
      expect: { version: read.version, hash: read.hash },
    });
    expect(saved.status).toMatch(WAITS);
    await idle();
    const after = await ok("GET", `/practice-admin/content/items/problem/${slug}`);
    expect(after.item.translations["hi-Latn"].title).toBe(`${hi.title}, naya`);
    expect(after.languages).toEqual(["en", "hi-Latn"]);

    // The manifest it came from asks for both languages: an edit that drops the Hinglish fails, and nothing changes.
    const { translations: _, ...english } = after.item;
    const dropped = await ok("PUT", `/practice-admin/content/items/problem/${slug}/draft`, { item: english, expect: { version: after.version, hash: after.hash } });
    expect(dropped.status).toBe("failed");
    expect(dropped.problems).toEqual(expect.arrayContaining([expect.objectContaining({ gate: "language" })]));
    expect(await ok("GET", `/practice-admin/content/items/problem/${slug}`)).toMatchObject({ hash: after.hash, report: { status: "failed", uploadId: dropped.uploadId } });
  });

  it("makes a new item, and refuses a second one at the same address", async () => {
    const item = storyMcq(3);
    const made = await ok("POST", "/practice-admin/content/items", { item });
    expect(made).toMatchObject({ namespace: "problem", slug: "apt-story-3", version: 1, status: expect.stringMatching(WAITS) });
    await idle();
    expect(await ok("GET", "/practice-admin/content/items/problem/apt-story-3")).toMatchObject({ state: "draft", uploadId: made.uploadId });
    const again = await call("POST", owner, "/practice-admin/content/items", { item });
    expect(again.statusCode).toBe(409);
    expect(again.json()).toMatchObject({ error: "slug_taken" });
  });

  it("checks an item without keeping anything, naming each problem's field", async () => {
    const before = await uploadCount();
    const good = await ok("POST", "/practice-admin/content/check", { item: storyMcq(4) }, 200);
    expect(good).toMatchObject({ ok: true, problems: [] });
    const { stem: _, ...noStem } = storyMcq(4);
    const bad = await ok("POST", "/practice-admin/content/check", { item: { ...noStem, tags: { topics: [] } } }, 200);
    expect(bad.ok).toBe(false);
    expect(bad.problems).toEqual(expect.arrayContaining([expect.objectContaining({ gate: "schema", path: "tags.topics" })]));
    expect((await call("POST", owner, "/practice-admin/content/check", { item: [] })).json()).toMatchObject({ error: "invalid" });
    expect(await uploadCount()).toBe(before);
    expect((await call("POST", viewer, "/practice-admin/content/check", { item: storyMcq(4) })).statusCode).toBe(403);
  });

  it("counts each save as a console upload, held to the hourly cap", async () => {
    await upload([mcqItem()]);
    const read = await ok("GET", "/practice-admin/content/items/problem/apt-quant-two-numbers");
    await db.exec(`RESET ROLE`);
    for (let i = 0; i < INTAKE_LIMITS.uploadsPerHour; i++) {
      await db.query(`INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name, source) VALUES ('org-a', $1, 'filler', 1, 'Filler', 'f.json', 1, 'x', 'X', 'console')`, [`filler-${i}`]);
    }
    await db.exec(`SET ROLE parikshaa_app`);
    const busy = await call("PUT", owner, "/practice-admin/content/items/problem/apt-quant-two-numbers/draft", { item: { ...read.item, title: "Two piles, busy" }, expect: { version: read.version, hash: read.hash } });
    expect(busy.statusCode).toBe(429);
  });
});

describe("locate", () => {
  it("finds the field a gate's message starts with", () => {
    expect(locate({ gate: "schema", message: "tags.topics: must have at least 1 item" }).path).toBe("tags.topics");
    expect(locate({ gate: "schema", message: "translations.hi-Latn.options[2]: must be string" }).path).toBe("translations.hi-Latn.options[2]");
    expect(locate({ gate: "schema", message: '(item): missing "stem"' }).path).toBeNull();
    expect(locate({ gate: "version", message: "Version 1 is older than the version 2 kept already." }).path).toBeNull();
  });
});
