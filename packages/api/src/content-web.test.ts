import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, decodeWebFiles, encodeWebFiles, readWebSetup, type CodeQuestion } from "@parikshaa/core";
import type { RunRequest } from "@parikshaa/runner";
import { pgliteExecutor } from "@parikshaa/store";
import { schemaProblems } from "./content-bundle.js";
import { runGates } from "./content-gates.js";
import { project, projectIn, projectionProblems } from "./content-publish.js";
import { ruleProblems, webVersions } from "./content-rules.js";
import type { WebItem } from "./content/types.js";
import { webItem, webJudge } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A web problem (docs/content/WEB-PROBLEM.md): its rules, gates and publishing, then on a site, behind its switch. */

const item = () => webItem() as unknown as WebItem;
const errors = (over: Record<string, unknown>) => ruleProblems("web-problem", webItem(over)).errors.join("\n");

describe("a web problem's rules", () => {
  it("takes the fixture, and refuses files and checks that could not work", () => {
    expect(schemaProblems("web-problem", webItem())).toEqual([]);
    expect(errors({})).toBe("");
    const { setup, reference, wrong, checks } = item();
    expect(errors({ setup: { ...setup, files: [...setup.files, { path: "../x.js", content: "" }] } })).toMatch(/not a file name/);
    expect(errors({ setup: { ...setup, entry: "style.css" } })).toMatch(/entry/);
    expect(errors({ reference: [...reference, { path: "new.js", content: "" }] })).toMatch(/new.js is not a file of the setup/);
    expect(errors({ reference: [...reference, { path: "dishes.json", content: "[]" }] })).toMatch(/dishes.json is read-only/);
    expect(errors({ wrong: [wrong[0], { ...wrong[1], files: reference }] })).toMatch(/no-colour: the same files as the reference/);
    expect(errors({ checks: checks.map((c) => ({ ...c, hidden: true })) })).toMatch(/0 shown/);
    expect(errors({ checks: checks.map((c) => ({ ...c, hidden: false })) })).toMatch(/0 hidden/);
    expect(errors({ checks: [...checks, checks[0]] })).toMatch(/ids repeat/);
    expect(errors({ checks: [{ ...checks[0], steps: [{ do: "eval", on: { css: "x" } }] }, ...checks.slice(1)] })).toMatch(/checks heading: step 1/);
    expect(errors({ checks: [{ ...checks[0], steps: [{ expect: "source", file: "app.js", has: "x" }] }, ...checks.slice(1)] })).toMatch(/no file app.js/);
  });

  it("lays the reference over the starter and each wrong answer over the reference", () => {
    const v = webVersions(item());
    expect(v.starter["index.html"]).not.toContain("Monday");
    expect(v.reference["dishes.json"]).toBe(v.starter["dishes.json"]);
    expect(v.wrong[1]!.files["index.html"]).toBe(v.reference["index.html"]);
    expect(v.wrong[1]!.files["style.css"]).toBe("h1 { }\n");
  });
});

describe("a web problem's gates", () => {
  const gates = (over: Record<string, unknown> = {}, run: typeof webJudge | null = webJudge) => runGates("web-problem", webItem(over), run);

  it("runs the reference, the starter and every wrong answer on the web judge, and keeps the checks as tests", async () => {
    const seen: RunRequest[] = [];
    const out = await runGates("web-problem", webItem(), (r) => (seen.push(r), webJudge(r)));
    expect(out.problems).toEqual([]);
    expect(out.warnings).toEqual([]);
    expect(seen).toHaveLength(4);
    expect(out.built.tests!.map((t) => [t.id, t.hidden])).toEqual([["heading", false], ["list", false], ["colour", false], ["second-dish", true], ["main", true]]);
  });

  it("says what is wrong with the content", async () => {
    const { setup, reference, wrong, checks } = item();
    expect((await gates({ setup: { ...setup, files: setup.files.map((f) => ({ ...f, content: reference.find((r) => r.path === f.path)?.content ?? f.content })) } })).problems.map((p) => p.gate)).toContain("starter");
    expect((await gates({ reference: [reference[0]] })).problems[0]).toMatchObject({ gate: "reference", message: expect.stringMatching(/colour WA .*teal/) });
    const passes = { ...wrong[0]!, files: [{ path: "index.html", content: `${reference[0]!.content}<!-- -->` }] };
    expect((await gates({ wrong: [passes, wrong[1]] })).problems[0]!.message).toMatch(/one-dish .*passes every check/);
    expect((await gates({ checks: checks.map((c) => (c.id === "second-dish" ? { ...c, hidden: false } : c)) })).warnings).toEqual([expect.stringMatching(/no wrong answer fails a hidden check/)]);
  });

  it("does not take a judge that left checks undone for a pass, and names the setting when there is no judge", async () => {
    const lazy = async (r: RunRequest) => ({ compiled: true as const, tests: [], stoppedEarly: true, asked: r.tests.length });
    expect((await gates({}, lazy)).problems[0]!.gate).toBe("reference");
    expect((await gates({}, null)).problems[0]).toMatchObject({ gate: "runner", message: expect.stringContaining("WEB_RUNNER_URL") });
    expect((await runGates("web-problem", webItem(), null, { mode: "produce" })).built.tests).toHaveLength(5);
  });
});

