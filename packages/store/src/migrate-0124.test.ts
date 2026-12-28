import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff, PracticeStore } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/** Migration 0124 (Code Studio, part three): the switch for Node problems, held by row-level security. As `parikshaa_app`. */
const ORG = "org-a" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
let store: PracticeStore;
const slugs = async (scope: Parameters<PracticeStore["problemBriefs"]>[0]) => (await store.problemBriefs(scope)).map((p) => p.slug).sort();
const features = (config: object) =>
  sql.transaction((tx) => tx.query(`INSERT INTO learn_settings (org_id, config, updated_by) VALUES ('org-a', $1::jsonb, 't') ON CONFLICT (org_id) DO UPDATE SET config = EXCLUDED.config`, [JSON.stringify({ features: config })]), {
    "parikshaa.org_id": ORG, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "",
  });

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  store = new PracticeStore(sql);
  await migrate(sql);
  const question = (language: string) => JSON.stringify({ kind: "code", stem: "x", language, languages: [language], tests: [] });
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES
      ('org-a', 'p-node', 'web-seat-api', 'Seats', '${question("server")}', 'easy'),
      ('org-a', 'p-web', 'web-mess-menu', 'Mess menu', '${question("web")}', 'easy'),
      ('org-a', 'p-py', 'sum-two', 'Sum', '${question("python")}', 'easy');
  `);
  await db.exec("SET ROLE parikshaa_app");
}, 60_000);
afterAll(() => db.close());

describe("migration 0124: Node problems", () => {
  it("shows a learner one only while both switches are on, and changes nothing of a page's problem", async () => {
    const learner = practiceLearner(ORG, "l-1");
    expect(await slugs(learner)).toEqual(["sum-two"]);
    await features({ serverStudio: true });
    expect(await slugs(learner)).toEqual(["sum-two"]);
    await features({ webStudio: true });
    expect(await slugs(learner)).toEqual(["sum-two", "web-mess-menu"]);
    expect(await store.problemBySlug(learner, "web-seat-api")).toBeNull();
    await features({ webStudio: true, serverStudio: "yes" });
    expect(await slugs(learner)).toEqual(["sum-two", "web-mess-menu"]);
    await features({ webStudio: true, serverStudio: true });
    expect(await slugs(learner)).toEqual(["sum-two", "web-mess-menu", "web-seat-api"]);
    expect(await slugs(practiceStaff(ORG))).toHaveLength(3);
  });
});
