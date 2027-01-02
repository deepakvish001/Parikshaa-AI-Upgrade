import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { spawnSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, labFirstCells, type LabAtHand, type LabBoard, type LabCell, type LabList, type LabPage, type LabStep, type LabVerdict, type OrgId, type ScreenState } from "@parikshaa/core";
import { execute, RunnerUnavailable, type CodeRunner, type RunRequest } from "@parikshaa/runner";
import { ContentStore, LEARN_LABS_DATA, learnScoped, pgliteExecutor, PracticeStore, practiceStaff, PrepStore, type SqlExecutor } from "@parikshaa/store";
import { runGates } from "./content-gates.js";
import { importStages } from "./content-import.js";
import { ruleProblems } from "./content-rules.js";
import { gateInputsHash, ContentUploads } from "./content-uploads.js";
import type { LabItem } from "./content/types.js";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";
import { labFixture, modelFixture } from "./testing/lab-fixture.js";

/**
 * Labs over the HTTP API, as `parikshaa_app`, so row-level security is live: a lab published through the content import,
 * its gates and every check of its activities on the real runner (its Python needs no pandas), what is told of the
 * answers and when, the notebook kept, the judge away, the screen off.
 */
const S = "/practice/nit-practice";
const LAB = `${S}/labs/city-sales`;
let now = Date.parse("2026-12-30T04:00:00Z");
let down = false;
const asked: RunRequest[] = [];
let workRoot = "";
const run = (request: RunRequest) => execute(request, { workRoot, slot: null });
const runner: CodeRunner = {
  run: async (request) => {
    if (down) throw new RunnerUnavailable("away");
    asked.push(request);
    return run(request);
  },
};

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
let uploads: ContentUploads;
const token: Record<string, string> = {};
const learnerId: Record<string, string> = {};

const call = (method: string, url: string, who: string | null, body?: object) => app.inject({ method: method as "GET", url, headers: who === null ? {} : bearer(who), ...(body === undefined ? {} : { payload: body }) });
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
const screen = async (state: ScreenState) => {
  const { version } = await ok("GET", "/practice-admin/learn-config", owner);
  await ok("PUT", "/practice-admin/learn-config", owner, { version, config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "labs" ? { ...s, state } : s)) } });
};
const publish = async (item: LabItem) => {
  const folder = await mkdtemp(join(tmpdir(), "labs-"));
  await cp(fileURLToPath(new URL("../../../content/labs/manifest.json", import.meta.url)), join(folder, "manifest.json"));
  await mkdir(join(folder, "lab"));
  await writeFile(join(folder, "lab", "item.json"), JSON.stringify(item));
  const report = await importStages({ uploads, actor: { orgId: org, id: "import", name: "Import" }, folders: [folder], publish: true, gates: "full", wait: { ms: 0, tries: 2 }, sleep: async () => undefined });
  await rm(folder, { recursive: true });
  expect(report, JSON.stringify(report)).toMatchObject({ ok: true, stages: [{ published: 1 }] });
};
const ITEM = labFixture();
const cells = (big: string): readonly LabCell[] => labFirstCells(ITEM).map((c) => (c.id === "big" ? { ...c, source: big } : c));
const check = (id: string, body: object, who = "Asha", query = "") => ok<LabVerdict>("POST", `${LAB}/activities/${id}/check${query}`, token[who]!, body);
const hint = (id: string, n: number) => ok<LabStep>("POST", `${LAB}/activities/${id}/hint`, token["Asha"]!, { hint: n });
const page = (who: string | null, query = "") => ok<LabPage>("GET", `${LAB}${query}`, who === null ? null : token[who]!);
const GOOD = "big = [n for _, n in rows if n > 85]";

