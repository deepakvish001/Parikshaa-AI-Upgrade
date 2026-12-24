import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { ContentStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore } from "@parikshaa/store";
import { overlaysOf, project, shownText } from "./content-publish.js";
import { formatReproject, reprojectLive } from "./content-reproject.js";
import type { ContentUploads } from "./content-uploads.js";
import { BILINGUAL_MANIFEST, bilingualDsa, bilingualItems, bilingualLesson } from "./testing/bilingual-fixtures.js";
import { bundleJson, dsaItem, FAKE_PROGRAMS, fakeRunner, lessonItem, MANIFEST, mcqItem, sqlItem, storyMcq, SUM } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Writing the live rows' text again as publishing writes it now (plan 142p,
 * 142r, lane 1A; content-reproject.ts), with their texts in other languages
 * (plan H3): staging's S0-S5 rows hold the text an earlier server wrote (a
 * lesson's dry run as a table of pipes, `// viz:` markers in an editorial's
 * code; then no loop state, no table, no callout) and no Hinglish, and
 * re-importing the same version is skipped by its hash. Only a problem's
 * editorial, a lesson's body and the rows' translations are written, only
 * where they differ and still hold what a publish wrote (an edit on the site
 * is left), only while the row is as it was read; a slug whose newer version
 * is kept as a draft is left and named.
 */

const ORG = orgId("org-a");
const LESSON = "os-what-a-process-is";
const PROBLEM = "list-total";
/** The published items' own problems: the lesson's quiz and hands-on problems are the rest. */
const PROBLEMS = [PROBLEM, "sql-customer-totals", "apt-quant-two-numbers"];
/** The lesson's quiz and hands-on problems. */
const CHILDREN = [`${LESSON}-q1`, `${LESSON}-q2`, `${LESSON}-q3`, `${LESSON}-add-two`];

/** The C++ and Python references with a dry-run marker each, as the S0-S5 references carry them; the fake runner runs them as the plain ones. */
const MARKED = { cpp: SUM.cpp.replace(/\n$/, "  // viz: total\n"), python: SUM.python.replace("n = int(data[0])", "n = int(data[0])  # viz: read-n") };
const markedDsa = () => dsaItem({ solutions: dsaItem().solutions.map((s) => (s.role === "reference" && (s.lang === "cpp" || s.lang === "python") ? { ...s, src: MARKED[s.lang] } : s)) });
const PROGRAMS = new Map([
  [MARKED.cpp, FAKE_PROGRAMS.get(SUM.cpp)!],
  [MARKED.python, FAKE_PROGRAMS.get(SUM.python)!],
]);

