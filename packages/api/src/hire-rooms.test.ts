import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { LINK_MAILS_A_DAY } from "./candidates.js";
import type { EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { MAX_MESSAGE, MAX_OUTPUT, ROOM_LIMITS } from "./hire-rooms.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";
import { jsRunner } from "./testing/js-runner.js";

/** Running the code and the chat in an applicant's live interview (docs/HIRE-V2.md §10 B25), over HTTP. */

const T0 = Date.parse("2026-12-01T06:00:00Z");
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
/** When the interview is. */
const AT = T0 + DAY;

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let clock: number;
let company: string;
let ran: RunRequest[];
let says: (request: RunRequest) => Promise<RunResult>;
const staff: Record<string, string> = {};
const ids: Record<string, string> = {};

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (token: string | null, method: Method, url: string, payload?: object, headers: Record<string, string> = {}) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), ...headers }, ...(payload === undefined ? {} : { payload }) });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};

async function candidate(email: string): Promise<string> {
  const phone = `98${[...email].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100_000_000, 7).toString().padStart(8, "0")}`;
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
  const token = (await call(null, "POST", "/candidate/verify", { email, code, keep: true })).json().token as string;
  await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: {} });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>Asha Rao. Built a ledger in Go. ${email.split("@")[0]}</w:t></w:r></w:p></w:body></w:document>`),
  });
  await call(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  return token;
}

interface Booked {
  readonly jobId: string;
  readonly id: string;
  readonly interviewId: string;
  readonly token: string;
}

/** Someone with an interview booked for {@link AT}, Ravi alone on the panel. */
async function booked(email = "asha@example.com"): Promise<Booked> {
  const made = await call(staff["owner"]!, "POST", "/hire/jobs", {
    title: "Backend engineer",
    description: "Own the payments service.",
    skillsMust: ["Go"],
    managers: [ids["manager"]!],
    rounds: [{ kind: "interview", title: "Tech talk", config: { minutes: 60, criteria: ["Go"], panel: [ids["reviewer"]!] } }, { kind: "offer", title: "Offer", config: {} }],
  });
  expect(made.statusCode, made.payload).toBe(201);
  const jobId = made.json().id as string;
  const code = (await call(staff["owner"]!, "POST", `/hire/jobs/${jobId}/publish`)).json().publicCode as string;
  const token = await candidate(email);
  const page = (await call(null, "GET", `/hire/public/jobs/${company}/${code}`)).json();
  const applied = await call(token, "POST", "/candidate/applications", { company, code, noticeHash: page.notice.hash, adult: true });
  expect(applied.statusCode, applied.payload).toBe(201);
  const id = applied.json().id as string;
  const interview = await call(staff["owner"]!, "POST", `/hire/jobs/${jobId}/applications/${id}/interview`, { scheduledAt: new Date(AT).toISOString(), evenIfBusy: true });
  expect(interview.statusCode, interview.payload).toBe(200);
  return { jobId, id, interviewId: interview.json().interviewId as string, token };
}

beforeEach(async () => {
  clock = T0;
  sent = [];
  ran = [];
  says = async (request) => jsRunner.run(request);
  const runner: CodeRunner = { run: async (request) => (ran.push(request), says(request)) };
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, runner });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  ids["reviewer"] = await addStaff(wiring.identity, acme, "reviewer@acme.test", "reviewer", "Ravi Reviewer");
  ids["viewer"] = await addStaff(wiring.identity, acme, "viewer@acme.test", "viewer");
  ids["manager"] = await addStaff(wiring.identity, acme, "manager@acme.test", "hiring_manager");
  ids["other"] = await addStaff(wiring.identity, acme, "other@acme.test", "hiring_manager");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  for (const who of ["owner", "reviewer", "viewer", "manager", "other"]) staff[who] = await signIn(app, `${who}@acme.test`);
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = 'acme'`);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const HELLO = { code: 'console.log("hello")', language: "javascript" };
const mine = (b: Booked, method: Method, what: string, body?: object) => call(b.token, method, `/candidate/applications/${b.id}/interview/room/${what}`, body);
const panel = (b: Booked, method: Method, what: string, body?: object, who = "reviewer") => call(staff[who]!, method, `/hire/interviews/${b.interviewId}/${what}`, body);

