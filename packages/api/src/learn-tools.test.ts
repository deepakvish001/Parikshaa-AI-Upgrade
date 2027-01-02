import { readFileSync } from "node:fs";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, DEFAULT_TOOL_SETTINGS } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import type { RunRequest } from "@parikshaa/runner";
import { APTITUDE_STARTER } from "./content/aptitude-starter.js";
import type { LearnLanes } from "./learn-lanes.js";
import { kitSchema, readKit } from "./learn-tools-kit.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * TP7 through the HTTP API, as `parikshaa_app` (row-level security live): aptitude's topics, timed sets and mocks and
 * lesson quizzes with the server's clock, what the console may write, the kit's file, the IDE and saved code.
 */

const S = "/practice/nit-practice";
const PASSWORD = "a long enough password";
const SAMPLE = JSON.parse(readFileSync(new URL("../../../content/practice-tools/percentages.json", import.meta.url), "utf8")) as object;

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let author: string;
let clock: number;
let runs: RunRequest[];

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBeLessThan(300);
  return res.payload === "" || res.statusCode === 204 ? null : res.json();
}
async function no(method: Method, token: string | null, url: string, status: number, payload?: object): Promise<{ error: string; message: string }> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBe(status);
  return res.json();
}
let people = 0;
const learner = async () => (await ok("POST", null, `${S}/signup`, { name: "Asha", email: `asha${++people}@example.com`, password: PASSWORD })).token as string;

/** The aptitude starter's quantitative questions as the site's problems: slug to id. */
async function questions(published = true): Promise<Map<string, string>> {
  const ids = new Map<string, string>();
  for (const q of APTITUDE_STARTER.questions.slice(0, 5)) {
    const bank = await ok("POST", owner, "/bank", { question: { maxScore: 1, rubric: [], ...q.question }, difficulty: q.difficulty });
    const problem = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: bank.id, slug: q.slug, title: q.title, editorial: q.editorial, tags: q.tags, published });
    ids.set(q.slug, problem.id);
  }
  return ids;
}
async function switches(change: { screens?: readonly string[]; features?: readonly string[] }) {
  const { config, version } = await ok("GET", owner, "/practice-admin/learn-config");
  await ok("PUT", owner, "/practice-admin/learn-config", {
    version,
    config: {
      ...(config ?? DEFAULT_LEARN_CONFIG),
      screens: config.screens.map((s: { id: string }) => (change.screens?.includes(s.id) ? { ...s, state: "on" } : s)),
      features: { ...config.features, ...Object.fromEntries((change.features ?? []).map((f) => [f, true])) },
    },
  });
}

const PRICE = "apt-quant-price-rise-then-fall";
const TAILORS = "apt-quant-two-tailors";
const topicBody = { slug: "percentages", section: "quantitative", textLanguage: "en", videoUrl: "", published: true, words: { en: { title: "Percentages", summary: "", theory: "$\\frac{1}{100}$", cheat: [] } } };
const setBody = (topicId: string | null, ids: readonly string[], change: object = {}) => ({
  kind: "set", topicId, number: 1, afterLesson: null, textLanguage: "en", title: "Set 1", summary: "", translations: {}, minutes: 10, passPercent: null, shuffle: false, instructions: null, published: true,
  items: ids.map((problemId) => ({ problemId, marks: 2, negative: 0.5 })), ...change,
});

