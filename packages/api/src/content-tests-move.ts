import type { CodeQuestion, OrgId, Question, StoredTests } from "@parikshaa/core";
import type { ContentStore, PracticeStore } from "@parikshaa/store";
import type { Built, BuiltTest } from "./content-gates.js";
import { codeTests, storeHandsOn } from "./content-publish.js";
import { INLINE_MAX, type TestSets } from "./test-sets.js";

/**
 * Carry the test sets an earlier server kept in Postgres over to storage
 * (test-sets.ts), once, after test storage is configured (staging, 2 Dec 2026:
 * `content_items.built` held 1.27 GB for 922 items, 539 drafts 1.2 GB of it).
 * Run as `npm run tests-move -w @parikshaa/api` (content-tests-move-cli.ts),
 * and at the start of each content import:
 *
 * - each content item whose built holds its tests inline, over 64 KiB, draft
 *   or published: the set goes to storage, and the row keeps the reference,
 *   only at the version and hash it was read at (a re-import alone would not
 *   shrink a draft: the same version and hash is skipped);
 * - each lesson whose item holds a hands-on task's tests inline, over 64 KiB,
 *   draft or published (plan 142o, owner, 3 Dec 2026: on staging 84 of 198
 *   sets, the item column ~26 MB): each such set goes to storage, and the item
 *   keeps its reference in the task, as a draft written now does
 *   (content-publish.ts storeHandsOn), under the same name the check and
 *   publishing give it; again only at the version and hash read, the hash the
 *   uploaded item's still, so the same version imported again is skipped;
 * - each practice problem whose question holds its tests inline, over 64 KiB:
 *   the same, only if the row is as it was read (its `updated_at`);
 * - each published problem an older server left with no tests (it published
 *   a draft whose built names stored tests, reading `built.tests` alone): its
 *   question gets the reference back. Where a newer version has come in as a
 *   draft since, the live version's reference is gone with its built: the
 *   problem is reported (`toPublish`), and publishing that draft gives it
 *   tests.
 *
 * Resumable: a row moved is no longer listed, so a run cut off goes on where
 * it stopped. Every read is a page of `pageSize` rows, chosen by key and by
 * what a value takes on disk, with no jsonb operator in the WHERE (staging,
 * 2 Dec 2026: measuring tests there read every row's built for every page,
 * and the first page hit the statement timeout); the page's tests are
 * measured in Postgres, and the rows not over 64 KiB are passed over
 * (@parikshaa/store, inline-tests.ts). A dry run (the default of the
 * command) reads the same pages, changes nothing, needs no storage, and gets
 * sizes alone back: no built or question leaves Postgres. The move gets back
 * the values it rewrites. What it frees is free inside the tables only:
 * `VACUUM (FULL, ANALYZE) content_items`, then practice_problems, gives it
 * back to the disk (docs/STAGING.md).
 */

export interface MoveCounts {
  /** Rows listed: inline tests over 64 KiB, as Postgres writes their JSON. */
  readonly rows: number;
  /** Moved to storage, the row now holding the reference. */
  readonly moved: number;
  /** Kept inline: 64 KiB or less once written as canonical JSON. */
  readonly inline: number;
  /** Left: the row changed between the read and the write (a new upload, a staff edit). The next run takes it again. */
  readonly changed: number;
  /** What those rows' built or question took on disk before (TOAST-compressed): about what the move frees, once vacuumed. */
  readonly storedBytes: number;
  /** Their inline tests' JSON, as Postgres writes it (`::text`). */
  readonly textBytes: number;
}

export interface MoveReport {
  readonly dryRun: boolean;
  readonly content: MoveCounts;
  /**
   * Lessons whose item holds a hands-on task's tests inline: a row is a lesson, moved when any of its sets went to
   * storage; `storedBytes` is the whole item's (its text too), more than the move frees.
   */
  readonly handsOn: MoveCounts;
  readonly practice: MoveCounts;
  /** Published problems an older server left with no tests, found. */
  readonly bare: number;
  /** Of those, given their reference back. */
  readonly repaired: number;
  /** Of those, ones whose item holds a newer version as a draft now: the live version's reference is gone, and only publishing the draft gives the problem tests. */
  readonly toPublish: number;
}

