import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PLANNER_CONFIG, PLANNER_LIMITS, type PlanCard, type PlanDraft, type PlanHistoryEntry, type PlannerDashboard, type PlannerTask } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Several plans a learner, days with a time of their own, a task moved by hand, and the history with its way back
 * (migration 0120), as `parikshaa_app`, so row-level security is live. The track is eight lessons of forty minutes and
 * a day is fifty, so a plan is a lesson a day from Monday 4 January to Monday 11 January.
 */
const DAY = 86_400_000;
const S = "/practice/nit-practice";
const start = Date.parse("2027-01-04T04:00:00Z"); // Monday 9:30 in India
let clock = start;
let db: PGlite;
let app: FastifyInstance;
let asha: string;
const lessons: { id: string; slug: string }[] = [];

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok<T = any>(method: Method, token: string | null, url: string, payload?: object): Promise<T> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json() as T;
}
async function refused(method: Method, token: string | null, url: string, status: number, payload?: object): Promise<string> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, res.payload).toBe(status);
  return (res.json() as { message: string }).message;
}
const signUp = async (name: string) => (await ok("POST", null, `${S}/signup`, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" })).token as string;

const DRAFT: PlanDraft = { answers: {}, template: null, codeLang: "cpp", deadline: "2027-01-15", subjects: [{ subject: "dsa", level: "full" }], dailyMinutes: 50, weekendMinutes: null, offDays: [], removed: [], onlyFits: false };
async function make(token: string, draft: Partial<PlanDraft> = {}): Promise<PlannerDashboard> {
  const { id } = await ok("PUT", token, `${S}/planner/draft`, { step: "review", draft: { ...DRAFT, ...draft } });
  return (await ok("POST", token, `${S}/planner`, { draft: id })).plan;
}
const dashboard = async (token: string): Promise<PlannerDashboard> => (await ok("GET", token, `${S}/planner`)).plan;
const plans = async (token: string): Promise<PlanCard[]> => (await ok("GET", token, `${S}/planner/plans`)).plans;
const tasks = async (token: string): Promise<PlannerTask[]> => (await ok("GET", token, `${S}/planner/tasks`)).tasks;
const history = async (token: string): Promise<PlanHistoryEntry[]> => (await ok("GET", token, `${S}/planner/history`)).changes;
/** The days of the lessons, in the order of the track: "4,5,6…" */
const days = async (token: string) => (await tasks(token)).filter((t) => t.kind === "learn").sort((a, b) => a.title.localeCompare(b.title)).map((t) => Number(t.day.slice(8))).join();
const undo = async (token: string) => ok("POST", token, `${S}/planner/history/undo`, { change: (await history(token))[0]!.id });
const JAN = (from: number, to: number, minutes = 0, kind = "off", reason = "") => ({ from: `2027-01-${String(from).padStart(2, "0")}`, to: `2027-01-${String(to).padStart(2, "0")}`, minutes, kind, reason });

/** The rows themselves, past row-level security. */
async function rows<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  await db.exec(`RESET ROLE`);
  const { rows: found } = await db.query<T>(sql, params);
  await db.exec(`SET ROLE parikshaa_app`);
  return found;
}

beforeEach(async () => {
  clock = start;
  lessons.length = 0;
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, now: () => clock });
  app = wired.app;
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  const owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  for (let i = 1; i <= 8; i++) lessons.push(await ok("POST", owner, "/practice-admin/lessons", { title: `Lesson ${i}`, body: "Text.", estMinutes: 40, published: true }));
  await ok("POST", owner, "/practice-admin/tracks", { title: "DSA", description: "", published: true, modules: [{ title: "Arrays", items: lessons.map((l) => ({ lessonId: l.id })) }] });
  const dsa = DEFAULT_PLANNER_CONFIG.subjects[0]!;
  await ok("PUT", owner, "/practice-admin/planner", { version: 0, config: { ...DEFAULT_PLANNER_CONFIG, templates: [], subjects: [{ ...dsa, source: { type: "track", slug: "dsa" }, levels: [{ ...dsa.levels[1]!, id: "full", from: 1, to: null }] }] } });
  await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: "on" } : s)), features: { ...DEFAULT_LEARN_CONFIG.features, planWizard: true, taskBar: true } }, version: 0 });
  asha = await signUp("Asha");
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("several plans", () => {
  it("are kept side by side, one of them open: Today and the dashboard follow it", async () => {
    const first = await make(asha, { name: "GATE CS" });
    expect(first).toMatchObject({ name: "GATE CS", finishOn: "2027-01-11" });
    const second = await make(asha, { subjects: DRAFT.subjects, dailyMinutes: 100, name: "Campus" });
    expect((await plans(asha)).map((p) => [p.name, p.open, p.done, p.total, p.missed, p.next])).toEqual([
      ["Campus", true, 0, 9, 0, "Lesson 1"],
      ["GATE CS", false, 0, 10, 0, "Lesson 1"],
    ]);
    expect((await dashboard(asha)).id).toBe(second.id);
    // A lesson finished is finished in each of them, and the older page reads the open one.
    await ok("POST", asha, `${S}/lessons/${lessons[0]!.slug}/done`);
    expect((await plans(asha)).map((p) => p.done)).toEqual([1, 1]);
    expect((await ok("GET", asha, `${S}/plan`)).plan.today).toHaveLength(2);

    await ok("POST", asha, `${S}/planner/plans/${first.id}/open`);
    expect(await dashboard(asha)).toMatchObject({ id: first.id, name: "GATE CS", overall: { done: 1 } });
    expect((await ok("GET", asha, `${S}/plan`)).plan.today).toHaveLength(1);
    expect((await plans(asha)).map((p) => [p.name, p.open])).toEqual([["GATE CS", true], ["Campus", false]]);
    // Its calendar weeks: seven lessons and the revision, then a lesson and the revision.
    expect((await plans(asha))[0]).toMatchObject({ mode: "sprints", startedOn: "2027-01-04", deadline: "2027-01-15", finishOn: "2027-01-11", weeks: [{ from: "2027-01-04", done: 1, total: 8 }, { from: "2027-01-11", done: 0, total: 2 }], next: "Lesson 2" });
    // Opened again, nothing changes.
    await ok("POST", asha, `${S}/planner/plans/${first.id}/open`);
    clock += 2 * DAY;
    expect((await plans(asha)).map((p) => p.missed)).toEqual([1, 3]);
  });

  it("are renamed and deleted; with the open one gone the newest of the others opens, and the streak keeps its days", async () => {
    const a = await make(asha, { name: "A" });
    const b = await make(asha, { name: "B" });
    const c = await make(asha, { name: "C" });
    await ok("PATCH", asha, `${S}/planner/plans/${a.id}`, { name: "  Amazon  " });
    expect(await refused("PATCH", asha, `${S}/planner/plans/${a.id}`, 400, { name: "   " })).toBeTruthy();
    await refused("PATCH", asha, `${S}/planner/plans/${a.id}`, 400, { name: "x".repeat(PLANNER_LIMITS.name + 1) });
    const [first] = await tasks(asha);
    await ok("PUT", asha, `${S}/plan/tasks/${first!.id}`, { done: true });
    await ok("DELETE", asha, `${S}/planner/plans/${c.id}`);
    expect((await plans(asha)).map((p) => [p.name, p.open])).toEqual([["B", true], ["Amazon", false]]);
    await refused("DELETE", asha, `${S}/planner/plans/${c.id}`, 404);
    await refused("POST", asha, `${S}/planner/plans/${c.id}/open`, 404);
    // What was done in it is still a day of learning.
    expect(await rows(`SELECT count(*)::int AS n FROM prep_tasks WHERE plan_id = $1`, [c.id])).toEqual([{ n: 1 }]);
    await ok("DELETE", asha, `${S}/planner/plans/${b.id}`);
    await ok("DELETE", asha, `${S}/planner/plans/${a.id}`);
    expect(await plans(asha)).toEqual([]);
    expect(await ok("GET", asha, `${S}/planner`)).toEqual({ mode: null, plan: null });
  });

  it("hold a plan made before the planner too, which opens as it did", async () => {
    await ok("POST", asha, `${S}/plan`, { track: "dsa", level: "beginner", deadline: "2027-02-01", dailyMinutes: 60, offDays: [], goal: "" });
    await make(asha, { name: "New" });
    const [, old] = await plans(asha);
    expect(old).toMatchObject({ name: "DSA", mode: "track", open: false });
    await ok("POST", asha, `${S}/planner/plans/${old!.id}/open`);
    expect(await ok("GET", asha, `${S}/planner`)).toEqual({ mode: "track", plan: null });
    expect((await ok("GET", asha, `${S}/plan`)).plan.track.title).toBe("DSA");
    await refused("GET", asha, `${S}/planner/tasks`, 404);
    // Brought over, it is the planner's own: its days and what is done as they were, each task under its module.
    const done = (await ok("GET", asha, `${S}/plan`)).plan.today[0].id;
    await ok("PUT", asha, `${S}/plan/tasks/${done}`, { done: true });
    const was = (await rows<{ id: string; day: string }>(`SELECT id, day::text AS day FROM prep_tasks WHERE plan_id = $1 ORDER BY id`, [old!.id]));
    await refused("POST", await signUp("Vikram"), `${S}/planner/plans/${old!.id}/adopt`, 404);
    await ok("POST", asha, `${S}/planner/plans/${old!.id}/adopt`);
    await refused("POST", asha, `${S}/planner/plans/${old!.id}/adopt`, 404);
    expect(await dashboard(asha)).toMatchObject({ id: old!.id, name: "DSA", startedOn: "2027-01-04", overall: { done: 1 } });
    const now = await tasks(asha);
    expect(now.map((t) => ({ id: t.id, day: t.day })).sort((a, b) => a.id.localeCompare(b.id))).toEqual(was);
    expect(new Set(now.filter((t) => t.kind === "learn").map((t) => t.topic))).toEqual(new Set(["Arrays"]));
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, span: JAN(5, 6), fit: "move" });
    expect((await tasks(asha)).some((t) => t.day === "2027-01-05")).toBe(false);
  });

  it("are a learner's own, and so many at most", async () => {
    const mine = await make(asha);
    const vikram = await signUp("Vikram");
    expect(await plans(vikram)).toEqual([]);
    for (const [method, path, body] of [["POST", "/open"], ["PATCH", "", { name: "Mine" }], ["DELETE", ""]] as const) await refused(method, vikram, `${S}/planner/plans/${mine.id}${path}`, 404, body);
    await make(vikram);
    const [task] = await tasks(asha);
    await refused("POST", vikram, `${S}/planner/tasks/${task!.id}/move`, 404, { day: "2027-01-06" });
    await ok("POST", asha, `${S}/planner/tasks/${task!.id}/move`, { day: "2027-01-06" });
    const change = (await history(asha))[0]!.id;
    await refused("POST", vikram, `${S}/planner/history/undo`, 422, { change });
    expect(await history(vikram)).toEqual([]);
    for (let i = 1; i < PLANNER_LIMITS.plans; i++) await make(asha);
    const { id } = await ok("PUT", asha, `${S}/planner/draft`, { step: "review", draft: DRAFT });
    const full = await call("POST", asha, `${S}/planner`, { draft: id });
    expect(full.json()).toMatchObject({ error: "limit_reached" });
    expect(await plans(asha)).toHaveLength(PLANNER_LIMITS.plans);
    for (const path of ["/planner/plans", "/planner/tasks", "/planner/history"]) expect((await call("GET", null, `${S}${path}`)).statusCode, path).toBe(401);
  });
});

