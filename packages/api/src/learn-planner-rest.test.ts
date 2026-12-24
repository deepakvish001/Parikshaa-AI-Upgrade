import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PLANNER_CONFIG, type PlanDraft, type PlannerConfig, type PlannerDashboard, type PlannerTask, type SprintDetail } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { readPlannerConfig } from "./learn-planner-config.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The rest of the plan (0114), as `parikshaa_app`: its words in the reading language wherever a plan is shown, the
 * problems of the learner's target companies in a plan's last part, and the quiz a closed sprint offers.
 */

const DAY = 86_400_000;
const S = "/practice/nit-practice";
const start = Date.parse("2027-01-04T04:00:00Z"); // Monday 9:30 in India
const dayOf = (ms: number) => new Date(ms + 5.5 * 3_600_000).toISOString().slice(0, 10);
let clock = start;
let db: PGlite;
let app: FastifyInstance;
let owner: string;
let viewer: string;
let asha: string;
let settings: number;
let planner: number;
interface Item {
  readonly id: string;
  readonly slug: string;
}
/** Eight code problems in C++, the last of them in Java alone; two choice questions. */
let code: Item[];
let quiz: Item[];
let lessons: Item[];

function call(method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH", token: string | null, url: string, payload?: object) {
  const headers = token === null ? {} : bearer(token);
  return payload === undefined ? app.inject({ method, url, headers }) : app.inject({ method, url, headers, payload });
}
async function ok<T = any>(method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH", token: string | null, url: string, payload?: object): Promise<T> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json() as T;
}
const signUp = async (name: string) => (await ok("POST", null, `${S}/signup`, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" })).token as string;
async function features(planWizard: boolean) {
  const screens = DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: "on" } : s));
  await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens, features: { ...DEFAULT_LEARN_CONFIG.features, planWizard, taskBar: true } }, version: settings++ });
  clock += 31_000; // past the settings' 30 s cache
}
const CONFIG: PlannerConfig = {
  ...DEFAULT_PLANNER_CONFIG,
  subjects: [{ id: "dsa", name: "DSA", blurb: "", on: true, recommended: true, source: { type: "track", slug: "dsa" }, levels: [{ id: "full", label: "All of it", hint: "", from: 1, to: null, difficulties: ["easy", "medium", "hard"], lessons: true, perModule: null, pace: 100 }] }],
  templates: [],
};
const configure = async (part: Partial<PlannerConfig>) => ok("PUT", owner, "/practice-admin/planner", { config: { ...CONFIG, ...part }, version: planner++ });
const DRAFT: PlanDraft = {
  answers: {},
  template: null,
  codeLang: "cpp",
  deadline: "2027-03-01",
  subjects: [{ subject: "dsa", level: "full" }],
  dailyMinutes: 75, // 60 minutes of work a day
  weekendMinutes: null,
  offDays: [],
  removed: [],
  onlyFits: false,
};
async function makePlan(token: string, draft: Partial<PlanDraft> = {}): Promise<PlannerDashboard> {
  const { id } = await ok("PUT", token, `${S}/planner/draft`, { step: "review", draft: { ...DRAFT, ...draft } });
  return (await ok("POST", token, `${S}/planner`, { draft: id })).plan;
}
/** Every task of the plan, in the order of its days. */
async function tasksOf(token: string, reading = ""): Promise<PlannerTask[]> {
  const { plan } = (await ok("GET", token, `${S}/planner`)) as { plan: PlannerDashboard };
  const out: PlannerTask[] = [];
  for (const s of plan.sprints) out.push(...((await ok("GET", token, `${S}/planner/sprints/${s.n}${reading}`)) as SprintDetail).days.flatMap((d) => d.tasks));
  return out;
}
const slugOf = (t: PlannerTask) => t.link?.slug;
async function company(name: string, problems: readonly Item[]) {
  const made = await ok("POST", owner, "/practice-admin/companies", { name });
  // Asked more often, the earlier in the list.
  for (let i = 0; i < problems.length; i++) await ok("POST", owner, `/practice-admin/companies/${made.id}/reports`, { problemIds: problems.slice(0, problems.length - i).map((p) => p.id), reportedOn: dayOf(clock - (i + 1) * DAY) });
  return made.slug as string;
}
const aim = (token: string, slug: string) => ok("PUT", token, `${S}/companies/${slug}/target`, { on: true });
/** As the content team's other language: written straight to the rows. */
async function hinglish() {
  await db.exec(`RESET ROLE`);
  const set = (table: string, id: string, text: object) => db.query(`UPDATE ${table} SET translations = $2::jsonb${table === "prep_modules" ? "" : ", updated_at = now()"} WHERE id = $1`, [id, JSON.stringify({ "hi-Latn": text })]);
  await set("prep_lessons", lessons[0]!.id, { title: "Pehla paath", body: "Text." });
  await db.query(`UPDATE practice_problems SET translations = $2::jsonb, updated_at = now() WHERE id = $1`, [quiz[0]!.id, JSON.stringify({ "hi-Latn": { title: "Sawaal ek", stem: "Sahi kaunsa hai?", options: ["pehla", "doosra", "teesra"], editorial: "Kyunki aisa hai.", hint: "" } })]);
  const { rows } = await db.query<{ id: string; title: string }>(`SELECT id, title FROM prep_modules`);
  await set("prep_modules", rows.find((m) => m.title === "Arrays")!.id, { title: "Array ki shuruaat" });
  await db.query(`UPDATE prep_tracks SET translations = $1::jsonb, updated_at = now()`, [JSON.stringify({ "hi-Latn": { title: "DSA ka raasta", description: "" } })]);
  await db.exec(`SET ROLE parikshaa_app`);
}

