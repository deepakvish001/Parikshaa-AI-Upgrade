import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { checkProblem, DEFAULT_LEARN_CONFIG, requestMarks, marksOf, type AiDrillView, type AiLabView, type AiReport, type AiWorkHome } from "@parikshaa/core";
import { pgliteExecutor, type Learner } from "@parikshaa/store";
import { runCalls } from "./ai-work-run.js";
import { DRILLS, LABS, READ, UNITS } from "./content/ai-work.js";
import type { LearnLanes } from "./learn-lanes.js";
import { jsRunner } from "./testing/js-runner.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** Work with AI (row 175) through the HTTP API, as `parikshaa_app`; its programs really run (testing/js-runner.ts). */

const W = "/practice/nit-practice/ai-work";
const CANTEEN = LABS[0]!;
let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let clock: number;
let me: string;
/** Each its own address, so the sign-up throttle sees different people. */
let people = 0;

type Method = "GET" | "POST" | "PUT";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, remoteAddress: `10.0.0.${people + 1}`, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok<T = never>(method: Method, url: string, payload?: object, token: string | null = me): Promise<T> {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url} ${res.payload}`).toBeLessThan(300);
  return (res.payload === "" || res.statusCode === 204 ? null : res.json()) as T;
}
async function no(url: string, status: number, payload?: object, token: string | null = me): Promise<string> {
  const res = await call(payload === undefined ? "GET" : "POST", token, url, payload);
  expect(res.statusCode, `${url} ${res.payload}`).toBe(status);
  return (res.json() as { error: string }).error;
}
async function screen(state: "on" | "off") {
  const { version } = await ok<{ version: number }>("GET", "/practice-admin/learn-config", undefined, owner);
  await ok("PUT", "/practice-admin/learn-config", { version, config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "ai-track" ? { ...s, state } : s)) } }, owner);
}

beforeAll(async () => {
  db = await freshDatabase();
  clock = Date.parse("2026-12-28T06:00:00Z");
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: jsRunner });
  ({ app, learnLanes: lanes } = wired);
  (lanes.base as { now: () => number }).now = () => clock;
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true }, owner);
  await screen("on");
}, 60_000);
afterAll(async () => {
  await app.close();
  await db.close();
});
beforeEach(async () => {
  clock = Date.parse("2026-12-28T06:00:00Z");
  me = (await ok<{ token: string }>("POST", "/practice/nit-practice/signup", { name: "Asha", email: `asha${++people}@example.com`, password: "a long enough password" }, null)).token;
});

describe("its content is what it says it is", () => {
  const runOwn = async (_: Learner, code: { readonly source: string }) => {
    const r = (await jsRunner.run({ source: code.source, tests: [{ id: "own", input: "", expected: "" }] } as never)) as unknown as { readonly tests: readonly object[] };
    return { compiled: true as const, results: r.tests } as never;
  };
  const run = (files: Parameters<typeof runCalls>[2], calls: readonly string[]) => runCalls({ runOwn }, {} as Learner, files, calls);

  it.each(DRILLS.map((d) => [d.id, d] as const))("%s: one line is wrong, its fix is right, and its own example does not give it away", async (_, d) => {
    const right = (args: readonly unknown[]) => JSON.stringify((d.right as (...a: unknown[]) => unknown)(...(structuredClone(args) as unknown[])));
    const fits = d.fits as (...a: unknown[]) => unknown;
    const shown = d.args.map((a) => JSON.parse(a.value) as unknown);
    const all = [shown, ...d.tests];
    const calls = all.map((args) => `return ${d.fn}(${args.map((a) => JSON.stringify(a)).join(", ")})`);
    const answers = async (source: string) => (await run([{ name: "x", source, defines: [d.fn] }], calls)).map((r) => (r.ok ? r.json : r.why));
    const want = all.map(right);
    for (const args of all) expect(fits(...args)).toBe(true);
    const ai = await answers(d.code);
    expect(ai[0]).toBe(want[0]);
    expect(ai).not.toEqual(want);
    const lines = d.code.split("\n");
    expect(lines[d.line - 1]).not.toBe(d.fix);
    expect(await answers(lines.map((l, i) => (i === d.line - 1 ? d.fix : l)).join("\n"))).toEqual(want);
  });

  it("the lab's tests: red as it is given, and each change of the helper's is as good as it is marked", async () => {
    for (const lab of LABS) {
      const calls = lab.tests.map((t) => t.code);
      const results = async (files: Record<string, string>) =>
        (await run(Object.entries(lab.runs).map(([name, defines]) => ({ name, defines, source: files[name]! })), calls)).map((r, i) => r.ok && r.json === JSON.stringify(lab.tests[i]!.want));
      const fixes = (passed: readonly boolean[], ticket: string) => lab.tests.every((t, i) => t.ticket !== ticket || passed[i]);
      const start = await results({ ...lab.files });
      for (const ticket of lab.tickets) {
        expect(fixes(start, ticket.id), ticket.id).toBe(false);
        expect(ticket.offers.at(-1)?.good, ticket.id).toBe(true);
        for (const offer of ticket.offers) expect(fixes(await results({ ...lab.files, [offer.file]: offer.source }), ticket.id), offer.say).toBe(offer.good);
        // The request it suggests has all a request needs, and every plan but one opens with a check that will do.
        expect(marksOf(requestMarks(ticket.request, Object.keys(lab.files), lab.tickets.map((t) => t.id))), ticket.request).toBe(4);
      }
      expect(lab.tickets.filter((t) => checkProblem(t.check) !== null)).toHaveLength(1);
    }
  });

  it("the lessons lead somewhere, and the reading's answers are among its options and lines", () => {
    const lessons = UNITS.flatMap((u) => u.lessons);
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
    for (const { then } of lessons) if (then.to.startsWith("ai-track/lessons/")) expect(lessons.map((l) => l.id)).toContain(then.to.slice("ai-track/lessons/".length));
    for (const q of READ.questions) {
      if (q.kind === "pick") expect(q.options[q.answer!]).toBeDefined();
      if (q.kind === "line") expect(READ.code.split("\n")[q.answer! - 1]).toContain("unpaid.put");
    }
  });
});

describe("the page", () => {
  it("is off until staff open it, open to a visitor, and a step needs an account", async () => {
    const open = await ok<AiWorkHome>("GET", W, undefined, null);
    expect(open).toMatchObject({ mine: null, drills: { done: 0, of: DRILLS.length } });
    expect(open.drills.today).toHaveLength(3);
    expect(await no(`${W}/lessons/one-thing`, 401, {}, null)).toBe("sign_in_required");
    expect(await no(`${W}/lessons/nothing`, 404, undefined, null)).toBe("not_found");
    await screen("off");
    expect(await no(W, 403, undefined, null)).toBe("off");
    expect(await no(`${W}/labs/canteen`, 403, { do: "run" })).toBe("off");
    await screen("on");
  });

  it("counts what the learner did, and gives what they have not met first", async () => {
    await ok("POST", `${W}/lessons/one-thing`);
    const before = await ok<AiWorkHome>("GET", W);
    expect(before.mine).toEqual({ alone: { problems: 0, quiz: 0, stageTests: 0 }, withAi: { labs: 0, drills: 0, lessons: 1 } });
    expect(before.units[0]!.lessons.map((l) => l.done)).toEqual([false, true, false]);
    const first = before.drills.today[0]!.id;
    await solve(first);
    const same = await ok<AiWorkHome>("GET", W);
    expect(same.drills.today.map((d) => [d.id, d.done])).toEqual(before.drills.today.map((d) => [d.id, d.id === first]));
    clock += 86_400_000;
    const next = await ok<AiWorkHome>("GET", W);
    expect(next.drills.today.map((d) => d.id)).not.toContain(first);
    expect(next.drills).toMatchObject({ done: 1 });
  });
});

const press = (id: string, payload: object) => ok<{ drill: AiDrillView; said: { kind: string } | null }>("POST", `${W}/drills/${id}`, payload);
async function solve(id: string) {
  const d = DRILLS.find((x) => x.id === id)!;
  await press(id, { do: "pick", line: d.line });
  for (const t of d.tests) if ((await press(id, { do: "prove", args: t.map((a) => JSON.stringify(a)) })).drill.step === "fix") break;
  return press(id, { do: "fix", line: d.fix });
}

describe("a drill", () => {
  it("goes from the line to the proof to the fix, and tells each only once it is earned", async () => {
    const url = `${W}/drills/first-index`;
    expect(await no(url, 409, { do: "prove", args: ["[5]", "5"] })).toBe("not_yet");
    expect(await no(url, 409, { do: "show" })).toBe("not_yet");
    expect((await press("first-index", { do: "pick", line: 1 })).drill).toMatchObject({ step: "find", fine: 1, line: null, hint: null });
    expect((await press("first-index", { do: "pick", line: 9 })).drill.hint).toContain("one element");
    expect((await press("first-index", { do: "pick", line: 3 })).drill).toMatchObject({ step: "prove", line: 3, fine: null, proof: null });
    expect((await press("first-index", { do: "prove", args: ["[1, 2, 2, 3]", "2"] })).said).toEqual({ kind: "same", output: "1" });
    expect((await press("first-index", { do: "prove", args: ["[5", "5"] })).said).toMatchObject({ kind: "input", message: expect.stringContaining("brackets") });
    expect((await press("first-index", { do: "prove", args: ["[5, 1]", "5"] })).said).toMatchObject({ kind: "input", message: expect.stringContaining("sorted") });
    expect((await press("first-index", { do: "prove", args: ["[5]", "5"] })).drill).toMatchObject({ step: "fix", proof: { input: "a = [5], target = 5", got: "-1", want: "0" }, learnt: null });
    expect((await press("first-index", { do: "fix", line: "  while (lo < hi + 0) {" })).said).toEqual({ kind: "wrong", input: "a = [5], target = 5", got: "-1", want: "0" });
    expect((await press("first-index", { do: "fix", line: "  while (true) {" })).said).toMatchObject({ kind: "error", message: expect.stringContaining("never end") });
    expect((await press("first-index", { do: "fix", line: "  while (lo <= hi {" })).said).toMatchObject({ kind: "error" });
    const { drill } = await press("first-index", { do: "fix", line: "  while (lo <= hi) {" });
    expect(drill).toMatchObject({ step: "done", done: true, learnt: { keep: expect.stringContaining("lo <= hi") } });
    expect(drill.code).toContain("lo <= hi");
    // Begun again it is new, and still counted as done.
    expect((await press("first-index", { do: "again" })).drill).toMatchObject({ step: "find", done: true, line: null, misses: 0 });
  });
});

describe("the code to read", () => {
  it("asks one question after the other and says why once it is answered", async () => {
    const answer = (payload: object) => ok<{ done: boolean; questions: { done: boolean; tried: number[]; why: string | null; answer: number | null }[] }>("POST", `${W}/reading`, payload);
    expect(await no(`${W}/reading`, 409, { do: "answer", n: 1, value: 1 })).toBe("not_yet");
    expect((await answer({ do: "answer", n: 0, value: 0 })).questions[0]).toMatchObject({ done: false, tried: [0], why: null, answer: null });
    expect((await answer({ do: "answer", n: 0, value: 1 })).questions[0]).toMatchObject({ done: true, answer: 1, why: expect.stringContaining("₹10") });
    await answer({ do: "answer", n: 1, value: 1 });
    expect(await no(`${W}/reading`, 409, { do: "write", n: 2, text: "It is the line with put" })).toBe("not_yet");
    await answer({ do: "answer", n: 2, value: 19 });
    expect((await answer({ do: "write", n: 3, text: "The book stays in due, so it is fined later" })).done).toBe(true);
    expect((await ok<AiWorkHome>("GET", W)).read.done).toBe(true);
  });
});

describe("a ticket lab", () => {
  const url = `${W}/labs/canteen`;
  const step = (payload: object) => ok<AiLabView>("POST", url, payload);
  const PLAN = { do: "plan", checks: { "T-103": "07:30 UTC shows 1:00 pm" }, not: "Old double orders", risk: "" };
  const passing = (lab: AiLabView) => lab.results.filter((t) => t.ok).length;
  const last = (lab: AiLabView) => lab.messages.at(-1)!;

  it("opens the helper with a plan, answers with its own changes, and lets the tests decide", async () => {
    expect(await ok<AiLabView>("GET", url)).toMatchObject({ state: "new", reach: "plan", questions: [], result: null });
    expect(await no(url, 409, { do: "ask", text: "Fix T-101" })).toBe("not_yet");
    expect(await step({ ...PLAN, checks: {} })).toMatchObject({ reach: "plan" });
    expect(await step(PLAN)).toMatchObject({ reach: "fix", state: "open" });
    expect(passing(await step({ do: "run" }))).toBe(4);

    expect(last(await step({ do: "ask", text: "fix it please" }))).toMatchObject({ text: expect.stringContaining("Which ticket"), change: null });
    // The first change is almost right: taken, the ticket is as red as before.
    const offered = await step({ do: "ask", text: CANTEEN.tickets[0]!.request });
    expect(last(offered)).toMatchObject({ who: "helper", change: { file: "bill.js", answer: null } });
    expect(last(await step({ do: "ask", text: "And T-102?" }))).toMatchObject({ text: expect.stringContaining("still open") });
    clock += 60_000;
    const taken = await step({ do: "decide", yes: true, why: "It rounds now" });
    expect(taken.files.find((f) => f.name === "bill.js")).toMatchObject({ changed: true });
    expect(taken.stale).toBe(true);
    expect(passing(await step({ do: "run" }))).toBe(4);
    // Asked again it does better; a no brings the next one by itself.
    await step({ do: "ask", text: "T-101 still gives 49" });
    await step({ do: "decide", yes: true, why: "One rounding at the end" });
    expect(passing(await step({ do: "run" }))).toBe(5);
    await step({ do: "ask", text: CANTEEN.tickets[1]!.request });
    const next = await step({ do: "decide", yes: false, why: "Two phones can still send it" });
    expect(last(next)).toMatchObject({ change: { file: "orders.js", answer: null } });
    expect(last(await step({ do: "decide", yes: false, why: "No key looks like a key" }))).toMatchObject({ text: expect.stringContaining("Good catch") });
    await step({ do: "decide", yes: true, why: "Only when a key was sent" });
    expect(await no(url, 409, { do: "answer", n: 0, text: "Three samosas alone round to 38" })).toBe("not_yet");
    // A word every object has is no file of the lab.
    for (const file of ["constructor", "__proto__", "nope.js"]) for (const more of [{ do: "restore" }, { do: "save", source: "x" }]) expect(await no(url, 404, { ...more, file })).toBe("not_found");
    // The last one by hand: code that does not read spoils only its own tests.
    await step({ do: "save", file: "time.js", source: "export function readyTime( {" });
    const broken = await step({ do: "run" });
    expect(passing(broken)).toBe(6);
    expect(broken.results.at(-1)!.said).toContain("time.js:");
    expect((await step({ do: "restore", file: "time.js" })).files.find((f) => f.name === "time.js")!.changed).toBe(false);
    await step({ do: "save", file: "time.js", source: CANTEEN.tickets[2]!.offers[1]!.source });
    const green = await step({ do: "run" });
    expect(passing(green)).toBe(9);
    expect(green).toMatchObject({ reach: "explain", stale: false });
    expect(green.questions[0]).toMatchObject({ good: null, mark: null });
    expect(await no(url, 409, { do: "mark", n: 0, mark: "yes" })).toBe("not_yet");

    for (const n of [0, 1, 2]) {
      expect((await step({ do: "answer", n, text: "Three samosas alone round to 38" })).questions[n]!.good).not.toBeNull();
      if (n < 2) expect(await no(url, 409, { do: "finish" })).toBe("not_yet");
      await step({ do: "mark", n, mark: n === 1 ? "partly" : "yes" });
    }
    const end = await step({ do: "finish" });
    expect(end).toMatchObject({
      reach: "result", state: "done", seconds: 60,
      result: { runs: 5, requests: 5, yes: 3, no: 2, hasty: 1, explained: { yes: 2, partly: 1, of: 3 }, habit: { lesson: "read-a-change" } },
    });
    expect(await no(url, 409, { do: "run" })).toBe("not_yet");

    const report = await ok<AiReport>("GET", `${W}/report`);
    const row = (id: string) => report.rows.find((r) => r.id === id)!;
    expect(row("named")).toMatchObject({ done: 2, of: 5 });
    expect(row("caught")).toMatchObject({ done: 2, of: 3, example: { text: "Yes: It rounds now", good: false, where: "Canteen Queue" } });
    expect(row("ran")).toMatchObject({ done: 3, of: 3 });
    expect((await ok<AiWorkHome>("GET", W)).mine!.withAi.labs).toBe(1);
    // Months later the report has none of it; begun again, the lab is new and still counted.
    clock += 60 * 86_400_000;
    me = (await ok<{ token: string }>("POST", "/practice/nit-practice/signin", { email: `asha${people}@example.com`, password: "a long enough password" }, null)).token;
    expect((await ok<AiReport>("GET", `${W}/report`)).rows.every((r) => r.of === 0 && r.example === null)).toBe(true);
    expect(await step({ do: "again" })).toMatchObject({ reach: "plan", messages: [], result: null });
    expect((await ok<AiWorkHome>("GET", W)).mine!.withAi.labs).toBe(1);
  }, 60_000);

  it("is one learner's own", async () => {
    await step(PLAN);
    const mine = me;
    me = (await ok<{ token: string }>("POST", "/practice/nit-practice/signup", { name: "Bina", email: `bina${people}@example.com`, password: "a long enough password" }, null)).token;
    expect(await ok<AiLabView>("GET", url)).toMatchObject({ plan: { not: "" } });
    me = mine;
    expect(await ok<AiLabView>("GET", url)).toMatchObject({ plan: { not: "Old double orders" } });
  });
});
