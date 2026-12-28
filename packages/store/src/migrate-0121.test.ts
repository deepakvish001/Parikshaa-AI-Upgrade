import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { migrate } from "./migrate.js";
import { practiceLearner, practiceStaff, PracticeStore } from "./practice-store.js";
import { pgliteExecutor, type SqlExecutor, type TransactionSettings } from "./sql.js";

/** Migration 0121 (Code Studio): the switch for web problems, held by row-level security, and code drafts. As `parikshaa_app`. */
const ORG = "org-a" as OrgId;
let db: PGlite;
let sql: SqlExecutor;
let store: PracticeStore;
const as = (actor: string, learner = "", org: string = ORG): TransactionSettings => ({ "parikshaa.org_id": org, "parikshaa.actor": actor, "parikshaa.attempt_id": "", "parikshaa.learner_id": learner });
const run = <T extends object>(q: string, s: TransactionSettings, params: unknown[] = []) => sql.transaction((tx) => tx.query<T>(q, params), s);
const one = practiceLearner(ORG, "l-1");
const slugs = async (scope: Parameters<PracticeStore["problemBriefs"]>[0]) => (await store.problemBriefs(scope)).map((p) => p.slug);
const setting = (config: object) => run(`INSERT INTO learn_settings (org_id, config, updated_by) VALUES ('org-a', $1::jsonb, 't') ON CONFLICT (org_id) DO UPDATE SET config = EXCLUDED.config`, as("staff"), [JSON.stringify(config)]);

beforeAll(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  store = new PracticeStore(sql);
  await migrate(sql);
  const question = (language: string) => JSON.stringify({ kind: "code", stem: "x", language, languages: [language], tests: [] });
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO learners (org_id, id, email, name, password_hash) VALUES ('org-a', 'l-1', 'one@example.com', 'One', 'x'), ('org-a', 'l-2', 'two@example.com', 'Two', 'x');
    INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty) VALUES
      ('org-a', 'p-web', 'mess-menu', 'Mess menu', '${question("web")}', 'easy'),
      ('org-a', 'p-py', 'sum-two', 'Sum', '${question("python")}', 'easy');
  `);
  await db.exec("SET ROLE parikshaa_app");
}, 60_000);
afterAll(() => db.close());

describe("migration 0121: Code Studio", () => {
  it("shows a learner a web problem only while the site's switch is on; staff see it always", async () => {
    expect(await slugs(one)).toEqual(["sum-two"]);
    const before = await store.problemListStamp(one);
    expect(await store.problemBySlug(one, "mess-menu")).toBeNull();
    expect(await slugs(practiceStaff(ORG))).toHaveLength(2);
    for (const off of [{}, { features: {} }, { features: { webStudio: false } }, { features: { webStudio: "yes" } }]) {
      await setting(off);
      expect(await slugs(one), JSON.stringify(off)).toEqual(["sum-two"]);
    }
    await setting({ features: { webStudio: true } });
    expect(await slugs(one)).toHaveLength(2);
    expect((await store.problemBySlug(one, "mess-menu"))?.id).toBe("p-web");
    // What lists are kept by moves with the switch, so no kept list outlives it.
    expect(await store.problemListStamp(one)).not.toBe(before);
    await setting({ features: { webStudio: false } });
    expect(await store.problemListStamp(one)).toBe(before);
  });

  it("takes a web-problem in the content store's table, and no type it does not know", async () => {
    await run(`INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name) VALUES ('org-a', 'u-1', 'web-w0', 1, 't', 'f', 1, 's', 's')`, as("staff"));
    const add = (slug: string, type: string) => run(`INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id) VALUES ('org-a', 'problem', $1, $2, 't', 1, repeat('a', 64), '{}', 'u-1')`, as("staff"), [slug, type]);
    await add("mess-menu", "web-problem");
    await expect(add("other-one", "web")).rejects.toThrow(/content_items_type_check/);
  });

  it("keeps a learner's code as theirs alone, one a problem, the last save", async () => {
    const two = practiceLearner(ORG, "l-2");
    expect(await store.codeDraft(one, "p-web")).toBeNull();
    await store.saveCodeDraft(one, "p-web", "first");
    await store.saveCodeDraft(one, "p-web", "second");
    expect((await store.codeDraft(one, "p-web"))?.source).toBe("second");
    expect(await store.codeDraft(two, "p-web")).toBeNull();
    expect(await run(`SELECT source FROM learn_code_drafts`, as("learner", "l-2"))).toEqual([]);
    expect(await run(`SELECT source FROM learn_code_drafts`, as("learner"))).toEqual([]);
    expect(await run(`SELECT source FROM learn_code_drafts`, as("staff", "", "org-b"))).toEqual([]);
    await expect(run(`INSERT INTO learn_code_drafts (org_id, learner_id, problem_id, source) VALUES ('org-a', 'l-1', 'p-py', 'x')`, as("learner", "l-2"))).rejects.toThrow(/row-level security/);
    await expect(store.saveCodeDraft(one, "p-web", "x".repeat(262_145))).rejects.toThrow(/learn_code_drafts_source_check/);
    await store.eraseLearner(ORG, "l-1");
    expect(await run(`SELECT source FROM learn_code_drafts`, as("staff"))).toEqual([]);
  });
});