describe("a week and days of one's own", () => {
  it("lay a new plan out: each day's time, and days off that are said beforehand", async () => {
    const plan = await make(asha, { dayMinutes: [0, 50, 50, 50, 50, 50, 100], spans: [JAN(5, 6, 0, "off", "Pongal")] as PlanDraft["spans"] });
    expect(plan).toMatchObject({ offDays: [0], dailyMinutes: 50, weekendMinutes: 100, dayMinutes: [0, 50, 50, 50, 50, 50, 100], spans: [{ reason: "Pongal" }] });
    expect(await days(asha)).toBe("4,7,8,9,9,11,12,13");
  });

  it("change: holidays, exams, more time; the plan shows first what would move", async () => {
    const plan = await make(asha);
    expect(await days(asha)).toBe("4,5,6,7,8,9,10,11");
    const off = { preview: true, plan: plan.id, span: JAN(6, 8, 0, "off", " Going home "), fit: "move" };
    expect(await ok("POST", asha, `${S}/planner/adjust`, off)).toMatchObject({ was: "2027-01-11", finishOn: "2027-01-14", shifted: 6, moreMinutes: 0, added: 0 });
    expect(await days(asha)).toBe("4,5,6,7,8,9,10,11");
    expect(await history(asha)).toEqual([]);
    await ok("POST", asha, `${S}/planner/adjust`, { ...off, preview: false });
    expect(await days(asha)).toBe("4,5,9,10,11,12,13,14");
    expect(await dashboard(asha)).toMatchObject({ deadline: "2027-01-15", finishOn: "2027-01-14", onTrack: true, spans: [{ kind: "off", reason: "Going home" }] });
    expect(await history(asha)).toMatchObject([{ kind: "off", span: { from: "2027-01-06", to: "2027-01-08", minutes: 0, reason: "Going home" }, moved: 6, lastDayWas: "2027-01-11", lastDay: "2027-01-14", undo: true, on: "2027-01-04" }]);
    // Past the finish date, the date goes with the last day, so the plan is on track.
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, span: JAN(10, 12, 20, "exam"), fit: "move" });
    const later = await dashboard(asha);
    expect(later.finishOn > "2027-01-15").toBe(true);
    expect(later).toMatchObject({ deadline: later.finishOn, onTrack: true });
    // A long weekend brings it back; the date the learner gave stays.
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, span: JAN(9, 9, 400, "free"), fit: "move" });
    expect((await dashboard(asha)).finishOn < later.finishOn).toBe(true);
  });

  it("change with the last day held: each study day takes the least more", async () => {
    await make(asha);
    const keep = { span: JAN(6, 7), fit: "keep" };
    const look = await ok("POST", asha, `${S}/planner/adjust`, { ...keep, preview: true });
    expect(look.finishOn <= "2027-01-11").toBe(true);
    expect(look.moreMinutes).toBeGreaterThan(0);
    await ok("POST", asha, `${S}/planner/adjust`, { ...keep, preview: false });
    const now = await dashboard(asha);
    expect(now).toMatchObject({ dailyMinutes: 50 + look.moreMinutes, deadline: "2027-01-15" });
    expect((await tasks(asha)).filter((t) => t.day === "2027-01-06" || t.day === "2027-01-07")).toEqual([]);
    // No day before the last with any time: there is no room, and it says so.
    expect(await refused("POST", asha, `${S}/planner/adjust`, 422, { preview: true, span: JAN(4, 11), fit: "keep" })).toContain("Move the last day");
  });

  it("change by the day of the week, and are refused in words when they make no sense", async () => {
    const plan = await make(asha);
    const adjust = (body: object) => ({ preview: false, ...body });
    await ok("POST", asha, `${S}/planner/adjust`, adjust({ dayMinutes: [0, 100, 50, 50, 50, 50, 0], fit: "move" }));
    expect(await dashboard(asha)).toMatchObject({ dayMinutes: [0, 100, 50, 50, 50, 50, 0], offDays: [0, 6] });
    expect(await days(asha)).toBe("4,4,5,6,7,8,11,11");
    expect((await history(asha))[0]).toMatchObject({ kind: "time", dayMinutes: [0, 100, 50, 50, 50, 50, 0] });
    for (const [body, status] of [
      [{ dayMinutes: [0, 0, 0, 0, 0, 0, 0] }, 400],
      [{ span: JAN(8, 6) }, 400],
      [{ span: { ...JAN(6, 8), minutes: 721 } }, 400],
      [{ span: { ...JAN(6, 8), kind: "party" } }, 400],
      [{ span: JAN(1, 3) }, 422],
      [{ span: { ...JAN(6, 8), to: "2031-01-01" } }, 422],
      [{ plan: "another" }, 422],
    ] as const) await refused("POST", asha, `${S}/planner/adjust`, status, adjust(body));
    // Another plan opened in another tab: this page's change is not made to it.
    await make(asha);
    expect(await refused("POST", asha, `${S}/planner/adjust`, 422, adjust({ plan: plan.id, span: JAN(6, 8) }))).toContain("Another prep is open");
    expect(await history(asha)).toEqual([]);
  });
});

