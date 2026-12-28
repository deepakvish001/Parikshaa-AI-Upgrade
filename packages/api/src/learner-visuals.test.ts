import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, questionId, type McqQuestion } from "@parikshaa/core";
import { pgliteExecutor, PracticeStore, PrepStore, VisualStore, type IdentityStore, type SqlExecutor, type VisualInput } from "@parikshaa/store";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The learner's dry runs (plan P22; F2 §3.6 with F2-A1 and F2-A5; lane 2C of STAGING-FINISH), through the HTTP API
 * as `parikshaa_app`, so row-level security is live: a problem's visuals are listed and served only while its
 * editorial is open to the learner (solved, or 3 failed tries; never while a contest it was opened from runs), a
 * lesson's only while the learner may read the lesson (Plus); a doc carries its hash as its ETag and is kept privately;
 * a visual staff took down is never served; one address gets 120 docs a minute. And the page's search fields (`seo`).
 */

const ORG = orgId("org-a");
const L = "/practice/learn";
const PASSWORD = "a long enough password";

const fifo: McqQuestion = { id: questionId("q-fifo"), kind: "mcq", stem: "Which one is first in, first out?", maxScore: 1, rubric: [], options: ["Stack", "Queue"], correctIndex: 1 };
const EDITORIAL = "A queue keeps its order.\n\n[[visual:walk]]\n\nSo the answer is the queue.";

/** A visual as publishing writes it (visual-store.ts): its doc is whatever the gate built. */
const visual = (key: string, lockedWith: "editorial" | "lesson", label = key): VisualInput => {
  const doc = { schema: "parikshaa.visual/frames@1", label, frames: [{ step: "start", caption: { en: `${label} starts` } }] };
  return {
    key,
    kind: "dry-run",
    source: lockedWith === "lesson" ? "authored" : "trace",
    lockedWith,
    alt: { en: `The dry run of ${label}.`, "hi-Latn": `${label} ka dry run.` },
    size: { w: 640, h: 360 },
    doc,
    hash: (key.length.toString(16) + label.length.toString(16)).padEnd(64, "a").slice(0, 64),
    bytes: JSON.stringify(doc).length,
    frames: 1,
  };
};

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let owner: string;
let visuals: VisualStore;
const ids: Record<string, string> = {};

const get = (url: string, token: string | null = null, headers: Record<string, string> = {}) =>
  app.inject({ method: "GET", url, headers: { ...(token === null ? {} : bearer(token)), ...headers } });
async function json(url: string, token: string | null = null) {
  const res = await get(url, token);
  expect(res.statusCode, res.payload).toBe(200);
  return res.json();
}
async function signUp(email: string) {
  const res = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: email.split("@")[0], email, password: PASSWORD } });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json().token as string;
}
async function answer(token: string, slug: string, option: string, contest?: string) {
  const res = await app.inject({ method: "POST", url: `${L}/problems/${slug}/submit`, headers: bearer(token), payload: { answer: option, ...(contest === undefined ? {} : { contest }) } });
  expect(res.statusCode, res.payload).toBe(200);
}
async function contest(title: string, startsInMinutes: number, minutes: number, problemIds: string[]) {
  const res = await app.inject({
    method: "POST",
    url: "/practice-admin/contests",
    headers: bearer(owner),
    payload: {
      title,
      description: "One problem.",
      startsAt: new Date(Date.now() + startsInMinutes * 60_000).toISOString(),
      endsAt: new Date(Date.now() + (startsInMinutes + minutes) * 60_000).toISOString(),
      problemIds,
    },
  });
  expect(res.statusCode, res.payload).toBe(201);
  return res.json().slug as string;
}

