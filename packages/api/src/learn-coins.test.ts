import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/**
 * Tracker row 147, lane C, over the HTTP API as `parikshaa_app` (row-level security live): a question whose answer the
 * learner was told pays nothing when they send it, wherever they were told; and an order bought with coins may be taken
 * back before it is sent, the coins and the stock returned once.
 */
const S = "/practice/nit-practice";
const A = "/practice-admin";
const PASSWORD = "a long enough password";

let db: PGlite;
let app: FastifyInstance;
let owner: string;
let org: OrgId;

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object) => app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(method: Method, token: string | null, url: string, payload?: object) {
  const res = await call(method, token, url, payload);
  expect(res.statusCode, `${method} ${url}: ${res.payload}`).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
async function admin(sql: string, params: unknown[] = []) {
  await db.exec("RESET ROLE");
  const { rows } = await db.query<Record<string, unknown>>(sql, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
}
let people = 0;
async function learner(name = "Asha") {
  const { token } = await ok("POST", null, `${S}/signup`, { name, email: `learner${++people}@example.com`, password: PASSWORD });
  return { token: token as string, id: (await ok("GET", token, `${S}/me`)).id as string };
}
/** A question of the site with the right answer "1". */
async function question(title: string) {
  const bank = await ok("POST", owner, "/bank", { question: { kind: "mcq", stem: title, maxScore: 1, rubric: [], options: ["a stack", "a queue"], correctIndex: 1 }, difficulty: "easy" });
  return (await ok("POST", owner, `${A}/problems`, { bankQuestionId: bank.id, title, editorial: "First in, first out." })) as { id: string; slug: string };
}
const send = (who: { token: string }, slug: string, answer: string) => ok("POST", who.token, `${S}/problems/${slug}/submit`, { answer });
const paid = async (who: { token: string }) => (await ok("GET", who.token, `${S}/coins`)).history as { rule: string; amount: number }[];

beforeEach(async () => {
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic });
  app = wired.app;
  org = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner", "Ravi");
  await db.exec("SET ROLE parikshaa_app");
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  await ok("PUT", owner, `${A}/site`, { slug: "nit-practice", title: "NIT", welcome: "", open: true });
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("a question's coins", () => {
  it("are for an answer nobody told: a lesson's quiz handed in empty shows it, so it is right and pays nothing", async () => {
    const [asked, other] = [await question("BFS uses"), await question("A printer's jobs wait in")];
    const lesson = await ok("POST", owner, `${A}/lessons`, { title: "Queues", body: "First in, first out.", estMinutes: 5, published: true });
    await ok("PUT", owner, `${A}/lessons/${lesson.id}/quiz`, { problemIds: [asked.id] });
    const [asha, ravi] = [await learner(), await learner("Ravi")];
    const quiz = await ok("POST", asha.token, `${S}/lessons/${lesson.slug}/quiz`, { answers: {} });
    expect(quiz.results).toMatchObject([{ slug: asked.slug, right: false, answer: "a queue" }]);
    // The day's problem as well: its bonus is for solving it, not for copying it.
    await ok("PUT", owner, `${A}/potd/${new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())}`, { problemId: asked.id });
    expect(await send(asha, asked.slug, "1")).toMatchObject({ status: "passed", firstSolve: true, reward: { coins: 0, reasons: [] } });
    expect((await ok("GET", asha.token, `${S}/problems/${asked.slug}`)).status).toBe("solved");
    // Another question, and another learner, are as they were.
    expect((await send(asha, other.slug, "1")).reward).toEqual({ coins: 2, reasons: ["mcq"] });
    expect((await send(ravi, asked.slug, "1")).reward.reasons).toContain("mcq");
    expect((await paid(asha)).filter((h) => h.rule === "mcq" || h.rule === "potd")).toEqual([expect.objectContaining({ rule: "mcq", amount: 2 })]);
  });

  it("are not paid for a question of a set handed in, and are while the set is only open", async () => {
    const [first, second] = [await question("BFS uses"), await question("DFS does not use")];
    await admin(`INSERT INTO learn_sets (org_id, id, kind, after_lesson, title, minutes, published, updated_by) VALUES ($1, 'set-1', 'module_quiz', 'queues', 'Quiz', 10, true, 'Ravi')`, [org]);
    await admin(`INSERT INTO learn_set_items (org_id, set_id, position, problem_id) VALUES ($1, 'set-1', 0, $2), ($1, 'set-1', 1, $3)`, [org, first.id, second.id]);
    const { config, version } = await ok("GET", owner, `${A}/learn-config`);
    await ok("PUT", owner, `${A}/learn-config`, { version, config: { ...config, screens: config.screens.map((s: { id: string }) => (s.id === "account" ? { ...s, state: "on" } : s)), features: { ...config.features, moduleQuizzes: true } } });
    await ok("POST", owner, `${A}/lessons`, { title: "Queues", slug: "queues", body: "First in, first out.", estMinutes: 5, published: true });
    const asha = await learner();
    const paper = await ok("POST", asha.token, `${S}/sets/set-1/attempts`);
    expect((await send(asha, first.slug, "1")).reward).toEqual({ coins: 2, reasons: ["mcq"] });
    const done = await ok("POST", asha.token, `${S}/set-attempts/${paper.id}/submit`, { answers: {} });
    expect(done.result.items.map((i: { key: string }) => i.key)).toEqual(["1", "1"]);
    expect(await send(asha, second.slug, "1")).toMatchObject({ status: "passed", reward: { coins: 0, reasons: [] } });
    // What was shown is the learner's own data: in their download, and gone with the account.
    expect((await ok("GET", asha.token, `${S}/account/export`)).more.answersShown.map((a: { problem: string }) => a.problem).sort()).toEqual([first.slug, second.slug].sort());
    await ok("DELETE", asha.token, `${S}/me`, { password: PASSWORD });
    expect(await admin(`SELECT count(*)::int AS n FROM learn_answers_shown`)).toEqual([{ n: 0 }]);
  });

  it("are not paid once a contest the learner sat has published its answers", async () => {
    const [asked, asha, ravi] = [await question("BFS uses"), await learner(), await learner("Ravi")];
    // The exam under a contest is another suite's: only the rows that say who sat what matter here.
    await admin("SET session_replication_role = replica");
    await admin(`INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by) VALUES ($1, 'cup', 'x-1', 'cup', 'Cup', 'reviewing', now() - interval '26 hours', now() - interval '1 day', 'standard', 'o')`, [org]);
    await admin(`INSERT INTO learn_contest_mcq_sources (org_id, contest_id, question_id, problem_id) VALUES ($1, 'cup', 'q-1', $2)`, [org, asked.id]);
    await admin(`INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id) VALUES ($1, 'r-1', 'cup', $2, 'Asha', true, repeat('0', 64), 'open', 'i-1', 'a-1')`, [org, asha.id]);
    await admin("SET session_replication_role = DEFAULT");
    const store = async (state: string) => admin(`UPDATE exam_contests SET state = $1, results_published_at = CASE WHEN $1 = 'published' THEN now() END WHERE id = 'cup'`, [state]);
    await store("published");
    expect(await send(asha, asked.slug, "1")).toMatchObject({ status: "passed", reward: { coins: 0 } });
    expect((await send(ravi, asked.slug, "1")).reward.coins).toBe(2);
    await store("reviewing");
    const later = await learner("Meena");
    expect((await send(later, asked.slug, "1")).reward.coins).toBe(2);
  });
});

describe("a past practice contest's released editorial", () => {
  it("tells a question's answer: read first, the question pays nothing", async () => {
    const [asha, ravi] = [await learner(), await learner("Ravi")];
    const asked = await question("BFS uses");
    await admin(`UPDATE practice_problems SET editorial = 'A queue: the first found is the first left.' WHERE id = $1`, [asked.id]);
    await admin(`INSERT INTO contests (org_id, id, slug, title, description, starts_at, ends_at, problem_ids) VALUES ($1, 'old', 'old-one', 'Old One', '', now() - interval '3 hours', now() - interval '2 hours', ARRAY[$2])`, [org, asked.id]);
    const { config, version } = await ok("GET", owner, `${A}/learn-config`);
    await ok("PUT", owner, `${A}/learn-config`, { version, config: { ...config, features: { ...config.features, contestVirtual: true } } });
    await ok("POST", owner, `${A}/contest-learn/practice/old/release`);
    expect((await ok("GET", asha.token, `${S}/contest-after/practice/old-one/editorials/A`)).editorial).toContain("A queue");
    expect(await send(asha, asked.slug, "1")).toMatchObject({ status: "passed", reward: { coins: 0, reasons: [] } });
    expect((await send(ravi, asked.slug, "1")).reward).toEqual({ coins: 2, reasons: ["mcq"] });
  });
});

describe("an order bought with coins", () => {
  async function shop() {
    const item = await ok("POST", owner, `${A}/store/items`, { title: "Arena T-shirt", kind: "physical", priceCoins: 300, stock: 1, perLearner: 2 });
    const asha = await learner();
    await admin(`UPDATE learners SET created_at = now() - interval '30 days'`);
    await admin(`INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key) VALUES ($1, 'c-1', $2, 'grant', 1000, 'grant:1')`, [org, asha.id]);
    const buy = (key?: string) => call("POST", asha.token, `${S}/store/${item.id}/redeem`, { address: "Asha Verma\n12 MG Road\nPune, Maharashtra 411001", ...(key === undefined ? {} : { key }) });
    const view = () => ok("GET", asha.token, `${S}/store`);
    return { item: item as { id: string }, asha, buy, view };
  }

  it("is one order for one tap, however often it is sent", async () => {
    const { buy, view } = await shop();
    const [one, two] = await Promise.all([buy("tap-00001"), buy("tap-00001")]);
    expect([one!.statusCode, two!.statusCode]).toEqual([201, 201]);
    expect(two!.json()).toEqual(one!.json());
    expect(await view()).toMatchObject({ balance: 700, orders: [{ title: "Arena T-shirt", status: "placed", courier: null, tracking: null }], items: [{ left: 0, bought: 1 }] });
    expect((await buy("a tap")).statusCode).toBe(400);
  });

  it("costs what the page showed, or nothing is spent", async () => {
    const { item, asha, view } = await shop();
    const redeem = (body: object) => call("POST", asha.token, `${S}/store/${item.id}/redeem`, { address: "Asha Verma\n12 MG Road\nPune, Maharashtra 411001", ...body });
    await admin(`UPDATE prep_store_items SET price_coins = 900`);
    const refused = await redeem({ key: "tap-00001", price: 300 });
    expect([refused.statusCode, refused.json().error]).toEqual([409, "price_changed"]);
    expect(await view()).toMatchObject({ balance: 1000, orders: [], items: [{ left: 1, priceCoins: 900 }] });
    // Read again and bought at the new price, by the same tap; sent again after another change, it is the order already made.
    const bought = await redeem({ key: "tap-00001", price: 900 });
    expect(bought.statusCode).toBe(201);
    await admin(`UPDATE prep_store_items SET price_coins = 100`);
    expect((await redeem({ key: "tap-00001", price: 900 })).json()).toEqual(bought.json());
    expect(await view()).toMatchObject({ balance: 100, orders: [{ priceCoins: 900 }] });
  });

  it("goes back before it is sent, once, with its coins and the stock; not after, and not another's", async () => {
    const { asha, buy, view } = await shop();
    const { order } = (await buy()).json();
    const other = await learner("Ravi");
    expect((await call("DELETE", other.token, `${S}/rewards/claims/${order.id}`)).statusCode).toBe(404);
    await ok("DELETE", asha.token, `${S}/rewards/claims/${order.id}`);
    expect((await call("DELETE", asha.token, `${S}/rewards/claims/${order.id}`)).statusCode).toBe(409);
    expect((await call("POST", owner, `${A}/orders/${order.id}/refuse`, { reason: "None of them is left" })).statusCode).toBe(409);
    expect(await view()).toMatchObject({ balance: 1000, orders: [{ status: "cancelled", note: "" }], items: [{ left: 1, bought: 0 }] });
    expect(await admin(`SELECT address FROM prep_store_orders`)).toEqual([{ address: "" }]);
    // Bought again and sent: it stays bought, and says how it comes.
    const again = (await buy()).json().order;
    await ok("POST", owner, `${A}/orders/${again.id}/sent`, { courier: "India Post", tracking: "EE123" });
    expect((await call("DELETE", asha.token, `${S}/rewards/claims/${again.id}`)).statusCode).toBe(409);
    const after = await view();
    expect(after).toMatchObject({ balance: 700, items: [{ left: 0, bought: 1 }] });
    expect(after.orders[0]).toMatchObject({ status: "fulfilled", courier: "India Post", tracking: "EE123" });
  });
});
