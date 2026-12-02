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
 * now, and no SELECT it makes reads a question or a lesson's body. The check
 * before it (the duplicate gate) reads each problem's title and stem alone.
 * Accepted: placements() reads each published item's placement and hands-on
 * ids on the server, and sends back only those.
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

/** Check a bundle, then publish it, recording what the check and the publish each send. */
async function publish(items: readonly unknown[]) {
  const full = vi.spyOn(practice, "problems");
  const keys = vi.spyOn(practice, "problemKeys");
  const texts = vi.spyOn(practice, "problemTexts");
  const calls = () => ({ full: full.mock.calls.length, keys: keys.mock.calls.length, texts: texts.mock.calls.length });
  seen.length = 0;
  const up = await uploads.upload(actor, { name: "bundle.json", bytes: new TextEncoder().encode(bundleJson(items)) });
  await uploads.idle(ORG);
  const intake = { statements: [...seen], calls: calls() };
  expect((await uploads.detail(ORG, up.id)).items.map((i) => i.status)).toEqual(items.map(() => "passed"));
  for (const spy of [full, keys, texts]) spy.mockClear();
  seen.length = 0;
  const result = await uploads.publish(actor, up.id);
  const done = { statements: [...seen], calls: calls() };
  for (const spy of [full, keys, texts]) spy.mockRestore();
  expect(result.refused).toEqual([]);
  return { intake, result, ...done };
}

const isSelect = (statement: string) => /^\s*(WITH\b[\s\S]*)?SELECT\b/i.test(statement);
/** A SELECT that reads a problem's question (more than its stem), editorial or hint. */
const heavyProblem = (statement: string) =>
  isSelect(statement) && /\b(FROM|JOIN)\s+practice_problems\b/.test(statement) && /\b(question|editorial|hint)\b/.test(statement.replace(/\bquestion->>'stem'/g, ""));
/** A SELECT that reads a table's large column: a problem's question, editorial or hint, a lesson's body. */
const heavy = (statement: string) => heavyProblem(statement) || (isSelect(statement) && /\b(FROM|JOIN)\s+prep_lessons\b/.test(statement) && /\bbody\b/.test(statement));

describe("publishing content", () => {
  it("matches the site's problems by their keys alone, never reading a question, new or over the live one", async () => {
    const first = await publish([dsaItem(), mcqItem(), lessonItem()]);
    expect(first.result.published).toHaveLength(3);
    // Once per publish (the writer keeps it), and never the full rows.
    expect(first.calls).toEqual({ full: 0, keys: 1, texts: 0 });
    expect(first.statements.some((s) => /SELECT id, slug, position FROM practice_problems/.test(s))).toBe(true);
    expect(first.statements.filter(heavy)).toEqual([]);

    const before = (await practice.problemKeys(practiceStaff(ORG))).find((p) => p.slug === "apt-quant-two-numbers")!;
    const second = await publish([mcqItem({ version: 2, title: "Two piles of ripe mangoes" })]);
    expect(second.result.published).toEqual([{ namespace: "problem", slug: "apt-quant-two-numbers", version: 2 }]);
    expect(second.calls).toEqual({ full: 0, keys: 1, texts: 0 });
    expect(second.statements.filter(heavy)).toEqual([]);
    // Written over the live one, in its place: the keys were enough.
    const after = (await practice.problems(practiceStaff(ORG))).filter((p) => p.slug === "apt-quant-two-numbers");
    expect(after.map((p) => [p.id, p.position, p.title])).toEqual([[before.id, before.position, "Two piles of ripe mangoes"]]);
  });

  it("checks a bundle against the site's problems by their titles and stems alone", async () => {
    await publish([dsaItem(), mcqItem(), lessonItem()]);
    // The site has problems now: the next check's duplicate gate reads them once, as texts.
    const next = await publish([mcqItem({ version: 2, title: "Two piles of ripe mangoes" })]);
    expect(next.intake.calls).toEqual({ full: 0, keys: 0, texts: 1 });
    expect(next.intake.statements.some((s) => /SELECT slug, title, COALESCE\(question->>'stem', ''\) AS stem FROM practice_problems/.test(s))).toBe(true);
    expect(next.intake.statements.filter(heavyProblem)).toEqual([]);
  });
});
