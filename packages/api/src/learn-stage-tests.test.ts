import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, EMPTY_PROBLEM_EXTRAS, type CodeQuestion, type OrgId, type StageTestAttemptView, type StageTestList } from "@parikshaa/core";
import { RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { LearnStageTestsStore, learnScoped, pgliteExecutor, PracticeStore, practiceLearner, PrepStore, readLearnerData, practiceStaff, VisualStore, type StageTestDraft } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Stage tests over the HTTP API, as `parikshaa_app`, so row-level security is live: a reserved problem is met in its
 * attempt alone; the clock is the server's (the test's here); a retake has other problems; the result with what to go
 * over again; a practice contest listed apart, with its one set given again; the switch.
 */
const MIN = 60_000;
const S = "/practice/nit-practice";
const T = `${S}/stage-tests`;
let now = Date.parse("2026-12-20T10:00:00Z");
const SECRET_WORDS = ["reserved-a1", "reserved-a2", "reserved-b1", "reserved-b2", "Kept back"];

/** WRONG fails; anything else passes. While `held`, the judge does not answer until it is let go. */
let held: Promise<void> | null = null;
let reached: (() => void) | null = null;
/** The judge has no room: it turns every program away. */
let down = false;
const runner: CodeRunner = {
  run: async (request: RunRequest): Promise<RunResult> => {
    if (down) throw new RunnerUnavailable("away");
    reached?.();
    if (held !== null) await held;
    return { compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: request.source.includes("WRONG") ? ("wrong_answer" as const) : ("passed" as const), timeMs: 5, memoryKb: 100, stdout: "", stderr: "" })) };
  },
};

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
let practice: PracticeStore;
let store: LearnStageTestsStore;
let draft: StageTestDraft;
const token: Record<string, string> = {};
const learnerId: Record<string, string> = {};
const problem: Record<string, string> = {};

