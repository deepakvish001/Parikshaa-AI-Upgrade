import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { KEPT_MS, StampedCache } from "./published-content.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * What every learner's page reads alike is kept in the process (published-content.ts): it must show each publish at
 * once, whichever process made it, and never one site's content on another's, a draft to a learner, or one learner's
 * standing to another.
 */

const PASSWORD = "a long enough password";
let clock = Date.parse("2026-10-05T04:00:00Z");

let db: PGlite;
/** Two API processes over one database. */
let one: FastifyInstance;
let two: FastifyInstance;
let nit: string;
let vit: string;
/** Statements run, to tell a read of the database from a kept copy. */
let statements: string[];

type Method = "GET" | "POST" | "PUT" | "PATCH";
async function ok(app: FastifyInstance, method: Method, token: string | null, url: string, payload?: object, status = method === "POST" ? 201 : 200) {
  const res = await app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(status);
  return res.json();
}
const mcq = (stem: string) => ({ kind: "mcq", stem, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 });
const problem = async (token: string, title: string, published = true) => {
  const q = await ok(one, "POST", token, "/bank", { question: mcq(`${title} asks what`), difficulty: "easy" });
  return (await ok(one, "POST", token, "/practice-admin/problems", { bankQuestionId: q.id, title, published })) as { id: string; slug: string };
};
const lesson = async (token: string, title: string, published = true) =>
  (await ok(one, "POST", token, "/practice-admin/lessons", { title, body: `The body of ${title}.`, estMinutes: 9, published })) as { id: string; slug: string };
const track = (token: string, title: string, items: object[], published = true) => ok(one, "POST", token, "/practice-admin/tracks", { title, description: "", published, modules: [{ title: "Module", items }] });

const titles = async (app: FastifyInstance, site: string, slug: string, token: string | null = null, extra = "") =>
  ((await ok(app, "GET", token, `/practice/${site}/tracks/${slug}${extra}`)) as { modules: { items: { title: string; status: string | null }[] }[] }).modules.flatMap((m) => m.items.map((i) => i.title));
const listed = async (app: FastifyInstance, site: string, token: string | null = null) => ((await ok(app, "GET", token, `/practice/${site}/problems`)) as { problems: { title: string; status: string | null }[] }).problems;

/** The executor, noting what each statement was. */
function noting(sql: SqlExecutor): SqlExecutor {
  const wrap = (tx: SqlExecutor): SqlExecutor => ({
    query: (text, params) => {
      statements.push(text);
      return tx.query(text, params);
    },
    exec: (text) => tx.exec(text),
    transaction: (fn, settings) => tx.transaction((inner) => fn(wrap(inner)), settings),
  });
  return wrap(sql);
}

