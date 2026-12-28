import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { familyOf, orgId, questionId, type CodeQuestion } from "@parikshaa/core";
import type { CodeRunner, RunRequest, RunResult } from "@parikshaa/runner";
import { pgliteExecutor, PracticeStore, PrepStore, type IdentityStore } from "@parikshaa/store";
import { filesBundle } from "./content-bundle.js";
import type { BuiltTest } from "./content-gates.js";
import { project, type ProblemProjection } from "./content-publish.js";
import type { DsaItem, WebItem } from "./content/types.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * What no learner may read of a problem, on the real API and the repository's own problems (ML and web, the ones whose
 * checkers hold the answers among them): the checker, the generator, the validator, the brute force, the wrong
 * solutions, a hidden test's input or output, and, for an ML or web problem, its patterns, which name the trick.
 *
 * Every GET a learner can call is read from the served OpenAPI document and called signed out, before solving and after
 * it, so a route added later is covered without a change here; then every answer of Run and Submit.
 */

const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
const ORG = orgId("org-a");
const L = "/practice/learn";
const TAKEN = "MARK-ACCEPTED";

type Item = DsaItem & { readonly checker?: { readonly kind: string; readonly source?: string } };

/** The item folders of the ML and web stages, by slug. */
function folders(): Map<string, string> {
  const out = new Map<string, string>();
  const walk = (dir: string): void => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const path = join(dir, e.name);
      if (existsSync(join(path, "item.json"))) {
        if (familyOf(e.name) !== "dsa") out.set(e.name, path);
      } else walk(path);
    }
  };
  for (const stage of readdirSync(LAUNCH)) if (/^[MW]\d+$/.test(stage)) walk(join(LAUNCH, stage));
  return out;
}

/** One item with its files read in, as an import reads it. */
function itemAt(dir: string): { readonly type: "dsa-problem" | "web-problem"; readonly item: Item } {
  const files = new Map<string, Uint8Array>();
  const walk = (d: string, at: string): void => {
    for (const e of readdirSync(d, { withFileTypes: true })) (e.isDirectory() ? walk(join(d, e.name), `${at}${e.name}/`) : files.set(`${at}${e.name}`, new Uint8Array(readFileSync(join(d, e.name)))));
  };
  walk(dir, "item/");
  files.set("manifest.json", new Uint8Array(readFileSync(join(LAUNCH, "NUMPY/manifest.json"))));
  const read = filesBundle(files).items[0]!;
  expect(read.problems, dir).toEqual([]);
  const item = read.item as Item & { readonly schema: string };
  return { type: item.schema.includes("web") ? "web-problem" : "dsa-problem", item };
}

/** A web problem's own parts beside a program's. */
interface WebParts {
  readonly checks?: readonly { readonly id: string; readonly hidden: boolean; readonly title: { readonly en: string; readonly hg?: string }; readonly steps: unknown }[];
  readonly wrong?: readonly { readonly files?: readonly { readonly content: string }[] }[];
  readonly reference?: unknown;
}

/** The tests a gate would have built: the plan's own, each group's (a web problem's checks), and one more hidden one with a mark in it. */
function builtTests(item: Item): BuiltTest[] {
  const plan = (item.test_plan ?? []) as unknown as readonly { readonly group: string; readonly hidden: boolean; readonly tests?: readonly { readonly input: string; readonly expected?: string; readonly explanation?: string }[] }[];
  const own = plan.flatMap((g) => (g.tests ?? []).map((t, i) => ({ id: `${g.group}-${i + 1}`, group: g.group, hidden: g.hidden, input: t.input, expected: t.expected ?? `HIDDEN-OUT-${g.group}-${i}`, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) })));
  const checks = ((item as WebParts).checks ?? []).map((c) => ({ id: c.id, group: "checks", hidden: c.hidden, input: JSON.stringify(c), expected: "" }));
  return [...own, ...checks, { id: "random-1", group: "random_small", hidden: true, input: "HIDDEN-IN-MARK 1 2 3", expected: "HIDDEN-OUT-MARK 7" }];
}

const flat = (text: string): string => text.replace(/\s+/g, " ").trim();
/** Every text in a value, keys too, one a line. */
function textsIn(value: unknown): string {
  const parts: string[] = [];
  const walk = (v: unknown): void => {
    if (typeof v === "string") parts.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v !== null && typeof v === "object") for (const [k, x] of Object.entries(v)) (parts.push(k), walk(x));
  };
  walk(value);
  return parts.join("\n");
}

