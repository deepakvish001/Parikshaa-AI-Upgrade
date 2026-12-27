import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PLANNER_CONFIG, plannerConfigProblems, bestTemplate, type LearnFeatures, type OrgId, type PlanDraft, type PlannerConfig, type PlannerDashboard, type SprintDetail } from "@parikshaa/core";
import { pgliteExecutor, readLearnerData } from "@parikshaa/store";
import { itemsAt } from "./learn-planner.js";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The planner (TP3) over a real track, as `parikshaa_app`, so row-level security is live: the switches, the draft, the
 * review and its hours, one plan of one draft however often it is sent, the dashboard, a missed day (adjust or a
 * break), the sprint's wrap-up, the task's clock, the console's setting, and an account's deletion and download.
 */

const DAY = 86_400_000;
const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const start = Date.parse("2027-01-04T04:00:00Z"); // Monday 9:30 in India
let clock = start;
let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let viewer: string;
let author: string;
let asha: string;
let org: OrgId;
let configVersion = 0;
const problems: { id: string; slug: string }[] = [];
const lessons: { id: string; slug: string }[] = [];

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
function call(method: Method, token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok<T = any>(method: Method, token: string | null, url: string, payload?: object): Promise<T> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json() as T;
}
async function refused(method: Method, token: string | null, url: string, status: number, payload?: object): Promise<{ error: string; message: string }> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return res.json() as { error: string; message: string };
}
const signUp = async (name: string) => (await ok("POST", null, `${S}/signup`, { name, email: `${name.toLowerCase()}@example.com`, password: PASSWORD })).token as string;
async function features(on: Partial<LearnFeatures>, plan: "on" | "off" = "on") {
  const screens = DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: plan } : s));
  await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens, features: { ...DEFAULT_LEARN_CONFIG.features, ...on } }, version: configVersion++ });
  clock += 31_000; // past the settings' 30 s cache
}

const CONFIG: PlannerConfig = {
  ...DEFAULT_PLANNER_CONFIG,
  subjects: [
    {
      id: "dsa",
      name: "DSA",
      blurb: "",
      on: true,
      recommended: true,
      source: { type: "track", slug: "dsa" },
      levels: [
        { id: "full", label: "All of it", hint: "", from: 1, to: null, difficulties: ["easy", "medium", "hard"], lessons: true, perModule: null, pace: 100 },
        { id: "revise", label: "Revise", hint: "", from: 2, to: 2, difficulties: ["easy"], lessons: false, perModule: 1, pace: 50 },
      ],
    },
    { ...DEFAULT_PLANNER_CONFIG.subjects[1]!, id: "sql", source: { type: "track", slug: "not-there" } },
  ],
  templates: [
    { ...DEFAULT_PLANNER_CONFIG.templates[0]!, subjects: [{ subject: "dsa", level: "full" }, { subject: "sql", level: "interview" }] },
    { ...DEFAULT_PLANNER_CONFIG.templates[2]!, subjects: [{ subject: "sql", level: "interview" }] },
  ],
};

const DRAFT: PlanDraft = {
  answers: { aim: "first-job", experience: "student" },
  template: "campus",
  codeLang: "cpp",
  deadline: "2027-03-01",
  subjects: [{ subject: "dsa", level: "full" }],
  dailyMinutes: 75, // 60 minutes of work a day
  weekendMinutes: null,
  offDays: [],
  removed: [],
  onlyFits: false,
};
const save = (token: string, draft: PlanDraft = DRAFT, step = "review") => ok<{ id: string; best: string | null }>("PUT", token, `${S}/planner/draft`, { step, draft });
async function makePlan(token: string, draft: PlanDraft = DRAFT): Promise<PlannerDashboard> {
  const { id } = await save(token, draft);
  return (await ok("POST", token, `${S}/planner`, { draft: id })).plan;
}
const dashboard = async (token: string): Promise<PlannerDashboard> => (await ok("GET", token, `${S}/planner`)).plan;
const done = (token: string, id: string) => ok("PUT", token, `${S}/plan/tasks/${id}`, { done: true });