beforeAll(async () => {
  workRoot = await mkdtemp(join(tmpdir(), "lab-runs-"));
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const wired = await wire(sql, { client: {} as unknown as Anthropic, runner, now: () => now });
  app = wired.app;
  lanes = wired.learnLanes;
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  // Checks are held to so many a minute, by the real clock: those of the scored guesses have learners of their own.
  for (const name of ["Asha", "Bala", "Mina", "Nitin"]) {
    const made = await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" });
    token[name] = made.token;
    learnerId[name] = made.learner.id;
  }
  uploads = new ContentUploads({ store: new ContentStore(sql), practice: new PracticeStore(sql), prep: new PrepStore(sql), run });
  await publish(ITEM);
  await screen("on");
}, 120_000);
afterAll(async () => {
  await app.close();
  await db.close();
  await rm(workRoot, { recursive: true, force: true });
});
beforeEach(async () => {
  now += 60 * 60_000;
  asked.length = 0;
  for (const name of Object.keys(learnerId)) await learnScoped(sql, practiceStaff(org), (tx) => LEARN_LABS_DATA.erase(tx, org, learnerId[name]!));
});

describe("the list and a lab's page", () => {
  it("are open to anyone, in the language asked for, and tell nothing of the answers or of the second table", async () => {
    expect((await ok<LabList>("GET", `${S}/labs`, null)).labs).toEqual([{ slug: "city-sales", title: "City sales", summary: "Six rows of sales. Find the big ones and add them up.", textLanguage: "en", subject: "statistics", level: "L1", minutes: 10, activities: 4, track: "stats-describe", skill: "Read a list", done: null, lastAt: null }]);
    expect((await ok<LabList>("GET", `${S}/labs?textLang=hi-Latn`, null)).labs[0]).toMatchObject({ title: "Shehar ki bikri", textLanguage: "hi-Latn" });
    const res = await call("GET", LAB, null);
    expect(res.json()).toMatchObject({ version: 1, work: null, data: [{ file: "sales.csv", rows: 6 }], list: [{ id: "big", kind: "variable", name: "big", starter: "big = []", hints: 3 }, { id: "total", kind: "number", name: null }, { options: ["Pune", "Agra", "Kochi"] }, {}] });
    for (const secret of ["n > 85", "Surat", "650", "correct", "Add the sales of every row", "Look at every row", "reads each row once", "by-hand"]) expect(res.payload).not.toContain(secret);
    expect(await page(null, "?textLang=hi-Latn")).toMatchObject({ list: [{ title: "Badi wali" }, {}, {}, {}], parts: [{ title: "Rows dhoondhein", cells: [{ id: "read" }, { activity: "big" }, {}] }] });
    await refused(404, "not_found", "GET", `${S}/labs/none`, null);
  });

  it("tell of their tables, in the language asked for, and never of the second ones", async () => {
    const res = await call("GET", `${S}/lab-tables`, null);
    expect(res.json()).toEqual({ tables: [{ lab: "city-sales", title: "City sales", textLanguage: "en", subject: "statistics", version: 1, file: "sales.csv", rows: 6, bytes: Buffer.byteLength(ITEM.data[0]!.content), columns: ITEM.data[0]!.columns, note: "Made for this lab, by us." }] });
    expect(res.payload).not.toContain("Surat");
    expect((await ok("GET", `${S}/lab-tables?textLang=hi-Latn`, null)).tables[0]).toMatchObject({ title: "Shehar ki bikri", textLanguage: "hi-Latn", note: "Humne isi lab ke liye banaya.", columns: [{ name: "city", what: "Shehar ka naam" }, { name: "sales" }] });
    expect((await ok("GET", `${S}/labs?textLang=hi-Latn`, null)).labs[0]).toMatchObject({ skill: "List padhna", track: "stats-describe" });
  });

  it("give the learner's table as plain text, kept for a year under its version", async () => {
    const got = await call("GET", `${LAB}/files/sales.csv?v=1`, null);
    expect([got.payload, got.headers["content-type"], got.headers["cache-control"]]).toEqual([ITEM.data[0]!.content, "text/plain; charset=utf-8", "public, max-age=31536000, immutable"]);
    expect((await call("GET", `${LAB}/files/sales.csv?v=7`, null)).headers["cache-control"]).toBe("no-store");
    await refused(404, "not_found", "GET", `${LAB}/files/other.csv`, null);
  });

  it("are off with the screen, and one staff took off is gone", async () => {
    await screen("soon");
    for (const [method, url, body] of [["GET", `${S}/labs`], ["GET", LAB], ["GET", `${LAB}/files/sales.csv`], ["POST", `${LAB}/activities/big/check`, { cells: [] }], ["PUT", `${LAB}/cells`, { cells: [], saves: 0 }]] as const) await refused(403, "off", method, url, token["Asha"]!, body);
    await screen("on");
    await refused(401, "sign_in_required", "POST", `${LAB}/activities/big/check`, null, { cells: [] });
    expect((await ok("GET", "/practice-admin/labs", owner)).labs).toEqual([{ slug: "city-sales", title: "City sales", subject: "statistics", level: "L1", minutes: 10, activities: 4, version: 1, published: true, learners: 0, finished: 0 }]);
    await ok("PUT", "/practice-admin/labs/city-sales", owner, { published: false });
    await refused(404, "not_found", "GET", LAB, null);
    await ok("PUT", "/practice-admin/labs/city-sales", owner, { published: true });
    await refused(404, "not_found", "PUT", "/practice-admin/labs/none", owner, { published: true });
    await refused(401, "staff_auth_required", "GET", "/practice-admin/labs", token["Asha"]!);
  });
});