describe("running the code", () => {
  it("runs what the candidate has, keeps it, and shows both sides what it printed", async () => {
    const b = await booked();
    clock = AT;
    const run = await mine(b, "POST", "run", { ...HELLO, input: "7" });
    expect(run.statusCode, run.payload).toBe(200);
    expect(run.json()).toMatchObject({ seq: 1, mine: true, name: "Asha Rao", text: null, run: { language: "javascript", input: "7", outcome: "ran", output: "hello\n", errors: "" } });
    expect(ran).toEqual([expect.objectContaining({ language: "javascript", source: HELLO.code, tests: [{ id: "1", input: "7", expected: "" }] })]);
    expect((await mine(b, "GET", "log")).json()).toMatchObject({ runs: true, entries: [{ seq: 1, mine: true }] });
    expect((await panel(b, "GET", "log")).json().entries).toEqual([expect.objectContaining({ mine: false, name: "Asha Rao", run: expect.objectContaining({ output: "hello\n" }) })]);

    // The panel runs the same code, with another input.
    const theirs = await panel(b, "POST", "run", { input: "9" });
    expect(theirs.json()).toMatchObject({ seq: 2, mine: true, name: "Ravi Reviewer" });
    expect(ran[1]).toMatchObject({ source: HELLO.code, tests: [{ input: "9" }] });
    // Only what came after what they have.
    expect((await mine(b, "GET", "log?after=1")).json().entries).toEqual([expect.objectContaining({ seq: 2, mine: false, name: "Ravi Reviewer" })]);
  });

  it("says how a program ended, in words both sides understand, and keeps so much of what it printed", async () => {
    const b = await booked();
    clock = AT;
    const outcome = async (result: unknown) => {
      clock += 10_000;
      says = async () => result as RunResult;
      return (await mine(b, "POST", "run", HELLO)).json().run;
    };
    const one = (status: string, stdout = "") => ({ compiled: true, tests: [{ id: "1", status, stdout, stderr: "", timeMs: 5, memoryKb: 1 }] });
    expect(await outcome({ compiled: false, compileOutput: "missing ;" })).toMatchObject({ outcome: "did_not_compile", errors: "missing ;", timeMs: null });
    expect(await outcome(one("passed"))).toMatchObject({ outcome: "ran" });
    expect(await outcome(one("runtime_error"))).toMatchObject({ outcome: "failed" });
    expect(await outcome(one("time_limit"))).toMatchObject({ outcome: "too_slow" });
    expect(await outcome(one("memory_limit"))).toMatchObject({ outcome: "too_big" });
    const long = await outcome(one("wrong_answer", "x".repeat(MAX_OUTPUT * 2)));
    expect(long.output.length).toBeLessThan(MAX_OUTPUT + 50);
    expect(long.output).toMatch(/not shown\)$/);
  });

  it("does not run plain text, nothing at all, or on a server or a moment without a runner", async () => {
    const b = await booked();
    clock = AT;
    expect((await mine(b, "POST", "run", { code: "hello", language: "text" })).json().problems).toEqual(["not_a_language"]);
    expect((await panel(b, "POST", "run", {})).statusCode).toBe(409);
    expect((await mine(b, "POST", "run", { code: "  ", language: "python" })).json().problems).toEqual(["no_code"]);
    says = async () => Promise.reject(new RunnerUnavailable("full"));
    const busy = await mine(b, "POST", "run", HELLO);
    expect([busy.statusCode, busy.json().problems]).toEqual([503, ["runner_busy"]]);
    expect((await mine(b, "GET", "log")).json().entries).toEqual([]);
    // And it can be tried again.
    says = async (request) => jsRunner.run(request);
    expect((await mine(b, "POST", "run", HELLO)).statusCode).toBe(200);
  });

  it("runs one at a time in a room, so many at once for a person, and so many in all", async () => {
    const b = await booked();
    clock = AT;
    let go = () => {};
    const held = new Promise<void>((done) => (go = done));
    let begun = () => {};
    const running = new Promise<void>((done) => (begun = done));
    says = async (request) => (begun(), await held, jsRunner.run(request));
    const first = mine(b, "POST", "run", HELLO);
    void first.then(() => undefined);
    await running;
    expect((await panel(b, "POST", "run", {})).json().problems).toEqual(["running"]);
    go();
    expect((await first).statusCode).toBe(200);
    const more = [];
    for (let i = 0; i < ROOM_LIMITS.runs.burst; i++) more.push((await mine(b, "POST", "run", HELLO)).statusCode);
    expect(more).toEqual([...Array(ROOM_LIMITS.runs.burst - 1).fill(200), 409]);
    // The panel's own allowance is its own.
    expect((await panel(b, "POST", "run", {})).statusCode).toBe(200);
    clock += MINUTE;
    await asOwner(`INSERT INTO interview_log SELECT org_id, interview_id, seq + g * 100, kind, by_id, body, at FROM interview_log, generate_series(1, 30) g`);
    const count = ran.length;
    expect((await mine(b, "POST", "run", HELLO)).json().problems).toEqual(["no_runs_left"]);
    expect(ran).toHaveLength(count);
  });
});