beforeEach(async () => {
  clock = start;
  configVersion = 0;
  problems.length = 0;
  lessons.length = 0;
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "viewer@nit.test", "viewer");
  await addStaff(wired.identity, org, "author@nit.test", "author");
  for (const role of ["content_editor", "content_reviewer"] as const) await addStaff(wired.identity, org, `${role}@nit.test`, role);
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  viewer = await signIn(app, "viewer@nit.test");
  author = await signIn(app, "author@nit.test");
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  for (let i = 0; i < 4; i++) {
    const question = i === 3 ? { kind: "mcq", stem: `Quiz ${i}`, maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 } : { kind: "code", stem: `Problem ${i}`, maxScore: 10, rubric: [], language: "cpp", languages: ["cpp"], tests: [{ id: "t", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h", input: "2", expected: "2", hidden: true, weight: 1 }] };
    const q = await ok("POST", owner, "/bank", { question, difficulty: i === 0 ? "easy" : i === 1 ? "medium" : "hard" });
    problems.push(await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id }));
    lessons.push(await ok("POST", owner, "/practice-admin/lessons", { title: `Lesson ${i}`, body: "Text.", estMinutes: 30, published: true }));
  }
  await ok("POST", owner, "/practice-admin/tracks", {
    title: "DSA",
    description: "",
    published: true,
    modules: [
      { title: "Arrays", items: [{ lessonId: lessons[0]!.id }, { problemId: problems[0]!.id }, { lessonId: lessons[1]!.id }, { problemId: problems[3]!.id }] },
      { title: "Trees", items: [{ lessonId: lessons[2]!.id }, { problemId: problems[1]!.id }, { lessonId: lessons[3]!.id }, { problemId: problems[2]!.id }] },
    ],
  });
  await ok("PUT", owner, "/practice-admin/planner", { config: CONFIG, version: 0 });
  await features({ planWizard: true, taskBar: true });
  asha = await signUp("Asha");
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the switches", () => {
  it("refuse every route of a part that is off, and the wizard needs nobody signed in to be read", async () => {
    await features({ planWizard: false, taskBar: false });
    for (const [method, path, body] of [
      ["GET", "/planner/setup"],
      ["GET", "/planner"],
      ["GET", "/planner/draft"],
      ["PUT", "/planner/draft", { step: "about", draft: DRAFT }],
      ["DELETE", "/planner/draft"],
      ["POST", "/planner/review", { draft: DRAFT, tree: true }],
      ["POST", "/planner", { draft: "x" }],
      ["GET", "/planner/sprints/1"],
      ["POST", "/planner/sprints/1/wrap"],
      ["POST", "/planner/adjust", { preview: true }],
      ["POST", "/planner/break", { days: 1, preview: true }],
      ["DELETE", "/planner/break"],
      ["GET", "/planner/task?kind=problem&slug=x"],
      ["POST", "/planner/timer", { task: "x", action: "start" }],
    ] as const) {
      expect((await refused(method, asha, `${S}${path}`, 403, body)).error, path).toBe("off");
    }
    await features({ planWizard: true });
    expect((await call("GET", null, `${S}/planner/setup`)).statusCode).toBe(200);
    expect((await call("GET", null, `${S}/planner`)).statusCode).toBe(401);
  });

  it("close the planner with the My plan screen, its feature on or not", async () => {
    await makePlan(asha);
    clock += DAY;
    await features({ planWizard: true, taskBar: true }, "off");
    for (const path of ["/planner/setup", "/planner", "/planner/draft", "/planner/sprints/1"]) expect((await refused("GET", asha, `${S}${path}`, 403)).error, path).toBe("off");
    // The bar is not part of that screen.
    expect((await call("GET", asha, `${S}/planner/task?kind=problem&slug=x`)).statusCode).toBe(200);
    // And a plan nobody can adjust moves on by itself.
    expect((await ok("GET", asha, `${S}/plan`)).plan.moved).toBe(2);
  });
});

describe("what the wizard offers", () => {
  it("is what has content: a missing track's subject, and a goal of only that, are left out", async () => {
    const setup = await ok("GET", null, `${S}/planner/setup`);
    expect(setup.subjects.map((s: { id: string }) => s.id)).toEqual(["dsa"]);
    // 4 lessons of 30, an easy, a medium and a hard problem, a quiz of 5: 120 + 20 + 40 + 60 + 5.
    expect(setup.subjects[0].levels).toEqual([expect.objectContaining({ id: "full", minutes: 245, tasks: 8 })]);
    expect(setup.templates).toEqual([expect.objectContaining({ id: "campus", subjects: [{ subject: "dsa", level: "full" }] })]);
  });

  it("takes a level's part: its difficulties, its number of problems, quizzes only beside lessons", () => {
    const level = CONFIG.subjects[0]!.levels[0]!;
    const item = (kind: "lesson" | "problem", difficulty: "easy" | "hard" | null, languages: string[] = ["cpp"]) => ({ kind, slug: "x", title: "x", difficulty, estMinutes: 1, status: null, locked: false, languages });
    const items = [item("lesson", null, []), item("problem", "easy"), item("problem", "easy"), item("problem", "hard"), item("problem", "easy", [])];
    expect(itemsAt(items, level)).toHaveLength(5);
    expect(itemsAt(items, { ...level, lessons: false, difficulties: ["easy"], perModule: 1 })).toEqual([items[1]]);
  });

  it("marks the goal that suits the answers best", () => {
    expect(bestTemplate(DEFAULT_PLANNER_CONFIG.templates, { aim: "contests" })).toBe("contests");
    expect(bestTemplate(DEFAULT_PLANNER_CONFIG.templates, { aim: "switch", experience: "2-5" })).toBe("switch");
    expect(bestTemplate(DEFAULT_PLANNER_CONFIG.templates, {})).toBeNull();
  });
});