describe("a variable", () => {
  it("is checked on the judge on both tables, and right only on both", async () => {
    expect(await check("big", { cells: cells("big = [n for _, n in rows]") })).toMatchObject({ right: false, tables: { shown: false, other: null }, say: { en: "`big` has 6 values. It should have 3." }, step: { tries: 1, right: false, explain: null, answer: null } });
    expect(await check("big", { cells: cells("big = [120, 90, 300]") })).toMatchObject({ right: false, tables: { shown: true, other: false }, say: { en: expect.stringContaining("not on a second one") }, step: { tries: 2 } });
    const right = await check("big", { cells: cells(GOOD) });
    expect(right).toMatchObject({ right: true, tables: { shown: true, other: true }, say: null, finished: false, step: { tries: 3, right: true, helped: false, explain: expect.stringContaining("reads each row once"), answer: { source: GOOD, number: null, choice: null } } });
    // Our answer never went to the judge: only the learner's cells and the name asked for.
    expect(asked).toHaveLength(3);
    expect(JSON.stringify(asked.slice(0, 2))).not.toContain("n > 85");
    expect(asked[0]).toMatchObject({ language: "python", tests: [{ id: "shown" }, { id: "other" }], stop: { timeLimits: 1 } });
  });

  it("is told where its cells stopped, and counts no try for an empty cell or a judge that is away", async () => {
    expect(await check("big", { cells: cells("\nbig = [n for _, n in row]") })).toMatchObject({ right: false, error: { cell: "big", line: 2, name: "NameError" } });
    await refused(422, "invalid", "POST", `${LAB}/activities/big/check`, token["Asha"]!, { cells: cells("  ") });
    await refused(422, "invalid", "POST", `${LAB}/activities/big/check`, token["Asha"]!, {});
    down = true;
    expect((await call("POST", `${LAB}/activities/big/check`, token["Asha"]!, { cells: cells(GOOD) })).statusCode).toBe(503);
    down = false;
    expect((await page("Asha")).work?.steps).toMatchObject([{ id: "big", tries: 1 }]);
  });

  it("takes the cells a learner added above it", async () => {
    const [read, big, ...rest] = cells("big = [n for n in keep if n > 85]");
    expect(await check("big", { cells: [read, { id: "c-1", source: "keep = [n for _, n in rows]", after: "read" }, big, ...rest] })).toMatchObject({ right: true });
  });
});

describe("a number and a choice", () => {
  it("are held against ours here, a wrong one told where to look, in the learner's language", async () => {
    expect(await check("total", { number: 510 })).toMatchObject({ right: false, tables: null, say: { en: "Add the sales of every row, not of the big ones alone." }, step: { tries: 1 } });
    expect((await check("total", { number: 1 }, "Asha", "?textLang=hi-Latn")).say?.hg).toBe("Har row ki bikri jodein, sirf badi wali nahi.");
    expect(await check("total", { number: 650 })).toMatchObject({ right: true, step: { tries: 3, answer: { number: 650, source: "sum(n for _, n in rows)" } } });
    expect(await check("best", { choice: 0 })).toMatchObject({ right: false });
    expect(await check("best", { choice: 2 })).toMatchObject({ right: true, step: { tries: 2, answer: { choice: 2, source: null } } });
    await refused(422, "invalid", "POST", `${LAB}/activities/best/check`, token["Asha"]!, { choice: 3 });
    await refused(422, "invalid", "POST", `${LAB}/activities/best/check`, token["Asha"]!, { number: 2 });
    await refused(404, "not_found", "POST", `${LAB}/activities/none/check`, token["Asha"]!, { choice: 0 });
    expect(asked).toEqual([]);
  });
});