beforeEach(async () => {
  db = await freshDatabase();
  runs = [];
  clock = Date.now();
  const wired = await wire(pgliteExecutor(db), {
    client: {} as unknown as Anthropic,
    runner: {
      run: async (r) => {
        runs.push(r);
        return { compiled: true, compileOutput: "", tests: r.tests.map((t) => ({ id: t.id, status: "passed", stdout: `ran ${t.input}`, stderr: "", timeMs: 3, memoryKb: 900 })) } as never;
      },
    },
  });
  ({ app, learnLanes: lanes } = wired);
  // The lane's clock alone, so a learner's session does not run out with a set's time.
  (lanes.base as { now: () => number }).now = () => clock;
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "editor@nit.test", "content_editor");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  author = await signIn(app, "editor@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  await ok("PUT", owner, "/practice-admin/plus", { tutorCeilingUsd: 25 });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("aptitude: a timed set", () => {
  async function ready() {
    const ids = await questions();
    await switches({ screens: ["aptitude"] });
    const topic = await ok("POST", owner, "/practice-admin/aptitude-topics", topicBody);
    const made = await ok("POST", owner, "/practice-admin/sets", setBody(topic.id, [ids.get(PRICE)!, ids.get(TAILORS)!]));
    return { ids, topic, setId: made.set.id as string };
  }

  it("is refused while the screen is off, then shows by section with the learner's standing", async () => {
    expect((await no("GET", null, `${S}/aptitude`, 403)).error).toBe("off");
    const { setId } = await ready();
    const hub = await ok("GET", null, `${S}/aptitude`);
    expect(hub).toMatchObject({ title: DEFAULT_TOOL_SETTINGS.aptitude.title, sections: [{ id: "quantitative", title: "Quantitative" }], topics: [{ slug: "percentages", theory: true, cheat: false, done: false, sets: [{ id: setId, questions: 2, minutes: 10, standing: null }] }] });
    expect((await ok("GET", null, `${S}/aptitude/topics/percentages`)).text.theory).toContain("frac");
    await no("GET", null, `${S}/aptitude/topics/nope`, 404);
    const intro = await ok("GET", null, `${S}/sets/${setId}`);
    expect(intro).toMatchObject({ maxScore: 4, negative: true, topic: { slug: "percentages" }, attempts: [] });
    expect(intro.instructions).toEqual(DEFAULT_TOOL_SETTINGS.aptitude.instructions);
    expect((await no("POST", null, `${S}/sets/${setId}/attempts`, 401)).error).toBe("sign_in_required");
  });

  it("starts once, keeps answers, gives no key before the end, and marks with solutions after", async () => {
    const { setId } = await ready();
    const asha = await learner();
    const [a, b] = await Promise.all([ok("POST", asha, `${S}/sets/${setId}/attempts`), ok("POST", asha, `${S}/sets/${setId}/attempts`)]);
    expect(a.id).toBe(b.id);
    expect(a).toMatchObject({ state: "open", result: null, answers: {} });
    expect(Date.parse(a.endsAt) - Date.parse(a.startedAt)).toBe(600_000);
    expect(JSON.stringify(a)).not.toMatch(/correctIndex|"key"|Work with multipliers/);

    await ok("PUT", asha, `${S}/set-attempts/${a.id}/answers`, { answers: { "0": "0" }, flags: [1] });
    await no("PUT", asha, `${S}/set-attempts/${a.id}/answers`, 422, { answers: { "7": "0" } });
    const other = await learner();
    await no("GET", other, `${S}/set-attempts/${a.id}`, 404);
    await no("PUT", other, `${S}/set-attempts/${a.id}/answers`, 404, { answers: { "0": "1" } });

    // Another device, or after closing the page: the same paper with its answers.
    expect(await ok("POST", asha, `${S}/sets/${setId}/attempts`)).toMatchObject({ id: a.id, answers: { "0": "0" }, flags: [1] });
    clock += 60_000;
    const done = await ok("POST", asha, `${S}/set-attempts/${a.id}/submit`, { answers: { "1": "1" } });
    expect(done).toMatchObject({ state: "done", result: { score: 1.5, maxScore: 4, percent: 37, passed: null, right: 1, wrong: 1, skipped: 0, seconds: 60, items: [{ outcome: "right", awarded: 2, key: "0", closed: false }, { outcome: "wrong", awarded: -0.5, key: "0" }] } });
    expect(done.result.items[0].solution).toContain("Work with multipliers");
    // Handed in twice: the same result, whatever came with it.
    expect((await ok("POST", asha, `${S}/set-attempts/${a.id}/submit`, { answers: { "1": "0" } })).result.score).toBe(1.5);
    expect((await no("PUT", asha, `${S}/set-attempts/${a.id}/answers`, 409, { answers: { "1": "0" } })).error).toBe("over");
    expect((await ok("GET", asha, `${S}/aptitude`)).topics[0]).toMatchObject({ done: true, sets: [{ standing: { open: false, taken: 1, best: 37 } }] });
    expect((await ok("GET", asha, `${S}/sets/${setId}`)).attempts).toMatchObject([{ id: a.id, score: 1.5, maxScore: 4 }]);
  });

  it("ends by the server's clock: a late answer is not kept, and the paper is handed in as it stood", async () => {
    const { setId } = await ready();
    const asha = await learner();
    const a = await ok("POST", asha, `${S}/sets/${setId}/attempts`);
    clock += 603_000;
    // On its way when the time ended.
    await ok("PUT", asha, `${S}/set-attempts/${a.id}/answers`, { answers: { "0": "0" } });
    clock += 3_000;
    expect((await no("PUT", asha, `${S}/set-attempts/${a.id}/answers`, 409, { answers: { "1": "0" } })).error).toBe("over");
    const done = await ok("GET", asha, `${S}/set-attempts/${a.id}`);
    expect(done).toMatchObject({ state: "done", submittedAt: a.endsAt, result: { score: 2, right: 1, skipped: 1, seconds: 600 } });
    // Starting again is a new attempt.
    expect((await ok("POST", asha, `${S}/sets/${setId}/attempts`)).id).not.toBe(a.id);
    // Left behind with the page closed: the hub counts it once its time is over, without opening it.
    expect((await ok("GET", asha, `${S}/aptitude`)).topics[0].sets[0].standing).toMatchObject({ open: true, taken: 1 });
    clock += 700_000;
    expect((await ok("GET", asha, `${S}/aptitude`)).topics[0].sets[0].standing).toMatchObject({ open: false, taken: 2 });
  });

  it("closes Sahayak while the clock runs, not after it, and never the author's hint on another problem", async () => {
    const { ids, setId } = await ready();
    const other = [...ids.keys()].find((slug) => slug !== PRICE && slug !== TAILORS)!;
    for (const slug of [PRICE, other]) await ok("PATCH", owner, `/practice-admin/problems/${ids.get(slug)!}`, { hint: "Take 100 first." });
    const asha = await learner();
    await db.exec(`RESET ROLE; UPDATE learners SET email_verified_at = now(); SET ROLE parikshaa_app`);
    await ok("POST", asha, `${S}/sets/${setId}/attempts`);
    const doubt = (slug: string) => call("POST", asha, `${S}/tutor/doubt`, { problem: slug, question: "What is 20% of 80?" });
    for (const slug of [PRICE, other]) expect((await doubt(slug)).json().error).toBe("in_timed_set");
    expect((await no("POST", asha, `${S}/problems/${PRICE}/tutor/hint`, 403, {})).error).toBe("in_timed_set");
    expect((await ok("POST", asha, `${S}/problems/${other}/tutor/hint`, {})).answer).toBe("Take 100 first.");
    // Someone else has no set running; and when the time is up it opens again (no model here: 503).
    expect((await ok("POST", await learner(), `${S}/problems/${PRICE}/tutor/hint`, {})).answer).toBe("Take 100 first.");
    clock += 10 * 60_000 + 1;
    expect((await doubt(other)).statusCode).toBe(503);
    expect((await ok("POST", asha, `${S}/problems/${PRICE}/tutor/hint`, {})).answer).toBe("Take 100 first.");
  });

  it("holds back a question of a contest running now", async () => {
    const { ids, setId } = await ready();
    const asha = await learner();
    const a = await ok("POST", asha, `${S}/sets/${setId}/attempts`);
    lanes.base.practice.liveContestProblems = async () => new Set([ids.get(PRICE)!]);
    const done = await ok("POST", asha, `${S}/set-attempts/${a.id}/submit`, { answers: { "0": "0", "1": "0" } });
    // Neither its answer, nor whether the learner had it right, nor a number that tells it.
    expect(done.result.items[0]).toEqual({ outcome: "held", awarded: null, key: null, solution: null, closed: true });
    expect(done.result.items[1]).toMatchObject({ outcome: "right", awarded: 2, key: "0", closed: false });
    expect(done.result).toMatchObject({ held: true, score: null, percent: null, passed: null, right: null, wrong: null, maxScore: 4 });
    expect((await no("POST", asha, `${S}/sets/${setId}/attempts`, 403)).error).toBe("in_live_contest");
    const standing = async () => (await ok("GET", asha, `${S}/aptitude`)).topics[0].sets[0].standing;
    expect(await standing()).toEqual({ open: false, taken: 1, best: null });
    expect((await ok("GET", asha, `${S}/aptitude/topics/percentages`)).sets[0].standing.best).toBeNull();
    expect(await ok("GET", asha, `${S}/sets/${setId}`)).toMatchObject({ standing: { best: null }, attempts: [{ id: a.id, score: null }] });
    // The contest ends: all of it opens.
    lanes.base.practice.liveContestProblems = async () => new Set();
    expect((await ok("GET", asha, `${S}/set-attempts/${a.id}`)).result).toMatchObject({ held: false, score: 4, percent: 100, items: [{ outcome: "right", key: "0" }, {}] });
    expect((await standing()).best).toBe(100);
  });

  it("is not put before learners with a question they have not met that a contest still to come has", async () => {
    const ids = await questions(false);
    const topic = await ok("POST", owner, "/practice-admin/aptitude-topics", topicBody);
    const at = (minutes: number) => new Date(clock + minutes * 60_000).toISOString();
    await ok("POST", owner, "/practice-admin/contests", { title: "Saturday round", description: "", startsAt: at(60), endsAt: at(120), problemIds: [ids.get(PRICE)!] });
    const draft = setBody(topic.id, [ids.get(PRICE)!, ids.get(TAILORS)!], { published: false });
    const made = await ok("POST", owner, "/practice-admin/sets", draft);
    const shown = await no("PUT", owner, `/practice-admin/sets/${made.set.id}`, 422, { ...draft, published: true, version: made.set.version });
    expect(shown.message).toContain("is in a contest still to come (Saturday round)");
    // Published on its own, or over: there is nothing left to give away.
    clock += 121 * 60_000;
    const live = await ok("PUT", owner, `/practice-admin/sets/${made.set.id}`, { ...draft, published: true, version: made.set.version });
    // A question the set asks already may go into a later contest, and the set is still edited.
    await ok("POST", owner, "/practice-admin/contests", { title: "Sunday round", description: "", startsAt: at(60), endsAt: at(120), problemIds: [ids.get(PRICE)!] });
    await ok("PUT", owner, `/practice-admin/sets/${made.set.id}`, { ...draft, published: true, title: "Set One", version: live.set.version });
  });

  it("does not start a set with a question of a practice contest running now", async () => {
    const { ids, setId } = await ready();
    const asha = await learner();
    await db.exec(`RESET ROLE`);
    await db.query(`INSERT INTO contests (org_id, id, slug, title, description, starts_at, ends_at, problem_ids) SELECT org_id, 'ct-1', 'now', 'Now', '', now() - interval '1 hour', now() + interval '1 hour', ARRAY[id] FROM practice_problems WHERE id = $1`, [ids.get(PRICE)]);
    await db.exec(`SET ROLE parikshaa_app`);
    expect((await no("POST", asha, `${S}/sets/${setId}/attempts`, 403)).error).toBe("in_live_contest");
  });

  it("closes a section's sets with the section, and lets a paper under way be finished", async () => {
    const { setId } = await ready();
    const asha = await learner();
    const a = await ok("POST", asha, `${S}/sets/${setId}/attempts`);
    const { aptitude } = DEFAULT_TOOL_SETTINGS;
    await ok("PUT", owner, "/practice-admin/practice-tools/settings", { version: 0, settings: { ...DEFAULT_TOOL_SETTINGS, aptitude: { ...aptitude, sections: aptitude.sections.map((s) => ({ ...s, on: s.id !== "quantitative" })) } } });
    await no("GET", asha, `${S}/aptitude/topics/percentages`, 404);
    await no("GET", asha, `${S}/sets/${setId}`, 404);
    await no("POST", await learner(), `${S}/sets/${setId}/attempts`, 404);
    await ok("PUT", asha, `${S}/set-attempts/${a.id}/answers`, { answers: { "0": "0" } });
    expect((await ok("POST", asha, `${S}/set-attempts/${a.id}/submit`, { answers: {} })).result.score).toBe(2);
  });

  it("refuses an answer the database cannot keep, in words", async () => {
    const { setId } = await ready();
    const asha = await learner();
    const a = await ok("POST", asha, `${S}/sets/${setId}/attempts`);
    for (const bad of ["a\u0000", "a\ud800"]) {
      await no("PUT", asha, `${S}/set-attempts/${a.id}/answers`, 400, { answers: { "0": bad } });
      await no("POST", asha, `${S}/set-attempts/${a.id}/submit`, 400, { answers: { "0": bad } });
    }
    await ok("PUT", asha, `${S}/set-attempts/${a.id}/answers`, { answers: { "0": "−1,250.5 ½" } });
  });
});