beforeEach(async () => {
  clock = Date.parse("2026-10-05T04:00:00Z");
  statements = [];
  db = await freshDatabase();
  const options = { client: {} as unknown as Anthropic, now: () => clock };
  const first = await wire(noting(pgliteExecutor(db)), options);
  one = first.app;
  two = (await wire(pgliteExecutor(db), options)).app;
  await addStaff(first.identity, await addOrganisation(first.identity, "org-a", "NIT Trichy"), "owner@nit.test", "owner", "Ravi Kumar");
  await addStaff(first.identity, await addOrganisation(first.identity, "org-b", "VIT Vellore"), "owner@vit.test", "owner", "Meena Iyer");
  await db.exec(`SET ROLE parikshaa_app`);
  nit = await signIn(one, "owner@nit.test");
  await enrolTotp(one, nit, clock);
  vit = await signIn(one, "owner@vit.test");
  await enrolTotp(one, vit, clock);
  await ok(one, "PUT", nit, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
  await ok(one, "PUT", vit, "/practice-admin/site", { slug: "vit-practice", title: "VIT Practice", welcome: "", open: true });
});

afterEach(async () => {
  await one.close();
  await two.close();
  await db.close();
});

describe("a site's published content, kept in the process", () => {
  it("shows a publish, a rename and a take-down at once, in the process that made it and in another", async () => {
    const sum = await problem(nit, "Two sum");
    const arrays = await lesson(nit, "Arrays");
    const made = await track(nit, "DSA", [{ lessonId: arrays.id }, { problemId: sum.id }]);
    for (const app of [one, two]) {
      expect(await titles(app, "nit-practice", "dsa")).toEqual(["Arrays", "Two sum"]);
      expect((await listed(app, "nit-practice")).map((p) => p.title)).toEqual(["Two sum"]);
    }
    await ok(one, "PATCH", nit, `/practice-admin/problems/${sum.id}`, { title: "Two sum, again" });
    for (const app of [one, two]) {
      expect(await titles(app, "nit-practice", "dsa")).toEqual(["Arrays", "Two sum, again"]);
      expect((await listed(app, "nit-practice")).map((p) => p.title)).toEqual(["Two sum, again"]);
    }
    // Written by another process altogether, as the import does: the rows, not this server.
    await db.exec(`RESET ROLE; UPDATE prep_lessons SET title = 'Arrays, imported', updated_at = now() WHERE slug = '${arrays.slug}'; SET ROLE parikshaa_app`);
    for (const app of [one, two]) expect(await titles(app, "nit-practice", "dsa")).toEqual(["Arrays, imported", "Two sum, again"]);
    await ok(one, "PATCH", nit, `/practice-admin/problems/${sum.id}`, { published: false });
    for (const app of [one, two]) {
      expect(await titles(app, "nit-practice", "dsa")).toEqual(["Arrays, imported"]);
      expect(await listed(app, "nit-practice")).toEqual([]);
    }
    await ok(one, "PUT", nit, `/practice-admin/tracks/${made.id}`, { title: "DSA", slug: "dsa", description: "", published: false, modules: [{ title: "Module", items: [{ lessonId: arrays.id }] }] });
    for (const app of [one, two]) {
      expect((await app.inject({ url: "/practice/nit-practice/tracks/dsa" })).statusCode).toBe(404);
      expect(await ok(app, "GET", null, "/practice/nit-practice/tracks")).toEqual({ tracks: [] });
    }
  });

  it("counts a lesson's quiz as it is now, though a quiz has no date of its own", async () => {
    const quiz = [await problem(nit, "Quiz one"), await problem(nit, "Quiz two")];
    const arrays = await lesson(nit, "Arrays");
    await track(nit, "DSA", [{ lessonId: arrays.id }]);
    const count = async (app: FastifyInstance) => (await ok(app, "GET", null, "/practice/nit-practice/tracks/dsa")).modules[0].items[0].quiz as number;
    expect([await count(one), await count(two)]).toEqual([0, 0]);
    await ok(one, "PUT", nit, `/practice-admin/lessons/${arrays.id}/quiz`, { problemIds: quiz.map((q) => q.id) });
    expect([await count(one), await count(two)]).toEqual([2, 2]);
    await ok(one, "PATCH", nit, `/practice-admin/problems/${quiz[0]!.id}`, { published: false });
    expect([await count(one), await count(two)]).toEqual([1, 1]);
  });

  it("never shows one organisation's on another's site, nor a draft to a learner, whoever asked first", async () => {
    const draft = await problem(nit, "Drafted", false);
    const own = await problem(nit, "Two sum");
    await track(nit, "DSA", [{ problemId: draft.id }, { problemId: own.id }]);
    await track(nit, "Draft track", [{ problemId: own.id }], false);
    const theirs = await problem(vit, "VIT only");
    await track(vit, "DSA", [{ problemId: theirs.id }]);
    const asha = (await ok(one, "POST", null, "/practice/nit-practice/signup", { name: "Asha", email: "asha@example.com", password: PASSWORD })).token as string;
    // Staff first, then a learner, then a visitor: the same copy never serves staff, nor holds what only they see.
    const staffSees = ((await ok(one, "GET", nit, "/practice-admin/problems")) as { problems: { title: string }[] }).problems.map((p) => p.title).sort();
    expect(staffSees).toEqual(["Drafted", "Two sum"]);
    expect(((await ok(one, "GET", nit, "/practice-admin/tracks")) as { tracks: { title: string }[] }).tracks.map((t) => t.title).sort()).toEqual(["DSA", "Draft track"]);
    for (const token of [asha, null]) {
      expect(await titles(one, "nit-practice", "dsa", token)).toEqual(["Two sum"]);
      expect((await listed(one, "nit-practice", token)).map((p) => p.title)).toEqual(["Two sum"]);
      expect(((await ok(one, "GET", token, "/practice/nit-practice/tracks")) as { tracks: { title: string }[] }).tracks.map((t) => t.title)).toEqual(["DSA"]);
    }
    expect(await titles(one, "vit-practice", "dsa")).toEqual(["VIT only"]);
    expect((await listed(one, "vit-practice")).map((p) => p.title)).toEqual(["VIT only"]);
    // And staff still see their drafts after learners filled the copy.
    expect(((await ok(one, "GET", nit, "/practice-admin/problems")) as { problems: unknown[] }).problems).toHaveLength(2);
  });

  it("gives each learner their own standing, as it is this moment", async () => {
    const sum = await problem(nit, "Two sum");
    const arrays = await lesson(nit, "Arrays");
    await track(nit, "DSA", [{ lessonId: arrays.id }, { problemId: sum.id }]);
    const join = async (name: string) => (await ok(one, "POST", null, "/practice/nit-practice/signup", { name, email: `${name}@example.com`, password: PASSWORD })).token as string;
    const [asha, bala] = [await join("asha"), await join("bala")];
    const standing = async (token: string | null) => [
      ...(await ok(one, "GET", token, "/practice/nit-practice/tracks/dsa")).modules[0].items.map((i: { status: string | null }) => i.status),
      (await listed(one, "nit-practice", token))[0]!.status,
    ];
    expect(await standing(asha)).toEqual([null, null, null]);
    await ok(one, "POST", asha, `/practice/nit-practice/problems/${sum.slug}/submit`, { answer: "1" }, 200);
    await ok(one, "POST", asha, `/practice/nit-practice/lessons/${arrays.slug}/done`, {}, 200);
    expect(await standing(asha)).toEqual(["done", "done", "solved"]);
    expect(await standing(bala)).toEqual([null, null, null]);
    expect(await standing(null)).toEqual([null, null, null]);
  });

  it("reads the problems and lessons once while nothing changed, and no lesson's body for a track", async () => {
    const sum = await problem(nit, "Two sum");
    const arrays = await lesson(nit, "Arrays");
    await track(nit, "DSA", [{ lessonId: arrays.id }, { problemId: sum.id }]);
    await titles(one, "nit-practice", "dsa");
    await listed(one, "nit-practice");
    statements = [];
    await titles(one, "nit-practice", "dsa", null, "?textLang=hi-Latn");
    await listed(one, "nit-practice");
    await ok(one, "GET", null, "/practice/nit-practice/catalog");
    const content = statements.filter((s) => /FROM (practice_problems|prep_lessons|prep_items)\b/.test(s) && !/updated_at\)::numeric/.test(s));
    expect(content).toEqual([]);
    expect(statements.filter((s) => /\bbody\b/.test(s) && /prep_lessons/.test(s))).toEqual([]);
  });
});