const counts = (): { -readonly [K in keyof MoveCounts]: MoveCounts[K] } => ({ rows: 0, moved: 0, inline: 0, changed: 0, storedBytes: 0, textBytes: 0 });
const MB = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** A stored reference as a row holds it: only one with a SHA-256 and counts is given back to a question. */
const isRef = (value: unknown): value is StoredTests =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as StoredTests).sha256 === "string" &&
  /^[0-9a-f]{64}$/.test((value as StoredTests).sha256) &&
  Number.isInteger((value as StoredTests).count) &&
  Number.isInteger((value as StoredTests).hidden) &&
  Number.isInteger((value as StoredTests).bytes) &&
  Array.isArray((value as StoredTests).samples);

export async function moveInlineTests(options: {
  readonly content: ContentStore;
  readonly practice: PracticeStore;
  readonly tests: TestSets;
  readonly orgId: OrgId;
  /** Count, read sizes, change nothing. */
  readonly dryRun: boolean;
  readonly log?: (line: string) => void;
  /** Rows read at once, by each page of each step: their tests are measured in Postgres, and a row the move rewrites comes back with its built or question (a content item's tests are up to ~13 MB). */
  readonly pageSize?: number;
}): Promise<MoveReport> {
  const { content, practice, tests, orgId, dryRun } = options;
  const log = options.log ?? (() => undefined);
  const limit = Math.max(1, options.pageSize ?? 4);
  const items = counts();
  const lessons = counts();
  const problems = counts();

  // Content items: drafts and published. A page can list none (every row read was small) and still have a next.
  for (let after: { namespace: "problem" | "lesson"; slug: string } | null = null; ; ) {
    const page = await content.inlineTests(orgId, { after, limit, minBytes: INLINE_MAX, withBuilt: !dryRun });
    for (const row of page.items) {
      items.rows++;
      items.storedBytes += row.storedBytes;
      items.textBytes += row.textBytes;
      if (dryRun) continue;
      const built = row.built as Built;
      const kept = await tests.keep(orgId, codeTests(built.tests as readonly BuiltTest[]));
      if ("tests" in kept) {
        items.inline++;
        continue;
      }
      const { tests: _, ...rest } = built;
      if (await content.slimBuilt(orgId, { namespace: row.namespace, slug: row.slug, version: row.version, hash: row.hash }, { ...rest, storedTests: kept.storedTests })) {
        items.moved++;
        log(`${orgId}: ${row.namespace} ${row.slug} v${row.version} (${row.state}): ${kept.storedTests.count} tests, ${MB(row.storedBytes)} on disk, to storage`);
      } else {
        items.changed++;
        log(`${orgId}: ${row.namespace} ${row.slug} changed while it was being moved; left for the next run`);
      }
    }
    if (page.next === null) break;
    after = page.next;
  }

  // Lessons: a hands-on task's tests are the item's own, and an item written before plan 142o holds them inline.
  for (let after: string | null = null; ; ) {
    const page = await content.inlineHandsOn(orgId, { after, limit, minBytes: INLINE_MAX, withItem: !dryRun });
    for (const row of page.items) {
      lessons.rows++;
      lessons.storedBytes += row.storedBytes;
      lessons.textBytes += row.textBytes;
      if (dryRun) continue;
      const slim = await storeHandsOn(row.item, (set) => tests.keep(orgId, set));
      if (slim.stored === 0) {
        lessons.inline++;
        continue;
      }
      if (await content.slimItem(orgId, { namespace: "lesson", slug: row.slug, version: row.version, hash: row.hash }, slim.item)) {
        lessons.moved++;
        log(`${orgId}: lesson ${row.slug} v${row.version} (${row.state}): ${slim.stored} hands-on ${slim.stored === 1 ? "set" : "sets"} to storage, the item ${MB(row.storedBytes)} on disk before`);
      } else {
        lessons.changed++;
        log(`${orgId}: lesson ${row.slug} changed while its hands-on tests were being moved; left for the next run`);
      }
    }
    if (page.next === null) break;
    after = page.next;
  }

  // Practice problems: what publishing wrote before storage, and anything else with a large set inline.
  for (let after: string | null = null; ; ) {
    const page = await practice.inlineTestProblems(orgId, { after, limit, minBytes: INLINE_MAX, withQuestion: !dryRun });
    for (const row of page.items) {
      problems.rows++;
      problems.storedBytes += row.storedBytes;
      problems.textBytes += row.textBytes;
      if (dryRun) continue;
      const question = row.question as CodeQuestion;
      const kept = await tests.keep(orgId, question.tests ?? []);
      if ("tests" in kept) {
        problems.inline++;
        continue;
      }
      const { tests: _, ...rest } = question;
      if (await practice.replaceQuestion(orgId, row.id, row.seen, { ...rest, storedTests: kept.storedTests })) {
        problems.moved++;
        log(`${orgId}: practice problem ${row.slug}: ${kept.storedTests.count} tests, ${MB(row.storedBytes)} on disk, to storage`);
      } else {
        problems.changed++;
        log(`${orgId}: practice problem ${row.slug} changed while it was being moved; left for the next run`);
      }
    }
    if (page.next === null) break;
    after = page.next;
  }

  // Published by an older server from a draft whose tests are in storage: no tests in the row. Their reference back.
  // Paged as well: in a dry run nothing is slim yet, and every published problem's question still holds its tests.
  let bare = 0;
  let repaired = 0;
  let toPublish = 0;
  for (let after: string | null = null; ; ) {
    const page = await content.testlessPublished(orgId, { after, limit });
    for (const row of page.items) {
      bare++;
      if (row.state === "draft") {
        // A newer version came in as a draft since: the item's built is its, and the live version's reference is gone.
        toPublish++;
        log(`${orgId}: problem ${row.slug} v${row.publishedVersion} is live with no tests, and its item holds v${row.version} as a draft now: publish v${row.version} to give it tests`);
        continue;
      }
      if (dryRun) {
        log(`${orgId}: problem ${row.slug} is published with no tests (an older server published it): the move gives it its reference back`);
        continue;
      }
      if (!isRef(row.storedTests)) {
        log(`${orgId}: problem ${row.slug} is published with no tests, and its item's reference is not one: publish a new version`);
        continue;
      }
      const { tests: _, ...rest } = row.question as CodeQuestion;
      if (await practice.replaceQuestion(orgId, row.problemId, row.seen, { ...rest, storedTests: row.storedTests } as Question)) {
        repaired++;
        log(`${orgId}: problem ${row.slug} had no tests (an older server published it): its reference is back`);
      }
    }
    if (page.next === null) break;
    after = page.next;
  }
  return { dryRun, content: items, handsOn: lessons, practice: problems, bare, repaired, toPublish };
}