describe("hints and our answer", () => {
  it("open in turn, the answer after the last, and the activity is then marked as helped", async () => {
    await refused(409, "not_yet", "POST", `${LAB}/activities/total/answer`, token["Asha"]!);
    expect(await hint("total", 1)).toMatchObject({ hints: ["Look at every row."], tries: 0, answer: null });
    await hint("total", 2);
    await refused(409, "not_yet", "POST", `${LAB}/activities/total/answer`, token["Asha"]!);
    expect((await hint("total", 3)).hints).toHaveLength(3);
    await refused(400, "invalid_request", "POST", `${LAB}/activities/total/hint`, token["Asha"]!, { hint: 4 });
    expect(await ok<LabStep>("POST", `${LAB}/activities/total/answer`, token["Asha"]!)).toMatchObject({ right: false, helped: true, answer: { number: 650 }, explain: expect.any(String) });
    expect((await check("total", { number: 650 })).step).toMatchObject({ right: true, helped: true, tries: 1 });
  });
});

describe("a learner's notebook", () => {
  it("is kept with their account, is theirs alone, and the lab ends with its last activity", async () => {
    const mine = cells("big = 7");
    expect(await ok("PUT", `${LAB}/cells`, token["Asha"]!, { cells: [...mine, { id: "gone", source: "x" }], saves: 0 })).toEqual({ saves: 1 });
    await refused(409, "changed_elsewhere", "PUT", `${LAB}/cells`, token["Asha"]!, { cells: mine, saves: 0 });
    expect((await page("Asha")).work).toMatchObject({ cells: mine, saves: 1, steps: [], finishedAt: null });
    expect([(await page("Bala")).work, (await page(null)).work]).toEqual([null, null]);
    await check("big", { cells: cells(GOOD) });
    await check("total", { number: 650 });
    await check("best", { choice: 2 });
    expect((await check("why", { choice: 0 })).finished).toBe(true);
    expect((await ok<LabList>("GET", `${S}/labs`, token["Asha"]!)).labs[0]?.done).toBe(4);
    expect(await page("Asha")).toMatchObject({ done: 4, work: { finishedAt: new Date(now).toISOString() } });
    expect((await ok("GET", "/practice-admin/labs", owner)).labs[0]).toMatchObject({ learners: 1, finished: 1 });
  });

  it("is counted for staff by activity, with no learner named", async () => {
    await check("big", { cells: cells(GOOD) });
    await check("total", { number: 1 });
    const { activities } = await ok("GET", "/practice-admin/labs/city-sales", owner);
    expect(activities.map((a: { id: string }) => a.id)).toEqual(ITEM.activities.map((a) => a.id));
    expect(activities[0]).toEqual({ id: "big", title: ITEM.activities[0]!.title, kind: "variable", tried: 1, right: 1, hinted: 0, helped: 0, tries: 1, stopped: 0 });
    expect(activities[1]).toMatchObject({ id: "total", kind: "number", tried: 1, right: 0, tries: null, stopped: 1 });
    await refused(404, "not_found", "GET", "/practice-admin/labs/none", owner);
    await refused(401, "staff_auth_required", "GET", "/practice-admin/labs/city-sales", token["Asha"]!);
  });

  it("goes on with a new version: what was right stays, and words alone run nothing again", async () => {
    await check("big", { cells: cells(GOOD) });
    asked.length = 0;
    const next = labFixture({ version: 2, summary: "Six rows of sales, and four questions to ask of them." });
    expect(gateInputsHash("lab", next)).toBe(gateInputsHash("lab", ITEM));
    expect(gateInputsHash("lab", labFixture({ data: [{ ...ITEM.data[0]!, other: "city,sales\nA,1\n" }] }))).not.toBe(gateInputsHash("lab", ITEM));
    await publish(next);
    expect(await page("Asha")).toMatchObject({ version: 2, done: 1, summary: next.summary });
    expect(await check("big", { cells: cells(GOOD) }, "Bala")).toMatchObject({ right: true });
  });
});