describe("a lesson's quizzes", () => {
  it("follow their lesson while the feature is on, with no time limit", async () => {
    const ids = await questions(false);
    const lesson = await ok("POST", owner, "/practice-admin/lessons", { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    const quiz = await ok("POST", owner, "/practice-admin/sets", setBody(null, [ids.get(PRICE)!], { kind: "module_quiz", number: null, afterLesson: lesson.slug, minutes: null, passPercent: 50, title: "Queues quiz" }));
    expect((await no("GET", null, `${S}/lessons/${lesson.slug}/quizzes`, 403)).error).toBe("off");
    await switches({ features: ["moduleQuizzes"] });
    expect(await ok("GET", null, `${S}/lessons/${lesson.slug}/quizzes`)).toMatchObject({ quizzes: [{ id: quiz.set.id, kind: "module_quiz", minutes: null, questions: 1 }] });
    expect(await ok("GET", null, `${S}/lessons/other/quizzes`)).toEqual({ quizzes: [] });
    const asha = await learner();
    // Its question is not shown to learners anywhere else.
    const a = await ok("POST", asha, `${S}/sets/${quiz.set.id}/attempts`);
    expect(a.endsAt).toBeNull();
    expect((await ok("POST", asha, `${S}/set-attempts/${a.id}/submit`, { answers: { "0": "0" } })).result).toMatchObject({ percent: 100, passed: true });
    expect((await no("POST", owner, "/practice-admin/sets", 409, setBody(null, [ids.get(PRICE)!], { kind: "module_quiz", number: null, afterLesson: lesson.slug, minutes: null }))).error).toBe("taken");
  });
});

describe("the console", () => {
  it("lets an editor write what learners do not see, and asks for more to show it", async () => {
    const ids = await questions();
    const draft = await ok("POST", author, "/practice-admin/aptitude-topics", { ...topicBody, published: false });
    await no("PUT", author, `/practice-admin/aptitude-topics/${draft.id}`, 403, { ...topicBody, version: 1 });
    await no("POST", author, "/practice-admin/sets", 403, setBody(draft.id, [ids.get(PRICE)!]));
    const set = await ok("POST", author, "/practice-admin/sets", setBody(draft.id, [ids.get(PRICE)!], { published: false }));
    expect(set.items[0].question).toMatchObject({ slug: PRICE, kind: "mcq" });
    await no("DELETE", author, `/practice-admin/sets/${set.set.id}`, 403);
    await ok("PUT", owner, `/practice-admin/sets/${set.set.id}`, { ...setBody(draft.id, [ids.get(PRICE)!]), version: 1 });
    expect((await no("PUT", owner, `/practice-admin/sets/${set.set.id}`, 409, { ...setBody(draft.id, [ids.get(PRICE)!]), version: 1 })).error).toBe("stale");
    await no("PUT", author, `/practice-admin/sets/${set.set.id}`, 403, { ...setBody(draft.id, [ids.get(PRICE)!], { published: false }), version: 2 });
    expect((await no("DELETE", owner, `/practice-admin/aptitude-topics/${draft.id}`, 409)).error).toBe("in_use");
    await no("GET", await learner(), "/practice-admin/practice-tools", 401);
    const audit = JSON.stringify(await ok("GET", owner, "/audit"));
    for (const action of ["learn.aptitude_topic_created", "learn.set_created", "learn.set_saved"]) expect(audit).toContain(action);
  });

  it("names what is wrong", async () => {
    const ids = await questions();
    const code = await ok("POST", owner, "/bank", { question: { kind: "code", stem: "Add", maxScore: 1, rubric: [], language: "python", tests: [{ id: "t", input: "1", expected: "1", hidden: true, weight: 1 }] }, difficulty: "easy" });
    const problem = await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: code.id });
    expect((await no("POST", owner, "/practice-admin/aptitude-topics", 422, { ...topicBody, section: "art", words: { en: { title: "X", theory: "costs $5" } } })).message).toMatch(/section: one of.*a \$ is not closed/);
    const topic = await ok("POST", owner, "/practice-admin/aptitude-topics", topicBody);
    const wrong = await no("POST", owner, "/practice-admin/sets", 422, setBody(topic.id, [problem.id, ids.get(PRICE)!], { number: 9, minutes: null }));
    expect(wrong.message).toMatch(/number: 1 to 4; minutes: .*is a code problem/);
    expect((await no("POST", owner, "/practice-admin/sets", 422, setBody(topic.id, []))).message).toContain("at least one");
    expect((await ok("GET", owner, "/practice-admin/set-questions?q=price")).questions.map((q: { slug: string }) => q.slug)).toContain(PRICE);
    await ok("POST", owner, "/practice-admin/sets", setBody(topic.id, [ids.get(PRICE)!]));
    // A site's settings keep the sections its topics are in.
    const settings = { ...DEFAULT_TOOL_SETTINGS, aptitude: { ...DEFAULT_TOOL_SETTINGS.aptitude, sections: [{ id: "logical", title: "Logic", on: true }] } };
    expect((await no("PUT", owner, "/practice-admin/practice-tools/settings", 422, { settings, version: 0 })).message).toContain("move it first");
  });

  it("brings in the kit's sample: checked first, hidden, and the same twice", async () => {
    expect(readKit(SAMPLE).problems).toEqual([]);
    const missing = await ok("POST", author, "/practice-admin/practice-tools/import", { kit: SAMPLE, dryRun: false });
    expect(missing).toMatchObject({ written: false });
    expect(missing.problems[0]).toContain("is not on the site");
    await questions();
    expect(await ok("POST", author, "/practice-admin/practice-tools/import", { kit: SAMPLE, dryRun: true })).toMatchObject({ problems: [], written: false, changes: [] });
    expect(await ok("POST", author, "/practice-admin/practice-tools/import", { kit: SAMPLE, dryRun: false })).toMatchObject({ written: true, makes: ["topic percentages", "percentages set 1", "percentages mock 1"], changes: [] });
    expect(await ok("POST", author, "/practice-admin/practice-tools/import", { kit: SAMPLE, dryRun: false })).toMatchObject({ written: true, makes: [] });
    const all = await ok("GET", author, "/practice-admin/practice-tools");
    expect(all.topics).toMatchObject([{ slug: "percentages", published: false, version: 2, texts: [{ theory: true, cheat: 3 }] }]);
    expect(all.sets).toMatchObject([{ kind: "set", questions: 3 }, { kind: "mock", questions: 2, maxScore: 4, shuffle: true, passPercent: 60 }]);
    for (const slug of ["questions", "misses"]) expect((await no("POST", owner, "/practice-admin/aptitude-topics", 422, { ...topicBody, slug })).message).toContain("a page of its own");
    expect((await ok("POST", author, "/practice-admin/practice-tools/import", { kit: { schema: "x" }, dryRun: false })).problems.length).toBeGreaterThan(0);
  });
});

