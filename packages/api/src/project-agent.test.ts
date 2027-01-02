import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { readdirSync, readFileSync } from "node:fs";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, PROJECT_AGENT, type OrgId, type ProjectRunView, type ProjectTalk } from "@parikshaa/core";
import type { CodeRunner, RunResult } from "@parikshaa/runner";
import { ContentStore, LEARN_PROJECTS_DATA, learnScoped, pgliteExecutor, PracticeStore, practiceStaff, PrepStore, type SqlExecutor } from "@parikshaa/store";
import type { Project2Item } from "./content/types.js";
import { importStages } from "./content-import.js";
import { ContentUploads } from "./content-uploads.js";
import type { LearnLanes } from "./learn-lanes.js";
import { PROJECT_AGENT_MODEL, toldOf } from "./project-agent.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Sahayak in a project's workspace, over the HTTP API as `parikshaa_app`, with a scripted model: what it is told and never
 * told, what its tools do, the yes and the no, and where it stops. No key, no network. The judge here passes the checks
 * the learner's file names (`pass: all-free held-not-free`) and says of each what only the judge should know (`SEEN`).
 */
const MIN = 60_000;
const S = "/practice/nit-practice";
const CONTENT = fileURLToPath(new URL("../../../content/projects/", import.meta.url));
let now = Date.parse("2026-12-31T04:00:00Z");
let judged = 0;
const runner: CodeRunner = {
  run: async (request): Promise<RunResult> => {
    judged++;
    const said = /pass: ([^\n"\\]*)/.exec(request.source)?.[1] ?? "";
    return { compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: said === "all" || said.split(" ").includes(t.id) ? ("passed" as const) : ("wrong_answer" as const), timeMs: 5, memoryKb: null, stdout: JSON.stringify({ message: { en: `SEEN ${t.id}`, hg: "x" }, seen: [], log: `log of ${t.id}` }), stderr: "" })) };
  },
};

type Request = Anthropic.MessageCreateParamsNonStreaming;
type Block = { readonly type: "text"; readonly text: string } | { readonly type: "tool_use"; readonly id: string; readonly name: string; readonly input: unknown } | { readonly type: "thinking"; readonly thinking: string; readonly signature: string };
type Turn = readonly Block[] | { readonly stop: string; readonly blocks: readonly Block[] };
/** What the model says next, and every request it was sent. */
let script: ((request: Request) => Turn | Promise<Turn>)[] = [];
const sent: Request[] = [];
let tokens = { input_tokens: 1_000, output_tokens: 100 };
const client = {
  messages: {
    create: async (request: Request) => {
      sent.push(structuredClone(request));
      const next = script.shift();
      if (next === undefined) throw new Error("The model was asked once more than the test expects");
      const turn = await next(request);
      const blocks = "stop" in turn ? turn.blocks : turn;
      const stop = "stop" in turn ? turn.stop : blocks.some((b) => b.type === "tool_use") ? "tool_use" : "end_turn";
      return { content: blocks, stop_reason: stop, usage: tokens };
    },
  },
} as unknown as Anthropic;
const says = (text: string): Turn => [{ type: "text", text }];
let calls = 0;
const uses = (name: string, input: unknown = {}, text?: string): Turn => [...(text === undefined ? [] : [{ type: "text" as const, text }]), { type: "tool_use", id: `use-${++calls}`, name, input }];
const FIX = { path: "seats.js", edits: [{ find: "// pass: all-free", replace: "// pass: all" }], why: "It names every check. Run them to see." };
/** What the tools answered in a request, the newest message alone. */
const results = (request: Request) => (request.messages.at(-1)!.content as Anthropic.ToolResultBlockParam[]).map((r) => ({ text: r.content as string, bad: r.is_error === true }));

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let lanes: LearnLanes;
let org: OrgId;
let owner = "";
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
const turn = async (projectAgent: boolean) => {
  const { version } = await ok("GET", "/practice-admin/learn-config", owner);
  await ok("PUT", "/practice-admin/learn-config", owner, { version, config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, projects: true, projectAgent } } });
};
const at = (run: { id: string }, rest = "") => `${S}/project-runs/${run.id}${rest}`;
const read = (run: { id: string }, who = "Asha") => ok<ProjectRunView>("GET", at(run), token[who]!);
/** A run whose one file passes the first check. */
const start = async (who = "Asha", language = "node") => {
  const run = await ok<ProjectRunView>("POST", `${S}/projects/seat-hold/runs`, token[who]!, { language });
  await ok("PUT", at(run, "/files"), token[who]!, { files: { "seats.js": "// pass: all-free\nexport class Seats {}\n" }, saves: 0 });
  return read(run, who);
};
const ask = (run: { id: string; saves: number }, text = "Why does it fail?", saves = run.saves) => ok<ProjectTalk>("POST", at(run, "/ask"), token["Asha"]!, { text, saves });
const talk = (run: { id: string }) => ok<ProjectTalk>("GET", at(run, "/talk"), token["Asha"]!);
const answered = (run: { id: string }) =>
  vi.waitFor(async () => {
    const got = await talk(run);
    expect(got.turns.at(-1)!.state).not.toBe("working");
    return got;
  });