describe("the draft and its review", () => {
  it("is one a learner, kept step by step, theirs alone, and gone when discarded", async () => {
    expect(await ok("GET", asha, `${S}/planner/draft`)).toEqual({ draft: null, best: null, allowed: true });
    const first = await save(asha, { ...DRAFT, deadline: null, subjects: [] }, "about");
    expect(first.best).toBe("campus");
    const second = await save(asha, DRAFT, "subjects");
    expect(second.id).toBe(first.id);
    expect((await ok("GET", asha, `${S}/planner/draft`)).draft).toMatchObject({ id: first.id, step: "subjects", draft: DRAFT });
    expect((await ok("GET", await signUp("Vikram"), `${S}/planner/draft`)).draft).toBeNull();
    await ok("DELETE", asha, `${S}/planner/draft`);
    expect((await ok("GET", asha, `${S}/planner/draft`)).draft).toBeNull();
  });

  it("shows the tree with its hours, without what is done, and when it would end", async () => {
    await ok("POST", asha, `${S}/lessons/${lessons[0]!.slug}/done`);
    const { subjects, estimate } = await ok("POST", asha, `${S}/planner/review`, { draft: DRAFT, tree: true });
    expect(subjects[0]).toMatchObject({ id: "dsa", minutes: 215, done: 1, locked: 0 });
    expect(subjects[0].sections[0].modules[0]).toMatchObject({ key: "module:dsa:m1", title: "Arrays", minutes: 55, done: 1 });
    expect(subjects[0].sections[0].modules[0].items.map((i: { kind: string }) => i.kind)).toEqual(["problem", "lesson", "quiz"]);
    expect(estimate).toMatchObject({ tasks: 7, minutes: 215, startOn: "2027-01-04", fits: true, minutesToFit: null });
    const less = await ok("POST", asha, `${S}/planner/review`, { draft: { ...DRAFT, removed: ["module:dsa:m2", `lesson:${lessons[1]!.slug}`] }, tree: false });
    expect(less.subjects).toBeNull();
    expect(less.estimate).toMatchObject({ tasks: 2, minutes: 25 });
  });

  it("says what a day would take when it ends late, and can plan only what fits", async () => {
    const tight = { ...DRAFT, dailyMinutes: 15, deadline: "2027-01-10" };
    const { estimate } = await ok("POST", asha, `${S}/planner/review`, { draft: tight, tree: false });
    expect(estimate).toMatchObject({ fits: false, tasks: 8, minutesToFit: 45 });
    expect(estimate.tasksThatFit).toBeGreaterThan(0);
    const cut = await ok("POST", asha, `${S}/planner/review`, { draft: { ...tight, onlyFits: true }, tree: false });
    expect(cut.estimate).toMatchObject({ fits: true, tasks: estimate.tasksThatFit });
    expect(cut.estimate.finishOn <= "2027-01-10").toBe(true);
  });

  it("offers no longer day where none would do", async () => {
    // Four lessons of ten hours, and one Thursday till the date.
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE prep_lessons SET est_minutes = 600 WHERE org_id = $1`, [org]);
    await db.exec(`SET ROLE parikshaa_app`);
    const { estimate } = await ok("POST", asha, `${S}/planner/review`, { draft: { ...DRAFT, dailyMinutes: 720, offDays: [0, 1, 2, 3, 5, 6], deadline: "2027-01-10" }, tree: false });
    expect(estimate).toMatchObject({ fits: false, minutesToFit: null });
  });

  it("keeps a draft as large as a request may be", async () => {
    const removed = Array.from({ length: 4000 }, (_, i) => `lesson:${String(i).padStart(4, "0")}${"x".repeat(130)}`);
    await save(asha, { ...DRAFT, removed });
    expect((await ok("GET", asha, `${S}/planner/draft`)).draft.draft.removed).toHaveLength(4000);
    const more = removed.map((r) => `${r}${"y".repeat(20)}`);
    expect([400, 413]).toContain((await call("PUT", asha, `${S}/planner/draft`, { step: "review", draft: { ...DRAFT, removed: more } })).statusCode);
  });

  it("names its items in the reading language, as the plan does, a title only in English as it is", async () => {
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE prep_lessons SET translations = $2::jsonb, updated_at = now() WHERE id = $1`, [lessons[0]!.id, JSON.stringify({ "hi-Latn": { title: "Pehla paath", body: "Text." } })]);
    await db.exec(`SET ROLE parikshaa_app`);
    const { subjects } = await ok("POST", asha, `${S}/planner/review?textLang=hi-Latn`, { draft: DRAFT, tree: true });
    expect(subjects[0].sections[0].modules[0].items.map((i: { title: string }) => i.title).slice(0, 1)).toEqual(["Pehla paath"]);
    await makePlan(asha);
    const shown = (await ok("GET", asha, `${S}/planner?textLang=hi-Latn`)).plan as PlannerDashboard;
    expect(shown.today.tasks[0]!.title).toBe("Pehla paath");
    expect(shown.today.tasks[1]!.title).toBe((await dashboard(asha)).today.tasks[1]!.title);
    expect((await dashboard(asha)).today.tasks[0]!.title).toBe("Lesson 0");
    expect((await ok("GET", asha, `${S}/planner/sprints/1?textLang=hi-Latn`)).days[0].tasks[0].title).toBe("Pehla paath");
    expect((await ok("GET", asha, `${S}/planner/task?kind=lesson&slug=${lessons[0]!.slug}&textLang=hi-Latn`)).bar.current.title).toBe("Pehla paath");
  });

  it("refuses what cannot be planned, in words", async () => {
    for (const [draft, words] of [
      [{ ...DRAFT, subjects: [] }, /at least one subject/],
      [{ ...DRAFT, subjects: [{ subject: "art", level: "full" }] }, /no longer offered/],
      [{ ...DRAFT, deadline: null }, /at least a week away/],
      [{ ...DRAFT, deadline: "2031-01-01" }, /three years/],
    ] as const) {
      expect((await refused("POST", asha, `${S}/planner/review`, 422, { draft, tree: false })).message).toMatch(words);
    }
    expect((await call("POST", asha, `${S}/planner/review`, { draft: { ...DRAFT, offDays: [0, 1, 2, 3, 4, 5, 6] }, tree: false })).statusCode).toBe(400);
    const { id } = await save(asha, { ...DRAFT, removed: ["module:dsa:m1", "module:dsa:m2"] });
    expect((await refused("POST", asha, `${S}/planner`, 422, { draft: id })).message).toMatch(/Nothing is left/);
  });
});