describe("a file over what is there", () => {
  const IMPORT = "/practice-admin/practice-tools/import";
  const file = (topics: readonly object[], quizzes: readonly object[] = []) => ({ schema: "parikshaa.content/practice-tools@1", topics, quizzes });
  const page = (slug: string, change: object = {}) => ({ slug, section: "quantitative", text: { title: slug }, ...change });

  it("is written whole or not at all, and says first who may not change what learners see", async () => {
    await questions();
    await ok("POST", owner, "/practice-admin/aptitude-topics", topicBody);
    const kit = file([page("ages"), page("percentages")]);
    for (const dryRun of [true, false]) {
      const report = await ok("POST", author, IMPORT, { kit, dryRun });
      expect(report).toMatchObject({ written: false, makes: ["topic ages"], changes: ["topic percentages"] });
      expect(report.problems).toEqual([expect.stringMatching(/^topic percentages is shown to learners.*content:publish/)]);
    }
    const slugs = async () => (await ok("GET", owner, "/practice-admin/practice-tools")).topics.map((t: { slug: string }) => t.slug);
    expect(await slugs()).toEqual(["percentages"]);
    // Refused half-way, after the first topic is written (someone else saved the second between): none of it stays.
    const topics = lanes.aptitude.store.topics.bind(lanes.aptitude.store);
    lanes.aptitude.store.topics = async (scope) => (await topics(scope)).map((t) => ({ ...t, version: t.version + 1 }));
    expect((await no("POST", owner, IMPORT, 409, { kit, dryRun: false })).error).toBe("stale");
    lanes.aptitude.store.topics = topics;
    expect(await slugs()).toEqual(["percentages"]);
    expect(await ok("POST", owner, IMPORT, { kit, dryRun: false })).toMatchObject({ problems: [], written: true });
    expect(await slugs()).toEqual(["percentages", "ages"]);
    expect(JSON.stringify(await ok("GET", owner, "/audit")).match(/learn\.tools_imported/g)).toHaveLength(1);
  });

  it("keeps the other language and the video when the file has none", async () => {
    const ids = await questions();
    const hinglish = { title: "Pratishat", summary: "", theory: "Sau me se", cheat: [] };
    const topic = await ok("POST", owner, "/practice-admin/aptitude-topics", { ...topicBody, videoUrl: "https://video.example/1", words: { ...topicBody.words, "hi-Latn": hinglish } });
    const set = await ok("POST", owner, "/practice-admin/sets", setBody(topic.id, [ids.get(PRICE)!], { translations: { "hi-Latn": { title: "Pehla set", summary: "Chhota" } } }));
    const sets = (change: object = {}) => [{ number: 1, minutes: 5, title: "First", questions: [PRICE], ...change }];
    await ok("POST", owner, IMPORT, { kit: file([page("percentages", { sets: sets() })]), dryRun: false });
    expect(await ok("GET", owner, `/practice-admin/aptitude-topics/${topic.id}`)).toMatchObject({ published: true, videoUrl: "https://video.example/1", words: { en: { title: "percentages", theory: "" }, "hi-Latn": hinglish } });
    const read = async () => (await ok("GET", owner, `/practice-admin/sets/${set.set.id}`)).set;
    expect(await read()).toMatchObject({ title: "First", minutes: 5, published: true, translations: { "hi-Latn": { title: "Pehla set", summary: "Chhota" } } });
    // Named in the file, they are the file's.
    await ok("POST", owner, IMPORT, { kit: file([page("percentages", { videoUrl: "", otherText: { title: "Naya" }, sets: sets({ hinglish: { title: "Naya set" } }) })]), dryRun: false });
    expect(await ok("GET", owner, `/practice-admin/aptitude-topics/${topic.id}`)).toMatchObject({ videoUrl: "", words: { "hi-Latn": { title: "Naya", theory: "" } } });
    expect((await read()).translations).toEqual({ "hi-Latn": { title: "Naya set", summary: "Chhota" } });
  });
});