describe("the day's streak", () => {
  const DAY = 86_400_000;
  /** Someone new, at noon in India of a day nobody has worked on yet. */
  const joins = async (name: string) => {
    now += DAY;
    now -= (now % DAY) - 6.5 * 60 * 60_000;
    const made = await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" });
    token[name] = made.token;
    learnerId[name] = made.learner.id;
  };
  const kept = async (who: string) => (await lanes.badges.streak.shown(org, learnerId[who]!)).keptToday;
  const helped = async (who: string, id: string, body: object) => {
    for (const n of [1, 2, 3]) await ok("POST", `${LAB}/activities/${id}/hint`, token[who]!, { hint: n });
    await ok("POST", `${LAB}/activities/${id}/answer`, token[who]!);
    expect(await check(id, body, who)).toMatchObject({ right: true });
  };
  const rules = async (change: object) => {
    const { rules: was, rulesVersion } = await ok("GET", "/practice-admin/engagement/badges", owner);
    return (await ok("PUT", "/practice-admin/engagement/rules", owner, { rules: { ...was, ...change }, version: rulesVersion })).rules;
  };

  it("is kept by three activities made right, and the week tells of them", async () => {
    await joins("Chitra");
    await check("total", { number: 650 }, "Chitra");
    await check("best", { choice: 2 }, "Chitra");
    await check("why", { choice: 1 }, "Chitra");
    expect(await kept("Chitra")).toBe(false);
    await check("big", { cells: cells(GOOD) }, "Chitra");
    expect(await kept("Chitra")).toBe(true);
    const today = new Date(now).toISOString().slice(0, 10);
    expect(await ok("GET", `${S}/progress`, token["Chitra"]!)).toMatchObject({ streak: 1, activeDays: 1, days: [{ day: today, accepted: 0, submitted: 0, labs: 3 }] });
    // The same again on another day is nothing new.
    now += DAY;
    await check("total", { number: 650 }, "Chitra");
    await check("best", { choice: 2 }, "Chitra");
    await check("big", { cells: cells(GOOD) }, "Chitra");
    expect(await kept("Chitra")).toBe(false);
  });

  it("is not kept by what our answer was opened for, and is by a lab finished with some of it their own", async () => {
    await joins("Dev");
    await helped("Dev", "total", { number: 650 });
    await helped("Dev", "best", { choice: 2 });
    await check("big", { cells: cells(GOOD) }, "Dev");
    expect(await kept("Dev")).toBe(false);
    await helped("Dev", "why", { choice: 0 });
    expect(await kept("Dev")).toBe(true);
    await joins("Esha");
    for (const [id, body] of [["big", { cells: cells(GOOD) }], ["total", { number: 650 }], ["best", { choice: 2 }], ["why", { choice: 0 }]] as const) await helped("Esha", id, body);
    expect(await kept("Esha")).toBe(false);
  });

  it("is staff's to set: another number, or labs not at all; a console that does not know of it changes nothing", async () => {
    expect(await rules({ labRight: 1 })).toMatchObject({ labRight: 1 });
    expect(await rules({ labRight: undefined, quizRight: 4 })).toMatchObject({ labRight: 1, quizRight: 4 });
    await joins("Farah");
    await check("total", { number: 650 }, "Farah");
    expect(await kept("Farah")).toBe(true);
    await rules({ labRight: 0 });
    await joins("Gopal");
    for (const [id, body] of [["big", { cells: cells(GOOD) }], ["total", { number: 650 }], ["best", { choice: 2 }], ["why", { choice: 0 }]] as const) await check(id, body, "Gopal");
    expect(await kept("Gopal")).toBe(false);
    await rules({ labRight: 3 });
  });

  it("is made good by the hourly sweep when keeping it failed, and the check stands", async () => {
    await joins("Hari");
    await lanes.badges.streak.shown(org, learnerId["Hari"]!);
    const keep = vi.spyOn(lanes.badges.streak, "keep").mockRejectedValue(new Error("away"));
    for (const [id, body] of [["big", { cells: cells(GOOD) }], ["total", { number: 650 }], ["best", { choice: 2 }]] as const) expect(await check(id, body, "Hari")).toMatchObject({ right: true });
    expect(await kept("Hari")).toBe(false);
    keep.mockRestore();
    await lanes.badges.streak.sweep(org);
    expect(await kept("Hari")).toBe(true);
  });
});

