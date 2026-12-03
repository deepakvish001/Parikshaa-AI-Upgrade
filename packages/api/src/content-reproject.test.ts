import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { ContentStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { project, shownText } from "./content-publish.js";
import { formatReproject, reprojectLive } from "./content-reproject.js";
import type { ContentUploads } from "./content-uploads.js";
import { bundleJson, dsaItem, FAKE_PROGRAMS, fakeRunner, lessonItem, MANIFEST, mcqItem, sqlItem, storyMcq, SUM } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Writing the live rows' text again as publishing writes it now (plan 142p,
 * content-reproject.ts): staging's S0-S5 rows hold the text an earlier server
 * wrote (a lesson's dry run as a table of pipes, `// viz:` markers in an
 * editorial's code), and re-importing the same version is skipped by its hash.
 * Only a problem's editorial and a lesson's body are written, only where they
 * differ and still hold what a publish wrote (an edit on the site is left),
 * only while the row is as it was read; a slug whose newer version is kept as
 * a draft is left and named.
 */

const ORG = orgId("org-a");
const LESSON = "os-what-a-process-is";
const PROBLEM = "list-total";
/** The published items' own problems: the lesson's quiz and hands-on problems are the rest. */
const PROBLEMS = [PROBLEM, "sql-customer-totals", "apt-quant-two-numbers"];

/** The C++ and Python references with a dry-run marker each, as the S0-S5 references carry them; the fake runner runs them as the plain ones. */
const MARKED = { cpp: SUM.cpp.replace(/\n$/, "  // viz: total\n"), python: SUM.python.replace("n = int(data[0])", "n = int(data[0])  # viz: read-n") };
const markedDsa = () => dsaItem({ solutions: dsaItem().solutions.map((s) => (s.role === "reference" && (s.lang === "cpp" || s.lang === "python") ? { ...s, src: MARKED[s.lang] } : s)) });
const PROGRAMS = new Map([
  [MARKED.cpp, FAKE_PROGRAMS.get(SUM.cpp)!],
  [MARKED.python, FAKE_PROGRAMS.get(SUM.python)!],
]);

/** A lesson's authored dry run (frames@1): three steps, each with its caption. */
const FIB = {
  id: "fib-stack",
  kind: "dry-run",
  alt: "The call stack while fib(2) runs.",
  data: {
    schema: "parikshaa.visual/frames@1",
    layers: [{ id: "stack", layer: "array", label: "call stack (bottom to top)" }],
    frames: [
      { step: "call", caption: "main calls fib(2). Its frame goes on the stack.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
      { step: "base", caption: "fib(1) is a base case: it returns 1 at once.", state: { stack: { cells: ["fib(2)", "fib(1)"], active: 1 } } },
      { step: "return", caption: "fib(2) has both answers and returns 1 + 0 = 1.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
    ],
  },
};
const withRun = (over: Record<string, unknown> = {}) => {
  const sections = lessonItem().sections;
  return lessonItem({ sections: [sections[0], { ...sections[1]!, visual: FIB }, ...sections.slice(2)], ...over });
};
/** The dry run as the server before plan 142p wrote it: a Markdown table, the Note column empty. */
const NEW_RUN = ["*The call stack while fib(2) runs.*", "", ...FIB.data.frames.map((f, i) => `${i + 1}. ${f.caption}`)].join("\n");
const OLD_RUN = ["*The call stack while fib(2) runs.*", "", "| Step | Note |", "| --- | --- |", "| call |  |", "| base |  |", "| return |  |"].join("\n");

let db: PGlite;
let app: FastifyInstance;
let uploads: ContentUploads;
let owner: string;

async function setUp() {
  db = await freshDatabase();
  let identity;
  ({ app, identity, contentUploads: uploads } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: fakeRunner(PROGRAMS).run }, testSleep: async () => undefined }));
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

const call = (method: "GET" | "POST" | "PUT" | "PATCH", token: string, url: string, payload?: object) =>
  app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });
async function upload(items: readonly unknown[]) {
  const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, MANIFEST)).toString("base64") });
  expect(res.statusCode, res.payload).toBe(201);
  await uploads.idle(ORG);
  const done = (await call("GET", owner, `/practice-admin/content/uploads/${res.json().id}`)).json();
  for (const item of done.items) expect(item.status, JSON.stringify(item.problems)).toBe("passed");
  return done;
}
async function publish(id: string) {
  expect((await call("POST", owner, "/practice-admin/content/publish", { upload: id })).json()).toMatchObject({ refused: [] });
}
/** As owner, outside the row policies. */
async function asOwner<T>(text: string, params: unknown[] = []): Promise<T[]> {
  await db.exec(`RESET ROLE`);
  const out = await db.query<T>(text, params);
  await db.exec(`SET ROLE parikshaa_app`);
  return out.rows;
}
const stores = () => ({ content: new ContentStore(pgliteExecutor(db)), practice: new PracticeStore(pgliteExecutor(db)), prep: new PrepStore(pgliteExecutor(db)) });
const editorial = async (slug: string) => (await stores().practice.problemBySlug(practiceStaff(ORG), slug))!.editorial;
const body = async () => (await stores().prep.lessonBySlug(practiceStaff(ORG), LESSON))!.body;
/**
 * What re-projecting must never write: the items' own problems but for their editorial and when they changed, the
 * lesson's quiz and hands-on problems whole (their editorials are the explanation and the solution as written), the
 * lesson but for its body and when it changed, the items.
 */
const untouched = async () => ({
  problems: await asOwner<{ row: string }>(
    `SELECT (CASE WHEN slug = ANY($1) THEN to_jsonb(p) - 'editorial' - 'updated_at' ELSE to_jsonb(p) END)::text AS row FROM practice_problems p ORDER BY id`,
    [PROBLEMS],
  ),
  questions: await asOwner<{ q: string }>(`SELECT question::text AS q FROM practice_problems ORDER BY id`),
  lessons: await asOwner<{ row: string }>(`SELECT (to_jsonb(l) - 'body' - 'updated_at')::text AS row FROM prep_lessons l ORDER BY id`),
  items: await asOwner<{ row: string }>(`SELECT to_jsonb(c)::text AS row FROM content_items c ORDER BY namespace, slug`),
});

/**
 * A DSA problem whose references carry dry-run markers, an SQL problem, an MCQ and a lesson with a dry run, published;
 * then the problem's and the lesson's text put back as the server before plan 142p wrote them, exactly.
 */
async function liveAsBefore() {
  await setUp();
  const done = await upload([markedDsa(), sqlItem(), mcqItem(), withRun()]);
  await publish(done.id);
  const now = { problem: await editorial(PROBLEM), lesson: await body(), sql: await editorial("sql-customer-totals"), mcq: await editorial("apt-quant-two-numbers") };
  expect(now.lesson).toContain(NEW_RUN);
  expect(now.mcq).toContain("12 + 30 = 42");
  expect(now.problem).not.toContain("viz:");
  const earlier = (type: "dsa-problem" | "lesson", item: unknown) => {
    const p = project(type, item, {}, "before-142p");
    return p.kind === "problem" ? p.problem.editorial : p.kind === "lesson" ? p.lesson.body : "";
  };
  // The references' code as an older server showed it: with their markers.
  const old = { problem: earlier("dsa-problem", markedDsa()), lesson: earlier("lesson", withRun()) };
  expect(old.problem).toContain(`s<<"\\n";}  // viz: total\n`);
  expect(old.problem).toContain("n = int(data[0])  # viz: read-n\n");
  expect(old.lesson).toBe(now.lesson.replace(NEW_RUN, OLD_RUN));
  const lessonId = (await stores().prep.lessonBySlug(practiceStaff(ORG), LESSON))!.id;
  await asOwner(`UPDATE practice_problems SET editorial = $1 WHERE slug = $2`, [old.problem, PROBLEM]);
  await asOwner(`UPDATE prep_lessons SET body = $1 WHERE id = $2`, [old.lesson, lessonId]);
  expect(await body()).toContain("| call |  |");
  return { done, now, marked: old.problem };
}