/** A lesson's authored dry run (frames@1): three steps, each with its caption, the second holding the loop's state. */
const FIB = {
  id: "fib-stack",
  kind: "dry-run",
  alt: "The call stack while fib(2) runs.",
  data: {
    schema: "parikshaa.visual/frames@1",
    layers: [{ id: "stack", layer: "array", label: "call stack (bottom to top)" }],
    frames: [
      { step: "call", caption: "main calls fib(2). Its frame goes on the stack.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
      { step: "n = 1", caption: "fib(1) is a base case: it returns 1 at once.", state: { stack: { cells: ["fib(2)", "fib(1)"], active: 1 } } },
      { step: "return", caption: "fib(2) has both answers and returns 1 + 0 = 1.", state: { stack: { cells: ["fib(2)"], active: 0 } } },
    ],
  },
};
const withRun = (over: Record<string, unknown> = {}) => {
  const sections = lessonItem().sections;
  return lessonItem({ sections: [sections[0], { ...sections[1]!, visual: FIB }, ...sections.slice(2)], ...over });
};
/** The dry run as Learn draws it (lane 3A): its marker, a paragraph of its own, and a row of `content_visuals`. */
const MARKER = "\n\n[[visual:fib-stack]]\n\n";
/** The dry run as text: as lane 1A wrote it (plan 142r: the loop's state first), from plan 142p until lane 1A, and before plan 142p. */
const NEW_RUN = ["*The call stack while fib(2) runs.*", "", "1. main calls fib(2). Its frame goes on the stack.", "2. `n = 1`: fib(1) is a base case: it returns 1 at once.", "3. fib(2) has both answers and returns 1 + 0 = 1."].join("\n");
const P142_RUN = ["*The call stack while fib(2) runs.*", "", ...FIB.data.frames.map((f, i) => `${i + 1}. ${f.caption}`)].join("\n");
const OLD_RUN = ["*The call stack while fib(2) runs.*", "", "| Step | Note |", "| --- | --- |", "| call |  |", "| n = 1 |  |", "| return |  |"].join("\n");

/** The live visuals, as `content_visuals` holds them. */
const visualRows = async () =>
  asOwner<{ visual_key: string; owner: string; locked_with: string; source: string; item_version: number }>(
    `SELECT visual_key, CASE WHEN lesson_id IS NULL THEN 'problem' ELSE 'lesson' END AS owner, locked_with, source, item_version FROM content_visuals ORDER BY visual_key`,
  );
const FIB_ROW = { visual_key: "fib-stack", owner: "lesson", locked_with: "lesson", source: "authored", item_version: 1 };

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
async function upload(items: readonly unknown[], manifest: Record<string, unknown> = MANIFEST) {
  const res = await call("POST", owner, "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from(bundleJson(items, manifest)).toString("base64") });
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
/** A row's `translations`, and the columns Postgres works out from them (migration 0107): not written, they follow. The row's own `title` is compared. */
const OF_TRANSLATIONS = `ARRAY['translations', 'title_en', 'title_hinglish', 'title_words']`;
/**
 * What re-projecting must never write: the items' own problems but for their editorial, their translations and when
 * they changed; the lesson's quiz and hands-on problems but for their translations and when they changed (their
 * editorials are the explanation and the solution as written); the lesson but for its body, its translations and when
 * it changed; the items.
 */
const untouched = async () => ({
  problems: await asOwner<{ row: string }>(
    `SELECT (to_jsonb(p) - ${OF_TRANSLATIONS} - 'updated_at' - CASE WHEN slug = ANY($1) THEN 'editorial' ELSE '' END)::text AS row FROM practice_problems p ORDER BY id`,
    [PROBLEMS],
  ),
  questions: await asOwner<{ q: string }>(`SELECT question::text AS q FROM practice_problems ORDER BY id`),
  lessons: await asOwner<{ row: string }>(`SELECT (to_jsonb(l) - 'body' - ${OF_TRANSLATIONS} - 'updated_at')::text AS row FROM prep_lessons l ORDER BY id`),
  items: await asOwner<{ row: string }>(`SELECT to_jsonb(c)::text AS row FROM content_items c ORDER BY namespace, slug`),
});
const text = (type: "dsa-problem" | "lesson", item: unknown, format: "now" | "before-3a" | "142p" | "before-142p") => {
  const p = project(type, item, {}, format);
  return p.kind === "problem" ? p.problem.editorial : p.kind === "lesson" ? p.lesson.body : "";
};

/**
 * A DSA problem whose references carry dry-run markers, an SQL problem, an MCQ and a lesson with a dry run, published;
 * then the problem's and the lesson's text put back as the server before plan 142p wrote them, exactly, and the dry
 * run's row gone, as on staging before lane 3A.
 */
async function liveAsBefore(format: "before-3a" | "142p" | "before-142p" = "before-142p") {
  await setUp();
  const done = await upload([markedDsa(), sqlItem(), mcqItem(), withRun()]);
  await publish(done.id);
  const now = { problem: await editorial(PROBLEM), lesson: await body(), sql: await editorial("sql-customer-totals"), mcq: await editorial("apt-quant-two-numbers") };
  // Lane 3A: the lesson's dry run is drawn, its marker in the body and its row written; as text it is lane 1A's.
  expect(now.lesson).toContain(MARKER);
  expect(now.lesson).not.toContain(NEW_RUN);
  expect(text("lesson", withRun(), "before-3a")).toBe(now.lesson.replace(MARKER, `\n\n${NEW_RUN}\n\n`));
  expect(await visualRows()).toEqual([FIB_ROW]);
  expect(now.lesson).toContain("> [!SUMMARY]\n");
  expect(now.mcq).toContain("12 + 30 = 42");
  expect(now.problem).not.toContain("viz:");
  // The references' code as an older server showed it: with their markers.
  const old = { problem: text("dsa-problem", markedDsa(), format), lesson: text("lesson", withRun(), format) };
  if (format === "before-142p") {
    expect(old.problem).toContain(`s<<"\\n";}  // viz: total\n`);
    expect(old.problem).toContain("n = int(data[0])  # viz: read-n\n");
  } else expect(old.problem).toBe(now.problem);
  // The two formats before lane 1A differ in the dry run alone; neither has a callout.
  expect(text("lesson", withRun(), "before-142p")).toBe(text("lesson", withRun(), "142p").replace(P142_RUN, OLD_RUN));
  if (format !== "before-3a") expect(old.lesson).not.toContain("> [!");
  const lessonId = (await stores().prep.lessonBySlug(practiceStaff(ORG), LESSON))!.id;
  await asOwner(`UPDATE practice_problems SET editorial = $1 WHERE slug = $2`, [old.problem, PROBLEM]);
  await asOwner(`UPDATE prep_lessons SET body = $1 WHERE id = $2`, [old.lesson, lessonId]);
  await asOwner(`DELETE FROM content_visuals`);
  expect(await body()).toContain(format === "before-142p" ? "| call |  |" : format === "142p" ? P142_RUN : NEW_RUN);
  return { done, now, marked: old.problem };
}

/** English-only items: no text in another language to write; the os-basics track declares none either. */
const NO_TRACK_TEXTS = { declared: 1, rows: 1, differ: 0, rewritten: 0, changed: 0, modules: 0 };

describe("writing the live rows' text again (plan 142p, 142r, lane 1A)", () => {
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
    expect(dry).toMatchObject({
      dryRun: true,
      problems: { rows: 3, differ: 1, text: 1, translations: 0, visuals: 0, visualRows: 0, rewritten: 0, changed: 0, edited: 0 },
      lessons: { rows: 1, differ: 1, text: 1, translations: 0, visuals: 1, visualRows: 1, rewritten: 0, changed: 0, edited: 0 },
      children: { rows: 4, differ: 0, rewritten: 0 },
      tracks: NO_TRACK_TEXTS,
      drafts: 0,
      missing: 0,
      failed: 0,
    });
    expect(formatReproject(ORG, dry)).toContain("lessons' bodies: 1 of 1 would be written again (1 text, 0 texts in other languages, 0 time limits, 0 search fields, 1 dry runs, 0 pictures); 1 dry runs drawn");
    expect(await visualRows()).toEqual([]);
    expect(formatReproject(ORG, dry)).toContain("dry run, nothing changed");
    expect(formatReproject(ORG, dry)).toContain("problem rows: 7 (3 problems, 4 quiz and hands-on problems)");
    expect(await editorial(PROBLEM)).toBe(marked);
    expect(await body()).toContain(OLD_RUN);

    // The write, a page of one at a time: each changed row once.
    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, pageSize: 1, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ dryRun: false, problems: { rows: 3, differ: 1, rewritten: 1, changed: 0, edited: 0 }, lessons: { rows: 1, differ: 1, rewritten: 1, changed: 0, edited: 0 }, drafts: 0, missing: 0 });
    expect(lines.join("\n")).toContain(`problem ${PROBLEM} v1: editorial (`);
    expect(lines.join("\n")).toContain(`lesson ${LESSON} v1: body (`);
    expect(lines.join("\n")).toContain("and dry runs (1 drawn, 0 before) written again");
    // The marker and its row, written together.
    expect(await visualRows()).toEqual([FIB_ROW]);
    expect(await editorial(PROBLEM)).toBe(now.problem);
    expect(await editorial(PROBLEM)).not.toContain("viz:");
    expect(await body()).toBe(now.lesson);
    expect(await body()).not.toContain("| Step |");
    expect(await liveText()).toBe(shownText("lesson", withRun()));
    // The SQL problem and the MCQ were already as publishing writes them: the MCQ's text filled from its solver's values.
    expect(await editorial("sql-customer-totals")).toBe(now.sql);
    expect(await editorial("apt-quant-two-numbers")).toBe(now.mcq);

    // Run again: nothing differs, nothing written.
    const again = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(again).toMatchObject({ problems: { rows: 3, differ: 0, rewritten: 0 }, lessons: { rows: 1, differ: 0, visuals: 0, visualRows: 1, rewritten: 0 }, children: { rows: 4, differ: 0 } });
    expect(formatReproject(ORG, again)).toContain("0 written again");

    // Questions, tests, the lesson's quiz and hands-on problems, the items and their builts: as they were, byte for byte.
    expect(await untouched()).toEqual(before);
  });

  it("takes a body as plan 142p wrote it (no loop state, table or callout) for a publish's, and writes it again", async () => {
    const { now } = await liveAsBefore("142p");
    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({ problems: { differ: 0 }, lessons: { rows: 1, differ: 1, text: 1, edited: 0 } });
    await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(await body()).toBe(now.lesson);
    expect(await body()).toContain(MARKER);
    expect(await visualRows()).toEqual([FIB_ROW]);
  });

  it("takes a body as lane 1A wrote it (each dry run as text) for a publish's, and writes its marker and its row in one write, or neither", async () => {
    const { now } = await liveAsBefore("before-3a");
    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({ problems: { differ: 0 }, lessons: { rows: 1, differ: 1, text: 1, visuals: 1, edited: 0 } });
    // A row the table refuses: the write fails whole, named and counted, the body as it was.
    await asOwner(`REVOKE INSERT ON content_visuals FROM parikshaa_app`);
    const lines: string[] = [];
    const refused = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(refused).toMatchObject({ failed: 1, lessons: { rewritten: 0 } });
    expect(lines.join("\n")).toContain(`lesson ${LESSON} v1 could not be written (`);
    expect(await body()).toContain(NEW_RUN);
    expect(await body()).not.toContain("[[visual:");
    expect(await visualRows()).toEqual([]);
    // Taken again: both.
    await asOwner(`GRANT INSERT ON content_visuals TO parikshaa_app`);
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: false })).toMatchObject({ failed: 0, lessons: { rewritten: 1, visuals: 1 } });
    expect(await body()).toBe(now.lesson);
    expect(await visualRows()).toEqual([FIB_ROW]);
  });

  it("writes a lesson code's input before its output (lane 3D) where a body lane 1A wrote has none, with the dry run's marker", async () => {
    await setUp();
    // The concept section's code reads input: the body names it, "Input:" and a text block, for the code's Run.
    const item = withRun({ sections: withRun().sections.map((s: { code?: object[] }) => (s.code === undefined ? s : { ...s, code: s.code.map((c) => ({ ...c, stdin: "7\n3 4\n" })) })) });
    await publish((await upload([item])).id);
    const now = await body();
    const INPUT = "Input:\n\n```text\n7\n3 4\n```\n\n";
    expect(now).toContain(`hello, parikshaa")\n\`\`\`\n\n${INPUT}Output:\n\n\`\`\`text\nhello, parikshaa\n\`\`\``);
    // As every server before this wave wrote it: no input, and the dry run as text.
    const old = text("lesson", item, "before-3a");
    expect(old).toBe(now.replace(MARKER, `\n\n${NEW_RUN}\n\n`).replace(INPUT, ""));
    const lessonId = (await stores().prep.lessonBySlug(practiceStaff(ORG), LESSON))!.id;
    await asOwner(`UPDATE prep_lessons SET body = $1 WHERE id = $2`, [old, lessonId]);
    await asOwner(`DELETE FROM content_visuals`);
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).toMatchObject({ lessons: { rows: 1, differ: 1, text: 1, visuals: 1, edited: 0 } });
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: false })).toMatchObject({ failed: 0, lessons: { rewritten: 1, edited: 0 } });
    expect(await body()).toBe(now);
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).toMatchObject({ lessons: { differ: 0, edited: 0 } });
  });

  it("leaves a row changed after it was read (a publish, a staff edit) and says so; the next run reads it again, and leaves a staff edit unless forced", async () => {
    const { now } = await liveAsBefore();
    const racing = new ContentStore(pgliteExecutor(db));
    const set = racing.setLiveText.bind(racing);
    let raced = false;
    racing.setLiveText = async (org, write) => {
      if (!raced && write.namespace === "problem" && write.text !== undefined) {
        raced = true;
        await asOwner(`UPDATE practice_problems SET editorial = 'A staff edit.', updated_at = updated_at + interval '1 second' WHERE id = $1`, [write.id]);
      }
      return set(org, write);
    };
    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), content: racing, orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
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
    const racing = new ContentStore(pgliteExecutor(db));
    const set = racing.setLiveText.bind(racing);
    let raced = false;
    racing.setLiveText = async (org, write) => {
      if (!raced && write.namespace === "lesson") {
        raced = true;
        await asOwner(`UPDATE prep_lessons SET body = 'A staff edit.', updated_at = updated_at + interval '1 second' WHERE id = $1`, [write.id]);
      }
      return set(org, write);
    };
    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), content: racing, orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ lessons: { differ: 1, rewritten: 0, changed: 1 }, problems: { rewritten: 1 } });
    expect(lines.join("\n")).toContain(`lesson ${LESSON} changed while its text was being written again; left for the next run`);
    expect(await body()).toBe("A staff edit.");
    // Nor its dry run's row: the write that would have marked it wrote nothing.
    expect(await visualRows()).toEqual([]);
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
    // Its dry run is left with it: no row for a text that does not mark it.
    expect(await visualRows()).toEqual([]);

    const forced: string[] = [];
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, force: true, log: (l) => forced.push(l) })).toMatchObject({
      problems: { edited: 0, rewritten: 1 },
      lessons: { edited: 0, rewritten: 1 },
    });
    expect(forced.join("\n")).toContain("over text a publish did not write (--force)");
    expect(await editorial(PROBLEM)).toBe(now.problem);
    expect(await body()).toBe(now.lesson);
    expect(await visualRows()).toEqual([FIB_ROW]);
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
      expect(report).toMatchObject({ problems: { rows: 3, rewritten: dryRun ? 0 : 1 }, lessons: { rows: 0, differ: 0, rewritten: 0 }, children: { rows: 0 }, drafts: 1 });
      expect(formatReproject(ORG, report)).toContain("1 left: a newer version is kept as a draft over the live one");
    }
    expect(lines.join("\n")).toContain(`lesson ${LESSON} v1 is live and v2 is kept as a draft over it: its text is left; publishing v2 writes it`);
    expect(lines.join("\n")).not.toContain(storyMcq(3).slug);
    expect(await body()).toBe(old);
    expect(await body()).toContain(OLD_RUN);
  });
});