describe("the kit's file", () => {
  it("has its schema written down, and names what is wrong before a site is asked", () => {
    // Out of date? npm run build && node scripts/practice-tools-validate.mjs --schema
    expect(readFileSync(new URL("../../../docs/content/practice-tools/practice-tools.schema.json", import.meta.url), "utf8")).toBe(kitSchema());
    const topic = { slug: "ages", section: "quantitative", text: { title: "Ages", theory: "costs $5" }, sets: [{ number: 1, minutes: 5, questions: ["a", "a"] }, { number: 1, minutes: 5, questions: [{ slug: "b", marks: 1, negative: 2 }] }] };
    const { problems } = readKit({ schema: "parikshaa.content/practice-tools@1", topics: [topic, topic] });
    expect(problems.join("\n")).toMatch(/ages is there twice[^]*a \$ is not closed[^]*set 1 is there twice[^]*a is asked twice[^]*b takes away more/);
    expect(readKit({ schema: "parikshaa.content/practice-tools@1", topics: [{ slug: "questions", section: "logical", text: { title: "Q" } }] }).problems).toEqual([expect.stringContaining("a page of its own")]);
    expect(readKit({ schema: "parikshaa.content/practice-tools@1", topics: [{ ...topic, extra: 1 }] }).kit).toBeNull();
  });
});