describe("the lab to go on with", () => {
  const atHand = async (query = "") => (await ok<LabAtHand>("GET", `${S}/lab-at-hand${query}`, token["Asha"]!)).lab;

  it("is the one last worked in, until it is finished or two weeks have gone", async () => {
    await refused(401, "sign_in_required", "GET", `${S}/lab-at-hand`, null);
    expect(await atHand()).toBeNull();
    await ok("PUT", `${LAB}/cells`, token["Asha"]!, { cells: cells("big = 7"), saves: 0 });
    expect(await atHand()).toMatchObject({ slug: "city-sales", done: 0, activities: 4, lastAt: new Date(now).toISOString() });
    await check("total", { number: 650 });
    expect(await atHand("?textLang=hi-Latn")).toMatchObject({ done: 1, textLanguage: "hi-Latn" });
    await screen("off");
    await refused(403, "off", "GET", `${S}/lab-at-hand`, token["Asha"]!);
    await screen("on");
    now += 15 * 86_400_000;
    expect(await atHand()).toBeNull();
    await check("best", { choice: 2 });
    expect(await atHand()).toMatchObject({ done: 2 });
    await check("big", { cells: cells(GOOD) });
    await check("why", { choice: 0 });
    expect(await atHand()).toBeNull();
  });
});