/**
 * The lines only a secret has: long enough to be its own, and in nothing a learner is meant to read (the statement, the
 * starter, the reference, which the editorial shows once it is open, or the editorial's own words).
 */
function secretsOf(item: Item): Map<string, string> {
  const web = item as WebParts;
  const said = flat(textsIn([item.statement, item.editorial, item.starters, item.translations, item.hints, item.solutions?.filter((x) => x.role === "reference"), web.reference, (item as { setup?: unknown }).setup, web.checks?.filter((c) => !c.hidden)]));
  const out = new Map<string, string>();
  const add = (what: string, source: string | undefined): void => {
    for (const line of (source ?? "").split("\n").map(flat)) if (line.length >= 24 && !said.includes(line)) out.set(line, what);
  };
  add("checker", item.checker?.source);
  for (const g of (item as { generators?: readonly { src: string }[] }).generators ?? []) add("generator", g.src);
  add("validator", (item as { validator?: { src: string } }).validator?.src);
  for (const s of item.solutions ?? []) if (s.role !== "reference") add(s.role, s.src);
  for (const w of web.wrong ?? []) for (const f of w.files ?? []) add("wrong", f.content);
  for (const c of web.checks ?? []) if (c.hidden) for (const t of [c.title.en, c.title.hg]) add("hidden check", t);
  return out;
}

/** The secret an answer holds, if any: what it is, and the line. Read as text and as JSON strings read out. */
function leak(body: string, secrets: ReadonlyMap<string, string>): string | null {
  let text = body;
  try {
    text = textsIn(JSON.parse(body));
  } catch {
    // Not JSON: a page, a file.
  }
  const said = flat(text);
  for (const [line, what] of secrets) if (said.includes(line)) return `${what}: ${line}`;
  return null;
}

const found = folders();
/** The ones the owner's checkers named, where the repository has them, every other whose checker is a program, and the web ones. */
const NAMED = ["ml-guess-unseen-film-stars", "ml-beat-bar-without-leaky-column", "ml-guess-by-similar-rows", "ml-predict-yield-of-unseen-farms"].filter((s) => found.has(s));
const PICKED = [...new Set([...NAMED, ...found.keys()])].filter((slug) => {
  const raw = JSON.parse(readFileSync(join(found.get(slug)!, "item.json"), "utf8")) as { checker?: { kind?: string } };
  return raw.checker?.kind === "custom";
}).slice(0, 12);
const WEB = [...found.keys()].filter((s) => familyOf(s) === "web").slice(0, 3);

describe("every ML and web problem of the repository, as publishing writes it", () => {
  it("holds no secret, no hidden test's text and no pattern in what a learner's page is made of", () => {
    expect(found.size).toBeGreaterThan(400);
    const faults: string[] = [];
    for (const [slug, dir] of found) {
      const { type, item } = itemAt(dir);
      const projection = project(type, item, { tests: builtTests(item) });
      if (projection.kind !== "problem") throw new Error(`${slug} is not published`);
      const { problem } = projection;
      const question = problem.question as CodeQuestion;
      const shown = JSON.stringify({ ...problem, extras: { ...problem.extras, patterns: [] }, question: { ...question, tests: (question.tests ?? []).filter((t) => !t.hidden), checker: undefined } });
      const hit = leak(shown, secretsOf(item));
      if (hit !== null) faults.push(`${slug} ${hit}`);
      const patterns = new Set((item.tags.patterns ?? []).map((t) => t.toLowerCase()));
      for (const tag of problem.tags) if (patterns.has(tag.toLowerCase())) faults.push(`${slug} pattern ${tag}`);
      // Staff keep them.
      expect(problem.extras?.patterns ?? []).toEqual(item.tags.patterns ?? []);
    }
    expect(faults).toEqual([]);
  }, 120_000);
});