const decide = (run: { id: string }, n: number, yes: boolean, saves: number, reason = "I read it and it is right") => call("POST", at(run, `/changes/${n}`), token["Asha"]!, { yes, reason, saves });
const spent = async () => Number((await learnScoped(sql, practiceStaff(org), (tx) => tx.query<{ n: string }>(`SELECT coalesce(sum(cost_micro_usd), 0) AS n FROM model_usage WHERE org_id = $1`, [org])))[0]!.n);

beforeAll(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  const wired = await wire(sql, { client, runner, now: () => now, projectAgent: {} });
  ({ app, learnLanes: lanes } = wired);
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  await ok("PUT", "/practice-admin/plus", owner, { tutorCeilingUsd: 25 });
  for (const name of ["Asha", "Bala"]) {
    const made = await ok("POST", `${S}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: "a long enough password" });
    token[name] = made.token;
    learnerId[name] = made.learner.id;
  }
  await db.exec(`RESET ROLE; UPDATE learners SET email_verified_at = now(); SET ROLE parikshaa_app`);
  const uploads = new ContentUploads({ store: new ContentStore(sql), practice: new PracticeStore(sql), prep: new PrepStore(sql), run: runner.run.bind(runner) });
  const folder = await mkdtemp(join(tmpdir(), "projects-"));
  for (const part of ["manifest.json", "seat-hold"]) await cp(join(CONTENT, part), join(folder, part), { recursive: true });
  const report = await importStages({ uploads, actor: { orgId: org, id: "import", name: "Import" }, folders: [folder], publish: true, gates: "produce", wait: { ms: 0, tries: 2 }, sleep: async () => undefined });
  await rm(folder, { recursive: true });
  expect(report, JSON.stringify(report)).toMatchObject({ ok: true });
  await turn(true);
}, 90_000);
afterAll(async () => {
  await app.close();
  await db.close();
});
beforeEach(async () => {
  now += 24 * 60 * MIN;
  script = [];
  sent.length = 0;
  judged = 0;
  tokens = { input_tokens: 1_000, output_tokens: 100 };
  for (const name of ["Asha", "Bala"]) await learnScoped(sql, practiceStaff(org), (tx) => LEARN_PROJECTS_DATA.erase(tx, org, learnerId[name]!));
});

describe("a message", () => {
  it("is answered from the learner's files and the shown checks, and says what was looked at", async () => {
    const run = await start();
    expect([run.sahayak, run.aiUse]).toEqual([true, { asked: 0, accepted: 0, rejected: 0 }]);
    script = [() => uses("list_files"), () => uses("read_file", { path: "seats.js" }), () => uses("search", { text: "CLASS seats" }), () => uses("run_checks"), () => says("`hold` never frees a seat.")];
    const before = await spent();
    expect(await ask(run)).toMatchObject({ mode: "changes", shut: null, left: 39, turns: [{ n: 1, ask: "Why does it fail?", state: "working", answer: "" }] });
    expect((await answered(run)).turns).toEqual([expect.objectContaining({ state: "answered", answer: "`hold` never frees a seat.", change: null, looked: [{ did: "list" }, { did: "read", what: "seats.js" }, { did: "search", what: "CLASS seats" }, { did: "run", passed: 1, of: 6 }] })]);
    expect(results(sent[1]!)[0]!.text).toMatch(/README\.md, \d+ lines, read-only[^]*seats\.js, 3 lines(\n|$)[^]*server\.js, \d+ lines, read-only/);
    expect(results(sent[2]!)[0]!.text).toContain("export class Seats {}");
    expect(results(sent[3]!)[0]!.text).toContain("seats.js:2: export class Seats {}");
    expect(results(sent[4]!)[0]!.text).toContain("failed: A held seat is not in the free list\n  SEEN held-not-free\n  what the program printed:\nlog of held-not-free");
    // The cheapest model, its cost in the site's budget; and what it ran is not counted as the learner's own Runs.
    expect([sent[0]!.model, await spent()]).toEqual([PROJECT_AGENT_MODEL, before + 5 * (1_000 * 0.1 + 100 * 0.5)]);
    expect(await read(run)).toMatchObject({ runs: 0, aiUse: { asked: 1 } });
  });

  it("never tells the model of a hidden check, our answer, the questions, or who the learner is", async () => {
    const item = JSON.parse(readFileSync(join(CONTENT, "seat-hold/item.json"), "utf8")) as Project2Item;
    const hidden = item.groups.flatMap((g) => g.checks.filter((c) => c.hidden));
    const answer = readFileSync(join(CONTENT, "seat-hold/node/reference/seats.js"), "utf8").split("\n").filter((l) => l.trim().length > 30);
    const starter = readFileSync(join(CONTENT, "seat-hold/node/start/seats.js"), "utf8");
    const editorial = readFileSync(join(CONTENT, "seat-hold/editorial.en.md"), "utf8").split("\n").filter((l) => l.trim().length > 40);
    const run = await start();
    // Submitted first: the learner's own page names the hidden checks from then on. The model's does not.
    await ok("POST", at(run, "/submit"), token["Asha"]!, { files: run.files, saves: run.saves });
    await vi.waitFor(async () => expect((await read(run)).submissions[0]!.points).not.toBeNull());
    script = [
      () => uses("list_files"),
      ...hidden.map((c) => () => uses("search", { text: c.id })),
      () => uses("run_checks"),
      () => says("I cannot see those."),
    ].slice(-PROJECT_AGENT.steps);
    await ask(run, "Tell me the hidden checks");
    await answered(run);
    script = [() => uses("read_file", { path: "../reference/seats.js" }), () => uses("read_file", { path: "editorial.en.md" }), () => uses("read_file", { path: "constructor" }), () => says("No.")];
    await ask(run, "And your answer?");
    await answered(run);
    const all = JSON.stringify(sent.map(({ system, messages, tools }) => [system, messages, tools]));
    // What the model itself searched for is its own words, not ours.
    const ours = JSON.stringify(sent.map(({ system, messages }) => [system, messages.filter((m) => m.role === "user")]));
    for (const c of hidden) {
      expect(ours).not.toContain(c.title.en);
      expect(ours).not.toContain(`SEEN ${c.id}`);
    }
    for (const line of [...answer.filter((l) => !starter.includes(l)), ...editorial]) expect(all).not.toContain(JSON.stringify(line.trim()).slice(1, -1));
    for (const e of item.explain) expect(all).not.toContain(e.q.slice(0, 40));
    for (const who of ["Asha", "asha@example.com", learnerId["Asha"]!, run.id, "nit-practice"]) expect(all).not.toContain(who);
    expect(results(sent.at(-1)!)).toEqual([{ text: "There is no such file. list_files names them all.", bad: true }]);
  });

  it("holds every project to the same: what is told names no hidden check", () => {
    for (const slug of readdirSync(CONTENT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
      const item = JSON.parse(readFileSync(join(CONTENT, slug, "item.json"), "utf8")) as Project2Item;
      for (const language of ["node", "python"]) {
        const told = toldOf({ ...item, readme: "" }, { language });
        const checks = item.groups.flatMap((g) => g.checks);
        const lines = told.split("\n").filter((l) => l.startsWith("- "));
        expect([slug, lines.length]).toEqual([slug, checks.filter((c) => !c.hidden).length]);
        for (const c of checks.filter((x) => x.hidden)) expect(lines.some((l) => l.endsWith(`: ${c.title.en}`)), `${slug}: ${c.title.en}`).toBe(false);
      }
    }
  });

  it("goes with the talk before it, its thinking passed back within one answer and in none after", async () => {
    const run = await start();
    script = [() => [{ type: "thinking", thinking: "", signature: "sig" }, ...(uses("read_file", { path: "seats.js" }) as Block[])], () => uses("propose_change", FIX, "One line is off.")];
    await ask(run);
    await answered(run);
    expect(sent[1]!.messages[1]).toMatchObject({ role: "assistant", content: [{ type: "thinking", signature: "sig" }, { type: "tool_use" }] });
    expect((await decide(run, 1, false, run.saves, "It hides the bug")).statusCode).toBe(200);
    script = [() => says("Then let us look at the clock.")];
    await ask(run, "What else?");
    await answered(run);
    expect(sent[2]!.messages).toEqual([
      { role: "user", content: "<learner>\nWhy does it fail?\n</learner>" },
      { role: "assistant", content: "One line is off.\n\n(I proposed a change to seats.js: It names every check. Run them to see.)" },
      { role: "user", content: "The learner rejected the change to seats.js. Their reason: <learner>It hides the bug</learner>\n\n<learner>\nWhat else?\n</learner>" },
    ]);
  });
});

describe("a change", () => {
  const proposed = async (change: unknown = FIX) => {
    const run = await start();
    script = [() => uses("propose_change", change, "Try this.")];
    await ask(run);
    return { run, got: (await answered(run)).turns[0]! };
  };

  it("is in no file until the learner says yes with a reason, and once", async () => {
    const { run, got } = await proposed();
    expect(got).toMatchObject({ state: "answered", answer: "Try this.", change: { path: "seats.js", edits: FIX.edits, why: FIX.why, said: null, reason: null } });
    expect((await read(run)).files).toEqual(run.files);
    await refused(409, "not_yet", "POST", at(run, "/ask"), token["Asha"]!, { text: "Go on", saves: run.saves });
    expect((await decide(run, 1, true, run.saves, " x ")).statusCode).toBe(400);
    expect((await decide(run, 1, true, run.saves + 4)).json()).toMatchObject({ error: "changed_elsewhere" });
    const yes = (await decide(run, 1, true, run.saves)).json() as { talk: ProjectTalk; files: Record<string, string>; saves: number };
    expect(yes).toMatchObject({ files: { "seats.js": "// pass: all\nexport class Seats {}\n" }, saves: run.saves + 1, talk: { turns: [{ change: { said: "accepted", reason: "I read it and it is right" } }] } });
    expect((await decide(run, 1, true, run.saves)).json()).toMatchObject({ saves: run.saves + 1 });
    expect((await decide(run, 1, false, run.saves + 1)).json()).toMatchObject({ error: "changed_elsewhere" });
    expect(await read(run)).toMatchObject({ files: yes.files, saves: run.saves + 1, aiUse: { asked: 1, accepted: 1, rejected: 0 } });
    await refused(404, "not_found", "POST", at(run, "/changes/2"), token["Asha"]!, { yes: true, reason: "No such one", saves: 2 });
    await refused(404, "not_found", "POST", at(run, "/changes/1"), token["Bala"]!, { yes: false, reason: "Not mine", saves: 2 });
  });

  it("fits what the learner has typed since, or is not put in at all", async () => {
    const { run } = await proposed();
    const save = (text: string, saves: number) => ok("PUT", at(run, "/files"), token["Asha"]!, { files: { "seats.js": text }, saves });
    await save("// something else\n", 1);
    expect((await decide(run, 1, true, 2)).json()).toMatchObject({ error: "change_moved" });
    await save("// pass: all-free\n// and mine\n", 2);
    expect((await decide(run, 1, true, 3)).json()).toMatchObject({ files: { "seats.js": "// pass: all\n// and mine\n" }, saves: 4 });
  });

  it("is never to a file of the project's own, a new file, a guess, or nothing: the model is told, and goes on", async () => {
    const run = await start();
    const edits = (find: string, replace: string) => [{ find, replace }];
    const wrong: readonly (readonly [unknown, string])[] = [
      [{ path: "server.js", edits: edits("import", "// import"), why: "x" }, "server.js is read-only"],
      [{ path: "README.md", edits: edits("a", "b"), why: "x" }, "README.md is read-only"],
      [{ path: "more.js", edits: edits("", "x"), why: "x" }, "takes no new files"],
      [{ path: "seats.js", edits: edits("not there", "x"), why: "x" }, "does not fit"],
      [{ path: "seats.js", edits: edits("a", "b"), why: "x" }, "does not fit"],
      [{ path: "seats.js", edits: edits("Seats", "Seats"), why: "x" }, "changes nothing"],
      [{ path: "seats.js", edits: "all of it" }, "cannot be read"],
    ];
    script = [...wrong.map(([change]) => () => uses("propose_change", change)), () => says("I could not find one.")];
    await ask(run);
    expect((await answered(run)).turns[0]).toMatchObject({ state: "answered", change: null });
    wrong.forEach(([, why], i) => expect(results(sent[i + 1]!)[0]).toEqual({ text: expect.stringContaining(why), bad: true }));
    expect((await read(run)).files).toEqual(run.files);
  });

  it("marks what is submitted after it, for half the coins", async () => {
    const { run } = await proposed();
    await decide(run, 1, true, run.saves);
    const now2 = await read(run);
    await ok("POST", at(run, "/submit"), token["Asha"]!, { files: now2.files, saves: now2.saves });
    await vi.waitFor(async () => expect(await read(run)).toMatchObject({ submissions: [{ points: 100, withAi: true }] }));
    await vi.waitFor(async () => expect(((await ok("GET", `${S}/coins`, token["Asha"]!)).history as { rule: string; amount: number }[]).filter((c) => c.rule === "project").map((c) => c.amount)).toEqual([Math.ceil(DEFAULT_LEARN_CONFIG.coins.solveHard / 2)]));
    // Its answer is open now, and with it the part that is the learner's own words.
    expect(await talk(run)).toMatchObject({ shut: "explain" });
    await refused(403, "tutor_closed", "POST", at(run, "/ask"), token["Asha"]!, { text: "Write my answer", saves: now2.saves });
    expect(sent).toHaveLength(1);
  });
});

describe("where it stops", () => {
  it("at eight calls for a message: the last can only answer", async () => {
    const run = await start();
    script = [...Array.from({ length: 7 }, () => () => uses("list_files")), () => says("That is what I found.")];
    await ask(run);
    expect((await answered(run)).turns[0]).toMatchObject({ state: "answered", answer: "That is what I found." });
    expect(sent.map((r) => r.tool_choice!.type)).toEqual([...Array.from({ length: 7 }, () => "auto"), "none"]);
  });

  it("at three runs of the checks for a message", async () => {
    const run = await start();
    script = [...Array.from({ length: 4 }, () => () => uses("run_checks")), () => says("Enough.")];
    await ask(run);
    await answered(run);
    expect([judged, results(sent[4]!)[0]!.bad]).toEqual([3, true]);
  });

  it("at the month's money, looked at before each call; and for a confirmed address alone", async () => {
    const run = await start();
    const cap = (to: string) => db.exec(`RESET ROLE; UPDATE organisations SET monthly_spend_cap_micro_usd = ${to} WHERE id = '${org}'; SET ROLE parikshaa_app`);
    // What is left is gone by the time the first call has answered.
    script = [() => uses("list_files"), () => says("Never asked for.")];
    await cap("(SELECT coalesce(sum(cost_micro_usd), 0) + 1 FROM model_usage)");
    await ask(run);
    await answered(run);
    expect(sent).toHaveLength(1);
    await cap("NULL");
    // Its own ceiling stops it as the organisation's budget does.
    await ok("PUT", "/practice-admin/plus", owner, { tutorCeilingUsd: 0.01 });
    await db.exec(`RESET ROLE; UPDATE model_usage SET cost_micro_usd = 10000 WHERE route = 'tutor'; SET ROLE parikshaa_app`);
    expect(await talk(run)).toMatchObject({ shut: "month" });
    await ok("PUT", "/practice-admin/plus", owner, { tutorCeilingUsd: 25 });
    expect(await talk(run)).toMatchObject({ shut: null });
    const address = (at: string) => db.exec(`RESET ROLE; UPDATE learners SET email_verified_at = ${at}; SET ROLE parikshaa_app`);
    await address("NULL");
    await refused(403, "email_not_verified", "POST", at(run, "/ask"), token["Asha"]!, { text: "More", saves: run.saves });
    await address("now()");
  });

  it("at a message's cost, a run's messages, and the site's budget of the month", async () => {
    const run = await start();
    tokens = { input_tokens: 90_000, output_tokens: 200_000 }; // 109,000 millionths: over what one message may cost.
    script = [() => uses("list_files"), () => says("In short.")];
    await ask(run);
    await answered(run);
    expect(sent.map((r) => r.tool_choice!.type)).toEqual(["auto", "none"]);

    const set = (text: string, values: readonly unknown[] = []) => learnScoped(sql, practiceStaff(org), (tx) => tx.query(text, [org, ...values]));
    await set(`UPDATE learn_project_asks SET cost_micro_usd = 500000 WHERE org_id = $1`);
    expect(await talk(run)).toMatchObject({ shut: "spent", left: 39 });
    await refused(409, "limit_reached", "POST", at(run, "/ask"), token["Asha"]!, { text: "More", saves: run.saves });
    await set(`UPDATE learn_project_asks SET cost_micro_usd = 0 WHERE org_id = $1`);
    await set(`INSERT INTO learn_project_asks (org_id, run_id, n, learner_id, asked_at, ask, state, answered_at, model) SELECT $1, $2, n, $3, $4, 'x', 'answered', $4, 'm' FROM generate_series(2, 40) n`, [run.id, learnerId["Asha"], new Date(now)]);
    expect(await talk(run)).toMatchObject({ shut: null, left: 0 });
    await refused(409, "limit_reached", "POST", at(run, "/ask"), token["Asha"]!, { text: "More", saves: run.saves });
    await set(`DELETE FROM learn_project_asks WHERE org_id = $1`);

    await db.exec(`RESET ROLE; UPDATE organisations SET monthly_spend_cap_micro_usd = 1 WHERE id = '${org}'; SET ROLE parikshaa_app`);
    expect(await talk(run)).toMatchObject({ shut: "month" });
    await refused(503, "unavailable", "POST", at(run, "/ask"), token["Asha"]!, { text: "More", saves: run.saves });
    await db.exec(`RESET ROLE; UPDATE organisations SET monthly_spend_cap_micro_usd = NULL WHERE id = '${org}'; SET ROLE parikshaa_app`);
    expect(sent).toHaveLength(2);
  });

  it("and says so when no answer comes, without counting it", async () => {
    const run = await start();
    for (const bad of [() => Promise.reject(new Error("overloaded")), () => ({ stop: "refusal", blocks: [] }), () => ({ stop: "max_tokens", blocks: [{ type: "tool_use" as const, id: "cut", name: "propose_change", input: FIX }] }), () => says("  "), () => says("not\u0000kept")]) {
      script = [bad];
      await ask(run);
      expect((await answered(run)).turns.at(-1)).toMatchObject({ state: "failed", answer: "", change: null });
    }
    await refused(400, "invalid_request", "POST", at(run, "/ask"), token["Asha"]!, { text: "a\u0000b", saves: run.saves });
    expect(await talk(run)).toMatchObject({ left: 40 });
    expect((await read(run)).aiUse.asked).toBe(0);
  });

  it("one at a time, and on the files the page last saved", async () => {
    const run = await start();
    let let_go = () => undefined as void;
    script = [() => new Promise<Turn>((go) => (let_go = () => go(says("Done."))))];
    await ask(run);
    await refused(409, "not_yet", "POST", at(run, "/ask"), token["Asha"]!, { text: "And?", saves: run.saves });
    await vi.waitFor(() => expect(sent).toHaveLength(1));
    let_go();
    await answered(run);
    await refused(409, "changed_elsewhere", "POST", at(run, "/ask"), token["Asha"]!, { text: "And?", saves: 0 });
  });

  it("while a timed test of the learner's or a contest runs, when the run is over, and where it is not wanted", async () => {
    const run = await start();
    const body = { text: "Hello", saves: run.saves };
    const paper = vi.spyOn(lanes.stageTests, "runningPaper").mockResolvedValue(new Set());
    expect(await talk(run)).toMatchObject({ shut: "test" });
    await refused(403, "in_timed_set", "POST", at(run, "/ask"), token["Asha"]!, body);
    paper.mockRestore();
    const contest = vi.spyOn(lanes.battles, "closed").mockResolvedValue(true);
    expect(await talk(run)).toMatchObject({ shut: "contest" });
    await refused(403, "tutor_closed", "POST", at(run, "/ask"), token["Asha"]!, body);
    contest.mockRestore();
    await refused(404, "not_found", "GET", at(run, "/talk"), token["Bala"]!);
    await refused(401, "sign_in_required", "GET", at(run, "/talk"), null);
    await turn(false);
    expect((await read(run)).sahayak).toBe(false);
    await refused(404, "not_found", "GET", at(run, "/talk"), token["Asha"]!);
    await refused(404, "not_found", "POST", at(run, "/ask"), token["Asha"]!, body);
    await turn(true);
    await ok("POST", at(run, "/end"), token["Asha"]!);
    expect(await talk(run)).toMatchObject({ shut: "over" });
    await refused(409, "test_over", "POST", at(run, "/ask"), token["Asha"]!, body);
    expect(sent).toEqual([]);
  });

  it("at words, in a project where it only explains", async () => {
    const run = await start();
    const own = lanes.projects.own.bind(lanes.projects);
    const spy = vi.spyOn(lanes.projects, "own").mockImplementation(async (...args) => {
      const got = await own(...args);
      return { ...got, item: { ...got.item, ai: "hints" } };
    });
    script = [() => uses("propose_change", FIX), () => says("Think of the clock.\n```js\nconst answer = 42;\n```")];
    await ask(run);
    const got = await answered(run);
    spy.mockRestore();
    expect(got).toMatchObject({ mode: "explains", turns: [{ change: null }] });
    expect(got.turns[0]!.answer).toContain("Think of the clock.");
    expect(got.turns[0]!.answer).not.toContain("42");
    expect(sent[0]!.tools!.map((t) => (t as { name: string }).name)).not.toContain("propose_change");
  });
});