describe("guesses that are scored", () => {
  const RENTS = `${S}/labs/shop-rents`;
  const MODEL = modelFixture();
  const [mean, fit] = MODEL.activities.map((a) => (a.kind === "variable" ? a.solution : ""));
  const cellsOf = (guess: string) => labFirstCells(MODEL).map((c) => (c.id === "mean" ? { ...c, source: mean! } : c.id === "guess" ? { ...c, source: guess } : c));
  const guess = (source: string, who: string) => ok<LabVerdict>("POST", `${RENTS}/activities/guess/check`, token[who]!, { cells: cellsOf(source) });
  const board = (who: string) => ok<LabBoard>("GET", `${RENTS}/board`, token[who]!);
  /** The fitted line, moved up: one more rupee off for each. */
  const off = (by: number) => `${fit}\nguess = [g + ${by} for g in guess]`;

  it("are held to the bar on both tables; the answers are never told, to the page or to the judge", async () => {
    await publish(MODEL);
    const shown = await ok<LabPage>("GET", RENTS, null);
    expect(shown.list.map((a) => a.score)).toEqual([null, { metric: "mae", bar: 25 }, null, null]);
    expect(shown.data.map((d) => d.file)).toEqual(["shops.csv", "new.csv"]);
    const answers = MODEL.activities.flatMap((a) => (a.kind === "variable" && a.score !== undefined ? [a.score.content.slice(0, 60), a.score.other.slice(0, 60)] : []));
    const far = await guess("guess = [mean_rent for a in new]", "Mina");
    // Told as the page shows them, and the second table's only once their own passes.
    expect(far.score).toEqual({ shown: expect.any(Number), other: null });
    for (const n of [far.score!.shown, far.step.best!]) expect(Number(n.toFixed(2))).toBe(n);
    expect(far).toMatchObject({ right: false, tables: { shown: false, other: null }, say: { en: expect.stringContaining("It should be 25 or less.") }, step: { tries: 1, best: expect.any(Number) } });
    const byHand = await guess("guess = [40 * a + 500 for a in new]", "Mina");
    expect(byHand).toMatchObject({ right: false, tables: { shown: true, other: false }, step: { tries: 2 } });
    expect(byHand.score!.shown).toBeLessThan(25);
    expect(byHand.score!.other).toBeGreaterThan(25);
    for (const a of answers) expect(JSON.stringify([shown, asked]).replaceAll("\\n", "\n")).not.toContain(a);
    const right = await guess(fit!, "Mina");
    expect(right).toMatchObject({ right: true, step: { tries: 3, right: true, best: right.score!.other, answer: null, explain: expect.any(String) } });
  });

  it("keep the best until our answer is opened, and it is not opened by being right", async () => {
    const first = (await guess(off(9), "Nitin")).score!.other!;
    const better = (await guess(fit!, "Nitin")).step.best!;
    expect(better).toBeLessThan(first);
    expect((await guess(off(5), "Nitin")).step.best).toBe(better);
    const opened = await ok<LabStep>("POST", `${RENTS}/activities/guess/answer`, token["Nitin"]!);
    expect(opened).toMatchObject({ right: true, helped: false, best: better, answer: { source: fit } });
    const { score, step } = await guess(`${fit}\nguess = [round(g) for g in guess]`, "Nitin");
    expect([step.best, score!.other !== better]).toEqual([better, true]);
  });

  it("are checked so many times a day", async () => {
    const zoya = (await ok("POST", `${S}/signup`, null, { name: "Zoya", email: "zoya@example.com", password: "a long enough password" })).token as string;
    const once = () => call("POST", `${RENTS}/activities/guess/check`, zoya, { cells: cellsOf("guess = [mean_rent for a in new]") });
    // Submit's own rate refuses most of these before the judge: each is a check all the same.
    for (let i = 0; i < 60; i++) expect((await once()).payload).not.toContain("a lot of models");
    expect((await once()).json()).toMatchObject({ error: "too_many_runs", message: expect.stringContaining("a lot of models") });
    now += 600_000;
    expect((await once()).payload).not.toContain("a lot of models");
  });

  it("make a board of scores without names, once there are enough past the bar", async () => {
    await refused(404, "not_found", "GET", `${LAB}/board`, token["Mina"]!);
    await refused(401, "sign_in_required", "GET", `${RENTS}/board`, null);
    expect(await board("Mina")).toEqual({ metric: "mae", bar: 25, people: null, rows: [], middle: null, me: null });
    const scores: number[] = [];
    for (const [i, name] of ["Ila", "Jai", "Kiran", "Lata"].entries()) {
      const made = await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" });
      token[name] = made.token;
      const v = await guess(off(i * 2), name);
      expect(v.right).toBe(true);
      scores.push(v.score!.other!);
    }
    await guess("guess = [mean_rent for a in new]", "Nitin");
    expect(await board("Ila")).toMatchObject({ people: null, rows: [], me: { score: scores[0], rank: null } });
    const mine = (await guess(off(3), "Mina")).step.best!;
    const all = [...scores, mine].sort((a, b) => a - b);
    const seen = await board("Mina");
    expect(seen).toEqual({ metric: "mae", bar: 25, people: 5, rows: all.map((score, i) => ({ rank: i + 1, score, you: score === mine })), middle: all[2], me: { score: mine, rank: all.indexOf(mine) + 1 } });
    expect(JSON.stringify(seen)).not.toMatch(/Ila|lrn|@/);
    // One not past the bar has a score of their own, and no place.
    expect((await board("Nitin")).me).toMatchObject({ rank: null });
    // Other answers, another board; other words, the same one.
    await publish(modelFixture({ version: 2, summary: "Rents of eighty shops, and sixty more to guess." }));
    expect((await board("Mina")).people).toBe(5);
    await publish(modelFixture({ version: 3, activities: MODEL.activities.map((a) => (a.kind === "variable" && a.score !== undefined ? { ...a, score: { ...a.score, other: a.score.other.replace(/\d+/g, (n) => String(Number(n) + 1)) } } : a)) }));
    expect(await board("Mina")).toMatchObject({ people: null, me: null });
  });
});