beforeEach(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  let identity: IdentityStore;
  ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic }));
  const org = await addOrganisation(identity, "org-a", "Parikshaa");
  await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@parikshaa.test");
  await enrolTotp(app, owner);
  const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
  expect(site.statusCode, site.payload).toBe(200);

  const practice = new PracticeStore(sql);
  const prep = new PrepStore(sql);
  visuals = new VisualStore(sql);
  const problem = async (slug: string, position: number, published = true, editorial = EDITORIAL) =>
    (await practice.addProblem(ORG, { slug, title: slug, question: fifo, difficulty: "easy", tags: ["queues"], editorial, hint: "", fromBank: null, position, published })).id;
  ids.queue = await problem("which-is-fifo", 1);
  ids.hidden = await problem("contest-only-fifo", 2, false);
  ids.plain = await problem("no-editorial", 3, true, "");
  const free = await prep.saveLesson(ORG, null, { slug: "queues", title: "Queues", body: "A queue.\n\n[[visual:line]]", videoUrl: "", estMinutes: 10, published: true });
  const paid = await prep.saveLesson(ORG, null, { slug: "heaps", title: "Heaps", body: "A heap.\n\n[[visual:sift]]", videoUrl: "", estMinutes: 20, published: true });
  ids.free = free!.id;
  ids.paid = paid!.id;
  await prep.saveTrack(ORG, null, {
    slug: "dsa",
    title: "DSA",
    description: "",
    position: 0,
    published: true,
    modules: [
      { title: "Basics", items: [{ lessonId: ids.free }, { problemId: ids.queue }] },
      { title: "Heaps", items: [{ lessonId: ids.paid }] },
    ],
  });
  const at = { slug: "which-is-fifo", version: 1 };
  await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.queue }, at, [visual("walk", "editorial"), visual("table-of-turns", "editorial")]);
  await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.hidden }, { slug: "contest-only-fifo", version: 1 }, [visual("walk", "editorial", "contest-only")]);
  await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.plain }, { slug: "no-editorial", version: 1 }, [visual("walk", "editorial")]);
  await visuals.replaceFor(sql, ORG, { kind: "lesson", id: ids.free }, { slug: "queues", version: 1 }, [visual("line", "lesson")]);
  await visuals.replaceFor(sql, ORG, { kind: "lesson", id: ids.paid }, { slug: "heaps", version: 1 }, [visual("sift", "lesson")]);
  // Plus on, one free module: the Heaps lesson needs Plus.
  const plus = await app.inject({ method: "PUT", url: "/practice-admin/plus", headers: bearer(owner), payload: { plusEnabled: true, freeModules: 1 } });
  expect(plus.statusCode, plus.payload).toBe(200);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const doc = (slug: string, key: string, token: string | null = null, query = "", headers: Record<string, string> = {}) => get(`${L}/problems/${slug}/visuals/${key}${query}`, token, headers);

/** A problem's scene: with the statement, not the editorial. */
const scene = (): VisualInput => {
  const v = visual("scene", "editorial", "the scene");
  return { ...v, kind: "scene", source: "authored", lockedWith: "statement", doc: { schema: "parikshaa.visual/scene@1", controls: [], marks: [], scenes: [] } };
};