describe("a task moved by hand", () => {
  it("goes last on its new day, and nothing else moves; one done stays", async () => {
    await make(asha);
    const all = await tasks(asha);
    const [one, two] = all.filter((t) => t.kind === "learn");
    expect(await ok("POST", asha, `${S}/planner/tasks/${two!.id}/move`, { day: "2027-01-04" })).toEqual({ day: "2027-01-04", finishOn: "2027-01-11" });
    expect(await days(asha)).toBe("4,4,6,7,8,9,10,11");
    expect((await dashboard(asha)).today.tasks.map((t) => t.title)).toEqual(["Lesson 1", "Lesson 2"]);
    expect((await history(asha))[0]).toMatchObject({ kind: "move", task: { title: "Lesson 2", day: "2027-01-04" }, moved: 1 });
    // Into the next sprint: it is a task of that one.
    await ok("POST", asha, `${S}/planner/tasks/${two!.id}/move`, { day: "2027-01-13" });
    expect((await tasks(asha)).find((t) => t.id === two!.id)).toMatchObject({ sprint: 2, day: "2027-01-13" });
    expect(await dashboard(asha)).toMatchObject({ finishOn: "2027-01-13", onTrack: true });
    // The day it is on already: nothing to remember.
    await ok("POST", asha, `${S}/planner/tasks/${two!.id}/move`, { day: "2027-01-13" });
    expect(await history(asha)).toHaveLength(2);
    await ok("PUT", asha, `${S}/plan/tasks/${one!.id}`, { done: true });
    expect(await refused("POST", asha, `${S}/planner/tasks/${one!.id}/move`, 422, { day: "2027-01-06" })).toContain("done already");
    await refused("POST", asha, `${S}/planner/tasks/${two!.id}/move`, 422, { day: "2027-01-03" });
    await refused("POST", asha, `${S}/planner/tasks/${two!.id}/move`, 422, { day: "2035-01-03" });
    await refused("POST", asha, `${S}/planner/tasks/${two!.id}/move`, 400, { day: "2027-02-30x" });
    await refused("POST", asha, `${S}/planner/tasks/none/move`, 404, { day: "2027-01-06" });
  });

  it("two at once both move, one after the other", async () => {
    await make(asha);
    const [, two, three] = (await tasks(asha)).filter((t) => t.kind === "learn");
    await Promise.all([two!, three!].map((t) => ok("POST", asha, `${S}/planner/tasks/${t.id}/move`, { day: "2027-01-04" })));
    expect(await days(asha)).toBe("4,4,4,7,8,9,10,11");
    const today = (await tasks(asha)).filter((t) => t.day === "2027-01-04");
    expect(new Set((await rows<{ position: number }>(`SELECT position FROM prep_tasks WHERE id = ANY($1::text[])`, [today.map((t) => t.id)])).map((r) => r.position)).size).toBe(3);
    expect(await history(asha)).toHaveLength(2);
  });
});

