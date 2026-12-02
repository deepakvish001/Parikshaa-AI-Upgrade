import type { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { ContentStore, IdentityStore, pgliteExecutor, PracticeStore, practiceStaff, PrepStore, type SqlExecutor } from "@parikshaa/store";
import { ContentUploads } from "./content-uploads.js";
import { bundleJson, dsaItem, fakeRunner, lessonItem, mcqItem } from "./testing/content-fixtures.js";
import { freshDatabase } from "./testing/harness.js";

/**
 * What publishing reads from the site (staging, 2 Dec 2026: Content import S2
 * died at publish with a statement timeout). Publishing matches each
 * problem's address to its id and place; it read every problem in full for
 * that, each question with its tests, some 67 MB. It reads the keys alone
 * now, and no SELECT it makes reads a question or a lesson's body.
 */

let db: PGlite;
let practice: PracticeStore;
let uploads: ContentUploads;
const seen: string[] = [];
const ORG: OrgId = orgId("org-publish-reads");
const actor = { orgId: ORG, id: "staff-1", name: "Asha Rao" };

/** Every statement the stores send, inside transactions too. */
function recording(inner: SqlExecutor): SqlExecutor {
  return {
    query: <Row>(text: string, params?: readonly unknown[]) => {
      seen.push(text);
      return inner.query<Row>(text, params);
    },
    exec: (text) => inner.exec(text),
    transaction: (fn, settings) => inner.transaction((tx) => fn(recording(tx)), settings),
  };
}

beforeEach(async () => {
  db = await freshDatabase();
  const sql = recording(pgliteExecutor(db));
  await new IdentityStore(sql).createOrganisation(ORG, "Publish reads");
  practice = new PracticeStore(sql);
  await practice.saveSite({ orgId: ORG, slug: "learn", title: "Learn", welcome: "", open: true });
  await db.exec("SET ROLE parikshaa_app");
  uploads = new ContentUploads({ store: new ContentStore(sql), practice, prep: new PrepStore(sql), run: fakeRunner().run });
});

afterEach(async () => {
  vi.restoreAllMocks();
  await db.close();
});

/** Check a bundle, then publish it, recording what the publish alone sends. */
async function publish(items: readonly unknown[]) {
  const up = await uploads.upload(actor, { name: "bundle.json", bytes: new TextEncoder().encode(bundleJson(items)) });
  await uploads.idle(ORG);
  expect((await uploads.detail(ORG, up.id)).items.map((i) => i.status)).toEqual(items.map(() => "passed"));
  const full = vi.spyOn(practice, "problems");
  const keys = vi.spyOn(practice, "problemKeys");
  seen.length = 0;
  const result = await uploads.publish(actor, up.id);
  const statements = [...seen];
  const calls = { full: full.mock.calls.length, keys: keys.mock.calls.length };
  full.mockRestore();
  keys.mockRestore();
  expect(result.refused).toEqual([]);
  return { result, statements, calls };
}

/** A SELECT that reads a table's large column: a problem's question, editorial or hint, a lesson's body. */
const heavy = (statement: string) =>
  /^\s*(WITH\b[\s\S]*)?SELECT\b/i.test(statement) &&
  ((/\b(FROM|JOIN)\s+practice_problems\b/.test(statement) && /\b(question|editorial|hint)\b/.test(statement)) || (/\b(FROM|JOIN)\s+prep_lessons\b/.test(statement) && /\bbody\b/.test(statement)));

describe("publishing content", () => {
  it("matches the site's problems by their keys alone, never reading a question, new or over the live one", async () => {
    const first = await publish([dsaItem(), mcqItem(), lessonItem()]);
    expect(first.result.published).toHaveLength(3);
    // Once per publish (the writer keeps it), and never the full rows.
    expect(first.calls).toEqual({ full: 0, keys: 1 });
    expect(first.statements.some((s) => /SELECT id, slug, position FROM practice_problems/.test(s))).toBe(true);
    expect(first.statements.filter(heavy)).toEqual([]);

    const before = (await practice.problemKeys(practiceStaff(ORG))).find((p) => p.slug === "apt-quant-two-numbers")!;
    const second = await publish([mcqItem({ version: 2, title: "Two piles of ripe mangoes" })]);
    expect(second.result.published).toEqual([{ namespace: "problem", slug: "apt-quant-two-numbers", version: 2 }]);
    expect(second.calls).toEqual({ full: 0, keys: 1 });
    expect(second.statements.filter(heavy)).toEqual([]);
    // Written over the live one, in its place: the keys were enough.
    const after = (await practice.problems(practiceStaff(ORG))).filter((p) => p.slug === "apt-quant-two-numbers");
    expect(after.map((p) => [p.id, p.position, p.title])).toEqual([[before.id, before.position, "Two piles of ripe mangoes"]]);
  });
});