describe("more than one problem, and tests", () => {
  const TESTS = [{ input: "1 2", expected: "3" }, { input: "2 2", expected: "4" }];
  const both = async () => {
    const b = await booked();
    const put = await panel(b, "PUT", "problems/2", { problem: "Add the two numbers.", tests: TESTS });
    expect(put.statusCode, put.payload).toBe(200);
    clock = AT;
    return b;
  };

  it("shows the candidate each problem once the room is open, with how many tests it has, and keeps code for each", async () => {
    const b = await booked();
    expect((await panel(b, "PUT", "problems/3", { problem: "Third" })).json().problems).toEqual(["out_of_order"]);
    expect((await panel(b, "PUT", "problems/2", { problem: " " })).json().problems).toEqual(["empty"]);
    expect((await panel(b, "PUT", "problems/2", { problem: "Add the two numbers.", tests: TESTS })).statusCode).toBe(200);
    expect((await mine(b, "GET", "problems")).json().problems).toEqual(["too_early"]);
    clock = AT;
    const seen = await mine(b, "GET", "problems");
    expect(seen.json().problems).toEqual([expect.objectContaining({ n: 1, tests: 0, code: "" }), { n: 2, problem: "Add the two numbers.", language: expect.any(String), code: "", tests: 2 }]);
    // What the tests are, they learn by running them.
    expect(seen.payload).not.toContain("1 2");
    expect((await mine(b, "PUT", "problems/1/code", { code: "one", language: "python" })).statusCode).toBe(200);
    expect((await mine(b, "PUT", "problems/2/code", { code: "two", language: "javascript" })).statusCode).toBe(200);
    expect((await mine(b, "PUT", "problems/4/code", { code: "x", language: "python" })).statusCode).toBe(404);
    expect((await mine(b, "GET", "problems")).json().problems.map((p: { code: string; language: string }) => [p.code, p.language])).toEqual([["one", "python"], ["two", "javascript"]]);
    expect((await panel(b, "GET", "problems")).json().problems[1]).toMatchObject({ code: "two", tests: TESTS });
    // The first is the interview's own, as every other screen reads it.
    expect((await call(b.token, "GET", `/candidate/applications/${b.id}/interview/room`)).json().code).toBe("one");
    // Changed meanwhile: the code stays.
    expect((await panel(b, "PUT", "problems/2", { problem: "Add them all.", tests: [] })).json().problems[1]).toMatchObject({ problem: "Add them all.", code: "two", tests: [] });
    expect((await panel(b, "DELETE", "problems/2")).json().problems).toEqual(["in_use"]);
    expect((await panel(b, "PUT", "problems/3", { problem: "Third" })).statusCode).toBe(200);
    expect((await panel(b, "DELETE", "problems/3")).json().problems).toHaveLength(2);
    expect(JSON.stringify(await asOwner(`SELECT * FROM interview_problems`))).not.toMatch(/Add them all|two"/);
  });

  it("runs the company's tests, and says how each went, to both", async () => {
    const b = await both();
    says = async (request) => ({ compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: t.id === "1" ? "passed" : "wrong_answer", stdout: "3\n", stderr: "", timeMs: 4, memoryKb: 1 })) });
    const run = await mine(b, "POST", "run", { ...HELLO, problem: 2 });
    expect(run.statusCode, run.payload).toBe(200);
    expect(ran[0]!.tests).toEqual([{ id: "1", ...TESTS[0] }, { id: "2", ...TESTS[1] }]);
    expect(run.json().run).toMatchObject({ problem: 2, outcome: "ran", tests: [{ ...TESTS[0], output: "3\n", passed: true, outcome: "ran" }, { ...TESTS[1], passed: false, outcome: "ran" }] });
    expect((await panel(b, "GET", "log")).json().entries[0].run.tests).toHaveLength(2);
    // An input of one's own is run alone, and the panel runs the code of the problem it names.
    says = async (request) => jsRunner.run(request);
    const own = await panel(b, "POST", "run", { problem: 2, input: "9 9" });
    expect(own.json().run).toMatchObject({ problem: 2, input: "9 9", output: "hello\n" });
    expect(own.json().run.tests).toBeUndefined();
    expect((await panel(b, "POST", "run", { problem: 1 })).json().problems).toEqual(["no_code"]);
    expect((await mine(b, "POST", "run", { ...HELLO, problem: 3 })).statusCode).toBe(404);
  });

  it("says when it does not compile, or a test stops it", async () => {
    const b = await both();
    says = async () => ({ compiled: false, compileOutput: "missing ;" });
    expect((await mine(b, "POST", "run", { ...HELLO, problem: 2 })).json().run).toMatchObject({ outcome: "did_not_compile", errors: "missing ;", problem: 2 });
    says = async (request) => ({ compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: t.id === "1" ? "passed" : "time_limit", stdout: "", stderr: "", timeMs: 4, memoryKb: 1 })) });
    expect((await mine(b, "POST", "run", { ...HELLO, problem: 2 })).json().run).toMatchObject({ outcome: "too_slow", tests: [{ passed: true }, { passed: false, outcome: "too_slow" }] });
  });

  it("is the panel's to set, until the interview is over, and goes with the application", async () => {
    const b = await both();
    for (const who of ["owner", "viewer"]) expect((await panel(b, "PUT", "problems/2", { problem: "x" }, who)).json().problems).toEqual(["not_on_panel"]);
    expect((await panel(b, "GET", "problems", undefined, "beta")).statusCode).toBe(404);
    const other = await candidate("ravi@example.com");
    expect((await call(other, "GET", `/candidate/applications/${b.id}/interview/room/problems`)).statusCode).toBe(404);
    expect((await call(staff["reviewer"]!, "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes", summary: "" })).statusCode).toBe(200);
    expect((await panel(b, "GET", "problems")).json().problems).toHaveLength(2);
    expect((await panel(b, "PUT", "problems/2", { problem: "Late" })).json().problems).toEqual(["over"]);
    expect(await wiring.hirePrivacy.eraseApplication(orgId("acme"), b.id, "operator")).toBe(true);
    expect(await asOwner(`SELECT 1 AS n FROM interview_problems`)).toEqual([]);
  });
});

