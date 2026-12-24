import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, type PlanDraft, type PlannerDashboard, type PlannerTask, type SprintDetail } from "@parikshaa/core";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { CURRICULA } from "./content/curricula.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * The planner at full size: the launch sheet `dsa-cp` as it is laid out (every chapter of its curriculum in its stage)
 * with 2,000 items, on PostgreSQL itself (PGlite, as every store and API test here; nothing in this repository's unit
 * tests reaches a server). Every step of a learner's way is held to a number of statements, whatever the plan's size, and
 * to a time ten times what it takes on a busy machine. (Reading the plan was a join that, with a new plan in no statistics
 * yet, read every lesson once a task: over a second a page. It is three reads now.)
 */

const S = "/practice/nit-practice";
const ITEMS = 2_000;
const start = Date.parse("2027-01-04T04:00:00Z");
let clock = start;
let db: PGlite;
let app: FastifyInstance;
let asha: string;
let statements = 0;

const counting = (sql: SqlExecutor): SqlExecutor => ({
  ...sql,
  query: (text, params) => {
    statements++;
    return sql.query(text, params);
  },
  transaction: (fn, settings) => sql.transaction((tx) => fn(counting(tx)), settings),
});
async function ok<T>(method: "GET" | "POST" | "PUT", token: string | null, url: string, payload?: object): Promise<T> {
  const res = await app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
  expect(res.statusCode, res.payload.slice(0, 300)).toBeLessThan(300);
  return res.json() as T;
}
/** What a call answered, how many statements it sent and how long it took. */
async function measured<T>(run: () => Promise<T>): Promise<{ readonly answer: T; readonly statements: number; readonly ms: number }> {
  const before = statements;
  const from = performance.now();
  const answer = await run();
  return { answer, statements: statements - before, ms: performance.now() - from };
}

const DRAFT: PlanDraft = {
  answers: {},
  template: null,
  codeLang: "cpp",
  deadline: "2029-12-01",
  subjects: [{ subject: "dsa", level: "zero" }, { subject: "cp", level: "full" }],
  dailyMinutes: 240,
  weekendMinutes: 360,
  offDays: [0],
  removed: [],
  onlyFits: false,
};

beforeAll(async () => {
  db = await freshDatabase();
  const wired = await wire(counting(pgliteExecutor(db)), { client: {} as unknown as Anthropic, now: () => clock });
  ({ app } = wired);
  const org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  const owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
  const screens = DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: "on" } : s));
  await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens, features: { ...DEFAULT_LEARN_CONFIG.features, planWizard: true, taskBar: true } }, version: 0 });

  // The sheet's modules as the curriculum has them: each chapter's lesson, then its share of the problems.
  const modules = CURRICULA["dsa-cp"]!.stages.flatMap((s) => s.modules.map((m) => ({ slug: m.slug, chapters: m.chapters })));
  const chapters = modules.flatMap((m) => m.chapters);
  const problems = ITEMS - chapters.length;
  const items: { module: string; position: number; lesson: string | null; problem: string | null }[] = [];
  let next = 0;
  let chapter = 0;
  for (const m of modules) {
    let position = 0;
    for (const slug of m.chapters) {
      items.push({ module: m.slug, position: position++, lesson: slug, problem: null });
      for (const until = Math.round((++chapter * problems) / chapters.length); next < until; next++) items.push({ module: m.slug, position: position++, lesson: null, problem: `p-${next}` });
    }
  }
  await db.exec(`RESET ROLE`);
  await db.query(
    `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, position, published)
     SELECT 'org-a', 'p-' || g, 'p-' || g, 'Problem ' || g,
            jsonb_build_object('id', 'p-' || g, 'kind', 'code', 'stem', repeat('Add the numbers. ', 100), 'maxScore', 10, 'rubric', '[]'::jsonb, 'language', 'cpp', 'languages', '["cpp","java"]'::jsonb,
                               'tests', jsonb_build_array(jsonb_build_object('id', 't', 'input', repeat('1 2 ', 500), 'expected', '3', 'hidden', true, 'weight', 1))),
            (ARRAY['easy', 'medium', 'hard'])[1 + g % 3], g, true
       FROM generate_series(0, $1::int - 1 + 20) g`,
    [problems],
  );
  await db.query(`INSERT INTO prep_lessons (org_id, id, slug, title, body, est_minutes) SELECT 'org-a', s, s, initcap(replace(s, '-', ' ')), repeat('Read this. ', 500), 30 FROM unnest($1::text[]) s`, [chapters]);
  await db.query(`INSERT INTO prep_tracks (org_id, id, slug, title) VALUES ('org-a', 'dsa-cp', 'dsa-cp', 'DSA and CP')`);
  await db.query(
    `INSERT INTO prep_modules (org_id, id, track_id, title, position, translations)
     SELECT 'org-a', x.slug, 'dsa-cp', initcap(replace(x.slug, '-', ' ')), x.position, jsonb_build_object('hi-Latn', jsonb_build_object('title', 'HG ' || x.slug)) FROM jsonb_to_recordset($1::jsonb) AS x(slug text, position int)`,
    [JSON.stringify(modules.map((m, position) => ({ slug: m.slug, position })))],
  );
  await db.query(
    `INSERT INTO prep_items (org_id, id, module_id, position, problem_id, lesson_id) SELECT 'org-a', x.module || '-' || x.position, x.module, x.position, x.problem, x.lesson FROM jsonb_to_recordset($1::jsonb) AS x(module text, position int, problem text, lesson text)`,
    [JSON.stringify(items)],
  );
  await db.exec(`SET ROLE parikshaa_app`);
  expect(items).toHaveLength(ITEMS);

  // Twenty problems the sheet does not have, asked at a company the learner aims at.
  const acme = await ok<{ id: string; slug: string }>("POST", owner, "/practice-admin/companies", { name: "Acme" });
  await ok("POST", owner, `/practice-admin/companies/${acme.id}/reports`, { problemIds: Array.from({ length: 20 }, (_, i) => `p-${problems + i}`), reportedOn: "2027-01-02" });
  asha = (await ok<{ token: string }>("POST", null, `${S}/signup`, { name: "Asha", email: "asha@example.com", password: "a long enough password" })).token;
  await ok("PUT", asha, `${S}/companies/${acme.slug}/target`, { on: true });
  clock += 31_000;
}, 240_000);
afterAll(async () => {
  await app.close();
  await db.close();
});

