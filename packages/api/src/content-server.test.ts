import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, encodeWebFiles, readWebSetup, type CodeQuestion } from "@parikshaa/core";
import type { RunRequest } from "@parikshaa/runner";
import { pgliteExecutor } from "@parikshaa/store";
import { schemaProblems } from "./content-bundle.js";
import { runGates } from "./content-gates.js";
import { project, projectionProblems } from "./content-publish.js";
import { ruleProblems, webVersions } from "./content-rules.js";
import type { WebItem } from "./content/types.js";
import { serverItem, serverJudge } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A web problem answered with a Node program (docs/learn/WEB-STUDIO.md, part three): its rules, gates and publishing, then on a site, behind its own switch. */
const item = () => serverItem() as unknown as WebItem;
const errors = (over: Record<string, unknown>) => ruleProblems("web-problem", serverItem(over)).errors.join("\n");

describe("a Node problem as content", () => {
  it("takes the fixture, and refuses a page's checks, another entry and TypeScript", () => {
    expect(schemaProblems("web-problem", JSON.parse(JSON.stringify(serverItem())))).toEqual([]);
    expect(errors({})).toBe("");
    const { setup, checks } = item();
    expect(errors({ setup: { ...setup, entry: "index.html" } })).toMatch(/entry: server.js/);
    expect(errors({ setup: { ...setup, files: [...setup.files, { path: "a.ts", content: "" }] } })).toMatch(/scripts are .js/);
    expect(errors({ checks: [{ ...checks[0], steps: [{ do: "click", on: { css: "x" } }] }, ...checks.slice(1)] })).toMatch(/checks list: step 1/);
    expect(errors({ checks: [{ ...checks[0], width: 400 }, ...checks.slice(1)] })).toMatch(/width: not a field/);
    // And a page's problem takes no requests.
    expect(errors({ setup: { ...setup, runtime: undefined } })).toMatch(/entry: index.html[\s\S]*step 1/);
  });
  it("is judged in the language server, and published as one", async () => {
    const seen: RunRequest[] = [];
    const out = await runGates("web-problem", serverItem(), (r) => (seen.push(r), serverJudge(r)));
    expect([out.problems, out.warnings]).toEqual([[], []]);
    expect(new Set(seen.map((r) => r.language))).toEqual(new Set(["server"]));
    const p = project("web-problem", serverItem(), out.built);
    expect(projectionProblems(p)).toEqual([]);
    if (p.kind !== "problem") throw new Error("not a problem");
    const q = p.problem.question as CodeQuestion;
    expect([q.language, q.languages]).toEqual(["server", ["server"]]);
    expect(readWebSetup(q.starters?.["server"])).toMatchObject({ runtime: "node", entry: "server.js" });
    expect(JSON.stringify(q)).not.toContain("no such seat");
  });
});

