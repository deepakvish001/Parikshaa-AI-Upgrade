import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { BOARD_NOTICE_VERSION, DEFAULT_LEARN_CONFIG, decodeRun, type OrgId, type ProjectBoard, type ProjectList, type ProjectPage, type ProjectRunView } from "@parikshaa/core";
import { RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { ContentStore, LEARN_PROJECTS_DATA, learnScoped, pgliteExecutor, PracticeStore, practiceStaff, PrepStore, type SqlExecutor } from "@parikshaa/store";
import { importStages } from "./content-import.js";
import { ContentUploads } from "./content-uploads.js";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Projects over the HTTP API, as `parikshaa_app`, so row-level security is live: Seat Hold published through the content
 * import, then started, saved, run, submitted, lengthened, run out and explained; what a hidden check gives away; the
 * judge away; the switch. The judge here passes the checks the learner's file names (`pass: all-free held-not-free`).
 */
const MIN = 60_000;
const S = "/practice/nit-practice";
const START = Date.parse("2026-12-30T04:00:00Z");
let now = START;
let held: Promise<void> | null = null;
let down = false;
const asked: RunRequest[] = [];
const runner: CodeRunner = {
  run: async (request): Promise<RunResult> => {
    if (down) throw new RunnerUnavailable("away");
    asked.push(request);
    if (held !== null) await held;
    const said = /pass: ([^\n"\\]*)/.exec(request.source)?.[1] ?? "";
    const passes = (id: string) => said === "all" || said.split(" ").includes(id);
    return { compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: passes(t.id) ? ("passed" as const) : ("wrong_answer" as const), timeMs: 5, memoryKb: null, stdout: JSON.stringify({ message: { en: `SEEN ${t.id}`, hg: "x" }, seen: [], log: "" }), stderr: "" })) };
  },
};

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
const token: Record<string, string> = {};
const learnerId: Record<string, string> = {};

const call = (method: string, url: string, who: string | null, body?: object) =>
  app.inject({ method: method as "GET", url, headers: who === null ? {} : bearer(who), ...(body === undefined ? {} : { payload: body }) });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ok = async <A = any>(method: string, url: string, who: string | null, body?: object): Promise<A> => {
  const res = await call(method, url, who, body);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.json() as A;
};
const refused = async (status: number, error: string, method: string, url: string, who: string | null, body?: object) => {
  const res = await call(method, url, who, body);
  expect([res.statusCode, (res.json() as { error: string }).error], `${method} ${url}: ${res.payload}`).toEqual([status, error]);
};
const turn = async (projects: boolean, projectBoard = false) => {
  const { version } = await ok("GET", "/practice-admin/learn-config", owner);
  await ok("PUT", "/practice-admin/learn-config", owner, { version, config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, projects, projectBoard, leaderboard: projectBoard }, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "leaderboard" && projectBoard ? { ...s, state: "on" as const } : s)) } });
};
const start = (who: string, language = "node") => ok<ProjectRunView>("POST", `${S}/projects/seat-hold/runs`, token[who]!, { language });
const at = (run: { id: string }, rest = "") => `${S}/project-runs/${run.id}${rest}`;
const read = (who: string, run: { id: string }, query = "") => ok<ProjectRunView>("GET", at(run, query), token[who]!);
const submit = (who: string, run: ProjectRunView, passes: string, saves = run.saves) => ok<ProjectRunView>("POST", at(run, "/submit"), token[who]!, { files: { "seats.js": `// pass: ${passes}` }, saves });
/** The run once nothing of it waits for the judge. */
const settled = (who: string, run: { id: string }) =>
  vi.waitFor(async () => {
    const got = await read(who, run);
    expect(got.submissions.every((s) => s.points !== null)).toBe(true);
    return got;
  });
const BASICS = "all-free hold-answers held-not-free no-such-seat";

