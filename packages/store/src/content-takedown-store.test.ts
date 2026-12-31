import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { ContentTakedownStore, seesTakenDown, type TakedownKind } from "./content-takedown-store.js";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff, PracticeStore } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0168: what row-level security keeps from every read while something is down, in any scope. As `parikshaa_app`. */
const ORG = "org-a" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
let store: ContentTakedownStore;
const as = (actor: string, learner = ""): TransactionSettings => ({ "parikshaa.org_id": ORG, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const count = async (table: string, s: TransactionSettings, on: SqlExecutor = sql) => (await on.transaction((tx) => tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM ${table}`), s))[0]!.n;
const request = (kind: TakedownKind, slug: string) => ({ kind, slug, reason: "copyright" as const, note: "", reference: "", by: "t" });
const TABLES = [["problem", "practice_problems", "sum-two"], ["lesson", "prep_lessons", "loops"], ["project", "learn_projects", "prj-till"], ["lab", "learn_labs", "lab-canteen"]] as const;

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  store = new ContentTakedownStore(sql);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, published) VALUES ('org-a', 'p-1', 'sum-two', 'Sum', '{"kind":"code","stem":"x","language":"python","languages":["python"],"tests":[]}', 'easy', true);
    INSERT INTO prep_lessons (org_id, id, slug, title, body, est_minutes, published) VALUES ('org-a', 'le-1', 'loops', 'Loops', 'x', 5, true);
    INSERT INTO learn_projects (org_id, id, version, position, title, summary, kind, difficulty, minutes, languages, published) VALUES ('org-a', 'prj-till', 1, 1, 'Till', 'x', 'build', 'easy', 60, '{python}', true);
    INSERT INTO learn_labs (org_id, id, version, position, title, summary, subject, level, minutes, activities, published) VALUES ('org-a', 'lab-canteen', 1, 1, 'Canteen', 'x', 'pandas', 'L1', 60, '{a}', true);
  `);
  await db.exec("SET ROLE parikshaa_app");
}, 60_000);
afterAll(() => db.close());

describe("migration 0168: takedowns", () => {
  it.each(TABLES)("keeps a %s that is down from staff's reads too, but not from what publishes it", async (kind, table, slug) => {
    for (const scope of [as("learner", "l-1"), as("staff")]) expect(await count(table, scope)).toBe(1);
    const down = await store.takeDown(ORG, request(kind, slug));
    if (typeof down === "string") throw new Error(down);
    for (const scope of [as("learner", "l-1"), as("staff")]) expect(await count(table, scope)).toBe(0);
    expect(await count(table, as("staff"), seesTakenDown(sql))).toBe(1);
    // Seeing it is not being shown it: a learner's scope still reads only what is published, whoever asks.
    expect(await store.takeDown(ORG, request(kind, slug))).toBe("down");
    await store.putBack(ORG, down.takedown.id, "t", "");
    for (const scope of [as("learner", "l-1"), as("staff")]) expect(await count(table, scope)).toBe(1);
  });

  it("moves the stamp the kept lists live by, both ways", async () => {
    const practice = new PracticeStore(sql);
    const stamp = () => practice.problemListStamp(practiceLearner(ORG, null));
    const before = await stamp();
    const down = await store.takeDown(ORG, request("problem", "sum-two"));
    if (typeof down === "string") throw new Error(down);
    const middle = await stamp();
    expect(middle).not.toBe(before);
    await store.putBack(ORG, down.takedown.id, "t", "");
    expect(await stamp()).not.toBe(middle);
    expect(await practice.problemBySlug(practiceStaff(ORG), "sum-two")).not.toBeNull();
  });

  it("is staff's alone", async () => {
    await store.takeDown(ORG, request("lab", "lab-canteen"));
    expect(await count("content_takedowns", as("staff"))).toBeGreaterThan(0);
    expect(await count("content_takedowns", as("learner", "l-1"))).toBe(0);
  });
});