describe("a Node problem on a site", () => {
  const S = "/practice/nit-practice";
  const P = `${S}/problems/web-seat-api`;
  const files = webVersions(item());
  const seen: RunRequest[] = [];
  let db: PGlite;
  let app: FastifyInstance;
  let owner: string;
  let asha: string;
  let version = 0;
  const call = (method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  const turn = async (features: Partial<typeof DEFAULT_LEARN_CONFIG.features>) => {
    const res = await call("PUT", owner, "/practice-admin/learn-config", { version, config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, ...features } } });
    expect(res.statusCode, res.payload).toBe(200);
    version++;
  };

  beforeAll(async () => {
    db = await freshDatabase();
    const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: (r) => (seen.push(r), serverJudge(r)), ahead: async () => 3 } });
    app = wired.app;
    const org = await addOrganisation(wired.identity, "org-a", "NIT");
    await addStaff(wired.identity, org, "owner@nit.test", "owner");
    const { built } = await runGates("web-problem", serverItem(), serverJudge);
    const p = project("web-problem", serverItem(), built);
    if (p.kind !== "problem") throw new Error("not a problem");
    await db.query(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, editorial) VALUES ('org-a', 'p-node', $1, $2, $3::jsonb, 'easy', '{node}', $4)`, [p.problem.slug, p.problem.title, JSON.stringify(p.problem.question), p.problem.editorial]);
    await db.exec(`SET ROLE parikshaa_app`);
    owner = await signIn(app, "owner@nit.test");
    await enrolTotp(app, owner);
    await call("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
    asha = (await call("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: "a long enough password" })).json().token;
  }, 60_000);
  afterAll(async () => {
    await app.close();
    await db.close();
  });
  const run = (of: Record<string, string>, more: object = {}) => call("POST", asha, `${P}/run`, { source: encodeWebFiles(of), language: "server", ...more });
  const submit = (of: Record<string, string>) => call("POST", asha, `${P}/submit`, { answer: encodeWebFiles(of), language: "server" });

  it("is nowhere until its own switch is on beside Web Problems'", async () => {
    expect(DEFAULT_LEARN_CONFIG.features.serverStudio).toBe(false);
    for (const features of [{}, { webStudio: true }, { serverStudio: true }]) {
      await turn({ webStudio: false, serverStudio: false, ...features });
      expect([(await call("GET", asha, P)).statusCode, (await run(files.reference)).statusCode, (await submit(files.reference)).statusCode], JSON.stringify(features)).toEqual([404, 404, 404]);
    }
    expect(seen).toEqual([]);
    await turn({ webStudio: true, serverStudio: true });
    const res = await call("GET", asha, P);
    expect(res.statusCode, res.payload).toBe(200);
    for (const secret of ["missing-seat", "$[1].n", "no such seat"]) expect(res.payload).not.toContain(secret);
  });

  it("runs the shown checks where Submit does, and shows each one's requests", async () => {
    const res = await run({ ...files.wrong[1]!.files, "seats.json": "changed" });
    expect(res.statusCode, res.payload).toBe(200);
    const { compiled, results } = res.json();
    expect([compiled, results.map((r: { status: string }) => r.status)]).toEqual([true, ["passed", "wrong_answer", "passed"]]);
    expect(JSON.parse(results[1].stdout)).toMatchObject({ step: 1, message: { en: "GET /seats, the JSON: expected 2 elements, got 1." }, exchanges: [{ request: { path: "/seats" }, answer: { status: 200 } }] });
    // The problem's own read-only file is put back, and no hidden check was sent.
    expect(seen.at(-1)!.source).toContain("[1, 2]");
    expect(JSON.stringify(seen.at(-1)!.tests)).not.toContain("/seats/9");
  });

  it("sends one request of the learner's own, as a request and nothing else", async () => {
    const own = (await run(files.reference, { input: JSON.stringify({ method: "GET", path: "/seats/1", steps: [{ do: "run" }] }) })).json();
    expect(own.results).toHaveLength(1);
    expect([own.results[0].status, own.results[0].expectedOutput]).toEqual(["ran", null]);
    expect(JSON.parse(own.results[0].stdout).exchanges[0].answer).toMatchObject({ status: 200, body: '{"n":1}' });
    for (const input of ["{}", "GET /", JSON.stringify({ method: "GET", path: "http://1.1.1.1/" }), JSON.stringify({ method: "GET", path: "/", headers: { "a b": "x" } })]) expect((await run(files.reference, { input })).statusCode, input).toBeOneOf([422, 429]);
  });

  it("says how many programs are before one sent now, to a learner alone", async () => {
    expect((await call("GET", asha, `${S}/judge-queue`)).json()).toEqual({ ahead: 3 });
    expect((await call("GET", null, `${S}/judge-queue`)).statusCode).toBe(401);
  });

  it("judges every check on Submit, a hidden one by its verdict alone", async () => {
    const verdict = (await submit(files.wrong[0]!.files)).json();
    expect(verdict).toMatchObject({ status: "wrong_answer", passed: 4, total: 5 });
    expect(verdict.cases[3]).toMatchObject({ visible: false, status: "wrong_answer", input: null, stdout: null, stderr: null });
    expect(JSON.stringify(verdict)).not.toContain("/seats/9");
    expect((await submit(files.reference)).json()).toMatchObject({ status: "passed", passed: 5 });
  });

  it("holds a learner's Runs to a rate of their own", async () => {
    asha = (await call("POST", null, `${S}/signup`, { name: "Imran", email: "imran@example.com", password: "a long enough password" })).json().token;
    const codes = [];
    for (let i = 0; i < 7; i++) codes.push((await run(files.reference)).statusCode);
    expect(codes).toContain(429);
    expect(codes.filter((c) => c === 200).length).toBeLessThanOrEqual(5);
  });
});