describe("the IDE and saved code", () => {
  it("runs in the languages the site offers, only for a learner", async () => {
    await no("GET", null, `${S}/ide`, 403);
    await switches({ screens: ["ide", "saved-code"] });
    const { aptitude, coreCs } = DEFAULT_TOOL_SETTINGS;
    await ok("PUT", owner, "/practice-admin/practice-tools/settings", { version: 0, settings: { aptitude, coreCs, ide: { languages: ["python", "cpp"], starters: { python: "print('hi')\n" } } } });
    const offered = await ok("GET", null, `${S}/ide`);
    expect(offered.languages.map((l: { id: string }) => l.id)).toEqual(["python", "cpp"]);
    expect(offered.languages[0].starter).toBe("print('hi')\n");
    await no("POST", null, `${S}/ide/run`, 401, { language: "python", source: "x" });
    const asha = await learner();
    expect(await ok("POST", asha, `${S}/ide/run`, { language: "python", source: "x", input: "5" })).toMatchObject({ compiled: true, results: [{ status: "ran", stdout: "ran 5" }] });
    expect(runs).toHaveLength(1);
    expect((await no("POST", asha, `${S}/ide/run`, 409, { language: "java", source: "x" })).error).toBe("language_not_offered");
  });

  it("saves files in folders for their owner alone, and forgets them with the account", async () => {
    await switches({ screens: ["saved-code"] });
    const asha = await learner();
    const folder = await ok("POST", asha, `${S}/saved-code/folders`, { name: " Graphs " });
    const body = { id: "f-1", folderId: folder.id, title: "BFS", language: "cpp", source: "int main(){}", input: "" };
    expect((await call("POST", asha, `${S}/saved-code/files`, body)).statusCode).toBe(201);
    expect((await call("POST", asha, `${S}/saved-code/files`, body)).statusCode).toBe(200);
    expect(await ok("GET", asha, `${S}/saved-code`)).toMatchObject({ folders: [{ name: "Graphs", files: 1 }], files: [{ id: "f-1", version: 1, bytes: 12 }] });
    await ok("PATCH", asha, `${S}/saved-code/files/f-1`, { version: 1, source: "// two" });
    expect((await no("PATCH", asha, `${S}/saved-code/files/f-1`, 409, { version: 1, source: "// three" })).error).toBe("stale");
    for (const bad of ["\u0000", "a\ud800"]) {
      await no("POST", asha, `${S}/saved-code/folders`, 400, { name: bad });
      await no("PATCH", asha, `${S}/saved-code/folders/${folder.id}`, 400, { name: bad });
      await no("POST", asha, `${S}/saved-code/files`, 400, { ...body, id: "f-2", title: bad });
      await no("PATCH", asha, `${S}/saved-code/files/f-1`, 400, { version: 2, title: bad });
    }
    const other = await learner();
    await no("GET", other, `${S}/saved-code/files/f-1`, 404);
    expect(await ok("GET", other, `${S}/saved-code`)).toEqual({ folders: [], files: [] });
    await ok("DELETE", asha, `${S}/saved-code/folders/${folder.id}`);
    expect(await ok("GET", asha, `${S}/saved-code/files/f-1`)).toMatchObject({ folderId: null, source: "// two" });
    await ok("DELETE", asha, `${S}/me`);
    await db.exec(`RESET ROLE`);
    expect((await db.query(`SELECT 1 FROM learn_saved_code`)).rows).toEqual([]);
    await db.exec(`SET ROLE parikshaa_app`);
    await ok("DELETE", other, `${S}/saved-code/files/nope`);
  });
});