describe("writing the live rows' text again (plan 142p)", () => {
  it("rewrites a live lesson's body and a problem's editorial as publishing writes them now, a dry run first; a second run writes nothing; nothing else changes", async () => {
    const { now, marked } = await liveAsBefore();
    const before = await untouched();
    expect(before.problems.length).toBeGreaterThan(PROBLEMS.length);
    // What the language rule compares a lesson's new version with (F1-A2): the live body, the earlier server's text
    // until this runs (the content import runs it before its stages), as publishing writes it now after.
    const liveText = async () => (await stores().content.publishedTexts(ORG, [{ namespace: "lesson", slug: LESSON }])).get(`lesson:${LESSON}`)!.text;
    expect(await liveText()).not.toBe(shownText("lesson", withRun()));

    // A dry run reads every page, writes nothing and says what it would rewrite.
    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({ dryRun: true, problems: { rows: 3, differ: 1, rewritten: 0, changed: 0, edited: 0 }, lessons: { rows: 1, differ: 1, rewritten: 0, changed: 0, edited: 0 }, drafts: 0, missing: 0, failed: 0 });
    expect(formatReproject(ORG, dry)).toContain("dry run, nothing changed");
    expect(await editorial(PROBLEM)).toBe(marked);
    expect(await body()).toContain(OLD_RUN);

    // The write, a page of one at a time: each changed row once.
    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, pageSize: 1, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ dryRun: false, problems: { rows: 3, differ: 1, rewritten: 1, changed: 0, edited: 0 }, lessons: { rows: 1, differ: 1, rewritten: 1, changed: 0, edited: 0 }, drafts: 0, missing: 0 });
    expect(lines.join("\n")).toContain(`problem ${PROBLEM} v1: editorial written again`);
    expect(lines.join("\n")).toContain(`lesson ${LESSON} v1: body written again`);
    expect(await editorial(PROBLEM)).toBe(now.problem);
    expect(await editorial(PROBLEM)).not.toContain("viz:");
    expect(await body()).toBe(now.lesson);
    expect(await body()).not.toContain("|");
    expect(await liveText()).toBe(shownText("lesson", withRun()));
    // The SQL problem and the MCQ were already as publishing writes them: the MCQ's text filled from its solver's values.
    expect(await editorial("sql-customer-totals")).toBe(now.sql);
    expect(await editorial("apt-quant-two-numbers")).toBe(now.mcq);

    // Run again: nothing differs, nothing written.
    const again = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(again).toMatchObject({ problems: { rows: 3, differ: 0, rewritten: 0 }, lessons: { rows: 1, differ: 0, rewritten: 0 } });
    expect(formatReproject(ORG, again)).toContain("0 written again");

    // Questions, tests, the lesson's quiz and hands-on problems, the items and their builts: as they were, byte for byte.
    expect(await untouched()).toEqual(before);
  });

  it("leaves a row changed after it was read (a publish, a staff edit) and says so; the next run reads it again, and leaves a staff edit unless forced", async () => {
    const { now } = await liveAsBefore();
    const racing = new PracticeStore(pgliteExecutor(db));
    const set = racing.setEditorial.bind(racing);
    let raced = false;
    racing.setEditorial = async (org, id, seen, text) => {
      if (!raced) {
        raced = true;
        await asOwner(`UPDATE practice_problems SET editorial = 'A staff edit.', updated_at = updated_at + interval '1 second' WHERE id = $1`, [id]);
      }
      return set(org, id, seen, text);
    };
    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), practice: racing, orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ problems: { differ: 1, rewritten: 0, changed: 1 }, lessons: { rewritten: 1 } });
    expect(lines.join("\n")).toContain(`problem ${PROBLEM} changed while its text was being written again; left for the next run`);
    expect(formatReproject(ORG, wrote)).toContain("1 changed meanwhile");
    expect(await editorial(PROBLEM)).toBe("A staff edit.");

    // The next run reads the staff's text: not as a publish wrote it, so it is left.
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: false })).problems).toMatchObject({ differ: 1, edited: 1, rewritten: 0, changed: 0 });
    expect(await editorial(PROBLEM)).toBe("A staff edit.");
    // Forced, by hand: written as publishing writes it now.
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, force: true })).problems).toMatchObject({ edited: 0, rewritten: 1 });
    expect(await editorial(PROBLEM)).toBe(now.problem);
  });

  it("leaves a lesson whose body changed after it was read, and says so", async () => {
    const { now } = await liveAsBefore();
    const racing = new PrepStore(pgliteExecutor(db));
    const set = racing.setLessonBody.bind(racing);
    let raced = false;
    racing.setLessonBody = async (org, id, seen, text) => {
      if (!raced) {
        raced = true;
        await asOwner(`UPDATE prep_lessons SET body = 'A staff edit.', updated_at = updated_at + interval '1 second' WHERE id = $1`, [id]);
      }
      return set(org, id, seen, text);
    };
    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), prep: racing, orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ lessons: { differ: 1, rewritten: 0, changed: 1 }, problems: { rewritten: 1 } });
    expect(lines.join("\n")).toContain(`lesson ${LESSON} changed while its text was being written again; left for the next run`);
    expect(await body()).toBe("A staff edit.");
    expect(await editorial(PROBLEM)).toBe(now.problem);
  });

  // Review of 142p: the console's PUT of a problem or a lesson does not lock a content-managed row (P10), and every
  // content import runs this; a staff fix must outlive it, as it outlived an import before.
  it("leaves a problem's editorial and a lesson's body edited on the site before the run, names them, and writes them only when forced", async () => {
    const { now } = await liveAsBefore();
    const problemId = (await stores().practice.problemBySlug(practiceStaff(ORG), PROBLEM))!.id;
    expect((await call("PATCH", owner, `/practice-admin/problems/${problemId}`, { editorial: "A staff fix." })).statusCode).toBe(200);
    const lesson = (await stores().prep.lessonBySlug(practiceStaff(ORG), LESSON))!;
    const fixed = `${lesson.body}\nA staff fix.\n`;
    const put = { title: lesson.title, slug: lesson.slug, body: fixed, videoUrl: lesson.videoUrl, estMinutes: lesson.estMinutes, published: lesson.published };
    expect((await call("PUT", owner, `/practice-admin/lessons/${lesson.id}`, put)).statusCode).toBe(200);
    const before = await untouched();

    const lines: string[] = [];
    for (const dryRun of [true, false]) {
      const report = await reprojectLive({ ...stores(), orgId: ORG, dryRun, log: (l) => lines.push(l) });
      expect(report).toMatchObject({ problems: { rows: 3, differ: 1, edited: 1, rewritten: 0 }, lessons: { rows: 1, differ: 1, edited: 1, rewritten: 0 } });
      expect(formatReproject(ORG, report)).toContain("1 not as a publish wrote them, left");
    }
    expect(lines.join("\n")).toContain(`problem ${PROBLEM} v1: its editorial is not as a publish wrote it (edited on the site, or published by an older server); left`);
    expect(lines.join("\n")).toContain(`lesson ${LESSON} v1: its body is not as a publish wrote it (edited on the site, or published by an older server); left`);
    expect(await editorial(PROBLEM)).toBe("A staff fix.");
    expect(await body()).toBe(fixed);
    expect(await untouched()).toEqual(before);

    const forced: string[] = [];
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, force: true, log: (l) => forced.push(l) })).toMatchObject({
      problems: { edited: 0, rewritten: 1 },
      lessons: { edited: 0, rewritten: 1 },
    });
    expect(forced.join("\n")).toContain("over text a publish did not write (--force)");
    expect(await editorial(PROBLEM)).toBe(now.problem);
    expect(await body()).toBe(now.lesson);
  });

  it("leaves an item it cannot project, names it, and goes on", async () => {
    const { now } = await liveAsBefore();
    await asOwner(`UPDATE content_items SET item = jsonb_build_object('slug', slug) WHERE namespace = 'problem' AND slug = $1`, [PROBLEM]);
    const lines: string[] = [];
    const report = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(report).toMatchObject({ failed: 1, problems: { rows: 2, rewritten: 0 }, lessons: { rows: 1, rewritten: 1 } });
    expect(lines.join("\n")).toContain(`problem ${PROBLEM} v1 could not be projected (`);
    expect(formatReproject(ORG, report)).toContain("1 could not be projected");
    expect(await body()).toBe(now.lesson);
  });

  it("leaves a slug whose newer version is kept as a draft over the live one, and names it: its item is not the live version's; a draft never published is no live row", async () => {
    await liveAsBefore();
    await upload([withRun({ version: 2, title: "What a process is, again" }), storyMcq(3)]);
    const old = await body();
    const lines: string[] = [];
    for (const dryRun of [true, false]) {
      const report = await reprojectLive({ ...stores(), orgId: ORG, dryRun, log: (l) => lines.push(l) });
      expect(report).toMatchObject({ problems: { rows: 3, rewritten: dryRun ? 0 : 1 }, lessons: { rows: 0, differ: 0, rewritten: 0 }, drafts: 1 });
      expect(formatReproject(ORG, report)).toContain("1 left: a newer version is kept as a draft over the live one");
    }
    expect(lines.join("\n")).toContain(`lesson ${LESSON} v1 is live and v2 is kept as a draft over it: its text is left; publishing v2 writes it`);
    expect(lines.join("\n")).not.toContain(storyMcq(3).slug);
    expect(await body()).toBe(old);
    expect(await body()).toContain(OLD_RUN);
  });
});