const call = (method: string, url: string, who: string | null, body?: object) =>
  app.inject({ method: method as "GET", url, headers: who === null ? {} : bearer(who), ...(body === undefined ? {} : { payload: body }) });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ok = async <A = any>(method: string, url: string, who: string | null, body?: object): Promise<A> => {
  const res = await call(method, url, who, body);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? (null as A) : (res.json() as A);
};
const refused = async (status: number, error: string, method: string, url: string, who: string | null, body?: object) => {
  const res = await call(method, url, who, body);
  expect([res.statusCode, (res.json() as { error: string }).error], `${method} ${url}: ${res.payload}`).toEqual([status, error]);
};
const asOwner = async (text: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  try {
    return (await db.query<Record<string, unknown>>(text, params)).rows;
  } finally {
    await db.exec("SET ROLE parikshaa_app");
  }
};
const question = (stem: string): CodeQuestion => ({
  id: stem as never,
  kind: "code",
  stem,
  maxScore: 100,
  rubric: [],
  language: "python",
  languages: ["python"],
  tests: [{ id: "s1", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h2", input: "HIDDEN", expected: "2", hidden: true, weight: 1 }],
});
const add = async (slug: string, more: { reserved?: boolean; related?: string[]; title?: string } = {}) => {
  const saved = await practice.addProblem(org, {
    slug,
    title: more.title ?? `The ${slug}`,
    question: question(slug),
    difficulty: "easy",
    tags: ["two-pointers"],
    editorial: `How ${slug} is solved.`,
    hint: `A hint for ${slug}`,
    fromBank: null,
    position: 0,
    published: more.reserved !== true,
    reserved: more.reserved === true,
    extras: { ...EMPTY_PROBLEM_EXTRAS, hints: [`A hint for ${slug}`], related: more.related ?? [] },
    translations: { "hi-Latn": { title: `${slug} hinglish me`, stem: slug, editorial: `${slug} aise hal hota hai.`, hint: "" } } as never,
  });
  problem[slug] = saved.id;
  return saved.id;
};
const submit = (who: string, attempt: string, slug: string, answer = "print(1)") => call("POST", `${T}/attempts/${attempt}/problems/${slug}/submit`, token[who]!, { answer, language: "python" });
const attemptOf = (who: string, id: string, query = "") => ok<StageTestAttemptView>("GET", `${T}/attempts/${id}${query}`, token[who]!);

beforeAll(async () => {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  for (const name of ["Asha", "Bala", "Chitra", "Dev", "Esha", "Farah", "Gopal", "Hema"]) {
    const made = await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" });
    token[name] = made.token;
    learnerId[name] = made.learner.id;
  }
  practice = new PracticeStore(sql);
  store = new LearnStageTestsStore(sql);
  for (const slug of ["loop-1", "loop-2", "loop-3", "loop-4", "array-1", "array-2"]) await add(slug);
  await add("reserved-a1", { reserved: true, related: ["loop-2"], title: "Kept back one" });
  await add("reserved-a2", { reserved: true, related: ["loop-1", "array-1"], title: "Kept back two" });
  await add("reserved-b1", { reserved: true, title: "Kept back three" });
  await add("reserved-b2", { reserved: true, title: "Kept back four" });
  const lesson = async (slug: string) => (await ok("POST", "/practice-admin/lessons", owner, { slug, title: `Chapter ${slug}`, body: "Text.", estMinutes: 5, published: true })).id as string;
  const [loops, arrays] = [await lesson("for-loop"), await lesson("arrays-intro")];
  const items = (id: string, slugs: string[]) => [{ lessonId: id }, ...slugs.map((s) => ({ problemId: problem[s]! }))];
  const track = await ok("POST", "/practice-admin/tracks", owner, {
    slug: "dsa-cp", title: "DSA", description: "", published: true,
    modules: [{ title: "Doing it again: loops", items: [...items(loops, ["loop-1", "loop-2", "loop-3", "loop-4"]), ...items(arrays, ["array-1", "array-2"])] }],
  });
  draft = {
    id: "checkpoint-s1", kind: "test", trackId: track.id, afterModule: "s1-loops", stage: "S1", position: 5, title: "S1 test", textLanguage: "en", titles: { "hi-Latn": "S1 ka test" },
    minutes: 60, passPercent: 80, sets: [[problem["reserved-a1"]!, problem["reserved-a2"]!], [problem["reserved-b1"]!, problem["reserved-b2"]!]],
  };
  await store.saveTests(org, [draft]);
}, 60_000);

afterAll(async () => {
  await app.close();
  await db.close();
});

describe("a reserved problem outside an attempt", () => {
  it("is found nowhere by a learner: not by its address, nor in a list, a search, a count or a random pick", async () => {
    for (const slug of ["reserved-a1", "reserved-b1"])
      for (const [method, path, body] of [
        ["GET", "", undefined],
        ["GET", "/submissions", undefined],
        ["GET", "/visuals/walk", undefined],
        ["POST", "/run", { language: "python", source: "print(1)" }],
        ["POST", "/submit", { answer: "print(1)", language: "python" }],
        ["POST", "/predict", { choice: 1 }],
        ["PUT", "/reaction", { value: 1 }],
      ] as const)
        await refused(404, "not_found", method, `${S}/problems/${slug}${path}`, token["Asha"]!, body);
    for (const url of [`${S}/problems`, `${S}/tracks`, `${S}/tracks/dsa-cp`, `${S}/potd`, `${S}/progress`, `${S}/search?q=kept+back`, `${S}/search?q=reserved`, `${S}/problems/loop-1`, `${S}/home`, `${S}/catalog`, `${S}/companies`]) {
      const res = await call("GET", url, token["Asha"]!);
      expect(res.statusCode, url).toBe(200);
      for (const word of SECRET_WORDS) expect(res.payload, url).not.toContain(word);
    }
    const sitemap = await lanes.public.sitemap((await practice.siteOf(org))!);
    for (const word of SECRET_WORDS) expect(sitemap).not.toContain(word);
    expect((await ok("GET", `${S}/problems`, null)).problems).toHaveLength(6);
    expect((await ok("GET", `${S}/progress`, token["Asha"]!)).available.total).toBe(6);
    // Row-level security says the same of the row itself.
    expect(await practice.problemBySlug(practiceLearner(org, learnerId["Asha"]!), "reserved-a1")).toBeNull();
  });

  it("is marked for staff, and no switch of theirs puts it before learners", async () => {
    const { problems } = await ok<{ problems: { id: string; slug: string; reserved?: boolean; published: boolean }[] }>("GET", "/practice-admin/problems", owner);
    expect(problems.filter((p) => p.reserved).map((p) => p.slug).sort()).toEqual(["reserved-a1", "reserved-a2", "reserved-b1", "reserved-b2"]);
    expect(problems.find((p) => p.slug === "loop-1")).not.toHaveProperty("reserved");
    const id = problem["reserved-a1"]!;
    await refused(409, "reserved", "PATCH", `/practice-admin/problems/${id}`, owner, { published: true });
    // What does not show it is saved, and it stays reserved.
    expect(await ok("PATCH", `/practice-admin/problems/${id}`, owner, { difficulty: "medium" })).toMatchObject({ difficulty: "medium", published: false, reserved: true });
    await refused(409, "reserved", "POST", "/practice-admin/contests", owner, { title: "Cup", description: "", startsAt: "2026-12-21T10:00:00Z", endsAt: "2026-12-21T12:00:00Z", problemIds: [id] });
    await refused(409, "reserved", "POST", "/practice-admin/tracks", owner, { slug: "other", title: "Other", description: "", published: true, modules: [{ title: "M", items: [{ problemId: id }] }] });
    expect((await call("PUT", "/practice-admin/potd/2026-12-21", owner, { problemId: id })).statusCode).toBeGreaterThanOrEqual(400);
    // A track shown again shows its own problems, and the row's check holds whatever the code does.
    await new PrepStore(pgliteExecutor(db)).setTrackContentPublished(org, "dsa-cp", true);
    await expect(asOwner(`UPDATE practice_problems SET published = true WHERE id = $1`, [id])).rejects.toThrow(/practice_problems_reserved_hidden/);
  });
});

describe("an attempt", () => {
  let first = "";

  it("is listed by stage with the learner's standing, in the reading language", async () => {
    const list = await ok<StageTestList>("GET", T, null);
    expect(list).toEqual({
      running: null,
      contests: [],
      stages: [{
        stage: "S1", title: "Foundations 1: variables, input, decisions and loops", track: "dsa-cp",
        stageTests: [{ id: "checkpoint-s1", kind: "test", title: "S1 test", textLanguage: "en", afterModule: expect.any(String), minutes: 60, problems: 2, passPercent: 80, need: 2, sets: 2, attempts: 0, passed: false, best: null, last: null }],
      }],
    });
    expect((await ok<StageTestList>("GET", `${T}?textLang=hi-Latn`, token["Asha"]!)).stages[0]).toMatchObject({ title: expect.stringMatching(/^Neev 1/), stageTests: [{ title: "S1 ka test", textLanguage: "hi-Latn" }] });
    await refused(401, "sign_in_required", "POST", `${T}/checkpoint-s1/start`, null);
    await refused(404, "not_found", "POST", `${T}/checkpoint-s9/start`, token["Asha"]!);
  });

  it("is one, however many starts come at once, and gives the first try's problems with no help", async () => {
    const starts = await Promise.all([1, 2, 3].map(() => call("POST", `${T}/checkpoint-s1/start`, token["Asha"]!)));
    expect(starts.map((r) => r.statusCode).sort()).toEqual([200, 200, 201]);
    const ids = new Set(starts.map((r) => (r.json() as StageTestAttemptView).id));
    expect(ids.size).toBe(1);
    [first] = [...ids] as [string];
    const view = starts[0]!.json() as StageTestAttemptView;
    expect(view).toMatchObject({ state: "running", set: 1, need: 2, minutes: 60, result: null, startedAt: "2026-12-20T10:00:00.000Z", endsAt: "2026-12-20T11:00:00.000Z", now: "2026-12-20T10:00:00.000Z" });
    expect(view.problems.map((p) => [p.slug, p.status, p.tries])).toEqual([["reserved-a1", null, 0], ["reserved-a2", null, 0]]);
    expect((await ok<StageTestList>("GET", T, token["Asha"]!)).running).toMatchObject({ attemptId: first, testId: "checkpoint-s1", title: "S1 test" });

    const p = await ok("GET", `${T}/attempts/${first}/problems/reserved-a1`, token["Asha"]!);
    expect(p).toMatchObject({ slug: "reserved-a1", title: "Kept back one", editorial: null, editorialLocked: true, hints: [], hintCount: 0, tags: [], companies: [], similar: [], approaches: [], followUps: [], doubts: [], facts: [], predict: null, video: null, visuals: [], seo: null, status: null });
    expect(JSON.stringify(p)).not.toMatch(/HIDDEN|How reserved|A hint/);
    expect(await ok("GET", `${T}/attempts/${first}/problems/reserved-a1?textLang=hi-Latn`, token["Asha"]!)).toMatchObject({ title: "reserved-a1 hinglish me", textLanguage: "hi-Latn" });
    await refused(403, "editorial_locked", "GET", `${T}/attempts/${first}/problems/reserved-a1/visuals/walk`, token["Asha"]!);
    // A scene comes with the statement, so it is there while the test runs; and nowhere outside the attempt.
    const store = new VisualStore(pgliteExecutor(db));
    const [{ id: problemId }] = (await asOwner(`SELECT id FROM practice_problems WHERE slug = 'reserved-a1'`)) as [{ id: string }];
    const doc = { schema: "parikshaa.visual/scene@1" };
    const scene = { key: "scene", kind: "scene", source: "authored", lockedWith: "statement", alt: { en: "The picture under it" }, size: { w: 640, h: 360 }, doc, hash: "c".repeat(64), bytes: 40, frames: 1 } as const;
    await store.replaceFor(pgliteExecutor(db), org, { kind: "problem", id: problemId }, { slug: "reserved-a1", version: 1 }, [scene]);
    expect((await ok("GET", `${T}/attempts/${first}/problems/reserved-a1`, token["Asha"]!)).visuals).toMatchObject([{ key: "scene", kind: "scene" }]);
    expect(await ok("GET", `${T}/attempts/${first}/problems/reserved-a1/visuals/scene`, token["Asha"]!)).toMatchObject({ kind: "scene", doc });
    await refused(404, "not_found", "GET", `${T}/attempts/${first}/problems/reserved-a1/visuals/scene`, token["Bala"]!);
    await refused(404, "not_found", "GET", `${S}/problems/reserved-a1/visuals/scene`, token["Asha"]!);
  });

  it("opens its set to its own learner alone, and to nobody by another way", async () => {
    // The other set, a practice problem, another learner, a visitor.
    await refused(404, "not_found", "GET", `${T}/attempts/${first}/problems/reserved-b1`, token["Asha"]!);
    await refused(404, "not_found", "GET", `${T}/attempts/${first}/problems/loop-1`, token["Asha"]!);
    await refused(404, "not_found", "POST", `${T}/attempts/${first}/problems/reserved-b1/run`, token["Asha"]!, { language: "python", source: "print(1)" });
    for (const path of ["", "/problems/reserved-a1", "/problems/reserved-a1/submissions"]) await refused(404, "not_found", "GET", `${T}/attempts/${first}${path}`, token["Bala"]!);
    await refused(404, "not_found", "POST", `${T}/attempts/${first}/finish`, token["Bala"]!);
    expect((await submit("Bala", first, "reserved-a1")).statusCode).toBe(404);
    await refused(401, "sign_in_required", "GET", `${T}/attempts/${first}/problems/reserved-a1`, null);
    // Its own page in practice stays shut meanwhile.
    await refused(404, "not_found", "GET", `${S}/problems/reserved-a1`, token["Asha"]!);
    // The rows: another learner's scope reads none, and no learner's scope writes one.
    const sql = pgliteExecutor(db);
    const rows = (who: string) => learnScoped(sql, practiceLearner(org, learnerId[who]!), (tx) => tx.query(`SELECT 1 FROM prep_checkpoint_attempts`));
    expect([(await rows("Asha")).length, (await rows("Bala")).length]).toEqual([1, 0]);
    await learnScoped(sql, practiceLearner(org, learnerId["Asha"]!), (tx) => tx.query(`UPDATE prep_checkpoint_attempts SET ends_at = ends_at + interval '1 day'`));
    expect((await attemptOf("Asha", first)).endsAt).toBe("2026-12-20T11:00:00.000Z");
  });

  it("runs and judges as practice does, pays nothing, keeps the day's streak, and shows in none of practice's records", async () => {
    now += 10 * MIN;
    expect(await ok("POST", `${T}/attempts/${first}/problems/reserved-a1/run`, token["Asha"]!, { language: "python", source: "print(1)" })).toMatchObject({ compiled: true, results: [{ status: "passed" }] });
    const wrong = await submit("Asha", first, "reserved-a1", "WRONG");
    expect(wrong.json()).toMatchObject({ status: "wrong_answer", firstSolve: false });
    now += 1000;
    const right = (await submit("Asha", first, "reserved-a1")).json() as Record<string, unknown>;
    expect(right).toMatchObject({ status: "passed", firstSolve: true });
    expect(right).not.toHaveProperty("reward");
    now += 1000;
    expect((await submit("Asha", first, "reserved-a1")).json()).toMatchObject({ firstSolve: false });
    expect((await attemptOf("Asha", first)).problems[0]).toMatchObject({ status: "solved", tries: 3, verdict: "passed", solvedAfter: 601 });
    const mine = await ok("GET", `${T}/attempts/${first}/problems/reserved-a1/submissions`, token["Asha"]!);
    expect(mine.submissions.map((s: { answer: string; status: string }) => [s.answer, s.status])).toContainEqual(["WRONG", "wrong_answer"]);

    expect(await asOwner(`SELECT rule FROM prep_coins WHERE learner_id = $1 AND rule NOT IN ('checkin', 'streak')`, [learnerId["Asha"]])).toEqual([]);
    expect(await asOwner(`SELECT 1 FROM practice_submissions UNION ALL SELECT 1 FROM prep_cards`)).toEqual([]);
    const progress = await ok("GET", `${S}/progress`, token["Asha"]!);
    expect(progress).toMatchObject({ solved: { total: 0 }, recent: [], streak: 1 });
    for (const url of [`${S}/home`, `${S}/progress`, `${S}/revise`, `${S}/problems`]) for (const word of SECRET_WORDS) expect((await call("GET", url, token["Asha"]!)).payload, url).not.toContain(word);
  });

  it("waits while questions on the learner's own code are open: nothing runs, and nothing is kept as sent", async () => {
    const kept = lanes.base.practice.questionsOpen;
    lanes.base.practice.questionsOpen = async (_org, who) => who === learnerId["Asha"];
    try {
      const at = `${T}/attempts/${first}/problems/reserved-a2`;
      await refused(409, "questions_open", "POST", `${at}/run`, token["Asha"]!, { language: "python", source: "print(1)", input: "7" });
      await refused(409, "questions_open", "POST", `${at}/submit`, token["Asha"]!, { answer: "print(1)", language: "python" });
      expect((await ok("GET", `${at}/submissions`, token["Asha"]!)).submissions).toEqual([]);
    } finally {
      lanes.base.practice.questionsOpen = kept;
    }
  });

  it("closes the tutor while it runs", async () => {
    const site = (await practice.siteOf(org))!;
    const learner = (id: string) => ({ id: learnerId[id]!, orgId: org }) as never;
    expect(await lanes.runningPaper(site, learner("Asha"))).toEqual(new Set([problem["reserved-a1"], problem["reserved-a2"]]));
    expect(await lanes.runningPaper(site, learner("Bala"))).toBeNull();
  });

  it("counts a submission that came in before the end though the judge was done after it, and refuses one that came in after", async () => {
    // Bala's own attempt, so Asha's goes on.
    const id = (await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Bala"]!)).id;
    const endsAt = Date.parse((await attemptOf("Bala", id)).endsAt);
    await submit("Bala", id, "reserved-a1");
    now = endsAt - 1000;
    let letGo = () => undefined as void;
    held = new Promise((r) => (letGo = () => r()));
    const inJudge = new Promise<void>((r) => (reached = r));
    const late = submit("Bala", id, "reserved-a2");
    await inJudge;
    now = endsAt + 1000;
    // Over by the server's clock, and looked at before the judge is done.
    expect(await attemptOf("Bala", id)).toMatchObject({ state: "over", result: { solved: 1, passed: false, endedBy: "clock", usedSeconds: 3600, finishedAt: new Date(endsAt).toISOString() } });
    held = null;
    reached = null;
    letGo();
    expect((await late).json()).toMatchObject({ status: "passed" });
    expect(await attemptOf("Bala", id)).toMatchObject({ result: { solved: 2, passed: true, repair: [] } });
    const refusedSubmit = await submit("Bala", id, "reserved-a2");
    expect([refusedSubmit.statusCode, refusedSubmit.json().error]).toEqual([409, "test_over"]);
    await refused(409, "test_over", "POST", `${T}/attempts/${id}/problems/reserved-a1/run`, token["Bala"]!, { language: "python", source: "print(1)" });
  });

  it("ends by its clock with a result, the chapters to go over again with what is left in them, and its problems' editorials", async () => {
    // Solved one of two: under 80. In practice Asha has solved loop-1, so it is not given again.
    await ok("POST", `${S}/problems/loop-1/submit`, token["Asha"]!, { answer: "print(1)", language: "python" });
    const view = await attemptOf("Asha", first);
    expect(view.result).toEqual({
      solved: 1, total: 2, passed: false, endedBy: "clock", usedSeconds: 3600, finishedAt: "2026-12-20T11:00:00.000Z",
      // Of the wrong problem alone (reserved-a2): loop-1 and array-1, each with its chapter's problems not solved yet.
      repair: [
        { lesson: { slug: "for-loop", title: "Chapter for-loop" }, module: "Doing it again: loops", problems: ["loop-2", "loop-3", "loop-4"].map((slug) => ({ slug, title: `The ${slug}`, difficulty: "easy", status: null })) },
        { lesson: { slug: "arrays-intro", title: "Chapter arrays-intro" }, module: "Doing it again: loops", problems: ["array-1", "array-2"].map((slug) => ({ slug, title: `The ${slug}`, difficulty: "easy", status: null })) },
      ],
    });
    // Solved or not, each opens with its editorial, on this attempt's page alone.
    expect(await ok("GET", `${T}/attempts/${first}/problems/reserved-a2`, token["Asha"]!)).toMatchObject({ editorial: "How reserved-a2 is solved.", editorialLocked: false, tags: ["two-pointers"] });
    // Unless a contest with it runs now: shut then, as everywhere.
    const live = lanes.base.practice.liveContestProblems;
    lanes.base.practice.liveContestProblems = async () => new Set([problem["reserved-a2"]!]);
    expect(await ok("GET", `${T}/attempts/${first}/problems/reserved-a2`, token["Asha"]!)).toMatchObject({ editorial: null, editorialLocked: true });
    await refused(403, "editorial_locked", "GET", `${T}/attempts/${first}/problems/reserved-a2/visuals/walk`, token["Asha"]!);
    lanes.base.practice.liveContestProblems = live;
    await refused(404, "not_found", "GET", `${S}/problems/reserved-a2`, token["Asha"]!);
    await refused(404, "not_found", "GET", `${T}/attempts/${first}/problems/reserved-b1`, token["Asha"]!);
  });

  it("gives other problems on a retake, and the first ones again after that, their old pages shut meanwhile", async () => {
    const list = await ok<StageTestList>("GET", T, token["Asha"]!);
    expect(list).toMatchObject({ running: null, stages: [{ stageTests: [{ attempts: 1, passed: false, best: { attemptId: first, solved: 1 }, last: { attemptId: first } }] }] });
    const second = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Asha"]!);
    expect([second.set, second.problems.map((p) => p.slug)]).toEqual([2, ["reserved-b1", "reserved-b2"]]);
    // The first attempt's pages stay open: it has none of these problems.
    await ok("GET", `${T}/attempts/${first}/problems/reserved-a2`, token["Asha"]!);
    await submit("Asha", second.id, "reserved-b1");
    await submit("Asha", second.id, "reserved-b2");
    now += 5 * MIN;
    const done = await ok<StageTestAttemptView>("POST", `${T}/attempts/${second.id}/finish`, token["Asha"]!);
    expect(done).toMatchObject({ state: "over", result: { solved: 2, passed: true, endedBy: "learner", usedSeconds: 300, repair: [] } });
    expect((await submit("Asha", second.id, "reserved-b1")).statusCode).toBe(409);
    now += MIN;
    expect(await ok("POST", `${T}/attempts/${second.id}/finish`, token["Asha"]!)).toMatchObject({ result: { finishedAt: done.result!.finishedAt } });
    expect((await ok<StageTestList>("GET", T, token["Asha"]!)).stages[0]!.stageTests[0]).toMatchObject({ attempts: 2, passed: true, best: { attemptId: second.id, passed: true } });

    const third = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Asha"]!);
    expect([third.set, third.problems.map((p) => p.slug)]).toEqual([1, ["reserved-a1", "reserved-a2"]]);
    await refused(409, "test_running", "GET", `${T}/attempts/${first}/problems/reserved-a2`, token["Asha"]!);
    await refused(409, "test_running", "GET", `${T}/attempts/${first}/problems/reserved-a2/submissions`, token["Asha"]!);
    await ok("POST", `${T}/attempts/${third.id}/finish`, token["Asha"]!);
    await ok("GET", `${T}/attempts/${first}/problems/reserved-a2`, token["Asha"]!);
  });

  it("keeps an attempt as it started when the test changes under it", async () => {
    const { id } = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Chitra"]!);
    expect(await store.saveTests(org, [{ ...draft, minutes: 30, passPercent: 50, sets: [[problem["reserved-b1"]!], [problem["reserved-a1"]!]] }])).toMatchObject({ wrote: 1 });
    expect(await attemptOf("Chitra", id)).toMatchObject({ minutes: 60, need: 2, problems: [{ slug: "reserved-a1" }, { slug: "reserved-a2" }] });
    expect((await ok<StageTestList>("GET", T, null)).stages[0]!.stageTests[0]).toMatchObject({ minutes: 30, problems: 1, need: 1 });
    // The same again writes nothing.
    expect([(await store.saveTests(org, [draft])).wrote, (await store.saveTests(org, [draft])).wrote]).toEqual([1, 0]);
    await ok("POST", `${T}/attempts/${id}/finish`, token["Chitra"]!);
  });
});

describe("the day a test keeps, and the judge's lane", () => {
  it("gives the streak's badge with the day, and judges ahead of practice", async () => {
    const badges = vi.spyOn(lanes.badges.streak, "checkBadges");
    const served = () => lanes.stageTests.base.practice.judgeStats()!.served;
    const before = served();
    const { id } = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Hema"]!);
    await submit("Hema", id, "reserved-a1");
    expect(badges.mock.calls.filter(([, learner, types]) => learner === learnerId["Hema"] && types.join() === "streak")).toHaveLength(1);
    // The day is kept already: nothing new to look for.
    await submit("Hema", id, "reserved-a2");
    expect(badges.mock.calls.filter(([, learner, types]) => learner === learnerId["Hema"] && types.join() === "streak")).toHaveLength(1);
    expect(served()).toMatchObject({ contest: before.contest + 2, practice: before.practice });
    await ok("POST", `${T}/attempts/${id}/finish`, token["Hema"]!);
    badges.mockRestore();
  });
});

describe("an answer the judge turned away", () => {
  const begin = async (who: string) => (await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token[who]!)).id;

  it("is kept, and judged as the attempt is read once the judge is back, by when it came in", async () => {
    const id = await begin("Farah");
    const endsAt = Date.parse((await attemptOf("Farah", id)).endsAt);
    await submit("Farah", id, "reserved-a1");
    now = endsAt - 10_000;
    down = true;
    const away = await submit("Farah", id, "reserved-a2");
    expect([away.statusCode, away.json().error]).toEqual([503, "runner_unavailable"]);
    now = endsAt + 1000;
    const over = await attemptOf("Farah", id);
    expect(over).toMatchObject({ result: { solved: 1, passed: false }, problems: [{ checking: false }, { status: "attempted", tries: 1, verdict: null, checking: true }] });
    // Not in the list of what was judged.
    expect((await ok("GET", `${T}/attempts/${id}/problems/reserved-a2/submissions`, token["Farah"]!)).submissions).toEqual([]);
    down = false;
    // The read sends it to the judge and does not wait for it.
    now = endsAt + 2 * MIN;
    await attemptOf("Farah", id);
    await expect.poll(async () => (await attemptOf("Farah", id)).result).toMatchObject({ solved: 2, passed: true, finishedAt: new Date(endsAt).toISOString() });
    expect((await attemptOf("Farah", id)).problems[1]).toMatchObject({ status: "solved", solvedAfter: 60 * 60 - 10, checking: false });
  });

  it("is judged at once when the same answer is sent again, also after the end; another answer is refused then", async () => {
    const id = await begin("Gopal");
    const endsAt = Date.parse((await attemptOf("Gopal", id)).endsAt);
    now = endsAt - 1000;
    down = true;
    expect((await submit("Gopal", id, "reserved-a1")).statusCode).toBe(503);
    now = endsAt + 1000;
    expect((await submit("Gopal", id, "reserved-a1")).statusCode).toBe(503);
    down = false;
    expect((await submit("Gopal", id, "reserved-a1", "print(2)")).json()).toMatchObject({ error: "test_over" });
    expect((await submit("Gopal", id, "reserved-a1")).json()).toMatchObject({ status: "passed", firstSolve: true });
    expect(await attemptOf("Gopal", id)).toMatchObject({ result: { solved: 1 }, problems: [{ status: "solved", tries: 1 }, { tries: 0 }] });
    // Judged, it is no way in any more.
    expect((await submit("Gopal", id, "reserved-a1")).json()).toMatchObject({ error: "test_over" });
  });

  it("is not kept when it was never one: a language the problem does not take", async () => {
    const id = await begin("Gopal");
    expect((await call("POST", `${T}/attempts/${id}/problems/reserved-b1/submit`, token["Gopal"]!, { answer: "x", language: "java" })).statusCode).toBeLessThan(500);
    expect((await attemptOf("Gopal", id)).problems[0]).toMatchObject({ tries: 0, checking: false });
    await ok("POST", `${T}/attempts/${id}/finish`, token["Gopal"]!);
  });
});

describe("a practice contest", () => {
  const contest = (): StageTestDraft => ({ ...draft, id: "contest-s1-1", kind: "contest", position: 6, title: "Practice contest S1, round 1", titles: {}, minutes: 90, passPercent: 50, sets: [[problem["reserved-a1"]!, problem["reserved-a2"]!]] });

  it("is in a list of its own, never among its stage's tests, and says that it is one while it runs", async () => {
    await store.saveTests(org, [contest()]);
    const list = await ok<StageTestList>("GET", T, token["Hema"]!);
    expect(list.stages.map((s) => s.stageTests.map((r) => [r.id, r.kind]))).toEqual([[["checkpoint-s1", "test"]]]);
    expect(list.contests).toMatchObject([{ stage: "S1", title: "Foundations 1: variables, input, decisions and loops", track: "dsa-cp", stageTests: [{ id: "contest-s1-1", kind: "contest", minutes: 90, problems: 2, sets: 1, attempts: 0, best: null }] }]);
    const { id, ...view } = await ok<StageTestAttemptView>("POST", `${T}/contest-s1-1/start`, token["Hema"]!);
    expect(view).toMatchObject({ kind: "contest", set: 1, sets: 1, stage: "S1", minutes: 90 });
    expect((await ok<StageTestList>("GET", T, token["Hema"]!)).running).toMatchObject({ attemptId: id, kind: "contest" });
    // One clock at a time, whichever kind it is.
    expect(await ok("POST", `${T}/checkpoint-s1/start`, token["Hema"]!)).toMatchObject({ id, kind: "contest" });
  });

  it("names the chapters to go over for what was not solved, though its mark was reached, and gives the same problems again", async () => {
    const before = await ok<StageTestList>("GET", T, token["Hema"]!);
    const [mine] = await store.attempts(org, learnerId["Hema"]!, new Date(now));
    await submit("Hema", mine!.id, "reserved-a1");
    const over = await ok<StageTestAttemptView>("POST", `${T}/attempts/${mine!.id}/finish`, token["Hema"]!);
    expect(over.result).toMatchObject({ solved: 1, total: 2, passed: true, repair: [{ lesson: { slug: "for-loop" } }, { lesson: { slug: "arrays-intro" } }] });
    // A new try starts after the one before it ended: the last of two in the same millisecond would be either.
    now += 1000;
    const again = await ok<StageTestAttemptView>("POST", `${T}/contest-s1-1/start`, token["Hema"]!);
    expect(again).toMatchObject({ set: 1, sets: 1 });
    expect(again.problems.map((p) => [p.slug, p.status])).toEqual(over.problems.map((p) => [p.slug, null]));
    // All solved: nothing to go over.
    for (const slug of ["reserved-a1", "reserved-a2"]) await submit("Hema", again.id, slug);
    expect((await ok<StageTestAttemptView>("POST", `${T}/attempts/${again.id}/finish`, token["Hema"]!)).result).toMatchObject({ solved: 2, repair: [] });
    const list = await ok<StageTestList>("GET", T, token["Hema"]!);
    expect(list.contests[0]!.stageTests[0]).toMatchObject({ attempts: 2, best: { attemptId: again.id, solved: 2 }, last: { attemptId: again.id } });
    // The stage's own test stands as it stood: a contest is no try at it.
    expect(list.stages[0]!.stageTests[0]).toEqual(before.stages[0]!.stageTests[0]);
    expect((await store.saveTests(org, [], { retire: ["contest-s1-1"] })).retired).toEqual(["contest-s1-1"]);
    expect((await ok<StageTestList>("GET", T, token["Hema"]!)).contests).toEqual([]);
  });
});

describe("a test taken down", () => {
  it("cannot be started, and the attempt under way and its result stay", async () => {
    const { id } = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Farah"]!);
    expect(await store.saveTests(org, [], { retire: ["checkpoint-s1"] })).toMatchObject({ retired: ["checkpoint-s1"] });
    expect(await ok<StageTestList>("GET", T, token["Farah"]!)).toMatchObject({ stages: [], running: { attemptId: id, title: "S1 test" } });
    await refused(404, "not_found", "POST", `${T}/checkpoint-s1/start`, token["Dev"]!);
    expect(await ok("POST", `${T}/attempts/${id}/finish`, token["Farah"]!)).toMatchObject({ title: "S1 test", state: "over" });
    await store.saveTests(org, [draft]);
  });
});

describe("the site's switch and a learner's data", () => {
  it("off, every route answers 404 and the tutor is open again", async () => {
    const { id } = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Dev"]!);
    const { version } = await ok("GET", "/practice-admin/learn-config", owner);
    const put = (stageTests: boolean, v: number) => ok("PUT", "/practice-admin/learn-config", owner, { config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, stageTests } }, version: v });
    await put(false, version);
    now += 31_000;
    await refused(404, "off", "GET", T, null);
    await refused(404, "off", "POST", `${T}/checkpoint-s1/start`, token["Dev"]!);
    for (const path of ["", "/problems/reserved-a1", "/problems/reserved-a1/submissions"]) await refused(404, "off", "GET", `${T}/attempts/${id}${path}`, token["Dev"]!);
    expect((await submit("Dev", id, "reserved-a1")).statusCode).toBe(404);
    expect(await lanes.runningPaper((await practice.siteOf(org))!, { id: learnerId["Dev"]!, orgId: org } as never)).toBeNull();
    await put(true, version + 1);
    now += 31_000;
    expect((await attemptOf("Dev", id)).state).toBe("running");
  });

  it("puts attempts in the learner's download without naming a reserved problem, and deletes them with the account", async () => {
    const { id } = await ok<StageTestAttemptView>("POST", `${T}/checkpoint-s1/start`, token["Esha"]!);
    await submit("Esha", id, "reserved-a2");
    const read = () => learnScoped(pgliteExecutor(db), practiceStaff(org), (tx) => readLearnerData(tx, org, learnerId["Esha"]!));
    const data = await read();
    expect(data["stageTests"]).toMatchObject([{ test: "S1 test", total: 2, submissions: [{ problem: 2, answer: "print(1)", status: "passed" }] }]);
    for (const word of SECRET_WORDS) expect(JSON.stringify(data)).not.toContain(word);
    await ok("DELETE", `${S}/me`, token["Esha"]!);
    expect((await read())["stageTests"]).toBeUndefined();
    expect(await asOwner(`SELECT 1 FROM prep_checkpoint_submissions WHERE learner_id = $1`, [learnerId["Esha"]])).toEqual([]);
  });
});