describe("a problem's scene, with its statement", () => {
  const at = { slug: "which-is-fifo", version: 2 };

  it("is listed and served to everyone while the editorial is shut, and beside its dry runs once it opens", async () => {
    await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.queue! }, at, [scene(), visual("walk", "editorial")]);
    const asha = await signUp("asha@example.com");
    for (const token of [null, asha]) {
      const view = await json(`${L}/problems/which-is-fifo?textLang=hi-Latn`, token);
      expect(view).toMatchObject({ editorial: null, editorialLocked: true });
      expect(view.visuals).toEqual([{ key: "scene", kind: "scene", source: "authored", alt: scene().alt, size: { w: 640, h: 360 }, frames: 1, hash: scene().hash, takenDown: false }]);
      expect(view.visuals[0].alt["hi-Latn"]).toBe("the scene ka dry run.");
      const served = await doc("which-is-fifo", "scene", token);
      expect(served.statusCode, served.payload).toBe(200);
      expect(served.json()).toEqual({ key: "scene", kind: "scene", source: "authored", hash: scene().hash, doc: scene().doc });
      expect((await doc("which-is-fifo", "scene", token, "", { "if-none-match": `"${scene().hash}"` })).statusCode).toBe(304);
      // The editorial's stays shut, and so does a key it does not have.
      for (const key of ["walk", "nothing-here"]) expect((await doc("which-is-fifo", key, token)).statusCode, key).toBe(403);
    }
    await answer(asha, "which-is-fifo", "1");
    expect((await json(`${L}/problems/which-is-fifo`, asha)).visuals.map((v: { key: string }) => v.key)).toEqual(["scene", "walk"]);
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(200);
  });

  it("is there while a contest runs, and only through its contest for a problem that is not published", async () => {
    await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.hidden! }, { slug: "contest-only-fifo", version: 2 }, [scene(), visual("walk", "editorial")]);
    expect((await doc("contest-only-fifo", "scene")).statusCode).toBe(404);
    const running = await contest("Weekly running", -10, 60, [ids.hidden!]);
    const view = await json(`${L}/problems/contest-only-fifo?contest=${running}`);
    expect(view.visuals.map((v: { key: string }) => v.key)).toEqual(["scene"]);
    expect((await doc("contest-only-fifo", "scene", null, `?contest=${running}`)).statusCode).toBe(200);
    expect((await doc("contest-only-fifo", "walk", null, `?contest=${running}`)).statusCode).toBe(403);
    const later = await contest("Weekly later", 30, 60, [ids.hidden!]);
    expect((await doc("contest-only-fifo", "scene", null, `?contest=${later}`)).statusCode).toBe(403);
  });

  it("is listed as taken down, and answers 404, once staff hide it", async () => {
    await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.queue! }, at, [scene()]);
    expect((await doc("which-is-fifo", "scene")).statusCode).toBe(200);
    const [row] = await visuals.listFor(ORG, { kind: "problem", id: ids.queue! });
    await visuals.setHidden(ORG, row!.id, true, { id: "staff-1", name: "Asha" }, "A wrong number");
    expect((await json(`${L}/problems/which-is-fifo`)).visuals).toMatchObject([{ key: "scene", takenDown: true }]);
    const gone = await doc("which-is-fifo", "scene", null, "", { "if-none-match": `"${scene().hash}"` });
    expect(gone.statusCode, gone.payload).toBe(404);
    expect(gone.payload).not.toContain("scene@1");
  });
});