beforeEach(async () => {
  clock = start;
  settings = 0;
  planner = 0;
  [code, quiz, lessons] = [[], [], []];
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  ({ app } = wired);
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await addStaff(wired.identity, org, "viewer@nit.test", "viewer");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  viewer = await signIn(app, "viewer@nit.test");
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  const problem = async (question: object) => {
    const q = await ok("POST", owner, "/bank", { question, difficulty: "easy" });
    return (await ok("POST", owner, "/practice-admin/problems", { bankQuestionId: q.id })) as Item;
  };
  for (let i = 0; i < 8; i++) {
    const language = i === 7 ? "java" : "cpp";
    code.push(await problem({ kind: "code", stem: `Problem ${i}`, maxScore: 10, rubric: [], language, languages: [language], tests: [{ id: "t", input: "1", expected: "1", hidden: false, weight: 1 }, { id: "h", input: "2", expected: "2", hidden: true, weight: 1 }] }));
  }
  for (let i = 0; i < 3; i++) quiz.push(await problem({ kind: "mcq", stem: `Quiz ${i}`, maxScore: 1, rubric: [], options: ["one", "two", "three"], correctIndex: 1 }));
  for (let i = 0; i < 6; i++) lessons.push(await ok("POST", owner, "/practice-admin/lessons", { title: `Lesson ${i}`, body: "Text.", estMinutes: 55, published: true }));
  await ok("PUT", owner, `/practice-admin/lessons/${lessons[1]!.id}/quiz`, { problemIds: [quiz[1]!.id, quiz[0]!.id, quiz[2]!.id] });
  await ok("POST", owner, "/practice-admin/tracks", {
    title: "DSA",
    description: "",
    published: true,
    modules: [
      { title: "Arrays", items: [{ lessonId: lessons[0]!.id }, { problemId: code[0]!.id }, { lessonId: lessons[1]!.id }, { problemId: quiz[0]!.id }] },
      { title: "Trees", items: [{ lessonId: lessons[2]!.id }, { lessonId: lessons[3]!.id }, { lessonId: lessons[4]!.id }, { lessonId: lessons[5]!.id }] },
    ],
  });
  await configure({});
  await features(true);
  asha = await signUp("Asha");
}, 90_000);
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a plan's words", () => {
  it("are in the reading language on the dashboard, a sprint and the task bar: titles and module names, else as they are", async () => {
    await hinglish();
    await makePlan(asha);
    const inHinglish = (await ok("GET", asha, `${S}/planner?textLang=hi-Latn`)).plan as PlannerDashboard;
    expect(inHinglish.today.tasks[0]).toMatchObject({ title: "Pehla paath", topic: "Array ki shuruaat" });
    expect(inHinglish.sprints[0]!.topics).toEqual(["Array ki shuruaat", "Trees"]);
    const inEnglish = (await ok("GET", asha, `${S}/planner?textLang=en`)).plan as PlannerDashboard;
    expect(inEnglish.today.tasks[0]).toMatchObject({ title: "Lesson 0", topic: "Arrays" });
    const { bar } = await ok("GET", asha, `${S}/planner/task?kind=lesson&slug=${lessons[0]!.slug}&textLang=hi-Latn`);
    expect(bar.current).toMatchObject({ title: "Pehla paath", topic: "Array ki shuruaat" });
    // A module renamed since: its name now, found through the item.
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE prep_modules SET title = 'Lists' WHERE title = 'Arrays'`);
    await db.query(`UPDATE prep_tracks SET updated_at = now() + interval '1 second'`);
    await db.exec(`SET ROLE parikshaa_app`);
    clock += 6 * 60_000;
    expect((await tasksOf(asha, "?textLang=en"))[0]!.topic).toBe("Lists");
    // Not asked for a language, the words it was made with.
    expect((await tasksOf(asha))[0]).toMatchObject({ title: "Lesson 0", topic: "Arrays" });
  });

  it("are in it on the older plan and on home too: the track, the tasks, a revision, what to go on with and the day's problem", async () => {
    await hinglish();
    await features(false);
    await ok("PUT", owner, `/practice-admin/potd/${dayOf(clock)}`, { problemId: quiz[0]!.id });
    await ok("POST", asha, `${S}/plan`, { track: "dsa", level: "beginner", deadline: "2027-03-01", dailyMinutes: 75, offDays: [] });
    const { plan } = await ok("GET", asha, `${S}/plan?textLang=hi-Latn`);
    expect(plan.track).toEqual({ slug: "dsa", title: "DSA ka raasta" });
    expect(plan.today[0].title).toBe("Pehla paath");
    const home = await ok("GET", asha, `${S}/home?textLang=hi-Latn`);
    expect(home).toMatchObject({ plan: { track: { title: "DSA ka raasta" }, today: [{ title: "Pehla paath" }] }, continue: { title: "DSA ka raasta", next: { title: "Pehla paath" } }, potd: { title: "Sawaal ek" } });
    // As before for an app that names no language.
    expect(await ok("GET", asha, `${S}/home`)).toMatchObject({ plan: { track: { title: "DSA" }, today: [{ title: "Lesson 0" }] }, continue: { title: "DSA", next: { title: "Lesson 0" } } });
    expect((await call("GET", asha, `${S}/plan?textLang=fr`)).statusCode).toBe(400);
    // A question the sprint's quiz sent back says so before its title.
    clock += 8 * DAY;
    await ok("POST", asha, `${S}/plan/sprints/1/quiz`, { answers: {} });
    const titles = async (reading: string) => ((await ok("GET", asha, `${S}/plan${reading}`)).plan.upcoming as { title: string }[]).map((t) => t.title);
    expect(await titles("?textLang=hi-Latn")).toContain("Revise: Sawaal ek");
    expect(await titles("")).toContain("Revise: Quiz 0");
  });
});

describe("the target companies' problems", () => {
  it("join the last part of a new plan: published code problems in its language, unsolved, none twice, inside its hours, each saying why", async () => {
    // Asked too: one the plan has already, one solved, a quiz, one in Java alone, one no longer published.
    const acme = await company("Acme", [code[0]!, code[1]!, quiz[1]!, code[2]!, code[7]!, code[3]!]);
    const beta = await company("Beta", [code[4]!, code[2]!, code[5]!]);
    await aim(asha, acme);
    await aim(asha, beta);
    await db.exec(`RESET ROLE`);
    await db.query(`UPDATE practice_problems SET published = false, updated_at = now() WHERE id = $1`, [code[5]!.id]);
    await db.query(`INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, answer, status, passed, total, created_at) SELECT org_id, 'solved', id, $1, '1', 'passed', 1, 1, $2 FROM learners WHERE email = 'asha@example.com'`, [code[3]!.id, new Date(clock)]);
    await db.exec(`SET ROLE parikshaa_app`);

    const review = await ok("POST", asha, `${S}/planner/review`, { draft: DRAFT, tree: true });
    const found = [code[4]!, code[1]!, code[2]!];
    expect(review.companies.map((c: { key: string; askedBy: string[] }) => [c.key, c.askedBy])).toEqual([
      [`problem:${code[4]!.slug}`, ["Beta"]],
      [`problem:${code[1]!.slug}`, ["Acme"]],
      [`problem:${code[2]!.slug}`, ["Acme", "Beta"]],
      // In the plan by itself, so last, and never a second time.
      [`problem:${code[0]!.slug}`, ["Acme"]],
    ]);
    expect(review.estimate.companies).toEqual(found.map((p) => `problem:${p.slug}`));
    expect(review.estimate).toMatchObject({ fits: true, tasks: 11 });

    const plan = await makePlan(asha);
    const tasks = await tasksOf(asha);
    const asked = tasks.filter((t) => t.askedBy.length > 0);
    expect(asked.map((t) => [slugOf(t), t.askedBy, t.kind, t.quiz, t.topic])).toEqual([
      [code[4]!.slug, ["Beta"], "practice", false, ""],
      [code[1]!.slug, ["Acme"], "practice", false, ""],
      [code[2]!.slug, ["Acme", "Beta"], "practice", false, ""],
    ]);
    expect(tasks.filter((t) => slugOf(t) === code[0]!.slug)).toHaveLength(1);
    // After seven tenths of the plan's own minutes.
    const own = tasks.filter((t) => t.askedBy.length === 0 && t.kind !== "revise");
    const before = tasks.slice(0, tasks.indexOf(asked[0]!)).filter((t) => own.includes(t));
    expect(before.reduce((n, t) => n + t.estMinutes, 0)).toBeGreaterThanOrEqual(0.7 * own.reduce((n, t) => n + t.estMinutes, 0));
    // No day past its room (four fifths of the hours, and the revision that closes a sprint).
    for (const day of new Set(tasks.map((t) => t.day))) expect(tasks.filter((t) => t.day === day && t.kind !== "revise").reduce((n, t) => n + t.estMinutes, 0)).toBeLessThanOrEqual(60);
    expect(plan.finishOn <= plan.deadline).toBe(true);
  });

  it("are counted in the plan page's preview, a visitor's too: it is the plan that is then made", async () => {
    const acme = await company("Acme", [code[0]!, code[1]!, code[2]!]);
    const beta = await company("Beta", [code[4]!]);
    const preview = (token: string | null, companies: string[], draft: Partial<PlanDraft> = {}) => ok("POST", token, `${S}/planner/ask/preview`, { draft: { ...DRAFT, ...draft }, companies });
    const alone = await preview(null, []);
    expect(alone.estimate.companies).toEqual([]);
    const visitor = await preview(null, [beta, acme, "no-such-company"]);
    expect(visitor.estimate.companies).toHaveLength(3);
    expect(visitor.estimate.tasks).toBe(alone.estimate.tasks + 3);

    // One she aimed at before, one she ticks now.
    await aim(asha, beta);
    const seen = await preview(asha, [acme]);
    await aim(asha, acme);
    const plan = await makePlan(asha);
    const tasks = (await tasksOf(asha)).filter((t) => t.kind !== "revise");
    expect({ tasks: tasks.length, minutes: tasks.reduce((n, t) => n + t.estMinutes, 0), finishOn: tasks.at(-1)!.day }).toEqual({ tasks: seen.estimate.tasks, minutes: seen.estimate.minutes, finishOn: seen.estimate.finishOn });
    expect(plan.finishOn).toBe(seen.estimate.finishOn);

    // Cut at its date, it names only what is before it, not the whole sheet.
    const cut = await preview(null, [], { deadline: "2027-01-10", dailyMinutes: 60, onlyFits: true });
    expect(cut.subjects[0].minutes).toBe(cut.estimate.minutes);
    expect(cut.subjects[0].minutes).toBeLessThan(alone.subjects[0].minutes);
  });

  it("are only as many as there is room for, and as staff allow; a problem taken out stays out", async () => {
    await aim(asha, await company("Acme", [code[1]!, code[2]!, code[3]!, code[4]!, code[5]!]));
    const estimate = async (draft: Partial<PlanDraft>) => (await ok("POST", asha, `${S}/planner/review`, { draft: { ...DRAFT, ...draft }, tree: false })).estimate;
    // Seven days of the plan's own work; eight to the finish date, then two more problems fit and no others.
    const alone = await estimate({ removed: code.slice(1, 6).map((p) => `problem:${p.slug}`) });
    expect(alone).toMatchObject({ companies: [], fits: true });
    expect(await estimate({ deadline: alone.finishOn })).toMatchObject({ companies: [], fits: true, finishOn: alone.finishOn });
    const tight = await estimate({ deadline: dayOf(Date.parse(`${alone.finishOn}T06:00:00Z`) + DAY) });
    expect(tight.fits).toBe(true);
    expect(tight.companies.length).toBeGreaterThan(0);
    expect(tight.companies.length).toBeLessThan(5);
    // Late by itself: nothing is added to it. Planned only up to the date, they stand in for the last of it.
    const late = { dailyMinutes: 60, deadline: "2027-01-10" };
    expect(await estimate(late)).toMatchObject({ fits: false, companies: [] });
    const cut = await estimate({ ...late, onlyFits: true });
    expect(cut.companies.length).toBeGreaterThan(0);
    expect(cut.finishOn <= "2027-01-10").toBe(true);

    await configure({ companies: { on: true, max: 2 } });
    expect((await estimate({ removed: [`problem:${code[1]!.slug}`] })).companies).toEqual([`problem:${code[2]!.slug}`, `problem:${code[3]!.slug}`]);
    await makePlan(asha, { removed: [`problem:${code[1]!.slug}`] });
    expect((await tasksOf(asha)).filter((t) => t.askedBy.length > 0).map(slugOf)).toEqual([code[2]!.slug, code[3]!.slug]);
    // At the limit, and one of them taken out for good: adjusting adds none.
    expect((await ok("POST", asha, `${S}/planner/adjust`, { preview: false })).added).toBe(0);
    await configure({ companies: { on: true, max: 5 } });
    expect((await ok("POST", asha, `${S}/planner/adjust`, { preview: false })).added).toBe(2);
    expect((await tasksOf(asha)).map(slugOf)).not.toContain(code[1]!.slug);

    await configure({ companies: { on: false, max: 5 } });
    clock += 5 * 60_000;
    expect((await ok("GET", null, `${S}/planner/setup`)).companies).toBe(false);
    expect((await ok("POST", asha, `${S}/planner/review`, { draft: DRAFT, tree: true })).companies).toEqual([]);
  });

  it("never join a plan by themselves; adjusting it takes in those of a company chosen since, done tasks as they were", async () => {
    await makePlan(asha);
    const was = await tasksOf(asha);
    const acme = await company("Acme", [code[1]!, code[2]!]);
    await aim(asha, acme);
    clock += DAY;
    expect(await tasksOf(asha)).toEqual(was);
    // A break moves days, and nothing else (a sprint it opens is closed by a revision of its own).
    const work = async () => (await tasksOf(asha)).filter((t) => t.kind !== "revise").map(slugOf);
    const planned = await work();
    await ok("POST", asha, `${S}/planner/break`, { days: 1, preview: false });
    expect(await work()).toEqual(planned);
    clock += DAY;
    const look = await ok("POST", asha, `${S}/planner/adjust`, { preview: true });
    expect(look.added).toBe(2);
    expect(await work()).toEqual(planned);
    // Two tabs at once: each problem once.
    const both = await Promise.all([ok("POST", asha, `${S}/planner/adjust`, { preview: false }), ok("POST", asha, `${S}/planner/adjust`, { preview: false })]);
    expect(both.map((b) => b.added).sort()).toEqual([0, 2]);
    const now = await tasksOf(asha);
    expect(now.filter((t) => t.askedBy.length > 0).map((t) => [slugOf(t), t.askedBy])).toEqual([[code[1]!.slug, ["Acme"]], [code[2]!.slug, ["Acme"]]]);
    expect((await ok("GET", asha, `${S}/planner`)).plan.finishOn).toBe(look.finishOn);
    // Another learner's plan knows nothing of her companies.
    const ravi = await signUp("Ravi");
    await makePlan(ravi);
    expect((await tasksOf(ravi)).every((t) => t.askedBy.length === 0)).toBe(true);
  });

  it("follow a switch and a limit only those who may publish set; a setting saved before them keeps the rest", async () => {
    expect((await call("PUT", viewer, "/practice-admin/planner", { config: CONFIG, version: planner })).statusCode).toBe(403);
    expect((await call("PUT", owner, "/practice-admin/planner", { config: { ...CONFIG, companies: { on: true, max: 41 } }, version: planner })).statusCode).toBe(422);
    const { companies: _c, sprintQuiz: _q, ...before } = { ...CONFIG, note: "Ours" };
    expect(readPlannerConfig(before)).toMatchObject({ note: "Ours", companies: { on: true, max: 10 }, sprintQuiz: true });
  });
});

describe("a closed sprint's quiz", () => {
  const card = async (token = asha): Promise<SprintDetail["quiz"]> => ((await ok("GET", token, `${S}/planner/sprints/1`)) as SprintDetail).quiz;
  async function finishSprint(n: number) {
    for (const t of (await tasksOf(asha)).filter((x) => x.sprint === n)) await ok("PUT", asha, `${S}/plan/tasks/${t.id}`, { done: true });
  }

  it("is offered once the sprint is wrapped up, asks its own questions and its lessons', and shows each right answer once handed in", async () => {
    await hinglish();
    await makePlan(asha);
    const Q = `${S}/planner/sprints/1/quiz`;
    expect(await card()).toBeNull();
    expect(await ok("GET", asha, Q)).toMatchObject({ open: false, questions: [], count: 3 });
    expect((await call("POST", asha, Q, { answers: {} })).statusCode).toBe(422);
    await finishSprint(1);
    expect(await card()).toBeNull();
    const wrapped = (await ok("POST", asha, `${S}/planner/sprints/1/wrap`)) as SprintDetail;
    expect(wrapped.quiz).toEqual({ questions: 3, best: null });

    const seen = await ok("GET", asha, `${Q}?textLang=hi-Latn`);
    // The sprint's own first, then its lesson's, each once.
    expect(seen.questions.map((q: { slug: string; textLanguage: string }) => [q.slug, q.textLanguage])).toEqual([[quiz[0]!.slug, "hi-Latn"], [quiz[1]!.slug, "en"], [quiz[2]!.slug, "en"]]);
    expect(seen.questions[0].question).toMatchObject({ stem: "Sahi kaunsa hai?", options: ["pehla", "doosra", "teesra"] });
    expect(JSON.stringify(seen)).not.toMatch(/correctInd|Kyunki/);

    const tasks = await tasksOf(asha);
    const coins = async () => (await ok("GET", asha, `${S}/coins`)).balance as number;
    const had = await coins();
    const failed = await ok("POST", asha, `${Q}?textLang=hi-Latn`, { answers: { [quiz[1]!.slug]: "1", [quiz[0]!.slug]: "0" } });
    expect(failed).toMatchObject({ score: 1, total: 3, passed: false, revise: 2, reward: { coins: 0 } });
    expect(failed.results[0]).toEqual({ slug: quiz[0]!.slug, right: false, answer: "doosra", explanation: "Kyunki aisa hai." });
    // Due for revision today; the plan is as it was, and the sprint still closed.
    expect((await ok("GET", asha, `${S}/revise`)).due.map((c: { slug: string }) => c.slug).sort()).toEqual([quiz[0]!.slug, quiz[2]!.slug].sort());
    expect(await tasksOf(asha)).toEqual(tasks);
    expect(await card()).toEqual({ questions: 3, best: { score: 1, total: 3, passed: false } });
    // The answers were shown: a second try may pass, and pays nothing.
    const all = { answers: Object.fromEntries(quiz.map((q) => [q.slug, "1"])) };
    expect(await ok("POST", asha, Q, all)).toMatchObject({ score: 3, passed: true, revise: 0, reward: { coins: 0 } });
    expect(await coins()).toBe(had);
    expect((await card())!.best).toEqual({ score: 3, total: 3, passed: true });
  });

  it("pays a pass of the first sitting, once, two tabs or two plans", async () => {
    const all = { answers: Object.fromEntries(quiz.map((q) => [q.slug, "1"])) };
    await makePlan(asha);
    await finishSprint(1);
    await ok("POST", asha, `${S}/planner/sprints/1/wrap`);
    const both = await Promise.all([1, 2].map(() => ok("POST", asha, `${S}/planner/sprints/1/quiz`, all)));
    expect(both.map((r) => r.reward.coins).sort((a, b) => a - b)).toEqual([0, 20]);
    // The same questions in a new plan: no coins again.
    await ok("DELETE", asha, `${S}/plan`);
    await db.exec(`RESET ROLE`);
    await db.query(`DELETE FROM prep_lesson_progress`).catch(() => undefined);
    await db.exec(`SET ROLE parikshaa_app`);
    await makePlan(asha);
    await finishSprint(1);
    await ok("POST", asha, `${S}/planner/sprints/1/wrap`);
    expect((await ok("POST", asha, `${S}/planner/sprints/1/quiz`, all)).reward.coins).toBe(0);
  });

  it("holds nothing up: skipped, the next sprint goes on and can be closed", async () => {
    await makePlan(asha, { dailyMinutes: 75, offDays: [0, 6] });
    await finishSprint(1);
    await ok("POST", asha, `${S}/planner/sprints/1/wrap`);
    clock += 7 * DAY;
    const plan = (await ok("GET", asha, `${S}/planner`)).plan as PlannerDashboard;
    expect(plan).toMatchObject({ sprint: 2, missedTotal: 0 });
    await finishSprint(2);
    // Nothing in this one can be checked at once.
    expect(((await ok("POST", asha, `${S}/planner/sprints/2/wrap`)) as SprintDetail)).toMatchObject({ sprint: { wrapped: true }, quiz: null });
  });

  it("is the learner's own, of the planner's plans, and closed with its switch or the planner", async () => {
    await makePlan(asha);
    await finishSprint(1);
    await ok("POST", asha, `${S}/planner/sprints/1/wrap`);
    const Q = `${S}/planner/sprints/1/quiz`;
    expect((await call("GET", null, Q)).statusCode).toBe(401);
    expect((await call("GET", await signUp("Ravi"), Q)).statusCode).toBe(404);
    expect((await call("GET", asha, `${S}/planner/sprints/9/quiz`)).statusCode).toBe(404);
    expect((await call("POST", asha, Q, { answers: Object.fromEntries(Array.from({ length: 21 }, (_, i) => [`q${i}`, "1"])) })).statusCode).toBe(400);
    await configure({ sprintQuiz: false });
    expect(await card()).toBeNull();
    expect((await call("GET", asha, Q)).statusCode).toBe(404);
    expect((await call("POST", asha, Q, { answers: {} })).statusCode).toBe(404);
    await features(false);
    expect((await call("GET", asha, Q)).statusCode).toBe(403);
  });
});
