import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { ContentTakedownStore, pgliteExecutor, practiceStaff, PracticeStore, seesTakenDown, type IdentityStore } from "@parikshaa/store";
import { ContentTakedowns } from "./content-takedowns.js";
import type { ContentUploads } from "./content-uploads.js";
import { bundleJson, dsaItem, fakeRunner, lessonItem, MANIFEST, mcqItem } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Takedowns through the API (content-takedowns.ts; migration 0168): who may, what a learner finds after it, and what brings it back. */
let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let identity: IdentityStore;
let owner: string;
let org: OrgId;
const AT = "/practice-admin/content/takedowns";
const DSA = "list-total";
const MCQ = "apt-quant-two-numbers";
const LESSON = "os-what-a-process-is";

const call = (method: "GET" | "POST" | "PUT" | "PATCH", token: string | null, url: string, payload?: object) =>
  app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
const status = async (url: string, token: string | null = null) => (await call("GET", token, url)).statusCode;
const page = (slug: string) => status(`/practice/learn/problems/${slug}`);
const down = (body: object, token = owner) => call("POST", token, AT, { reason: "copyright", ...body });
const idOf = async (slug: string) => (await new PracticeStore(seesTakenDown(pgliteExecutor(db))).problemBySlug(practiceStaff(org), slug))!.id;
async function publish(items: readonly unknown[]) {
  const sent = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, MANIFEST)).toString("base64") });
  await uploads.idle(org);
  const done = await call("POST", owner, "/practice-admin/content/publish", { upload: sent.json().id });
  expect(done.json().refused, done.payload).toEqual([]);
}