describe("a web problem published", () => {
  it("is a code question in the language web; the reference is only in the editorial, the wrong answers nowhere", async () => {
    const { built } = await runGates("web-problem", webItem(), webJudge);
    const p = project("web-problem", webItem(), built);
    expect(projectionProblems(p)).toEqual([]);
    if (p.kind !== "problem") throw new Error("not a problem");
    const q = p.problem.question as CodeQuestion;
    expect([q.kind, q.language, q.languages]).toEqual(["code", "web", ["web"]]);
    expect(readWebSetup(q.starters?.["web"])).toMatchObject({ entry: "index.html", allowNew: false, files: [{ path: "index.html" }, { path: "style.css" }, { path: "dishes.json", readOnly: true }] });
    expect(JSON.stringify(q)).not.toContain("teal; }");
    expect(JSON.stringify(q)).not.toContain("forgets the colour");
    expect(p.problem.editorial).toContain("```css\nh1 { color: teal; }\n```");
    expect(p.problem.editorial).not.toContain("[[code-tabs]]");
  });

  it("has its text in Hinglish, and its files and checks once", async () => {
    const hg = { title: "Mess ka menu card", statement: "Hostel ka mess roz subah menu chhaapta hai. **Page banao**: heading `Monday`, do dish ki list, aur heading ka rang `teal`.", hints: ["Ek heading aur ek list kaafi hai.", "Har dish list ka ek item hai.", "Rang style.css me heading par lagta hai."], editorial: item().editorial };
    const { built } = await runGates("web-problem", webItem(), webJudge);
    const p = projectIn("web-problem", webItem({ translations: { "hi-Latn": hg } }), built, "hi-Latn");
    if (p?.kind !== "problem") throw new Error("not a problem");
    expect(p.problem.title).toBe(hg.title);
    expect(p.problem.question.stem).toBe(hg.statement);
  });
});