describe("the chat", () => {
  it("goes both ways in one order, and is sealed where it is kept", async () => {
    const b = await booked();
    clock = AT;
    expect((await panel(b, "POST", "messages", { text: " Take two minutes to read. " })).json()).toMatchObject({ seq: 1, mine: true, name: "Ravi Reviewer", text: "Take two minutes to read.", run: null });
    expect((await mine(b, "POST", "messages", { text: "Reading now" })).json()).toMatchObject({ seq: 2, mine: true, name: "Asha Rao" });
    expect((await mine(b, "GET", "log")).json().entries.map((e: { mine: boolean; text: string }) => [e.mine, e.text])).toEqual([[false, "Take two minutes to read."], [true, "Reading now"]]);
    expect(JSON.stringify(await asOwner(`SELECT * FROM interview_log`))).not.toMatch(/Reading now|two minutes/);
  });

  it("takes words, not too many, and not too fast", async () => {
    const b = await booked();
    clock = AT;
    expect((await mine(b, "POST", "messages", { text: "  " })).json().problems).toEqual(["empty"]);
    expect((await mine(b, "POST", "messages", { text: "x".repeat(MAX_MESSAGE + 1) })).json().problems).toEqual(["too_long"]);
    // Sent at once, each has its own place.
    const sentAtOnce = await Promise.all(Array.from({ length: ROOM_LIMITS.messages.burst + 1 }, (_, i) => mine(b, "POST", "messages", { text: `m${i}` })));
    expect(sentAtOnce.filter((r) => r.statusCode === 200)).toHaveLength(ROOM_LIMITS.messages.burst);
    expect(sentAtOnce.filter((r) => r.statusCode === 409).map((r) => r.json().problems)).toEqual([["too_fast"]]);
    expect((await mine(b, "GET", "log")).json().entries.map((e: { seq: number }) => e.seq)).toEqual(Array.from({ length: ROOM_LIMITS.messages.burst }, (_, i) => i + 1));
  });
});