describe("a lab's gates", () => {
  const gate = async (more: (item: LabItem) => Partial<LabItem>) => (await runGates("lab", labFixture(more(ITEM)), run)).problems.map((p) => `${p.gate}: ${p.message}`).join("\n");
  const big = (change: object) => (item: LabItem) => ({ activities: item.activities.map((a) => (a.id === "big" ? { ...a, ...change } : a)) }) as Partial<LabItem>;

  it("pass a whole one, and keep what our answer makes of both tables", async () => {
    expect(ruleProblems("lab", ITEM).errors).toEqual([]);
    const out = await runGates("lab", ITEM, run);
    expect(out.problems).toEqual([]);
    expect(out.built.lab).toMatchObject({ big: { shown: { t: "list", n: 3 }, other: { t: "list", n: 3 } } });
  });
  it("pass one that is scored, and tables too large to go as they are", async () => {
    const model = modelFixture();
    expect(ruleProblems("lab", model).errors).toEqual([]);
    expect((await runGates("lab", model, run)).problems).toEqual([]);
    const wide = (text: string) => text.split("\n").map((l, i) => (l === "" ? l : i === 0 ? `${l},note` : `${l},${"abcdefghij".repeat(1200)}`)).join("\n");
    const large = labFixture({ data: [{ ...ITEM.data[0]!, columns: [...ITEM.data[0]!.columns, { name: "note", what: "Words" }], content: wide(ITEM.data[0]!.content), other: wide(ITEM.data[0]!.other) }] });
    const many = labFixture({ data: [...large.data, ...["b", "c", "d"].map((f) => ({ file: `${f}.txt`, rows: 1, columns: [{ name: "x", what: "Words" }], note: "Made for this lab.", content: `x\n${f.repeat(230_000)}\n`, other: `x\n${f.repeat(230_001)}\n` }))] });
    expect(ruleProblems("lab", many).errors.filter((e) => !e.startsWith("translations"))).toEqual([]);
    expect((await runGates("lab", many, run)).problems).toEqual([]);
  });
  it.each<[string, (item: LabItem) => Partial<LabItem>, string]>([
    ["a starter that already passes", big({ starter: GOOD }), "starter: activities big: the notebook as it comes already passes"],
    ["an answer that stops", big({ solution: "big = nowhere" }), "solution: activities big: our answer does not make big on the learner's table (NameError"],
    ["an answer that is not the same each run", big({ solution: "import random\nbig = [random.random()]" }), "a second time"],
    ["a wrong answer that passes", big({ wrong: [{ id: "x", why: "the same", source: "big = list(n for _, n in rows if n >= 86)", caught: "shown" }] }), "the wrong answer x (the same) passes"],
    ["a wrong answer caught elsewhere", big({ wrong: [{ id: "x", why: "all", source: "big = [n for _, n in rows]", caught: "other" }] }), "caught on the learner's table, not where it says"],
    ["a bar our answer does not pass", () => ({ ...modelFixture(), activities: modelFixture().activities.map((a) => (a.kind === "variable" && a.score !== undefined ? { ...a, score: { ...a.score, bar: 1 } } : a)) }), "activities guess: our answer does not pass the bar of 1 ("],
    ["a number that is not ours", (i) => ({ activities: i.activities.map((a) => (a.kind === "number" ? { ...a, answer: 651 } : a)) }), "our answer's cell gives 650, not 651"],
  ])("say no to %s", async (_, change, problem) => expect(await gate(change)).toContain(problem));
});

/** The labs learners get. Their pandas is not in every place these tests run: CI checks them on the judge's own image (ci.yml, docker). */
const pandas = spawnSync("python3", ["-c", "import pandas"]).status === 0;
it.skipIf(!pandas)("Mandi prices passes its rules and its gates", async () => {
  const at = (file: string) => fileURLToPath(new URL(`../../../content/labs/mandi-prices/${file}`, import.meta.url));
  const item = JSON.parse(await readFile(at("item.json"), "utf8")) as LabItem;
  const data = await Promise.all(item.data.map(async (d) => ({ ...d, content: await readFile(at("mandi.csv"), "utf8"), other: await readFile(at("other.csv"), "utf8") })));
  const whole = { ...item, data };
  expect(ruleProblems("lab", whole).errors).toEqual([]);
  expect((await runGates("lab", whole, run)).problems).toEqual([]);
}, 120_000);