/**
 * Bilingual items published, then their rows put back as a live S0-S5 row is on staging before plan H3: no texts in
 * another language on the problems, the lesson, its quiz and hands-on problems, the track and its modules; the lesson's
 * body as plan 142p wrote it.
 */
async function liveWithoutHinglish() {
  await setUp();
  const items = bilingualItems();
  const done = await upload(items, BILINGUAL_MANIFEST);
  await publish(done.id);
  // What publishing writes them as (plan H3): what re-projecting must put back.
  const rows = {
    problems: await asOwner<{ slug: string; translations: unknown }>(`SELECT slug, translations FROM practice_problems ORDER BY slug`),
    lesson: (await asOwner<{ body: string; translations: unknown }>(`SELECT body, translations FROM prep_lessons`))[0]!,
    tracks: await asOwner<{ slug: string; translations: unknown }>(`SELECT slug, translations FROM prep_tracks ORDER BY slug`),
    modules: await asOwner<{ title: string; translations: unknown }>(`SELECT title, translations FROM prep_modules ORDER BY title`),
  };
  await asOwner(`UPDATE practice_problems SET translations = '{}'`);
  await asOwner(`UPDATE prep_lessons SET translations = '{}', body = $1`, [text("lesson", bilingualLesson(), "142p")]);
  await asOwner(`UPDATE prep_tracks SET translations = '{}'`);
  await asOwner(`UPDATE prep_modules SET translations = '{}'`);
  return { items, rows };
}