describe("a large list asked for again (ETag)", () => {
  it("answers 304 while it is the same, the new one once it is not, and never a visitor's for a learner's", async () => {
    const sum = await problem(nit, "Two sum");
    await track(nit, "DSA", [{ problemId: sum.id }]);
    const asha = (await ok(one, "POST", null, "/practice/nit-practice/signup", { name: "Asha", email: "asha@example.com", password: PASSWORD })).token as string;
    for (const path of ["problems", "tracks", "tracks/dsa", "catalog", "catalog/hubs/learn"]) {
      const get = (token: string | null, tag?: string) => one.inject({ url: `/practice/nit-practice/${path}`, headers: { ...(token === null ? {} : bearer(token)), ...(tag === undefined ? {} : { "if-none-match": tag }) } });
      const first = await get(null);
      expect(first.statusCode, path).toBe(200);
      expect(first.headers["content-type"]).toMatch(/^application\/json/);
      expect(first.headers["cache-control"]).toBe("private, no-cache");
      expect(String(first.headers["vary"])).toMatch(/authorization/i);
      const tag = String(first.headers["etag"]);
      const again = await get(null, tag);
      expect([again.statusCode, again.payload], path).toEqual([304, ""]);
      expect((await get(null, 'W/"something-else"')).statusCode).toBe(200);
      expect((await get(asha)).headers["cache-control"]).toBe("private, no-cache");
    }
    const tagOf = async (token: string) => String((await one.inject({ url: "/practice/nit-practice/problems", headers: bearer(token) })).headers["etag"]);
    const before = await tagOf(asha);
    await ok(one, "POST", asha, `/practice/nit-practice/problems/${sum.slug}/submit`, { answer: "1" }, 200);
    const after = await one.inject({ url: "/practice/nit-practice/problems", headers: { ...bearer(asha), "if-none-match": before } });
    expect(after.statusCode).toBe(200);
    expect(after.json().problems[0].status).toBe("solved");
  });
});

describe("StampedCache", () => {
  const A = orgId("org-a");

  it("reads again once a copy is old, whatever the stamp says, and lets the site used longest ago go", async () => {
    let now = 0;
    const reads: string[] = [];
    const cache = new StampedCache({ stamp: async () => "same", read: async (org) => (reads.push(org), org), now: () => now });
    await cache.of(A);
    now = KEPT_MS - 1;
    await cache.of(A);
    expect(reads).toEqual([A]);
    now = KEPT_MS;
    await cache.of(A);
    expect(reads).toEqual([A, A]);
    // 64 sites are kept: A, used all along, stays; the first of the others goes.
    for (let i = 0; i < 64; i++) {
      await cache.of(orgId(`org-${i}`));
      await cache.of(A);
    }
    reads.length = 0;
    await cache.of(A);
    await cache.of(orgId("org-63"));
    await cache.of(orgId("org-0"));
    expect(reads).toEqual(["org-0"]);
  });

  it("does not keep what was read under a stamp that a write has moved since", async () => {
    let row = 1;
    let during: (() => void) | null = null;
    const cache = new StampedCache({
      stamp: async () => `at-${row}`,
      read: async () => {
        const value = row;
        during?.();
        return value;
      },
    });
    during = () => ((row = 2), (during = null));
    // Written while it was being read: this answer may be the old one, the next may not.
    expect(await cache.of(A)).toBe(1);
    expect(await cache.of(A)).toBe(2);
  });
});