describe("the plan", () => {
  it("is made once of a draft, however often it is sent", async () => {
    const { id } = await save(asha);
    const sent = await Promise.all([1, 2, 3].map(() => call("POST", asha, `${S}/planner`, { draft: id })));
    expect(sent.map((r) => r.statusCode).sort()).toEqual([200, 200, 201]);
    await db.exec(`RESET ROLE`);
    const { rows } = await db.query<{ plans: number; tasks: number }>(`SELECT (SELECT count(*)::int FROM prep_plans) AS plans, (SELECT count(*)::int FROM prep_tasks) AS tasks`);
    expect(rows).toEqual([{ plans: 1, tasks: 9 }]); // eight items and the sprint's revision
    await refused("POST", asha, `${S}/planner`, 404, { draft: "another" });
  });

  it("has a dashboard of real numbers, sprint by sprint and day by day", async () => {
    const plan = await makePlan(asha);
    expect(plan).toMatchObject({
      name: "Campus placement",
      startedOn: "2027-01-04",
      deadline: "2027-03-01",
      onTrack: true,
      finished: false,
      sprint: 1,
      overall: { percent: 0, sprintsDone: 0, sprints: 1, done: 0, total: 9, spentMinutes: 0, plannedMinutes: 275 },
      missedTotal: 0,
      onBreak: null,
      breaks: { on: true, left: 3, maxDays: 14 },
    });
    // 60 minutes a day: lesson + easy problem; lesson + quiz; ...
    expect(plan.today.tasks.map((t) => [t.kind, t.topic, t.link?.slug])).toEqual([
      ["learn", "Arrays", lessons[0]!.slug],
      ["practice", "Arrays", problems[0]!.slug],
    ]);
    expect(plan.today.scheduledMinutes).toBe(50);
    expect(plan.next?.id).toBe(plan.today.tasks[0]!.id);
    expect(plan.days.map((d) => d.state)).toEqual(["today", "next", "next", "next", "next", "next", "off"]);
    expect(plan.sprints[0]).toMatchObject({ n: 1, from: "2027-01-04", to: "2027-01-10", topics: ["Arrays", "Trees"], state: "now", wrapped: false });
    // Doing the work does the task.
    await ok("POST", asha, `${S}/lessons/${lessons[0]!.slug}/done`);
    const after = await dashboard(asha);
    expect(after.overall).toMatchObject({ done: 1, percent: 11 });
    expect(after.next?.link?.slug).toBe(problems[0]!.slug);
    const quiz = (await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`)).days.flatMap((d) => d.tasks).find((t) => t.quiz);
    expect(quiz).toMatchObject({ kind: "practice", estMinutes: 5, difficulty: null });
  });

  it("is a learner's own", async () => {
    const plan = await makePlan(asha);
    const vikram = await signUp("Vikram");
    expect(await ok("GET", vikram, `${S}/planner`)).toEqual({ mode: null, plan: null });
    await refused("GET", vikram, `${S}/planner/sprints/1`, 404);
    await refused("POST", vikram, `${S}/planner/timer`, 404, { task: plan.today.tasks[0]!.id, action: "start" });
  });

  it("leaves a plan made before it as it was, and says so", async () => {
    await ok("POST", asha, `${S}/plan`, { track: "dsa", level: "intermediate", deadline: "2027-03-01", dailyMinutes: 75, offDays: [] });
    expect(await ok("GET", asha, `${S}/planner`)).toEqual({ mode: "track", plan: null });
    await refused("POST", asha, `${S}/planner/adjust`, 404, { preview: true });
    clock += 2 * DAY;
    // Its undone tasks move on by themselves, as ever.
    expect((await ok("GET", asha, `${S}/plan`)).plan).toMatchObject({ track: { slug: "dsa" }, moved: 3 });
  });

  it("still opens at the older address, without moving what was missed, and is not laid out as a track there", async () => {
    await makePlan(asha);
    clock += DAY;
    const { plan } = await ok("GET", asha, `${S}/plan`);
    expect(plan).toMatchObject({ track: { slug: "", title: "Campus placement" }, moved: 0 });
    expect((await dashboard(asha)).missedTotal).toBe(2);
    await refused("PATCH", asha, `${S}/plan`, 422, { dailyMinutes: 60 });
    // The planner turned off: the plan goes on as every plan did.
    await features({ planWizard: false });
    expect((await ok("GET", asha, `${S}/plan`)).plan.moved).toBe(2);
  });

  it("is changed from the older page while the planner is off, a break ended with it", async () => {
    const plan = await makePlan(asha);
    await ok("POST", asha, `${S}/planner/break`, { days: 5, preview: false });
    clock += DAY;
    await features({ planWizard: false });
    // Less a day, as "Make today lighter" asks; then the whole form of "Plan settings", its date as it was.
    const light = (await ok("PATCH", asha, `${S}/plan`, { dailyMinutes: 45 })).plan;
    expect(light).toMatchObject({ dailyMinutes: 45, track: { title: "Campus placement" } });
    expect(light.today.length).toBeGreaterThan(0);
    const quick = (await ok("PATCH", asha, `${S}/plan`, { deadline: "2027-03-01", dailyMinutes: 300, weekendMinutes: null, offDays: [] })).plan;
    expect(quick.finishOn < light.finishOn).toBe(true);
    expect(quick.total).toBe(plan.overall.total);
    expect((await refused("PATCH", asha, `${S}/plan`, 422, { deadline: "2027-01-06" })).message).toMatch(/a week away/);
  });

  it("calls a question with one answer a quiz, in the day home shows too", async () => {
    await makePlan(asha);
    const all = async () => {
      const { plan } = await ok("GET", asha, `${S}/plan`);
      return [...plan.today, ...plan.upcoming] as { title: string; quiz: boolean; difficulty: string | null }[];
    };
    expect((await all()).filter((t) => t.quiz)).toEqual([expect.objectContaining({ difficulty: null })]);
    // A plan of before the planner says so of its own.
    await ok("DELETE", asha, `${S}/plan`);
    await ok("POST", asha, `${S}/plan`, { track: "dsa", level: "intermediate", deadline: "2027-03-01", dailyMinutes: 75, offDays: [] });
    expect((await all()).filter((t) => t.quiz)).toHaveLength(1);
  });
});

describe("a day that did not go to plan", () => {
  it("is not moved by a day off: what was missed waits for the learner to adjust", async () => {
    await makePlan(asha);
    clock += DAY;
    const before = await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`);
    expect(await ok("POST", asha, `${S}/streak/freeze`, { day: "today" })).toMatchObject({ moved: 0 });
    expect((await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`)).days.map((d) => d.tasks.map((t) => t.id))).toEqual(before.days.map((d) => d.tasks.map((t) => t.id)));
  });

  it("is adjusted: missed tasks first, the finish date shown before", async () => {
    const plan = await makePlan(asha);
    clock += 2 * DAY; // Monday and Tuesday missed
    const late = await dashboard(asha);
    expect(late).toMatchObject({ missedTotal: 4, onTrack: false });
    const first = late.missed[0]!;
    const look = await ok("POST", asha, `${S}/planner/adjust`, { preview: true });
    expect(look).toEqual({ was: plan.finishOn, finishOn: "2027-01-11", moved: 4, added: 0, shifted: 8, moreMinutes: 0 });
    expect((await dashboard(asha)).missedTotal).toBe(4);
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false });
    const now = await dashboard(asha);
    expect(now).toMatchObject({ missedTotal: 0, finishOn: "2027-01-11", onTrack: true });
    expect(now.today.tasks[0]).toMatchObject({ id: first.id, movedFrom: "2027-01-04" });
    expect(now.overall).toMatchObject({ total: 10, sprints: 2 }); // it reaches a second sprint now, so a second closing revision
    // More minutes a day end it sooner; a day off stays empty.
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, dailyMinutes: 240, offDays: [4] });
    const quick = await dashboard(asha);
    expect(quick).toMatchObject({ dailyMinutes: 240, offDays: [4] });
    expect(quick.finishOn < now.finishOn).toBe(true);
    expect(quick.days.find((d) => d.day === "2027-01-07")).toMatchObject({ state: "off", total: 0 });
  });

  it("brings later work forward for a learner who is ahead, and opens a finished sprint again with it", async () => {
    // Fifteen minutes a day: a task a day, so the plan is more than one sprint.
    await makePlan(asha, { ...DRAFT, dailyMinutes: 15 });
    const first = (await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`)).days.flatMap((d) => d.tasks);
    for (const t of first) await done(asha, t.id);
    expect((await ok<SprintDetail>("POST", asha, `${S}/planner/sprints/1/wrap`)).wrap).toMatchObject({ tasks: first.length });
    const before = await dashboard(asha);
    const open = before.overall.total - before.overall.done;
    expect(open).toBeGreaterThan(0);
    const look = await ok("POST", asha, `${S}/planner/adjust`, { preview: true });
    expect(look.was).toBe(before.finishOn);
    // What was finished today fills today alone: the open work starts tomorrow, not a week from now.
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false });
    const now = await dashboard(asha);
    expect(now).toMatchObject({ finishOn: look.finishOn, missedTotal: 0 });
    expect(now.finishOn < "2027-01-11").toBe(true);
    expect(now.today.tasks.filter((t) => t.done)).toHaveLength(first.length);
    expect(now.days[1]).toMatchObject({ day: "2027-01-05", state: "next", done: 0 });
    // The sprint has work again: open, no longer wrapped up, with a revision to close it.
    const again = await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`);
    expect(again).toMatchObject({ sprint: { state: "now", wrapped: false }, wrap: null });
    const left = again.days.flatMap((d) => d.tasks).filter((t) => !t.done);
    expect(left.at(-1)).toMatchObject({ kind: "revise", title: "Sprint 1 revision" });
    for (const t of left) await done(asha, t.id);
    // Wrapped up again, with the numbers it has now.
    const { wrap, sprint } = await ok<SprintDetail>("POST", asha, `${S}/planner/sprints/1/wrap`);
    expect(wrap).toMatchObject({ tasks: first.length + left.length });
    expect(sprint).toMatchObject({ state: "done", wrapped: true, total: first.length + left.length });
    expect((await dashboard(asha)).finished).toBe(true);
  });

  it("ends when its last open task does, and carries a sprint's missed revision on", async () => {
    await makePlan(asha, { ...DRAFT, dailyMinutes: 15 });
    const first = (await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`)).days.flatMap((d) => d.tasks);
    for (const t of first.filter((x) => x.kind !== "revise")) await done(asha, t.id);
    clock += 8 * DAY;
    expect((await dashboard(asha)).missed.map((t) => t.title)).toContain("Sprint 1 revision");
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false });
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false }); // twice is as once
    const now = await dashboard(asha);
    expect(now.missedTotal).toBe(0);
    expect(now.today.tasks[0]).toMatchObject({ title: "Sprint 1 revision", sprint: 2 });
    const second = (await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/2`)).days.flatMap((d) => d.tasks).map((t) => t.title);
    expect(second.filter((t) => /revision/.test(t))).toEqual(["Sprint 1 revision", "Sprint 2 revision"]);
  });

  it("keeps the learner's own task on its day", async () => {
    await makePlan(asha);
    await ok("POST", asha, `${S}/plan/tasks`, { title: "Read my notes", estMinutes: 20, day: "2027-01-08" });
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, dailyMinutes: 200 });
    const own = (await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`)).days.flatMap((d) => d.tasks).find((t) => t.kind === "custom");
    expect(own).toMatchObject({ day: "2027-01-08", title: "Read my notes" });
  });

  it("is a break: nothing falls on it, the plan ends that much later, and coming back early takes the days back", async () => {
    const plan = await makePlan(asha);
    await ok("POST", asha, `${S}/lessons/${lessons[0]!.slug}/done`);
    const look = await ok("POST", asha, `${S}/planner/break`, { days: 3, preview: true });
    expect(look.was).toBe(plan.finishOn);
    await ok("POST", asha, `${S}/planner/break`, { days: 3, preview: false });
    const resting = await dashboard(asha);
    expect(resting).toMatchObject({ onBreak: { from: "2027-01-04", to: "2027-01-06" }, finishOn: look.finishOn, missedTotal: 0, breaks: { left: 2 } });
    expect(resting.days.slice(0, 4).map((d) => d.state)).toEqual(["done", "break", "break", "next"]);
    expect(resting.sprints[0]!.to).toBe("2027-01-13");
    expect((await refused("POST", asha, `${S}/planner/break`, 422, { days: 2, preview: false })).message).toMatch(/already/);
    expect((await refused("POST", asha, `${S}/planner/adjust`, 422, { preview: true })).message).toMatch(/break/);
    clock += DAY;
    await ok("DELETE", asha, `${S}/planner/break`);
    const back = await dashboard(asha);
    expect(back.onBreak).toBeNull();
    expect(back.today.tasks.length).toBeGreaterThan(0);
    expect(back.finishOn < resting.finishOn).toBe(true);
    await refused("DELETE", asha, `${S}/planner/break`, 422);
  });

  it("is a break only by the site's rules", async () => {
    await ok("PUT", owner, "/practice-admin/planner", { config: { ...CONFIG, breaks: { on: true, maxDays: 2, perPlan: 1 } }, version: 1 });
    await makePlan(asha);
    expect((await refused("POST", asha, `${S}/planner/break`, 422, { days: 3, preview: false })).message).toMatch(/1 to 2 days/);
    await ok("POST", asha, `${S}/planner/break`, { days: 1, preview: false });
    await ok("DELETE", asha, `${S}/planner/break`); // ended the day it began: still one taken
    expect((await call("POST", asha, `${S}/planner/break`, { days: 1, preview: false })).json().error).toBe("limit_reached");
    await ok("PUT", owner, "/practice-admin/planner", { config: { ...CONFIG, breaks: { on: false, maxDays: 2, perPlan: 1 } }, version: 2 });
    expect((await refused("POST", asha, `${S}/planner/break`, 422, { days: 1, preview: false })).message).toMatch(/no breaks/);
  });
});