describe("the way back", () => {
  it("puts every open task on the day it had, one change at a time, and leaves what was finished", async () => {
    await make(asha);
    const before = await tasks(asha);
    const was = await dashboard(asha);
    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, span: JAN(6, 8), fit: "move" });
    const [, , three] = (await tasks(asha)).filter((t) => t.kind === "learn");
    await ok("POST", asha, `${S}/planner/tasks/${three!.id}/move`, { day: "2027-01-20" });
    const [move, off] = await history(asha);
    expect([move!.undo, off!.undo]).toEqual([true, false]);
    // Only the latest, by its name.
    expect(await refused("POST", asha, `${S}/planner/history/undo`, 422, { change: off!.id })).toContain("only the latest");
    expect(await days(asha)).toBe("4,5,20,10,11,12,13,14");
    await ok("POST", asha, `${S}/planner/history/undo`, { change: move!.id });
    expect(await days(asha)).toBe("4,5,9,10,11,12,13,14");
    // Sent again from a page left open: it takes back nothing more.
    await refused("POST", asha, `${S}/planner/history/undo`, 422, { change: move!.id });
    await undo(asha);
    expect(await history(asha)).toEqual([]);
    expect(await tasks(asha)).toEqual(before);
    expect(await dashboard(asha)).toEqual(was);
  });

  it("keeps what was finished since on its day, and undoes a break and a week's time", async () => {
    await make(asha);
    clock += 2 * DAY; // two missed
    await ok("POST", asha, `${S}/planner/break`, { days: 2, preview: false });
    expect(await dashboard(asha)).toMatchObject({ onBreak: { from: "2027-01-06", to: "2027-01-07" }, missedTotal: 0 });
    await undo(asha);
    expect(await dashboard(asha)).toMatchObject({ onBreak: null, missedTotal: 2, breaks: { left: DEFAULT_PLANNER_CONFIG.breaks.perPlan } });
    expect(await days(asha)).toBe("4,5,6,7,8,9,10,11");
    expect((await tasks(asha)).every((t) => t.movedFrom === null)).toBe(true);

    await ok("POST", asha, `${S}/planner/adjust`, { preview: false, dayMinutes: [100, 100, 100, 100, 100, 100, 100], fit: "move" });
    expect(await days(asha)).toBe("6,6,7,7,8,8,9,9");
    const first = (await tasks(asha)).find((t) => t.title === "Lesson 1")!;
    await ok("PUT", asha, `${S}/plan/tasks/${first.id}`, { done: true });
    await undo(asha);
    // Lesson 1, done on the 6th, stands there; the rest are where they were.
    expect(await days(asha)).toBe("6,5,6,7,8,9,10,11");
    expect(await dashboard(asha)).toMatchObject({ dailyMinutes: 50, missedTotal: 1, overall: { done: 1, total: 10 } });
  });

  it("is kept for the latest changes only, whose number is held", async () => {
    await make(asha);
    const task = (await tasks(asha)).find((t) => t.title === "Lesson 8")!;
    for (let i = 0; i < 10; i++) await ok("POST", asha, `${S}/planner/tasks/${task.id}/move`, { day: `2027-01-${20 + i}` });
    expect(await rows(`SELECT count(*)::int AS n FROM learn_plan_changes WHERE undo IS NOT NULL`)).toEqual([{ n: 8 }]);
    for (let i = 0; i < 8; i++) await undo(asha);
    expect((await tasks(asha)).find((t) => t.id === task.id)!.day).toBe("2027-01-21");
    expect((await history(asha)).map((c) => c.undo)).toEqual([false, false]);
  });
});