describe("the link by email", () => {
  const ask = (token: string | null, id: string) => call(token, "POST", `/candidate/applications/${id}/mail-link`);
  it("goes to the account's own address, a few a day, and to nobody else's application", async () => {
    const b = await booked();
    sent.length = 0;
    const first = await ask(b.token, b.id);
    expect(first.statusCode, first.payload).toBe(200);
    expect(first.json()).toEqual({ sentTo: "asha@example.com" });
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ to: "asha@example.com", subject: "Your application to Acme Fintech: open it on a computer" });
    expect(sent[0]!.text).toContain(`/my/${b.id}\n`);
    expect(sent[0]!.text).toContain("Sign in there with this email address");
    // The body cannot name another address: there is none to give.
    await call(b.token, "POST", `/candidate/applications/${b.id}/mail-link`, { to: "other@example.com" });
    expect(sent.map((m) => m.to)).toEqual(["asha@example.com", "asha@example.com"]);
    const more = await Promise.all([ask(b.token, b.id), ask(b.token, b.id), ask(b.token, b.id)]);
    expect(more.map((r) => r.statusCode).sort()).toEqual([200, 429, 429]);
    expect(sent).toHaveLength(LINK_MAILS_A_DAY);
    const other = await candidate("ravi@example.com");
    expect((await ask(other, b.id)).statusCode).toBe(404);
    expect((await ask(null, b.id)).statusCode).toBe(401);
    // The next day there are more.
    await asOwner(`UPDATE candidate_accounts SET link_mail_day = link_mail_day - 1`);
    expect((await ask(b.token, b.id)).statusCode).toBe(200);
  });
});