describe("every route a learner can call", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let token = "";
  const items = new Map<string, Item>();
  const secrets = new Map<string, string>();
  const patterns = new Map<string, string>();
  let gets: string[] = [];
  const sent: RunRequest[] = [];
  /** A learner who waits between calls: the limits are per minute. */
  const wait = () => void vi.setSystemTime(Date.now() + 15_000);
  /** A judge that says all it knows, as the real one does: the API must keep a hidden test's part to itself. */
  const runner: CodeRunner = {
    run: async (request): Promise<RunResult> => {
      sent.push(request);
      const passed = request.source.includes(TAKEN);
      return {
        compiled: true,
        tests: request.tests.map((t) => ({ id: t.id, status: passed ? "passed" : "wrong_answer", timeMs: 5, memoryKb: 900, stdout: `program saw ${t.input}`, stderr: `on ${t.input}`, checkerMessage: `wanted ${t.expected}` })),
      };
    },
  };

  const call = async (url: string, as: string | null) => app.inject({ method: "GET", url, headers: as === null ? {} : bearer(as) });
  const check = (where: string, body: string): void => {
    const hit = leak(body, secrets);
    if (hit !== null) throw new Error(`${where} gives a learner the ${hit}`);
    if (body.includes("HIDDEN-")) throw new Error(`${where} gives a learner a hidden test`);
  };
  /** The patterns an answer names, as a value of its own (a tag, a chip, a filter), not a word of a sentence. */
  const named = (body: string): string[] => {
    const out: string[] = [];
    const walk = (v: unknown): void => {
      if (typeof v === "string") {
        const slug = patterns.get(v.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
        if (slug !== undefined) out.push(`${v} (${slug})`);
      } else if (Array.isArray(v)) v.forEach(walk);
      else if (v !== null && typeof v === "object") Object.values(v).forEach(walk);
    };
    try {
      walk(JSON.parse(body));
    } catch {
      for (const p of patterns.keys()) if (body.includes(p)) out.push(p);
    }
    return out;
  };

  beforeAll(async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    db = await freshDatabase();
    const sql = pgliteExecutor(db);
    let identity: IdentityStore;
    ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, runner }));
    const org = await addOrganisation(identity, "org-a", "Parikshaa");
    await addStaff(identity, org, "owner@parikshaa.test", "owner", "Asha Rao");
    await db.exec(`SET ROLE parikshaa_app`);
    const owner = await signIn(app, "owner@parikshaa.test");
    await enrolTotp(app, owner);
    const site = await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "learn", title: "Parikshaa Learn", welcome: "", open: true } });
    expect(site.statusCode, site.payload).toBe(200);
    const store = new PracticeStore(sql);
    const topics = new Set<string>();
    const placed: { problemId: string }[] = [];
    for (const [i, slug] of [...PICKED, ...WEB].entries()) {
      const { type, item } = itemAt(found.get(slug)!);
      const projection = project(type, item, { tests: builtTests(item) });
      if (projection.kind !== "problem") throw new Error(slug);
      const p: ProblemProjection = projection.problem;
      const added = await store.addProblem(ORG, { slug, title: p.title, question: { ...p.question, id: questionId(`q-${i}`) }, difficulty: p.difficulty, tags: p.tags, editorial: p.editorial, hint: p.hint, fromBank: null, position: i, published: true, ...(p.level === undefined ? {} : { level: p.level }), ...(p.extras === undefined ? {} : { extras: p.extras }) });
      placed.push({ problemId: added.id });
      items.set(slug, item);
      for (const [line, what] of secretsOf(item)) secrets.set(line, `${slug} ${what}`);
      for (const t of item.tags.topics) topics.add(t.toLowerCase());
      for (const t of item.tags.patterns ?? []) patterns.set(t.toLowerCase(), slug);
    }
    // In a course too: its chapters, plans and next steps list them.
    await new PrepStore(sql).saveTrack(ORG, null, { slug: "ml-m6", title: "ML", description: "", position: 0, published: true, modules: [{ title: "Rows and tables", items: placed }] });
    // One problem's topic may be another's pattern: that word says nothing of the second.
    for (const t of topics) patterns.delete(t);
    const up = await app.inject({ method: "POST", url: `${L}/signup`, payload: { name: "Asha", email: "asha@example.com", password: "a long enough password" } });
    expect(up.statusCode, up.payload).toBe(201);
    token = up.json().token as string;
    const doc = (await app.inject({ method: "GET", url: "/openapi.json" })).json() as { paths: Record<string, Record<string, unknown>> };
    gets = Object.keys(doc.paths).filter((p) => p.startsWith("/practice/{site}") && doc.paths[p]!["get"] !== undefined);
  }, 120_000);
  afterAll(async () => {
    vi.useRealTimers();
    await app.close();
    await db.close();
  });

  /** Every GET, for every problem where the route names one, with each word a search or a filter could ask by. */
  async function crawl(as: string | null, when: string): Promise<number> {
    let answered = 0;
    for (const path of gets) {
      const slugs = /\{(?:problem|slug|ref)\}/.test(path) ? [...items.keys()] : [""];
      for (const slug of slugs) {
        const url = path.replace("{site}", "learn").replace(/\{(?:problem|slug|ref)\}/, slug).replace("{visual}", "scene").replace("{track}", "ml-m6").replace("{kind}", "problem").replace(/\{[^}]+\}/g, "x");
        const queries = path.endsWith("/search") ? [...patterns.keys()].map((p) => `?q=${encodeURIComponent(p)}`) : path.endsWith("/problems") ? ["", "?family=ml", "?family=web", "?textLang=hi-Latn"] : path.endsWith("/task") ? [`?kind=problem&slug=${[...items.keys()][0]}`] : path.endsWith("{problem}") ? ["", "?textLang=hi-Latn&embeds=1"] : [""];
        for (const q of queries) {
          wait();
          const res = await call(url + q, as);
          expect(res.statusCode, `${when}: GET ${url}${q}`).not.toBe(429);
          expect(res.statusCode, `${when}: GET ${url}${q}`).toBeLessThan(500);
          if (res.statusCode === 200) answered++;
          check(`${when}: GET ${path}`, res.payload);
          // A search's answer repeats the words asked: what it found must be nothing.
          const body = path.endsWith("/search") && res.statusCode === 200 ? JSON.stringify({ ...(res.json() as object), q: "" }) : res.payload;
          // The settings hold the site's own list of pattern words, the same with no problem at all.
          if (!path.endsWith("/learn-config")) expect(named(body), `${when}: GET ${url}${q}`).toEqual([]);
          if (path.endsWith("/search") && res.statusCode === 200) for (const s of items.keys()) expect(body, `${when}: a search by a pattern finds ${s}${q}`).not.toContain(`"${s}"`);
        }
      }
    }
    return answered;
  }

  it("the repository's problems whose checkers are programs are here, and the document lists the routes", () => {
    expect(PICKED.length).toBeGreaterThan(5);
    expect(PICKED).toEqual(expect.arrayContaining(NAMED));
    expect(WEB.length).toBeGreaterThan(0);
    expect(secrets.size).toBeGreaterThan(200);
    expect(patterns.size).toBeGreaterThan(10);
    expect(gets.length).toBeGreaterThan(60);
  });

  it("signed out, and signed in before solving: no secret, no hidden test, no pattern", async () => {
    expect(await crawl(null, "signed out")).toBeGreaterThan(20);
    expect(await crawl(token, "before solving")).toBeGreaterThan(40);
  }, 240_000);

  it("Run and Submit say nothing of a hidden test, in the answer or in the history, passed or not", async () => {
    for (const slug of PICKED) {
      const post = (what: string, payload: object) => (wait(), app.inject({ method: "POST", url: `${L}/problems/${slug}/${what}`, headers: bearer(token), payload }));
      const run = await post("run", { source: "print(1)", language: "python" });
      expect(run.statusCode, run.payload).toBe(200);
      check(`run ${slug}`, run.payload);
      // The learner's own input is never judged by the checker, which would say what it knows of it.
      const own = await post("run", { source: "print(1)", language: "python", input: "1 2 3" });
      expect(own.statusCode, own.payload).toBe(200);
      expect(sent.at(-1)!.checker?.kind).not.toBe("custom");
      expect(own.payload).not.toContain("wanted");
      for (const code of ["print(1)", `# ${TAKEN}\nprint(2)`]) {
        const res = await post("submit", { answer: code, language: "python" });
        expect(res.statusCode, res.payload).toBe(200);
        check(`submit ${slug}`, res.payload);
        const hidden = (res.json() as { cases: { visible: boolean; input: unknown; expectedOutput: unknown; stdout: unknown; stderr: unknown; result: unknown }[] }).cases.filter((c) => !c.visible);
        expect(hidden.length).toBeGreaterThan(0);
        for (const c of hidden) expect([c.input, c.expectedOutput, c.stdout, c.stderr, c.result]).toEqual([null, null, null, null, null]);
        expect(JSON.stringify(hidden)).not.toMatch(/wanted|saw/);
      }
    }
  }, 120_000);

  it("after solving, with every editorial open: still none", async () => {
    const view = (await call(`${L}/problems/${PICKED[0]!}`, token)).json() as { status: string; editorial: string | null };
    expect(view.status).toBe("solved");
    expect(view.editorial).not.toBeNull();
    await crawl(token, "after solving");
  }, 240_000);
});