describe("a sprint's end", () => {
  it("is wrapped up once every task of it is done, with its numbers kept", async () => {
    const plan = await makePlan(asha);
    expect((await refused("POST", asha, `${S}/planner/sprints/1/wrap`, 422)).message).toMatch(/9 tasks/);
    const all = (await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/1`)).days.flatMap((d) => d.tasks);
    for (const t of all) await done(asha, t.id);
    const { wrap, sprint } = await ok<SprintDetail>("POST", asha, `${S}/planner/sprints/1/wrap`);
    expect(wrap).toEqual({ on: "2027-01-04", tasks: 9, spentMinutes: 0, plannedMinutes: plan.overall.plannedMinutes });
    expect(sprint).toMatchObject({ state: "done", wrapped: true });
    expect(await dashboard(asha)).toMatchObject({ finished: true, overall: { percent: 100, sprintsDone: 1 }, next: null });
    await refused("POST", asha, `${S}/planner/sprints/2/wrap`, 404);
  });
});

describe("the task bar and its clock", () => {
  const bar = async (kind: string, slug: string) => (await ok("GET", asha, `${S}/planner/task?kind=${kind}&slug=${slug}`)).bar;
  const timer = (task: string, action: string) => ok("POST", asha, `${S}/planner/timer`, { task, action });

  it("knows the page's task among today's, and nothing on a page outside the plan", async () => {
    expect(await bar("lesson", lessons[0]!.slug)).toBeNull();
    const plan = await makePlan(asha, { ...DRAFT, removed: ["module:dsa:m2"] });
    expect(await bar("problem", problems[0]!.slug)).toMatchObject({ current: { id: plan.today.tasks[1]!.id }, tasks: [{}, {}], running: null, dayMinutes: 50 });
    expect(await bar("problem", problems[1]!.slug)).toBeNull();
  });

  it("counts the time a task had, one clock at a time, and none after the page went quiet", async () => {
    const plan = await makePlan(asha);
    const [one, two] = plan.today.tasks.map((t) => t.id) as [string, string];
    await timer(one, "start");
    clock += 60_000;
    await timer(one, "beat");
    clock += 60_000;
    expect(await bar("lesson", lessons[0]!.slug)).toMatchObject({ running: one, current: { spentSeconds: 120 } });
    await timer(two, "start"); // ends the first
    clock += 30_000;
    await timer(two, "pause");
    clock += 60_000;
    await timer(two, "pause");
    expect(await bar("lesson", lessons[0]!.slug)).toMatchObject({ running: null, current: { spentSeconds: 120 }, tasks: [{ spentSeconds: 120 }, { spentSeconds: 30 }] });
    // A closed tab: an hour later it has counted to its last sign of life, and the sweep closes it there.
    await timer(two, "start");
    clock += 60_000;
    await timer(two, "beat");
    clock += 60 * 60_000;
    await db.exec(`RESET ROLE`);
    await lanes.sweep();
    const { rows } = await db.query<{ seconds: number }>(`SELECT seconds FROM prep_focus ORDER BY started_at DESC LIMIT 1`);
    expect(rows[0]!.seconds).toBe(60);
    await db.exec(`SET ROLE parikshaa_app`);
    expect((await dashboard(asha)).today.spentMinutes).toBe(4);
    await refused("POST", asha, `${S}/planner/timer`, 404, { task: "nothing", action: "start" });
  });

  it("pauses its own task's clock and no other: a page left late does not stop the one opened after it", async () => {
    const plan = await makePlan(asha);
    const [one, two] = plan.today.tasks.map((t) => t.id) as [string, string];
    await timer(one, "start");
    clock += 20_000;
    await timer(two, "start");
    await timer(one, "pause");
    clock += 30_000;
    expect(await bar("lesson", lessons[0]!.slug)).toMatchObject({ running: two, tasks: [{ spentSeconds: 20 }, { spentSeconds: 30 }] });
  });

  it("takes over from the older focus timer, whose stop then says what it counted, and gives way to it", async () => {
    const plan = await makePlan(asha);
    const one = plan.today.tasks[0]!.id;
    const focus = await ok("POST", asha, `${S}/focus`, {});
    clock += 5 * 60_000;
    await timer(one, "start");
    clock += 60_000;
    await timer(one, "beat");
    // The five minutes are its own; the sixth is the task's.
    expect(await ok("POST", asha, `${S}/focus/${focus.id}/stop`)).toEqual({ seconds: 300 });
    await refused("POST", await signUp("Vikram"), `${S}/focus/${focus.id}/stop`, 404);
    // A clock left an hour ago ends where it was last heard, not when the older timer starts.
    clock += 60 * 60_000;
    await ok("POST", asha, `${S}/focus`, {});
    expect((await ok("GET", asha, `${S}/focus`)).days.at(-1).minutes).toBe(6);
  });

  it("opens one clock when two tabs start it at once", async () => {
    const plan = await makePlan(asha);
    await Promise.all([1, 2, 3].map(() => timer(plan.today.tasks[0]!.id, "start")));
    await db.exec(`RESET ROLE`);
    expect((await db.query(`SELECT 1 FROM prep_focus WHERE ended_at IS NULL`)).rows).toHaveLength(1);
  });
});

describe("the console's setting", () => {
  it("is the content team's: read by those who read content, saved by a person who may publish, checked whole, against the version read, and logged", async () => {
    await refused("GET", viewer, "/practice-admin/planner", 403);
    expect(await ok("GET", author, "/practice-admin/planner")).toMatchObject({ version: 1, config: { subjects: [{ id: "dsa" }, { id: "sql" }] } });
    for (const role of ["content_editor", "content_reviewer"] as const) {
      const who = await signIn(app, `${role}@nit.test`);
      for (const path of ["/practice-admin/planner", "/practice-admin/planner/sources"]) expect((await call("GET", who, path)).statusCode, `${role} ${path}`).toBe(200);
    }
    await refused("PUT", viewer, "/practice-admin/planner", 403, { config: CONFIG, version: 1 });
    await refused("PUT", author, "/practice-admin/planner", 403, { config: CONFIG, version: 1 });
    expect((await call("GET", asha, "/practice-admin/planner")).statusCode).toBe(401);
    expect((await refused("PUT", owner, "/practice-admin/planner", 409, { config: CONFIG, version: 0 })).error).toBe("stale");
    const wrong = await refused("PUT", owner, "/practice-admin/planner", 422, { config: { ...CONFIG, templates: [{ ...CONFIG.templates[0]!, subjects: [{ subject: "art", level: "x" }], fits: ["aim:none"] }] }, version: 1 });
    expect(wrong.message).toMatch(/art/);
    expect(wrong.message).toMatch(/aim:none/);
    expect((await ok("PUT", owner, "/practice-admin/planner", { config: { ...CONFIG, note: "New" }, version: 1 })).version).toBe(2);
    expect((await ok("GET", null, `${S}/planner/setup`)).note).toBe("New");
    await db.exec(`RESET ROLE`);
    const { rows } = await db.query<{ detail: { changed: string[] } }>(`SELECT detail FROM audit_log WHERE action = 'learn.planner_saved' ORDER BY at DESC LIMIT 1`);
    expect(rows[0]!.detail.changed).toEqual(["note"]);
  });

  it("shows what each subject's content comes to, and which has none", async () => {
    const { subjects } = await ok("GET", author, "/practice-admin/planner/sources");
    expect(subjects).toEqual([
      { subject: "dsa", found: true, sections: ["Arrays", "Trees"], levels: [{ id: "full", tasks: 8, minutes: 245 }, { id: "revise", tasks: 0, minutes: 0 }] },
      { subject: "sql", found: false, sections: [], levels: [{ id: "full", tasks: 0, minutes: 0 }, { id: "interview", tasks: 0, minutes: 0 }] },
    ]);
  });

  it("has a default without fault", () => {
    expect(plannerConfigProblems(DEFAULT_PLANNER_CONFIG)).toEqual([]);
  });
});

describe("a learner's own data", () => {
  it("is in the download, and gone with the account", async () => {
    await makePlan(asha);
    await ok("POST", asha, `${S}/planner/break`, { days: 1, preview: false });
    await save(asha, DRAFT, "goal");
    const me = await ok("GET", asha, `${S}/me`);
    await db.exec(`RESET ROLE`);
    const read = () => pgliteExecutor(db).transaction((tx) => readLearnerData(tx, org, me.id), {});
    expect(await read()).toMatchObject({ planner: { draft: { step: "goal" }, plans: [{ name: "Campus placement", breaks: [{ from: "2027-01-04", to: "2027-01-04" }], changes: [{ what: "break" }] }] } });
    await db.exec(`SET ROLE parikshaa_app`);
    await ok("DELETE", asha, `${S}/me`);
    await db.exec(`RESET ROLE`);
    expect(await read()).toEqual({});
    for (const table of ["learn_plan_drafts", "learn_plan_breaks", "learn_plan_changes", "learn_plan_sprints", "prep_tasks", "prep_plans"]) expect((await db.query(`SELECT 1 FROM ${table}`)).rows, table).toEqual([]);
  });

  it("forgets a wizard left alone for half a year", async () => {
    await save(asha);
    clock += 181 * DAY;
    await db.exec(`RESET ROLE`);
    await lanes.sweep();
    expect((await db.query(`SELECT 1 FROM learn_plan_drafts`)).rows).toEqual([]);
  });
});