describe("whose room it is", () => {
  it("is the candidate's and the panel's, around its time", async () => {
    const b = await booked();
    clock = AT - 20 * MINUTE;
    // The panel comes in a little sooner.
    expect((await mine(b, "GET", "log")).json().problems).toEqual(["too_early"]);
    expect((await mine(b, "POST", "run", HELLO)).json().problems).toEqual(["too_early"]);
    expect((await panel(b, "POST", "messages", { text: "Early" })).statusCode).toBe(200);
    clock = AT;
    const other = await candidate("ravi@example.com");
    expect((await call(other, "GET", `/candidate/applications/${b.id}/interview/room/log`)).statusCode).toBe(404);
    expect((await call(null, "GET", `/candidate/applications/${b.id}/interview/room/log`)).statusCode).toBe(401);
    expect((await call(null, "GET", `/hire/interviews/${b.interviewId}/log`)).statusCode).toBe(401);
    for (const [what, method, body] of [["log", "GET", undefined], ["run", "POST", {}], ["messages", "POST", { text: "hi" }]] as const) {
      expect((await panel(b, method, what, body, "owner")).json().problems).toEqual(["not_on_panel"]);
      expect((await panel(b, method, what, body, "viewer")).json().problems).toEqual(["not_on_panel"]);
      expect((await panel(b, method, what, body, "beta")).statusCode).toBe(404);
    }
    clock = AT + 60 * MINUTE + 2 * 60 * MINUTE;
    expect((await mine(b, "POST", "run", HELLO)).json().problems).toEqual(["over"]);
    expect((await panel(b, "POST", "messages", { text: "Late" })).json().problems).toEqual(["over"]);
    expect(ran).toEqual([]);
  });

  it("stays for the panel once it is over, closed to more, and goes with the application", async () => {
    const b = await booked();
    clock = AT;
    await mine(b, "POST", "run", HELLO);
    await mine(b, "POST", "messages", { text: "Thank you" });
    const scored = await call(staff["reviewer"]!, "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes", summary: "Good" });
    expect(scored.statusCode, scored.payload).toBe(200);
    expect((await panel(b, "GET", "log")).json().entries).toHaveLength(2);
    expect((await panel(b, "POST", "messages", { text: "One more" })).json().problems).toEqual(["over"]);
    expect((await mine(b, "GET", "log")).statusCode).toBe(409);
    expect(await wiring.hirePrivacy.eraseApplication(orgId("acme"), b.id, "operator")).toBe(true);
    expect(await asOwner(`SELECT 1 AS n FROM interview_log`)).toEqual([]);
  });

  it("goes too when the interview was called off ahead of its time and only its blank row stays", async () => {
    const b = await booked();
    clock = AT - 10 * MINUTE;
    await mine(b, "POST", "messages", { text: "I am here" });
    expect(await wiring.hirePrivacy.eraseApplication(orgId("acme"), b.id, "operator")).toBe(true);
    expect(await asOwner(`SELECT status FROM interviews`)).toEqual([{ status: "cancelled" }]);
    expect(await asOwner(`SELECT 1 AS n FROM interview_log`)).toEqual([]);
  });
});