/** The report as an operator reads it. */
export function formatMove(orgId: OrgId, r: MoveReport): string {
  const freed = r.content.storedBytes + r.practice.storedBytes;
  const line = (what: string, c: MoveCounts) =>
    r.dryRun
      ? `  ${what}: ${c.rows} with tests over 64 KiB inline, ${MB(c.storedBytes)} on disk (${MB(c.textBytes)} of JSON)`
      : `  ${what}: ${c.moved} moved, ${c.inline} small enough to stay, ${c.changed} changed meanwhile (run again), of ${c.rows}; ${MB(c.storedBytes)} on disk before`;
  return [
    `${orgId}: ${r.dryRun ? "dry run, nothing changed" : "moved"}`,
    line("content items", r.content),
    // On disk: the lessons' whole items, their text as well; the JSON is the tests' alone, about what leaves the table.
    line("lessons' hands-on tasks", r.handsOn),
    line("practice problems", r.practice),
    `  published with no tests (an older server): ${r.bare}${r.dryRun ? "" : `, ${r.repaired} given their reference back`}${r.toPublish > 0 ? `, ${r.toPublish} need their newer draft published (listed above)` : ""}`,
    `  ${r.dryRun ? "would free" : "freed"} about ${MB(freed)} inside the tables${r.handsOn.rows > 0 ? `, and part of the ${MB(r.handsOn.storedBytes)} the lessons' items take` : ""}; VACUUM (FULL, ANALYZE) content_items, then practice_problems, gives it back to the disk`,
  ].join("\n");
}