describe("a web problem on a site", () => {
  const S = "/practice/nit-practice";
  const P = `${S}/problems/web-mess-menu-card`;
  const good = webVersions(item()).reference;
  const seen: RunRequest[] = [];
  let db: PGlite;
  let app: FastifyInstance;
  let owner: string;
  let asha: string;
  let version = 0;
  const call = (method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  const turn = async (on: boolean) => {
    const res = await call("PUT", owner, "/practice-admin/learn-config", { version, config: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, webStudio: on } } });
    expect(res.statusCode, res.payload).toBe(200);
    version++;
  };
  const list = async () => ((await call("GET", asha, `${S}/problems`)).json() as { problems: { slug: string }[] }).problems.map((p) => p.slug);

  beforeAll(async () => {
    db = await freshDatabase();
    const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, runner: { run: (r) => (seen.push(r), webJudge(r)) } });
    app = wired.app;
    const org = await addOrganisation(wired.identity, "org-a", "NIT");
    await addStaff(wired.identity, org, "owner@nit.test", "owner");
    const { built } = await runGates("web-problem", webItem(), webJudge);
    const p = project("web-problem", webItem(), built);
    if (p.kind !== "problem") throw new Error("not a problem");
    await db.query(`INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, editorial) VALUES ('org-a', 'p-web', $1, $2, $3::jsonb, 'easy', '{html}', $4)`, [p.problem.slug, p.problem.title, JSON.stringify({ ...p.problem.question, id: "p-web" }), p.problem.editorial]);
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

  it("is nowhere while the switch is off", async () => {
    expect(DEFAULT_LEARN_CONFIG.features.webStudio).toBe(false);
    expect(await list()).toEqual([]);
    for (const [method, url, body] of [["GET", P], ["GET", `${P}/draft`], ["PUT", `${P}/draft`, { source: encodeWebFiles(good) }], ["GET", `${P}/submissions`], ["POST", `${P}/submit`, { answer: encodeWebFiles(good), language: "web" }], ["POST", `${P}/run`, { source: encodeWebFiles(good), language: "web" }]] as const) {
      expect((await call(method, asha, url, body)).statusCode, `${method} ${url}`).toBe(404);
    }
    expect((await call("GET", asha, `${S}/progress`)).json().available.total).toBe(0);
    expect(seen).toEqual([]);
  });

  it("opens once it is on, with the shown checks and nothing of the hidden ones", async () => {
    await turn(true);
    expect(await list()).toEqual(["web-mess-menu-card"]);
    const res = await call("GET", asha, P);
    expect(res.statusCode, res.payload).toBe(200);
    const { question, editorial } = res.json();
    expect(question.samples).toHaveLength(3);
    expect(readWebSetup(question.starters.web)?.files).toHaveLength(3);
    expect(editorial).toBeNull();
    expect(JSON.stringify(question.samples)).not.toContain("Idli");
    for (const secret of ["second-dish", "Has <main>", "teal; }", "forgets the colour"]) expect(res.payload).not.toContain(secret);
    // It is no DSA problem.
    expect((await call("GET", asha, `${S}/progress`)).json().bySubject.dsa.available.total).toBe(0);
  });

  it("judges every check on the server, with the read-only files put back", async () => {
    const submit = (files: Record<string, string>) => call("POST", asha, `${P}/submit`, { answer: encodeWebFiles(files), language: "web" });
    const wrong = await submit({ ...webVersions(item()).wrong[0]!.files, "dishes.json": "changed" });
    expect(wrong.statusCode, wrong.payload).toBe(200);
    const verdict = wrong.json();
    expect(verdict).toMatchObject({ status: "wrong_answer", passed: 4, total: 5 });
    expect(decodeWebFiles(seen.at(-1)!.source)!["dishes.json"]).toBe('["Poha", "Idli"]\n');
    expect(seen.at(-1)!.stop?.afterFailures).toBeUndefined();
    // The hidden check that failed is its verdict alone.
    expect(verdict.cases[3]).toMatchObject({ visible: false, status: "wrong_answer", input: null, stdout: null, stderr: null });
    expect((await submit(good)).json()).toMatchObject({ status: "passed", passed: 5, firstSolve: true });
    expect((await call("GET", asha, P)).json().editorial).toContain("color: teal");
    for (const bad of [encodeWebFiles({ ...good, "new.js": "" }), "print(1)", encodeWebFiles({ "../x.html": "" })]) expect((await call("POST", asha, `${P}/submit`, { answer: bad, language: "web" })).statusCode).toBe(422);
    expect((await call("POST", asha, `${P}/run`, { source: encodeWebFiles(good), language: "web" })).statusCode).toBe(422);
  });

  it("keeps the files the learner has open with their account", async () => {
    expect((await call("GET", asha, `${P}/draft`)).json()).toEqual({ source: null, updatedAt: null });
    const saved = await call("PUT", asha, `${P}/draft`, { source: encodeWebFiles(good) });
    expect(saved.statusCode, saved.payload).toBe(200);
    expect((await call("GET", asha, `${P}/draft`)).json()).toEqual({ source: encodeWebFiles(good), updatedAt: saved.json().updatedAt });
    expect((await call("PUT", asha, `${P}/draft`, { source: "not files" })).statusCode).toBe(422);
    expect((await call("GET", null, `${P}/draft`)).statusCode).toBe(401);
    const ravi = (await call("POST", null, `${S}/signup`, { name: "Ravi", email: "ravi@example.com", password: "a long enough password" })).json().token;
    expect((await call("GET", ravi, `${P}/draft`)).json().source).toBeNull();
  });

  it("goes again when the switch does", async () => {
    await turn(false);
    expect(await list()).toEqual([]);
    expect((await call("GET", asha, P)).statusCode).toBe(404);
  });
});