/** A hiring manager takes interviews for the jobs they manage alone (B47, F6). `manager` manages every job of `booked`; `other` manages none. */
describe("a hiring manager's interviews", () => {
  const as = (who: string, method: Method, url: string, body?: object) => call(staff[who]!, method, url, body);
  /** Every way into one interview, but for its answer. */
  const ways = (b: Booked): readonly (readonly [Method, string, object?])[] => [
    ["GET", `/interviews/${b.interviewId}`],
    ["GET", `/interviews/${b.interviewId}/calendar`],
    ["PUT", `/interviews/${b.interviewId}`, { notes: "Mine now" }],
    ["PUT", `/interviews/${b.interviewId}`, { cancel: true }],
    ["POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 5 }], recommendation: "yes", summary: "" }],
    ["POST", `/interviews/${b.interviewId}/reschedule`, { scheduledAt: new Date(AT + DAY).toISOString() }],
    ["POST", `/interviews/${b.interviewId}/no-show`],
    ["GET", `/hire/interviews/${b.interviewId}/video`],
    ["POST", `/hire/interviews/${b.interviewId}/video/pass`],
    ["POST", `/hire/interviews/${b.interviewId}/video/outside`, { outside: true }],
    ["POST", `/hire/interviews/${b.interviewId}/recording`],
    ["DELETE", `/hire/interviews/${b.interviewId}/recording`],
    ["GET", `/hire/interviews/${b.interviewId}/log`],
    ["POST", `/hire/interviews/${b.interviewId}/run`, { input: "" }],
    ["GET", `/hire/interviews/${b.interviewId}/problems`],
    ["PUT", `/hire/interviews/${b.interviewId}/problems/2`, { problem: "Mine" }],
    ["DELETE", `/hire/interviews/${b.interviewId}/problems/2`],
    ["POST", `/hire/interviews/${b.interviewId}/messages`, { text: "Hello" }],
    ["PUT", `/hire/interviews/${b.interviewId}/problems/2`, { problem: "Another", tests: [] }],
    ["DELETE", `/hire/interviews/${b.interviewId}/problems/2`],
  ];

  it("never reach an applicant of a job they do not manage, by any way in, and change nothing", async () => {
    const b = await booked();
    clock = AT;
    const before = (await as("owner", "GET", `/interviews/${b.interviewId}`)).payload;
    for (const [method, url, body] of ways(b)) {
      const r = await as("other", method, url, body);
      expect(r.statusCode, `${method} ${url} ${r.payload}`).toBe(404);
      expect(r.payload).not.toContain("Asha");
    }
    for (const what of ["interview", "interview/offer", "interview/no-show", "off"]) {
      const at = new Date(AT + DAY).toISOString();
      const r = await as("other", what === "off" ? "DELETE" : "POST", `/hire/jobs/${b.jobId}/applications/${b.id}/${what === "off" ? "interview" : what}`, what === "interview" ? { scheduledAt: at } : what === "interview/offer" ? { slots: [at, new Date(AT + 2 * DAY).toISOString()] } : undefined);
      expect(r.statusCode, `${what} ${r.payload}`).toBe(404);
    }
    expect((await as("other", "POST", `/hire/jobs/${b.jobId}/applications/extend-ai-interview`, { ids: [b.id], days: 3 })).statusCode).toBe(404);
    expect((await as("other", "GET", `/hire/applications/${b.id}/final-check`)).statusCode).toBe(404);
    expect((await as("other", "GET", `/hire/applications/${b.id}/recordings`)).json().recordings ?? []).toEqual([]);
    expect((await as("other", "GET", "/interviews")).json().interviews).toEqual([]);
    expect((await as("owner", "GET", `/interviews/${b.interviewId}`)).payload).toBe(before);
  });

  it("never reach an interview that is no job's, nor anything else of the organisation's", async () => {
    const b = await booked();
    const made = await as("reviewer", "POST", "/interviews", { title: "Campus drive", candidateName: "Bala Iyer", scheduledAt: new Date(AT).toISOString() });
    expect(made.statusCode, made.payload).toBe(201);
    const campus = { ...b, interviewId: made.json().id as string };
    clock = AT;
    for (const [method, url, body] of ways(campus)) expect((await as("manager", method, url, body)).statusCode, `${method} ${url}`).toBe(404);
    const listed = await as("manager", "GET", "/interviews");
    expect(listed.json().interviews.map((i: { id: string }) => i.id)).toEqual([b.interviewId]);
    expect(listed.payload).not.toContain("Bala");
    // Theirs is there however many later ones the organisation has: its whole list stops at five hundred.
    await asOwner(`INSERT INTO interviews (org_id, id, title, candidate_ref, candidate_name, interviewer, scheduled_at, minutes, meeting_url, problem, language, created_at, panel)
      SELECT org_id, 'x' || n, title, candidate_ref, candidate_name, interviewer, scheduled_at + interval '1 day', minutes, meeting_url, problem, language, created_at, panel FROM interviews, generate_series(1, 500) n WHERE id = $1`, [campus.interviewId]);
    expect((await as("reviewer", "GET", "/interviews")).payload).not.toContain(b.interviewId);
    expect((await as("manager", "GET", "/interviews")).json().interviews.map((i: { id: string }) => i.id)).toEqual([b.interviewId]);
    // The rest of the organisation: books no interview outside a job, and no exam, attempt, photo or AI interview opens.
    expect((await as("manager", "POST", "/interviews", { title: "x", candidateName: "y", scheduledAt: new Date(AT).toISOString() })).statusCode).toBe(403);
    for (const url of ["/exams", "/exams/any", "/exams/any/results", "/attempts/any/report", "/attempts/any/review", "/attempts/any/playback", "/attempts/any/proctoring", "/attempts/any/proctoring/photos/any"]) {
      expect((await as("manager", "GET", url)).statusCode, url).toBe(403);
    }
    expect((await as("manager", "POST", "/hire/recordings/any/watch")).statusCode).toBe(404);
    // AI interviews open for their own jobs' applicants alone (B47): one that is no job's is not there for them.
    const chat = await as("owner", "POST", "/ai-interviews", { title: "Campus chat", job: "A backend engineer who knows Go and SQL well.", candidateName: "Bala Iyer" });
    expect(chat.statusCode, chat.payload).toBe(201);
    expect((await as("reviewer", "GET", "/ai-interviews")).json().interviews).toHaveLength(1);
    expect((await as("manager", "GET", "/ai-interviews")).json().interviews).toEqual([]);
    for (const [method, what] of [["GET", ""], ["POST", "/assess"]] as const) expect((await as("manager", method, `/ai-interviews/${chat.json().id}${what}`)).statusCode).toBe(404);
    expect((await as("manager", "POST", "/ai-interviews", { title: "x", job: "A backend engineer who knows Go and SQL well.", candidateName: "y" })).statusCode).toBe(403);
  });

  it("for their own jobs are arranged, held, noted and scored by them", async () => {
    const b = await booked();
    clock = T0 + MINUTE;
    // They manage the job but are not on this panel: they may see and move it, not enter its room or score it.
    expect((await as("manager", "GET", `/interviews/${b.interviewId}`)).json()).toMatchObject({ candidateName: "Asha Rao" });
    expect((await as("manager", "POST", `/hire/interviews/${b.interviewId}/video/pass`)).json().problems).toEqual(["not_on_panel"]);
    expect((await as("manager", "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 5 }], recommendation: "yes", summary: "" })).statusCode).toBe(409);
    expect((await as("manager", "DELETE", `/hire/jobs/${b.jobId}/applications/${b.id}/interview`)).statusCode).toBeLessThan(300);

    const again = await as("manager", "POST", `/hire/jobs/${b.jobId}/applications/${b.id}/interview`, { scheduledAt: new Date(AT).toISOString(), panel: [ids["manager"]!] });
    expect(again.statusCode, again.payload).toBe(200);
    const own = { ...b, interviewId: again.json().interviewId as string };
    clock = AT;
    expect((await mine(own, "POST", "run", { ...HELLO, input: "" })).statusCode).toBe(200);
    expect((await as("manager", "GET", `/interviews/${own.interviewId}`)).json().code).toBe(HELLO.code);
    expect((await panel(own, "GET", "log", undefined, "manager")).json().entries).toHaveLength(1);
    expect((await panel(own, "PUT", "problems/2", { problem: "One more" }, "manager")).json().problems).toHaveLength(2);
    expect((await panel(own, "DELETE", "problems/2", undefined, "manager")).statusCode).toBe(200);
    expect((await panel(own, "POST", "messages", { text: "Well done" }, "manager")).statusCode).toBe(200);
    expect((await panel(own, "POST", "run", { input: "" }, "manager")).statusCode).toBe(200);
    expect((await panel(own, "PUT", "problems/2", { problem: "Now with two lists", tests: [] }, "manager")).json().problems).toHaveLength(2);
    expect((await panel(own, "DELETE", "problems/2", undefined, "manager")).json().problems).toHaveLength(1);
    expect((await as("manager", "GET", `/hire/interviews/${own.interviewId}/video`)).statusCode).toBe(200);
    expect((await as("manager", "PUT", `/interviews/${own.interviewId}`, { notes: "Clear thinking" })).json().notes).toBe("Clear thinking");
    const scored = await as("manager", "POST", `/interviews/${own.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes", summary: "Good" });
    expect(scored.json(), scored.payload).toMatchObject({ status: "done", scorecard: { recommendation: "yes" } });
    expect((await as("owner", "GET", `/hire/applications/${b.id}`)).json().results[0]).toMatchObject({ status: "done", score: 80, detail: { ratedBy: "person" } });
  });

  it("go no further than the job: a manager of another is no panel for it, and one taken off it is out at once", async () => {
    const b = await booked();
    const arrange = (who: string, panelIds: string[]) => as(who, "POST", `/hire/jobs/${b.jobId}/applications/${b.id}/interview/offer`, { slots: [new Date(AT + DAY).toISOString(), new Date(AT + 2 * DAY).toISOString()], panel: panelIds });
    expect((await arrange("owner", [ids["other"]!])).json().problems).toEqual(["panel_cannot_score"]);
    expect((await arrange("owner", [ids["manager"]!])).statusCode).toBeLessThan(300);
    expect((await as("manager", "GET", `/interviews/${b.interviewId}`)).statusCode).toBe(200);
    await asOwner(`UPDATE hire_jobs SET managers = '{}' WHERE id = $1`, [b.jobId]);
    expect((await as("manager", "GET", `/interviews/${b.interviewId}`)).statusCode).toBe(404);
    expect((await as("manager", "GET", "/interviews")).json().interviews).toEqual([]);
  });
});