beforeEach(async () => {
  db = await freshDatabase();
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner().run } }));
  org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await addStaff(identity, org, "editor@parikshaa.test", "content_editor");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  await call("PUT", owner, "/practice-admin/site", { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true });
  await publish([dsaItem(), mcqItem(), lessonItem()]);
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a takedown", () => {
  it("takes a problem from its page and the list at once, says who and why, and puts it back as it was", async () => {
    const listed = async () => (await call("GET", null, "/practice/learn/problems")).json().problems.map((p: { slug: string }) => p.slug);
    expect(await listed()).toContain(DSA);
    const done = await down({ kind: "problem", slug: DSA, note: "Same words as the book", reference: "mail of 31 Dec" });
    expect(done.statusCode, done.payload).toBe(201);
    expect(done.json()).toMatchObject({ picturesPurged: true, takedown: { slug: DSA, title: "Total of a list", reason: "copyright", reference: "mail of 31 Dec", takenDownBy: "Asha Rao", putBackAt: null } });
    expect(await page(DSA)).toBe(404);
    expect(await listed()).not.toContain(DSA);
    expect(await page(MCQ)).toBe(200);
    expect((await down({ kind: "problem", slug: DSA })).json()).toMatchObject({ error: "taken_down" });

    const back = await call("POST", owner, `${AT}/${done.json().takedown.id}/put-back`, { note: "Ours after all" });
    expect(back.json()).toMatchObject({ putBackBy: "Asha Rao", putBackNote: "Ours after all" });
    expect(await page(DSA)).toBe(200);
    expect(await listed()).toContain(DSA);
    expect((await call("POST", owner, `${AT}/${done.json().takedown.id}/put-back`, {})).statusCode).toBe(404);
    expect((await call("GET", owner, AT)).json().takedowns).toEqual([]);
    expect((await call("GET", owner, `${AT}?down=0`)).json().takedowns).toHaveLength(1);
    // Down again, a second time: its own row.
    expect((await down({ kind: "problem", slug: DSA })).statusCode).toBe(201);
    const log = (await call("GET", owner, "/audit")).json().entries.filter((e: { action: string }) => e.action.startsWith("content."));
    expect(log.map((e: { action: string }) => e.action)).toEqual(expect.arrayContaining(["content.taken_down", "content.put_back"]));
    expect(JSON.stringify(log)).not.toContain("Same words as the book");
  });

  it("stays down when a new version of it is published, and comes back with that version", async () => {
    const { takedown } = (await down({ kind: "problem", slug: DSA, reason: "wrong" })).json();
    await publish([dsaItem({ version: 2, title: "Total of a list, put right" })]);
    expect(await page(DSA)).toBe(404);
    await call("POST", owner, `${AT}/${takedown.id}/put-back`, {});
    expect((await call("GET", null, `/practice/learn/problems/${DSA}`)).json().title).toBe("Total of a list, put right");
  });

  it("puts a draft back as a draft", async () => {
    await call("PATCH", owner, `/practice-admin/problems/${await idOf(DSA)}`, { published: false });
    const { takedown } = (await down({ kind: "problem", slug: DSA })).json();
    expect((await call("GET", owner, `${AT}/look?kind=problem&slug=${DSA}`)).json()).toMatchObject({ published: false, takenDownAt: takedown.takenDownAt });
    await call("POST", owner, `${AT}/${takedown.id}/put-back`, {});
    expect(await page(DSA)).toBe(404);
  });

  it("takes a lesson with its quiz and hands-on problems; one taken down by itself stays down when the lesson is back", async () => {
    expect((await call("GET", owner, `${AT}/look?kind=lesson&slug=${LESSON}`)).json()).toMatchObject({ problems: 4, takenDownAt: null });
    await down({ kind: "problem", slug: `${LESSON}-q1` });
    const { takedown } = (await down({ kind: "lesson", slug: LESSON })).json();
    expect(await status(`/practice/learn/lessons/${LESSON}`)).toBe(404);
    expect(await page(`${LESSON}-add-two`)).toBe(404);
    expect((await call("GET", null, "/practice/learn/tracks/os-basics")).json().modules[0].items).toEqual([]);
    await call("POST", owner, `${AT}/${takedown.id}/put-back`, {});
    expect(await status(`/practice/learn/lessons/${LESSON}`)).toBe(200);
    expect(await page(`${LESSON}-add-two`)).toBe(200);
    expect(await page(`${LESSON}-q1`)).toBe(404);
  });

  it("waits for a running contest unless told not to, and then is gone from the contest too", async () => {
    const at = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();
    const contest = await call("POST", owner, "/practice-admin/contests", { title: "Sunday contest", slug: "sunday", description: "", startsAt: at(-1), endsAt: at(1), problemIds: [await idOf(DSA)] });
    expect(contest.statusCode, contest.payload).toBe(201);
    const inContest = `/practice/learn/problems/${DSA}?contest=sunday`;
    expect(await status(inContest)).toBe(200);
    expect((await call("GET", owner, `${AT}/look?kind=problem&slug=${DSA}`)).json().uses.contests).toEqual([{ title: "Sunday contest", running: true }]);
    const refused = await down({ kind: "problem", slug: DSA });
    expect([refused.statusCode, refused.json().error]).toEqual([409, "contest_running"]);
    expect(await status(inContest)).toBe(200);
    expect((await down({ kind: "problem", slug: DSA, evenRunning: true })).statusCode).toBe(201);
    expect(await status(inContest)).toBe(404);
    expect((await call("GET", null, "/practice/learn/contests/sunday")).json().problems).toEqual([]);
  });

  it("is a publisher's: not an editor's, a visitor's, or another organisation's; nothing at an address is 404", async () => {
    const editor = await signIn(app, "editor@parikshaa.test");
    expect((await down({ kind: "problem", slug: DSA }, editor)).statusCode).toBe(403);
    expect((await call("POST", null, AT, { kind: "problem", slug: DSA, reason: "wrong" })).statusCode).toBe(401);
    expect((await down({ kind: "problem", slug: "not-here" })).statusCode).toBe(404);
    expect((await down({ kind: "lab", slug: DSA })).statusCode).toBe(404);
    const other = await addOrganisation(identity, "org-b", "Other").catch(async () => {
      await db.exec("RESET ROLE");
      const made = await addOrganisation(identity, "org-b", "Other");
      await db.exec("SET ROLE parikshaa_app");
      return made;
    });
    const store = new ContentTakedownStore(pgliteExecutor(db));
    expect(await store.target(other, "problem", DSA)).toBeNull();
    const { takedown } = (await down({ kind: "problem", slug: DSA })).json();
    expect(await store.putBack(other, takedown.id, "x", "")).toBeNull();
    expect(await store.list(other, true)).toEqual([]);
  });

  it("empties the CDN's copies of its pictures, and says when it could not", async () => {
    const purged: string[][] = [];
    const takedowns = (ok: boolean) =>
      new ContentTakedowns({ store: new ContentTakedownStore(pgliteExecutor(db)), pictures: { of: async () => ["a".repeat(64)], purge: async (shas) => (purged.push([...shas]), ok) } });
    const audit = async () => undefined;
    const first = await takedowns(true).takeDown(org, "Asha", { kind: "problem", slug: DSA, reason: "copyright" }, audit);
    expect(first.picturesPurged).toBe(true);
    expect((await takedowns(false).takeDown(org, "Asha", { kind: "lesson", slug: LESSON, reason: "copyright" }, audit)).picturesPurged).toBe(false);
    expect(purged).toEqual([["a".repeat(64)], ["a".repeat(64)]]);
  });
});