describe("writing the live rows' texts in other languages (plan H3)", () => {
  it("writes the Hinglish publishing writes to every live problem, lesson, quiz and hands-on problem, track and module, a dry run first; a second run writes nothing", async () => {
    const { items, rows } = await liveWithoutHinglish();
    // As published: each row's Hinglish, from the item, and nothing of a test, a key or a hidden input.
    const dsaRow = rows.problems.find((r) => r.slug === PROBLEM)!.translations as { "hi-Latn": { title: string; tests?: Record<string, string> } };
    expect(dsaRow["hi-Latn"].title).toBe(bilingualDsa().translations["hi-Latn"].title);
    for (const id of Object.keys(dsaRow["hi-Latn"].tests ?? {})) expect(id).toMatch(/^samples-\d+$/);
    // The lesson's own, as its projection in Hinglish gives it.
    expect(rows.lesson.translations).toEqual(overlaysOf("lesson", bilingualLesson(), {})!.main);
    for (const slug of CHILDREN) expect(Object.keys(rows.problems.find((r) => r.slug === slug)!.translations as object), slug).toEqual(["hi-Latn"]);
    expect(rows.tracks.find((t) => t.slug === "dsa-cp")!.translations).toEqual({ "hi-Latn": { title: "DSA + competitive programming", description: "Pehle program se contest ke sawaalon tak, C++ aur Java me." } });
    expect(rows.modules).toContainEqual({ title: "How to learn", translations: { "hi-Latn": { title: "Seekhna kaise hai" } } });
    const before = await untouched();

    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({
      problems: { rows: 3, differ: 3, text: 0, translations: 3, edited: 0 },
      lessons: { rows: 1, differ: 1, text: 1, translations: 1, edited: 0 },
      children: { rows: 4, differ: 4, translations: 4, edited: 0 },
      // The manifest's two tracks; os-basics has no item placed, so only dsa-cp is on the site.
      tracks: { declared: 2, rows: 1, differ: 1, modules: 2 },
    });
    expect(formatReproject(ORG, dry)).toContain("lessons' quiz and hands-on problems: 4 of 4 would be written again (0 text, 4 texts in other languages, 0 time limits, 0 search fields, 0 dry runs, 0 pictures)");
    expect((await asOwner<{ n: number }>(`SELECT count(*)::int AS n FROM practice_problems WHERE translations <> '{}'`))[0]!.n).toBe(0);

    const wrote = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, pageSize: 1 });
    expect(wrote).toMatchObject({ problems: { rewritten: 3 }, lessons: { rewritten: 1 }, children: { rewritten: 4 }, tracks: { rewritten: 1 } });
    // Each row as a publish writes it, byte for byte.
    expect(await asOwner(`SELECT slug, translations FROM practice_problems ORDER BY slug`)).toEqual(rows.problems);
    expect((await asOwner(`SELECT body, translations FROM prep_lessons`))[0]).toEqual(rows.lesson);
    expect(await asOwner(`SELECT slug, translations FROM prep_tracks ORDER BY slug`)).toEqual(rows.tracks);
    expect(await asOwner(`SELECT title, translations FROM prep_modules ORDER BY title`)).toEqual(rows.modules);
    // Never a test's input or output, an MCQ's key, a hidden test.
    const all = JSON.stringify(await asOwner(`SELECT translations FROM practice_problems`));
    expect(all).not.toMatch(/"(correctIndex|expected|input|hidden|storedTests|weight)":/);
    for (const item of items) expect(item.translations["hi-Latn"]).toBeDefined();
    expect(await untouched()).toEqual(before);

    const again = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(again).toMatchObject({ problems: { differ: 0 }, lessons: { differ: 0 }, children: { differ: 0 }, tracks: { differ: 0, rewritten: 0 } });
  });

  it("leaves a quiz problem edited on the site, and a row whose texts changed after it was read", async () => {
    await liveWithoutHinglish();
    const q1 = (await stores().practice.problemBySlug(practiceStaff(ORG), `${LESSON}-q1`))!;
    expect((await call("PATCH", owner, `/practice-admin/problems/${q1.id}`, { editorial: "A staff fix." })).statusCode).toBe(200);
    const racing = new ContentStore(pgliteExecutor(db));
    const set = racing.setLiveText.bind(racing);
    let raced = false;
    racing.setLiveText = async (org, write) => {
      if (!raced && write.namespace === "problem" && write.text === undefined) {
        raced = true;
        await asOwner(`UPDATE practice_problems SET updated_at = updated_at + interval '1 second' WHERE id = $1`, [write.id]);
      }
      return set(org, write);
    };
    const lines: string[] = [];
    const report = await reprojectLive({ ...stores(), content: racing, orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(report.children).toMatchObject({ rows: 4, differ: 4, edited: 1 });
    expect(report.problems.changed + report.children.changed).toBe(1);
    expect(lines.join("\n")).toContain(`lesson ${LESSON}'s problem ${LESSON}-q1: its text is not as a publish wrote it (edited on the site); left`);
    expect((await stores().practice.problemBySlug(practiceStaff(ORG), `${LESSON}-q1`, { withTranslations: true }))!.translations).toEqual({});
    // The next run writes the one that changed meanwhile, and still leaves the edited one.
    const next = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(next.problems.rewritten + next.children.rewritten).toBe(1);
    expect(next.children).toMatchObject({ differ: report.children.changed + 1, edited: 1 });
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: false })).children).toMatchObject({ differ: 1, edited: 1, rewritten: 0 });
  });

  // Review of lane 1A (3 Dec 2026): the S0-S5 manifests describe dsa-cp three ways; when none describes it as the site
  // does, the Hinglish description the site has stays (never the English one in its place).
  it("keeps a track's Hinglish description when no manifest describes the track as the site does", async () => {
    await liveWithoutHinglish();
    const own = { "hi-Latn": { title: "DSA + competitive programming", description: "Pehle program se aage, C++ aur Java me." } };
    await asOwner(`UPDATE prep_tracks SET description = 'From the first program onwards, in C++ and Java.', translations = $1 WHERE slug = 'dsa-cp'`, [JSON.stringify(own)]);
    const report = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    // Its modules' Hinglish written again; the track's as it was.
    expect(report.tracks).toMatchObject({ rows: 1, differ: 1, rewritten: 1, modules: 2 });
    expect(await asOwner(`SELECT description, translations FROM prep_tracks WHERE slug = 'dsa-cp'`)).toEqual([{ description: "From the first program onwards, in C++ and Java.", translations: own }]);
    expect((await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).tracks).toMatchObject({ differ: 0 });

    // No Hinglish yet: the manifest's title, and the track's own description until a manifest gives one for it.
    await asOwner(`UPDATE prep_tracks SET translations = '{}'`);
    await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(await asOwner(`SELECT translations FROM prep_tracks WHERE slug = 'dsa-cp'`)).toEqual([
      { translations: { "hi-Latn": { title: "DSA + competitive programming", description: "From the first program onwards, in C++ and Java." } } },
    ]);
  });

  // Review of lane 1A (3 Dec 2026): the console's PUT does not lock a content-managed row's question (P10). A row whose
  // question no longer takes its texts in other languages (an MCQ's options, a test hidden) is named by the dry run
  // and left, and the run goes on; so does a write that fails.
  it("leaves a row whose question would refuse its texts in other languages, names it in the dry run too, and goes on; and a write that fails", async () => {
    await liveWithoutHinglish();
    // A staff edit to the MCQ's and to the first quiz problem's options: one fewer than their Hinglish has.
    await asOwner(`UPDATE practice_problems SET question = jsonb_set(question, '{options}', (question->'options') - 0) WHERE slug = ANY($1)`, [["apt-quant-two-numbers", `${LESSON}-q1`]]);
    const before = await asOwner<{ slug: string; translations: unknown }>(`SELECT slug, translations FROM practice_problems WHERE slug = ANY($1) ORDER BY slug`, [["apt-quant-two-numbers", `${LESSON}-q1`]]);
    const lines: string[] = [];
    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true, log: (l) => lines.push(l) });
    expect(dry).toMatchObject({
      problems: { rows: 3, differ: 3, unfit: 1, translations: 2, edited: 0 },
      children: { rows: 4, differ: 4, unfit: 1, translations: 3, edited: 0 },
      failed: 0,
    });
    expect(lines.join("\n")).toContain("problem apt-quant-two-numbers v1: the row would refuse its texts in other languages (");
    expect(lines.join("\n")).toContain(`lesson ${LESSON}'s problem ${LESSON}-q1: the row would refuse its texts in other languages (`);
    expect(lines.join("\n")).toMatch(/options: 4 of them, the question has 3/);
    expect(formatReproject(ORG, dry)).toContain("problems' editorials: 2 of 3 would be written again (0 text, 2 texts in other languages, 0 time limits, 0 search fields, 0 dry runs, 0 pictures); 1 whose row would refuse their texts in other languages");

    // The write: the rest written, those two left as they are; then the import's stages run.
    const wrote = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(wrote).toMatchObject({ problems: { rewritten: 2, unfit: 1 }, lessons: { rewritten: 1 }, children: { rewritten: 3, unfit: 1 }, tracks: { rewritten: 1 }, failed: 0 });
    expect(await asOwner(`SELECT slug, translations FROM practice_problems WHERE slug = ANY($1) ORDER BY slug`, [["apt-quant-two-numbers", `${LESSON}-q1`]])).toEqual(before);
    expect(await reprojectLive({ ...stores(), orgId: ORG, dryRun: true })).toMatchObject({ problems: { differ: 1, unfit: 1 }, children: { differ: 1, unfit: 1 }, lessons: { differ: 0 } });

    // A write that fails (the database, or a check the dry run does not know): named, counted, and the run goes on.
    await asOwner(`UPDATE practice_problems SET translations = '{}'`);
    const failing = new ContentStore(pgliteExecutor(db));
    const set = failing.setLiveText.bind(failing);
    let thrown = false;
    failing.setLiveText = async (org, write) => {
      if (!thrown && write.namespace === "problem" && write.text === undefined) {
        thrown = true;
        throw new Error("the connection was lost");
      }
      return set(org, write);
    };
    const failed: string[] = [];
    const report = await reprojectLive({ ...stores(), content: failing, orgId: ORG, dryRun: false, log: (l) => failed.push(l) });
    expect(report.failed).toBe(1);
    expect(report.problems.rewritten + report.children.rewritten).toBe(2 + 3 - 1);
    expect(failed.join("\n")).toMatch(/could not be written \(the connection was lost\); left/);
    expect(formatReproject(ORG, report)).toContain("1 could not be projected or written (listed above)");
  });
});