beforeAll(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  for (const name of ["Asha", "Bala", "Chitra"]) {
    const made = await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" });
    token[name] = made.token;
    learnerId[name] = made.learner.id;
  }
  const uploads = new ContentUploads({ store: new ContentStore(sql), practice: new PracticeStore(sql), prep: new PrepStore(sql), run: runner.run.bind(runner) });
  // Seat Hold alone, in a bundle of its own: the projects written after it change nothing here.
  const folder = await mkdtemp(join(tmpdir(), "projects-"));
  for (const part of ["manifest.json", "seat-hold"]) await cp(fileURLToPath(new URL(`../../../content/projects/${part}`, import.meta.url)), join(folder, part), { recursive: true });
  const report = await importStages({ uploads, actor: { orgId: org, id: "import", name: "Import" }, folders: [folder], publish: true, gates: "produce", wait: { ms: 0, tries: 2 }, sleep: async () => undefined });
  await rm(folder, { recursive: true });
  expect(report, JSON.stringify(report)).toMatchObject({ ok: true, stages: [{ published: 1 }] });
  await turn(true);
}, 90_000);
afterAll(async () => {
  await app.close();
  await db.close();
});
beforeEach(async () => {
  // A day of its own for each: three starts a day are all there are.
  now += 24 * 60 * MIN;
  asked.length = 0;
  for (const name of ["Asha", "Bala"]) await learnScoped(sql, practiceStaff(org), (tx) => LEARN_PROJECTS_DATA.erase(tx, org, learnerId[name]!));
});

describe("the list and a project's page", () => {
  it("are open to anyone, in the language asked for, and tell nothing of a hidden check", async () => {
    const { projects, running } = await ok<ProjectList>("GET", `${S}/projects`, null);
    expect([projects, running]).toMatchObject([[{ slug: "seat-hold", title: "Seat Hold", kind: "build", difficulty: "medium", minutes: 45, languages: ["node", "python"], best: null, textLanguage: "en" }], null]);
    expect((await ok<ProjectList>("GET", `${S}/projects?textLang=hi-Latn`, null)).projects[0]).toMatchObject({ textLanguage: "hi-Latn", summary: expect.stringContaining("hold karo") });
    const page = await call("GET", `${S}/projects/seat-hold`, null);
    expect(page.json()).toMatchObject({ shownChecks: 6, hiddenChecks: 7, startsLeft: null, runs: [], groups: [{ worth: 30 }, { worth: 30 }, { worth: 25 }, { worth: 15 }] });
    for (const secret of ["same-moment", "twenty-at-once", "lateBest\":0", "{{main}}", "reference", "A timer can be late"]) expect(page.payload).not.toContain(secret);
    await refused(404, "not_found", "GET", `${S}/projects/no-such`, null);
  });

  it("are gone while the site has them off, and one staff took off is", async () => {
    await turn(false);
    await refused(404, "off", "GET", `${S}/projects`, null);
    await refused(404, "off", "POST", `${S}/projects/seat-hold/runs`, token["Asha"]!, { language: "node" });
    await turn(true);
    await refused(401, "sign_in_required", "POST", `${S}/projects/seat-hold/runs`, null, { language: "node" });
    const run = await start("Asha");
    expect((await ok("PUT", "/practice-admin/projects/seat-hold", owner, { published: false })).projects).toMatchObject([{ slug: "seat-hold", published: false, learners: 1, runs: 1, solved: 0 }]);
    const { projects, running } = await ok<ProjectList>("GET", `${S}/projects`, token["Asha"]!);
    expect([projects, running]).toMatchObject([[], { runId: run.id, title: "Seat Hold", state: "running" }]);
    await refused(404, "not_found", "POST", `${S}/projects/seat-hold/runs`, token["Bala"]!, { language: "node" });
    expect((await read("Asha", run)).state).toBe("running");
    await ok("PUT", "/practice-admin/projects/seat-hold", owner, { published: true });
    await refused(404, "not_found", "PUT", "/practice-admin/projects/none", owner, { published: true });
  });
});