describe("a problem's dry runs, behind its editorial's lock", () => {
  it("lists none and serves none until the editorial opens, then lists each and serves its doc", async () => {
    const asha = await signUp("asha@example.com");
    for (const token of [null, asha]) {
      const view = await json(`${L}/problems/which-is-fifo`, token);
      expect(view).toMatchObject({ editorial: null, editorialLocked: true, visuals: [] });
      const refused = await doc("which-is-fifo", "walk", token);
      expect(refused.statusCode, refused.payload).toBe(403);
      expect(refused.json()).toMatchObject({ error: "editorial_locked" });
      // A locked doc says nothing of itself, not even its hash.
      expect(refused.headers.etag).toBeUndefined();
      expect(refused.payload).not.toContain("starts");
    }
    // A wrong answer is one failure: still shut.
    await answer(asha, "which-is-fifo", "0");
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(403);
    await answer(asha, "which-is-fifo", "1");

    const view = await json(`${L}/problems/which-is-fifo`, asha);
    // Without embeds, the marker is its alt (D9): a reader that does not draw dry runs never shows one.
    expect(view.editorial).toBe("A queue keeps its order.\n\nThe dry run of walk.\n\nSo the answer is the queue.");
    expect((await json(`${L}/problems/which-is-fifo?embeds=1`, asha)).editorial).toBe(EDITORIAL);
    expect(view.visuals).toEqual([
      { key: "table-of-turns", kind: "dry-run", source: "trace", alt: visual("table-of-turns", "editorial").alt, size: { w: 640, h: 360 }, frames: 1, hash: visual("table-of-turns", "editorial").hash, takenDown: false },
      { key: "walk", kind: "dry-run", source: "trace", alt: visual("walk", "editorial").alt, size: { w: 640, h: 360 }, frames: 1, hash: visual("walk", "editorial").hash, takenDown: false },
    ]);
    const served = await doc("which-is-fifo", "walk", asha);
    expect(served.statusCode, served.payload).toBe(200);
    const { hash } = visual("walk", "editorial");
    expect(served.json()).toEqual({ key: "walk", kind: "dry-run", source: "trace", hash, doc: visual("walk", "editorial").doc });
    expect(served.headers).toMatchObject({ etag: `"${hash}"`, "cache-control": "private, max-age=300" });
    expect(served.headers.vary).toMatch(/Authorization/);
    // The copy the learner has is this one: 304, no body.
    for (const tag of [`"${hash}"`, `W/"${hash}"`, `"other", "${hash}"`, "*"]) {
      const same = await doc("which-is-fifo", "walk", asha, "", { "if-none-match": tag });
      expect(same.statusCode, tag).toBe(304);
      expect(same.payload).toBe("");
      expect(same.headers.etag).toBe(`"${hash}"`);
    }
    expect((await doc("which-is-fifo", "walk", asha, "", { "if-none-match": `"${"b".repeat(64)}"` })).statusCode).toBe(200);
    // Not one of its visuals, or not a problem: 404.
    expect((await doc("which-is-fifo", "nothing-here", asha)).statusCode).toBe(404);
    expect((await doc("no-such-problem", "walk", asha)).statusCode).toBe(404);
    expect((await doc("which-is-fifo", "Not_A_Key", asha)).statusCode).toBe(400);
  });

  it("opens to a learner after three failed tries, and stays shut to everyone else", async () => {
    const ravi = await signUp("ravi@example.com");
    const meena = await signUp("meena@example.com");
    for (let i = 0; i < 3; i++) await answer(ravi, "which-is-fifo", "0");
    expect((await doc("which-is-fifo", "walk", ravi)).statusCode).toBe(200);
    expect((await json(`${L}/problems/which-is-fifo`, ravi)).visuals).toHaveLength(2);
    expect((await doc("which-is-fifo", "walk", meena)).statusCode).toBe(403);
    expect((await doc("which-is-fifo", "walk")).statusCode).toBe(403);
  });

  it("keeps them shut while a contest it was opened from runs, and opens a contest-only problem's once it is over", async () => {
    const asha = await signUp("asha@example.com");
    const running = await contest("Weekly running", -10, 60, [ids.queue!]);
    await answer(asha, "which-is-fifo", "1", running);
    // Solved, but opened from the running contest: shut, as its editorial is.
    expect((await json(`${L}/problems/which-is-fifo?contest=${running}`, asha)).visuals).toEqual([]);
    expect((await doc("which-is-fifo", "walk", asha, `?contest=${running}`)).statusCode).toBe(403);
    // From its own page too: shut while any contest that includes it runs.
    expect((await json(`${L}/problems/which-is-fifo`, asha)).visuals).toEqual([]);
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(403);
    // Once the contest is over, the solve opens it.
    const listed = (await json("/practice-admin/contests", owner)).contests as { id: string; slug: string }[];
    const ended = await app.inject({
      method: "PUT",
      url: `/practice-admin/contests/${listed.find((c) => c.slug === running)!.id}`,
      headers: bearer(owner),
      payload: { slug: running, title: "Weekly running", description: "", startsAt: new Date(Date.now() - 60 * 60_000).toISOString(), endsAt: new Date(Date.now() - 60_000).toISOString(), problemIds: [ids.queue!] },
    });
    expect(ended.statusCode, ended.payload).toBe(200);
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(200);

    // Contest-only: unpublished, so reached only through its contest.
    expect((await doc("contest-only-fifo", "walk", asha)).statusCode).toBe(404);
    const over = await contest("Weekly over", -120, 60, [ids.hidden!]);
    expect((await doc("contest-only-fifo", "walk", asha, `?contest=${over}`)).statusCode).toBe(403);
    await answer(asha, "contest-only-fifo", "1", over);
    const served = await doc("contest-only-fifo", "walk", asha, `?contest=${over}`);
    expect(served.statusCode, served.payload).toBe(200);
    expect(served.json().doc).toMatchObject({ label: "contest-only" });
    // A contest that has not started opens nothing.
    const later = await contest("Weekly later", 30, 60, [ids.hidden!]);
    expect((await doc("contest-only-fifo", "walk", asha, `?contest=${later}`)).statusCode).toBe(403);
    expect((await doc("contest-only-fifo", "walk", asha, `?contest=${later}`)).json().error).toBe("contest_not_started");
  });

  it("lists a visual staff took down as taken down, and never serves it", async () => {
    const asha = await signUp("asha@example.com");
    await answer(asha, "which-is-fifo", "1");
    const [walk] = (await visuals.listFor(ORG, { kind: "problem", id: ids.queue! })).filter((v) => v.key === "walk");
    // Read once, so it is kept: hiding it must still take it away.
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(200);
    await visuals.setHidden(ORG, walk!.id, true, { id: "staff-1", name: "Asha Rao" }, "A wrong frame");
    expect((await json(`${L}/problems/which-is-fifo`, asha)).visuals.find((v: { key: string }) => v.key === "walk")).toMatchObject({ takenDown: true });
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(404);
    expect((await doc("which-is-fifo", "walk", asha, "", { "if-none-match": `"${walk!.hash}"` })).statusCode).toBe(404);
    await visuals.setHidden(ORG, walk!.id, false, { id: "staff-1", name: "Asha Rao" });
    expect((await doc("which-is-fifo", "walk", asha)).statusCode).toBe(200);
  });

  it("serves a new version's doc under its new hash", async () => {
    const asha = await signUp("asha@example.com");
    await answer(asha, "which-is-fifo", "1");
    const first = (await doc("which-is-fifo", "walk", asha)).json();
    await visuals.replaceFor(sql, ORG, { kind: "problem", id: ids.queue! }, { slug: "which-is-fifo", version: 2 }, [visual("walk", "editorial", "walked again")]);
    const second = await doc("which-is-fifo", "walk", asha, "", { "if-none-match": `"${first.hash}"` });
    expect(second.statusCode).toBe(200);
    expect(second.json().hash).not.toBe(first.hash);
    expect(second.json().doc).toMatchObject({ label: "walked again" });
    // The version dropped table-of-turns: gone from the list and the route.
    expect((await json(`${L}/problems/which-is-fifo`, asha)).visuals.map((v: { key: string }) => v.key)).toEqual(["walk"]);
    expect((await doc("which-is-fifo", "table-of-turns", asha)).statusCode).toBe(404);
  });

  it("has nothing to open for a problem with no editorial", async () => {
    const asha = await signUp("asha@example.com");
    await answer(asha, "no-editorial", "1");
    expect(await json(`${L}/problems/no-editorial`, asha)).toMatchObject({ editorial: null, editorialLocked: false, visuals: [] });
    expect((await doc("no-editorial", "walk", asha)).statusCode).toBe(403);
  });

  it("answers one address 120 docs a minute, then 429", async () => {
    const asha = await signUp("asha@example.com");
    await answer(asha, "which-is-fifo", "1");
    // 120 at once, then 2 a second as the bucket fills again: these come faster than that, so one is refused.
    let served = 0;
    let refused: Awaited<ReturnType<typeof doc>> | undefined;
    for (let i = 0; i < 400 && refused === undefined; i++) {
      const res = await doc("which-is-fifo", "walk", asha);
      if (res.statusCode === 429) refused = res;
      else {
        expect(res.statusCode).toBe(200);
        served++;
      }
    }
    expect(served).toBeGreaterThanOrEqual(120);
    expect(refused?.json()).toMatchObject({ error: "rate_limited" });
    expect(Number(refused?.headers["retry-after"])).toBeGreaterThanOrEqual(1);
    // A lesson's docs have a bucket of their own.
    expect((await get(`${L}/lessons/queues/visuals/line`, asha)).statusCode).toBe(200);
  });
});