describe("writing a live problem's time limits and a row's search fields again (lane 2A)", () => {
  const SEO = {
    title: "Total of a list: one pass in C++ and Java",
    description: "Add up a list of gains and losses in one pass: read n values, keep a running total in a 64-bit integer, and print it in C++, Java and Python.",
    keywords: ["running total", "sum of array", "one pass", "c++ array sum"],
  };
  const question = async (slug: string) => (await asOwner<{ q: unknown }>(`SELECT question AS q FROM practice_problems WHERE slug = $1`, [slug]))[0]!.q as Record<string, unknown>;
  const seo = async (table: string, slug: string) => (await asOwner<{ seo: unknown }>(`SELECT seo FROM ${table} WHERE slug = $1`, [slug]))[0]!.seo;

  it("gives a DSA problem published before each language's time limit, and a row its item's seo, in one guarded write; nothing else of the question", async () => {
    await setUp();
    const done = await upload([dsaItem({ seo: SEO }), sqlItem(), mcqItem(), withRun({ seo: SEO })]);
    await publish(done.id);
    const now = await question(PROBLEM);
    expect(now.limits).toEqual({ timeMs: 3000, memoryMb: 256, timeMsByLanguage: { c: 1000, cpp: 1000, java: 2000, python: 3000, javascript: 2000 } });
    expect(await seo("practice_problems", PROBLEM)).toEqual(SEO);
    // As a server before lane 2A left them: the largest time limit alone, and no search fields.
    await asOwner(`UPDATE practice_problems SET question = question #- '{limits,timeMsByLanguage}', seo = NULL`);
    await asOwner(`UPDATE prep_lessons SET seo = NULL`);
    const sqlBefore = await question("sql-customer-totals");
    const mcqBefore = await question("apt-quant-two-numbers");

    const dry = await reprojectLive({ ...stores(), orgId: ORG, dryRun: true });
    expect(dry).toMatchObject({
      problems: { rows: 3, differ: 1, text: 0, translations: 0, limits: 1, seo: 1, rewritten: 0 },
      lessons: { rows: 1, differ: 1, text: 0, limits: 0, seo: 1 },
      children: { rows: 4, differ: 0 },
    });
    expect(formatReproject(ORG, dry)).toContain("problems' editorials: 1 of 3 would be written again (0 text, 0 texts in other languages, 1 time limits, 1 search fields, 0 dry runs, 0 pictures)");
    expect((await question(PROBLEM)).limits).toEqual({ timeMs: 3000, memoryMb: 256 });

    const lines: string[] = [];
    const wrote = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false, log: (l) => lines.push(l) });
    expect(wrote).toMatchObject({ problems: { rewritten: 1, changed: 0 }, lessons: { rewritten: 1 } });
    expect(lines.join("\n")).toContain(`problem ${PROBLEM} v1: time limits and search fields written again`);
    // The question as publishing wrote it, byte for byte: tests, starters and the rest untouched.
    expect(await question(PROBLEM)).toEqual(now);
    expect(await seo("practice_problems", PROBLEM)).toEqual(SEO);
    expect(await seo("prep_lessons", LESSON)).toEqual(SEO);
    // An SQL problem and an MCQ have no per-language time limits: their questions are left as they are.
    expect(await question("sql-customer-totals")).toEqual(sqlBefore);
    expect(await question("apt-quant-two-numbers")).toEqual(mcqBefore);

    const again = await reprojectLive({ ...stores(), orgId: ORG, dryRun: false });
    expect(again).toMatchObject({ problems: { differ: 0, rewritten: 0 }, lessons: { differ: 0, rewritten: 0 } });
  });

  it("refuses limits the question does not take, and limits on a lesson, before anything is written", async () => {
    await setUp();
    const done = await upload([dsaItem(), mcqItem()]);
    await publish(done.id);
    const [live] = (await stores().content.liveTexts(ORG, { after: null, limit: 10 })).items.filter((i) => i.slug === PROBLEM);
    const row = live!.row!;
    const content = stores().content;
    await expect(content.setLiveText(ORG, { namespace: "problem", id: row.id, seen: row.seen, translations: {}, limits: { timeMsByLanguage: { cobol: 1000 } } })).rejects.toThrow(/not one of the question's languages/);
    await expect(content.setLiveText(ORG, { namespace: "problem", id: row.id, seen: row.seen, translations: {}, limits: { timeMs: 50 } })).rejects.toThrow(/100 to 10,000/);
    const [mcq] = (await content.liveTexts(ORG, { after: null, limit: 10 })).items.filter((i) => i.slug === "apt-quant-two-numbers");
    await expect(content.setLiveText(ORG, { namespace: "problem", id: mcq!.row!.id, seen: mcq!.row!.seen, translations: {}, limits: { timeMs: 1000 } })).rejects.toThrow(/not code \(mcq\)/);
    await expect(content.setLiveText(ORG, { namespace: "lesson", id: row.id, seen: row.seen, translations: {}, limits: { timeMs: 1000 } })).rejects.toThrow(/a lesson has no question/);
    expect((await question(PROBLEM)).limits).toEqual({ timeMs: 3000, memoryMb: 256, timeMsByLanguage: { c: 1000, cpp: 1000, java: 2000, python: 3000, javascript: 2000 } });
  });
});