describe("a run", () => {
  it("starts with the language's own files and words, and is the learner's alone", async () => {
    const run = await start("Asha", "python");
    expect(run).toMatchObject({ state: "running", language: "python", extrasLeft: 3, saves: 0, best: null, reference: "closed", explain: [], hiddenChecks: 7, setup: { entry: "server.py", start: "python3 server.py", runs: "server" } });
    expect(Object.keys(run.files)).toEqual(["seats.py"]);
    expect(run.setup.files.filter((f) => f.readOnly).map((f) => f.path)).toEqual(["server.py", "store.py"]);
    expect(run.readme).toContain("seats.py");
    expect([run.readme, JSON.stringify(run.hints)].join()).not.toMatch(/\{\{|seats\.js/);
    expect(run.checks).toHaveLength(6);
    expect(run.checks.every((c) => c.shown)).toBe(true);
    expect(Date.parse(run.endsAt) - Date.parse(run.startedAt)).toBe(45 * MIN);
    // Another start is the same run, whatever language it asks for.
    expect((await start("Asha")).id).toBe(run.id);
    for (const [method, rest, body] of [["GET", ""], ["PUT", "/files", { files: {}, saves: 0 }], ["POST", "/submit", { files: {}, saves: 0 }], ["POST", "/run", { files: {} }], ["POST", "/end"], ["POST", "/extend"], ["GET", "/reference"], ["POST", "/words", { question: 0, answer: "long enough to be one" }]] as const) {
      await refused(404, "not_found", method, at(run, rest), token["Bala"]!, body);
    }
  });

  it("keeps what is typed, never the project's own files, and says when another page has saved", async () => {
    const run = await start("Asha");
    const save = (files: object, saves: number) => call("PUT", at(run, "/files"), token["Asha"]!, { files, saves });
    expect((await save({ "seats.js": "mine", "server.js": "hacked" }, 0)).json()).toEqual({ saves: 1 });
    expect((await read("Asha", run)).files).toEqual({ "seats.js": "mine" });
    await refused(409, "changed_elsewhere", "PUT", at(run, "/files"), token["Asha"]!, { files: { "seats.js": "older" }, saves: 0 });
    await refused(422, "invalid", "PUT", at(run, "/files"), token["Asha"]!, { files: { "more.js": "x" }, saves: 1 });
    // What the judge is sent has them as they are, too.
    await ok("POST", at(run, "/run"), token["Asha"]!, { files: { "seats.js": "x", "server.js": "hacked" } });
    expect(asked.at(-1)!.source).not.toContain("hacked");
    expect(decodeRun(asked.at(-1)!.source)).toMatchObject({ runs: "server", start: "node server.js" });
  });

  it("is run on the shown checks alone, or on the learner's own requests, for no points", async () => {
    const run = await start("Asha");
    const got = await ok("POST", at(run, "/run"), token["Asha"]!, { files: { "seats.js": "// pass: all-free" } });
    expect(asked.at(-1)!.tests.map((t) => t.id)).toEqual(run.checks.map((c) => c.id));
    expect(got.results.map((r: { status: string }) => r.status)).toEqual(["passed", ...Array.from({ length: 5 }, () => "wrong_answer")]);
    await ok("POST", at(run, "/run"), token["Asha"]!, { files: { "seats.js": "x" }, input: JSON.stringify({ steps: [{ do: "request", path: "/seats" }] }) });
    expect(asked.at(-1)!.tests).toHaveLength(1);
    await refused(422, "invalid", "POST", at(run, "/run"), token["Asha"]!, { files: { "seats.js": "x" }, input: "{}" });
    expect(await read("Asha", run)).toMatchObject({ runs: 1, submissions: [], files: run.files });
  });

  it("has three of one learner's programs at the judge at most, and another's gets its turn between them", async () => {
    const [mine, theirs] = [await start("Asha"), await start("Bala")];
    let go = () => undefined as void;
    held = new Promise((resolve) => (go = resolve));
    const press = (who: string, run: { id: string }, mark: string) => call("POST", at(run, "/run"), token[who]!, { files: { "seats.js": `// ${mark}` } });
    const answers: number[] = [];
    const sent = ["one", "two", "three", "four", "five"].map((mark) => press("Asha", mine, mark).then((r) => answers.push(r.statusCode)));
    await vi.waitFor(() => expect(answers).toEqual([429, 429]));
    const last = press("Bala", theirs, "another learner's");
    // Two of Asha's and Bala's wait behind the one that is judged.
    await vi.waitFor(() => expect(lanes.projects.base.practice.projectsAhead()).toBe(4));
    go();
    held = null;
    expect((await last).statusCode).toBe(200);
    await Promise.all(sent);
    expect(answers.sort()).toEqual([200, 200, 200, 429, 429]);
    expect(asked.map((r) => r.source.includes("another learner's"))).toEqual([false, false, true, false]);
  });

  it("gets a group's points when all its checks pass, and is told a hidden check's title and nothing more", async () => {
    const run = await start("Asha");
    expect((await submit("Asha", run, `${BASICS} second-409`)).submissions).toMatchObject([{ by: "learner", late: false }]);
    const first = await settled("Asha", run);
    expect(first).toMatchObject({ best: 30, lateBest: null, saves: 1, submissions: [{ points: 30, parts: [{ points: 30, passed: 4, of: 4 }, { points: 0, passed: 1, of: 3 }, { points: 0 }, { points: 0 }] }] });
    expect(first.checks).toHaveLength(13);
    const hidden = new Set(first.checks.filter((c) => !c.shown).map((c) => c.id));
    for (const c of first.submissions[0]!.checks) expect([c.id, c.said === null]).toEqual([c.id, hidden.has(c.id)]);
    expect(JSON.stringify(first)).not.toContain("SEEN same-moment");
    // A worse one later takes nothing away, and only the newest has its checks.
    now += MIN;
    await submit("Asha", first, "none");
    const second = await settled("Asha", run);
    expect(second.best).toBe(30);
    expect(second.submissions.map((s) => [s.points, s.after, s.checks.length])).toEqual([[0, 60, 13], [30, 0, 0]]);
    expect((await ok<ProjectList>("GET", `${S}/projects`, token["Asha"]!)).projects[0]!.best).toBe(30);
  });

  it("waits for a judge that is away, and counts by when it came in", async () => {
    const run = await start("Asha");
    now += 44 * MIN;
    down = true;
    await submit("Asha", run, "all");
    now += 3 * MIN;
    await vi.waitFor(async () => expect((await read("Asha", run)).submissions).toMatchObject([{ points: null }]));
    await refused(409, "not_yet", "POST", at(run, "/submit"), token["Asha"]!, { files: { "seats.js": "another" }, saves: 1 });
    down = false;
    now += 10_000;
    const done = await settled("Asha", run);
    // The clock ran out meanwhile, with nothing new to send.
    expect(done).toMatchObject({ state: "late", endedBy: "clock", best: 100, submissions: [{ points: 100, late: false, after: 44 * 60 }] });
  });

  it("is judged once, however often it is read while the judge is at it", async () => {
    const run = await start("Asha");
    let go = () => undefined as void;
    held = new Promise((resolve) => (go = resolve));
    await submit("Asha", run, "all");
    await Promise.all([read("Asha", run), read("Asha", run), submit("Asha", run, "all")]);
    expect((await read("Asha", run)).queue).not.toBeNull();
    go();
    held = null;
    expect((await settled("Asha", run)).submissions).toHaveLength(1);
    expect(asked).toHaveLength(1);
  });
});

describe("a run's clock", () => {
  it("is lengthened three times, sends what was there when it stops, and lets the learner go on late", async () => {
    const run = await start("Asha");
    for (const left of [2, 1, 0]) expect((await ok<ProjectRunView>("POST", at(run, "/extend"), token["Asha"]!)).extrasLeft).toBe(left);
    await refused(409, "limit_reached", "POST", at(run, "/extend"), token["Asha"]!);
    await ok("PUT", at(run, "/files"), token["Asha"]!, { files: { "seats.js": `// pass: ${BASICS}` }, saves: 0 });
    now += 90 * MIN + 1_000;
    const over = await settled("Asha", run);
    expect(over).toMatchObject({ state: "late", endedBy: "clock", extrasLeft: 0, best: 30, submissions: [{ by: "clock", late: false, after: 90 * 60 }], reference: "open" });
    await submit("Asha", over, "all");
    expect(await settled("Asha", run)).toMatchObject({ best: 30, lateBest: 100 });
    expect((await ok<ProjectPage>("GET", `${S}/projects/seat-hold`, token["Asha"]!)).runs).toMatchObject([{ state: "late", best: 30, lateBest: 100, submissions: 2 }]);
  });

  it("is stopped and judged by the hourly sweep when nobody looks", async () => {
    const run = await start("Asha");
    await ok("PUT", at(run, "/files"), token["Asha"]!, { files: { "seats.js": "// pass: all" }, saves: 0 });
    now += 10 * 60 * MIN;
    await lanes.projects.sweep();
    expect(asked).toHaveLength(1);
    expect((await read("Asha", run)).best).toBe(100);
  });

  it("is three a day", async () => {
    for (let i = 0; i < 3; i++) await ok("POST", at(await start("Asha"), "/end"), token["Asha"]!);
    expect((await ok<ProjectPage>("GET", `${S}/projects/seat-hold`, token["Asha"]!)).startsLeft).toBe(0);
    await refused(409, "limit_reached", "POST", `${S}/projects/seat-hold/runs`, token["Asha"]!, { language: "node" });
    now += 24 * 60 * MIN;
    expect((await start("Asha")).state).toBe("running");
  });
});

describe("after a run", () => {
  it("opens our answer and its questions once something is sent and the clock has stopped, and marks what comes after", async () => {
    const run = await start("Asha");
    await submit("Asha", run, BASICS);
    await settled("Asha", run);
    await refused(409, "not_yet", "GET", at(run, "/reference"), token["Asha"]!);
    await refused(409, "not_yet", "POST", at(run, "/words"), token["Asha"]!, { question: 0, answer: "long enough to be one" });
    const over = await ok<ProjectRunView>("POST", at(run, "/end"), token["Asha"]!);
    expect(over).toMatchObject({ state: "over", endedBy: "learner", reference: "open", submissions: [{ points: 30 }] });
    expect(over.explain).toHaveLength(3);
    expect(over.explain.every((e) => e.good === null && e.answer === null)).toBe(true);
    await refused(409, "test_over", "PUT", at(run, "/files"), token["Asha"]!, { files: { "seats.js": "x" }, saves: 1 });
    await refused(409, "test_over", "POST", at(run, "/run"), token["Asha"]!, { files: { "seats.js": "x" } });

    const answer = await ok("GET", at(run, "/reference?textLang=hi-Latn"), token["Asha"]!);
    expect(Object.keys(answer.files)).toEqual(["seats.js"]);
    expect([answer.textLanguage, answer.editorial.includes("{{")]).toEqual(["hi-Latn", false]);
    const next = await start("Asha");
    await submit("Asha", next, "all");
    expect(await settled("Asha", next)).toMatchObject({ reference: "open", submissions: [{ points: 100, afterReference: true }] });
  });

  it("shows a good answer to a question once the learner has written theirs, and keeps their mark", async () => {
    const run = await start("Asha");
    await submit("Asha", run, "all");
    await settled("Asha", run); // At 100 points they open while the clock runs.
    const say = (body: object) => ok<ProjectRunView>("POST", at(run, "/words"), token["Asha"]!, body);
    await refused(409, "not_yet", "POST", at(run, "/words"), token["Asha"]!, { question: 1, mark: 1 });
    await refused(400, "invalid", "POST", at(run, "/words"), token["Asha"]!, { question: 1 });
    await refused(404, "not_found", "POST", at(run, "/words"), token["Asha"]!, { question: 9, mark: 1 });
    expect((await say({ question: 1, answer: "Because a timer may be late." })).explain[1]).toMatchObject({ answer: "Because a timer may be late.", good: expect.stringContaining("lost when the server restarts"), mark: null });
    expect((await say({ question: 1, mark: 0 })).explain.map((e) => [e.good === null, e.mark])).toEqual([[true, null], [false, 0], [true, null]]);
  });
});

describe("what full points give", () => {
  const coins = async (who: string) => ((await ok("GET", `${S}/coins`, token[who]!)).history as { rule: string; amount: number }[]).filter((c) => c.rule === "project");
  const kept = async (who: string) => (await lanes.badges.streak.shown(org, learnerId[who]!)).keptToday;

  it("is a hard problem's coins and the day's streak, once a project, and not after our answer", async () => {
    const run = await start("Chitra");
    await submit("Chitra", run, BASICS);
    const some = await settled("Chitra", run);
    expect([await coins("Chitra"), await kept("Chitra")]).toEqual([[], false]);
    await submit("Chitra", some, "all");
    await settled("Chitra", run);
    await vi.waitFor(async () => expect([(await coins("Chitra")).map((c) => c.amount), await kept("Chitra")]).toEqual([[20], true]));
    // The same project on another day is nothing new.
    now += 24 * 60 * MIN;
    const again = await start("Chitra");
    await submit("Chitra", again, "all");
    await settled("Chitra", again);
    await lanes.sweep();
    expect([(await coins("Chitra")).length, await kept("Chitra")]).toEqual([1, false]);
  });

  it("is made good by the hourly sweep when the paying failed", async () => {
    const pay = vi.spyOn(lanes.base.prep, "projectDone").mockRejectedValueOnce(new Error("away"));
    const before = (await coins("Bala")).length;
    const run = await start("Bala");
    await submit("Bala", run, "all");
    await settled("Bala", run);
    await vi.waitFor(() => expect(pay).toHaveBeenCalledTimes(1));
    expect((await coins("Bala")).length).toBe(before);
    await lanes.sweep();
    expect([(await coins("Bala")).length, await kept("Bala")]).toEqual([1, true]);
    pay.mockRestore();
  });
});

describe("what others did and say", () => {
  it("has a board only where the site wants one, and names only those who joined and agreed", async () => {
    // Learners of its own: nobody takes away what they did, and the limit on submits is theirs.
    for (const name of ["Dev", "Esha"]) {
      token[name] = (await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" })).token;
      const run = await start(name);
      now += (name === "Dev" ? 9 : 12) * MIN;
      await submit(name, run, "all");
      await settled(name, run);
    }
    const page = () => ok<ProjectPage>("GET", `${S}/projects/seat-hold`, token["Dev"]!);
    expect((await page()).board).toBe(false);
    await refused(404, "not_found", "GET", `${S}/projects/seat-hold/board`, token["Dev"]!);
    await turn(true, true);
    expect((await page()).board).toBe(true);
    await refused(404, "not_found", "GET", `${S}/projects/none/board`, token["Dev"]!);
    await refused(401, "sign_in_required", "GET", `${S}/projects/seat-hold/board`, null);
    await ok("PUT", "/practice-admin/social/settings", owner, { minMembers: 3, readOnly: false, houseRules: "", version: 0 });
    const board = (who: string) => ok<ProjectBoard>("GET", `${S}/projects/seat-hold/board`, token[who]!);
    expect(await board("Dev")).toMatchObject({ open: false, people: 0, rows: [], me: { joined: false, shown: false, rank: null, best: { points: 100 } } });
    await db.exec("RESET ROLE");
    await db.exec(`UPDATE learners SET email_verified_at = now()`);
    await db.exec("SET ROLE parikshaa_app");
    for (const [who, name] of [["Dev", "Night Owl"], ["Esha", "Red Kite"], ["Chitra", "Blue Jay"]] as const) await ok("PUT", `${S}/board/me`, token[who]!, { name, adult: true, noticeVersion: BOARD_NOTICE_VERSION });
    now += 2 * MIN;
    const seen = await board("Dev");
    expect(seen).toMatchObject({ open: true, people: 3, me: { joined: true, shown: true, rank: expect.any(Number) } });
    expect(seen.rows.filter((r) => r.you).map((r) => r.name)).toEqual(["Night Owl"]);
    expect(seen.rows.map((r) => r.seconds)).toEqual([...seen.rows.map((r) => r.seconds)].sort((a, b) => a - b));
    expect(JSON.stringify(seen)).not.toMatch(/Esha|example\.com/);
    expect(JSON.stringify(seen)).not.toContain(learnerId["Chitra"]);
    await turn(true);
  });

  it("takes a learner's word once they have submitted, and says no counts while few have spoken", async () => {
    const made = await ok("POST", `${S}/signup`, null, { name: "Farah", email: "farah@example.com", password: "a long enough password" });
    await refused(409, "not_yet", "PUT", `${S}/projects/seat-hold/votes`, made.token, { helpful: true, interview: null });
    await refused(404, "not_found", "PUT", `${S}/projects/none/votes`, token["Dev"]!, { helpful: true, interview: null });
    expect(await ok("PUT", `${S}/projects/seat-hold/votes`, token["Dev"]!, { helpful: true, interview: false })).toEqual({ helpful: null, interview: null, mine: { helpful: true, interview: false } });
    expect((await ok<ProjectPage>("GET", `${S}/projects/seat-hold`, token["Dev"]!)).votes.mine).toEqual({ helpful: true, interview: false });
    expect((await ok<ProjectPage>("GET", `${S}/projects/seat-hold`, null)).votes).toEqual({ helpful: null, interview: null, mine: { helpful: null, interview: null } });
  });
});