describe("a lesson's visuals, behind the lesson's lock", () => {
  it("lists and serves a lesson the learner may read, to anyone", async () => {
    const asha = await signUp("asha@example.com");
    for (const token of [null, asha]) {
      const view = await json(`${L}/lessons/queues`, token);
      expect(view.visuals).toEqual([
        { key: "line", kind: "dry-run", source: "authored", alt: visual("line", "lesson").alt, size: { w: 640, h: 360 }, frames: 1, hash: visual("line", "lesson").hash, takenDown: false },
      ]);
      const served = await get(`${L}/lessons/queues/visuals/line`, token);
      expect(served.statusCode, served.payload).toBe(200);
      expect(served.json()).toMatchObject({ key: "line", source: "authored", hash: visual("line", "lesson").hash });
      expect(served.headers).toMatchObject({ etag: `"${visual("line", "lesson").hash}"`, "cache-control": "private, max-age=300" });
      expect((await get(`${L}/lessons/queues/visuals/line`, token, { "if-none-match": `"${visual("line", "lesson").hash}"` })).statusCode).toBe(304);
    }
    expect((await get(`${L}/lessons/queues/visuals/sift`, asha)).statusCode).toBe(404);
    expect((await get(`${L}/lessons/no-such-lesson/visuals/line`, asha)).statusCode).toBe(404);
  });

  it("lists none and serves none of a lesson that needs Plus the learner does not hold", async () => {
    const asha = await signUp("asha@example.com");
    for (const token of [null, asha]) {
      expect(await json(`${L}/lessons/heaps`, token)).toMatchObject({ locked: true, body: "", visuals: [] });
      const refused = await get(`${L}/lessons/heaps/visuals/sift`, token);
      expect(refused.statusCode, refused.payload).toBe(402);
      expect(refused.json()).toMatchObject({ error: "plus_required" });
      expect(refused.payload).not.toContain("starts");
    }
    // Plus off: every lesson is open, its visuals with it.
    const off = await app.inject({ method: "PUT", url: "/practice-admin/plus", headers: bearer(owner), payload: { plusEnabled: false } });
    expect(off.statusCode, off.payload).toBe(200);
    expect((await json(`${L}/lessons/heaps`, asha)).visuals).toHaveLength(1);
    expect((await get(`${L}/lessons/heaps/visuals/sift`, asha)).statusCode).toBe(200);
  });
});