describe("a plan of the whole sheet, about 2,000 items", () => {
  it("is offered, reviewed, made, shown and laid out again in few statements and little time", async () => {
    const took: Record<string, { readonly statements: number; readonly ms: number }> = {};
    const step = async <T>(name: string, run: () => Promise<T>, most: { readonly statements: number; readonly ms: number }): Promise<T> => {
      const { answer, ...cost } = await measured(run);
      took[name] = cost;
      expect(cost.statements, `${name}: statements, ${JSON.stringify(took)}`).toBeLessThanOrEqual(most.statements);
      expect(cost.ms, `${name}: ms, ${JSON.stringify(took)}`).toBeLessThan(most.ms);
      return answer;
    };
    const { subjects } = await step("setup", () => ok<{ subjects: { id: string; levels: { id: string; tasks: number }[] }[] }>("GET", null, `${S}/planner/setup`), { statements: 25, ms: 6_000 });
    const size = (subject: string, level: string) => subjects.find((s) => s.id === subject)!.levels.find((l) => l.id === level)!.tasks;
    // A C++ plan leaves out the sheet's few chapters that are Java's alone.
    const planned = size("dsa", "zero") + size("cp", "full");
    expect(planned).toBeGreaterThan(0.98 * ITEMS);

    const { id } = await ok<{ id: string }>("PUT", asha, `${S}/planner/draft`, { step: "review", draft: DRAFT });
    const review = await step("review", () => ok<{ estimate: { tasks: number; fits: boolean; companies: string[] } }>("POST", asha, `${S}/planner/review?textLang=hi-Latn`, { draft: DRAFT, tree: true }), { statements: 30, ms: 6_000 });
    expect(review.estimate).toMatchObject({ tasks: planned + 10, fits: true });
    expect(review.estimate.companies).toHaveLength(10);

    const { plan } = await step("create", () => ok<{ plan: PlannerDashboard }>("POST", asha, `${S}/planner`, { draft: id }), { statements: 45, ms: 6_000 });
    // Every item once, and a revision a sprint.
    expect(plan.overall.total).toBe(planned + 10 + plan.overall.sprints);
    expect(plan.finishOn <= plan.deadline).toBe(true);

    const first = await step("dashboard, its words found for the first time", () => ok<{ plan: PlannerDashboard }>("GET", asha, `${S}/planner?textLang=hi-Latn`), { statements: 30, ms: 4_000 });
    expect(first.plan.today.tasks[0]!.topic).toMatch(/^HG /);
    const again = await step("dashboard", () => ok<{ plan: PlannerDashboard }>("GET", asha, `${S}/planner?textLang=hi-Latn`), { statements: 15, ms: 3_000 });
    expect(again).toEqual(first);
    await step("a sprint", () => ok<SprintDetail>("GET", asha, `${S}/planner/sprints/${plan.overall.sprints}?textLang=hi-Latn`), { statements: 15, ms: 3_000 });
    // The company's problems, spread over the last three tenths.
    const asked: PlannerTask[] = [];
    for (let n = Math.floor(plan.overall.sprints * 0.65); n <= plan.overall.sprints; n++) asked.push(...(await ok<SprintDetail>("GET", asha, `${S}/planner/sprints/${n}`)).days.flatMap((d) => d.tasks).filter((t) => t.askedBy.includes("Acme")));
    expect(asked).toHaveLength(10);
    await step("task bar", () => ok("GET", asha, `${S}/planner/task?kind=${plan.next!.link!.kind}&slug=${plan.next!.link!.slug}&textLang=hi-Latn`), { statements: 15, ms: 3_000 });

    // Ten days missed, then the whole of it laid out again.
    clock += 10 * 86_400_000;
    const moved = await step("adjust", () => ok<{ moved: number; added: number }>("POST", asha, `${S}/planner/adjust`, { preview: false }), { statements: 30, ms: 6_000 });
    expect(moved.moved).toBeGreaterThan(0);
    expect(moved.added).toBe(0);
    expect((await ok<{ plan: PlannerDashboard }>("GET", asha, `${S}/planner`)).plan).toMatchObject({ missedTotal: 0 });
    if (process.env["SHOW_TIMES"] === "1") process.stdout.write(`${JSON.stringify(took, null, 1)}\n`);
  }, 120_000);
});