describe("a page's search fields", () => {
  const SEO = {
    title: "First in, first out: queues in C++ and Java",
    description: "What a queue is, why it keeps the order things came in, and how to use one in C++ and Java, with a dry run you can step through yourself.",
    keywords: ["queue", "fifo", "queue in c++", "queue in java"],
  };

  it("is null where a page has none", async () => {
    expect((await json(`${L}/problems/which-is-fifo`)).seo).toBeNull();
    expect((await json(`${L}/lessons/queues`)).seo).toBeNull();
  });

  it("is served with the page once publishing has written it (migration 0090), and in every reading language the same", async () => {
    // Lane 2A's migration 0090, as it stands: a column on each table (IF NOT EXISTS: the same whether 0090 ran or not).
    await db.exec(`RESET ROLE`);
    await db.exec(`ALTER TABLE practice_problems ADD COLUMN IF NOT EXISTS seo jsonb; ALTER TABLE prep_lessons ADD COLUMN IF NOT EXISTS seo jsonb`);
    await sql.query(`UPDATE practice_problems SET seo = $1::jsonb WHERE slug = 'which-is-fifo'`, [JSON.stringify(SEO)]);
    await sql.query(`UPDATE prep_lessons SET seo = $1::jsonb WHERE slug = 'queues'`, [JSON.stringify(SEO)]);
    // Not of the shape: served as none, never a broken page.
    await sql.query(`UPDATE prep_lessons SET seo = '{"title": 7}'::jsonb WHERE slug = 'heaps'`);
    await db.exec(`SET ROLE parikshaa_app`);
    expect((await json(`${L}/problems/which-is-fifo`)).seo).toEqual(SEO);
    expect((await json(`${L}/problems/which-is-fifo?textLang=hi-Latn`)).seo).toEqual(SEO);
    expect((await json(`${L}/lessons/queues`)).seo).toEqual(SEO);
    expect((await json(`${L}/lessons/heaps`)).seo).toBeNull();
    expect((await json(`${L}/problems/no-editorial`)).seo).toBeNull();
  });
});
