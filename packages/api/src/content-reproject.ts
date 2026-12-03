import type { OrgId } from "@parikshaa/core";
import type { ContentStore, LiveTextItem, PracticeStore, PrepStore } from "@parikshaa/store";
import { project, type TextFormat } from "./content-publish.js";

/**
 * Write the live rows' text again as publishing writes it now (plan 142p,
 * 3 Dec 2026). The S0-S5 rows on staging hold the text the server that
 * published them wrote: each of the 112 lesson dry runs as a line of pipes
 * with an empty Note column, and `// viz:` markers in the 1,672 DSA
 * editorials' code (content-publish.ts visualText, stripVizMarkers). A
 * re-import skips an unchanged version by its hash, so nothing else reaches
 * them. Run as `npm run reproject -w @parikshaa/api`
 * (content-reproject-cli.ts), and in each content import after the move.
 *
 * For each published item whose kept item is the published version (its
 * version and hash): project() it again and, where the text differs, write
 * - a DSA, SQL or MCQ problem's `practice_problems.editorial`;
 * - a lesson's `prep_lessons.body`.
 * Nothing else: never a question, its tests or stored tests, a built, a
 * title. A lesson's quiz and hands-on problems are not written: their
 * editorials are the quiz's explanation and the task's solution as written,
 * not editorialText or visualText, and this changes neither.
 *
 * Only a row that still holds what a publish wrote is written: the text as
 * publishing wrote it before plan 142p (`TextFormat` "before-142p"), exactly.
 * A row holding neither that nor today's text was edited on the site (the
 * console's PUT of a problem or a lesson does not lock a content-managed row
 * until P10), or published by an older server: it is left, counted and
 * named, so a staff fix outlives the next import as it did before imports ran
 * this (review of 142p, 3 Dec 2026). `force` writes it too, the staff fix lost
 * with it: by hand only (the command's --force), never in an import. Each
 * write is also guarded by the row's `updated_at` as read: a row changed
 * between the read and the write (a publish, a staff edit) is left and named,
 * and the next run reads it again.
 *
 * A slug whose newer version is kept as a draft over the live one is left and
 * named: the live version's item is no longer kept, so its text cannot be
 * worked out; publishing the draft writes it.
 *
 * The language rule (F1-A2) compares a lesson's new version with the live
 * row's body (`ContentStore.publishedTexts`, `shownText`): the content import
 * runs this before its stages, so it compares like with like
 * (scripts/content-import-vm.sh also refuses to import while the running API
 * writes the earlier text). A margin, not the guard: the new dry run text
 * alone leaves each of the 112 S0-S5 lessons at least 0.97 alike with its
 * earlier body (the rule's line is 0.8; measured 3 Dec 2026), and a body
 * edited on the site, left here, is compared as it is, as before.
 *
 * Resumable and idempotent: a row written is the same as the projection, so
 * the next run passes it over. Every read is a page of `pageSize` items by key,
 * with no jsonb operator in its WHERE (inline-tests.ts), each statement under
 * the move's timeout. A dry run (the command's default) reads the same pages
 * and writes nothing.
 */

export interface ReprojectCounts {
  /** Live rows read whose item kept is the published version. */
  readonly rows: number;
  /** Their text differs from what publishing writes now: written again (in a dry run, would be), unless `edited`. */
  readonly differ: number;
  /** Written again. */
  readonly rewritten: number;
  /** Left: the row changed between the read and the write (a publish, a staff edit). The next run takes it again. */
  readonly changed: number;
  /**
   * Left (of `differ`): the text is neither as publishing writes it now nor as it wrote it before plan 142p, so it was
   * edited on the site or published by an older server. Written only with `force`.
   */
  readonly edited: number;
}

export interface ReprojectReport {
  readonly dryRun: boolean;
  /** DSA, SQL and MCQ problems: their editorial. */
  readonly problems: ReprojectCounts;
  /** Lessons: their body. */
  readonly lessons: ReprojectCounts;
  /** Published items whose newer version is kept as a draft over the live one: left, named in the log. */
  readonly drafts: number;
  /** Published items whose live row is gone: nothing to write. */
  readonly missing: number;
  /** Items that could not be projected: left, named in the log. */
  readonly failed: number;
}

const counts = (): { -readonly [K in keyof ReprojectCounts]: ReprojectCounts[K] } => ({ rows: 0, differ: 0, rewritten: 0, changed: 0, edited: 0 });

/** The text publishing writes for the item (now, or before plan 142p): a problem's editorial, a lesson's body. Null for what Learn has no page for. */
function textOf(live: LiveTextItem, format: TextFormat): string | null {
  // Only an MCQ's values are read: the text never needs the tests.
  const projected = project(live.type, live.item, live.values === null ? {} : { values: live.values }, format);
  if (projected.kind === "problem") return projected.problem.editorial;
  if (projected.kind === "lesson") return projected.lesson.body;
  return null;
}

export async function reprojectLive(options: {
  readonly content: ContentStore;
  readonly practice: PracticeStore;
  readonly prep: PrepStore;
  readonly orgId: OrgId;
  /** Read and compare, write nothing. */
  readonly dryRun: boolean;
  /** Also write a row whose text is neither as publishing writes it now nor as it wrote it before plan 142p: a staff edit on it is lost. Never in an import. */
  readonly force?: boolean;
  readonly log?: (line: string) => void;
  /** Items read at once: each comes with its whole item (a lesson's an earlier server kept with its hands-on tests inline is up to a few MB, until the move). */
  readonly pageSize?: number;
}): Promise<ReprojectReport> {
  const { content, practice, prep, orgId, dryRun } = options;
  const log = options.log ?? (() => undefined);
  const limit = Math.max(1, options.pageSize ?? 8);
  const problems = counts();
  const lessons = counts();
  let drafts = 0;
  let missing = 0;
  let failed = 0;

  for (let after: { namespace: "problem" | "lesson"; slug: string } | null = null; ; ) {
    const page = await content.liveTexts(orgId, { after, limit });
    for (const live of page.items) {
      const what = `${live.namespace} ${live.slug}`;
      if (live.item === null) {
        drafts++;
        log(`${orgId}: ${what} v${live.publishedVersion} is live and v${live.version} is kept as a draft over it: its text is left; publishing v${live.version} writes it`);
        continue;
      }
      if (live.row === null) {
        missing++;
        log(`${orgId}: ${what} v${live.publishedVersion} is published, and its row on the site is gone: nothing to write`);
        continue;
      }
      let text: string | null;
      let before: string | null;
      try {
        text = textOf(live, "now");
        before = text === live.row.text ? text : textOf(live, "before-142p");
      } catch (error) {
        failed++;
        log(`${orgId}: ${what} v${live.version} could not be projected (${(error as Error).message}); left`);
        continue;
      }
      if (text === null) continue;
      const c = live.namespace === "lesson" ? lessons : problems;
      c.rows++;
      if (text === live.row.text) continue;
      c.differ++;
      const field = live.namespace === "lesson" ? "body" : "editorial";
      const published = live.row.text === before;
      if (!published && options.force !== true) {
        c.edited++;
        log(`${orgId}: ${what} v${live.version}: its ${field} is not as a publish wrote it (edited on the site, or published by an older server); left`);
        continue;
      }
      if (dryRun) continue;
      const wrote = live.namespace === "lesson" ? await prep.setLessonBody(orgId, live.row.id, live.row.seen, text) : await practice.setEditorial(orgId, live.row.id, live.row.seen, text);
      if (wrote) {
        c.rewritten++;
        log(`${orgId}: ${what} v${live.version}: ${field} written again (${live.row.text.length} to ${text.length} characters)${published ? "" : ", over text a publish did not write (--force)"}`);
      } else {
        c.changed++;
        log(`${orgId}: ${what} changed while its text was being written again; left for the next run`);
      }
    }
    if (page.next === null) break;
    after = page.next;
  }
  return { dryRun, problems, lessons, drafts, missing, failed };
}

/** The report as an operator reads it. */
export function formatReproject(orgId: OrgId, r: ReprojectReport): string {
  const edited = (c: ReprojectCounts) => (c.edited > 0 ? `; ${c.edited} not as a publish wrote them, left (listed above)` : "");
  const line = (what: string, c: ReprojectCounts) =>
    r.dryRun
      ? `  ${what}: ${c.differ - c.edited} of ${c.rows} would be written again${edited(c)}`
      : `  ${what}: ${c.rewritten} written again, ${c.changed} changed meanwhile (run again), of ${c.rows}; ${c.rows - c.differ} already as publishing writes them${edited(c)}`;
  return [
    `${orgId}: ${r.dryRun ? "dry run, nothing changed" : "the live rows' text written again as publishing writes it now"}`,
    line("problems' editorials", r.problems),
    line("lessons' bodies", r.lessons),
    ...(r.drafts > 0 ? [`  ${r.drafts} left: a newer version is kept as a draft over the live one (listed above); publishing it writes its text`] : []),
    ...(r.missing > 0 ? [`  ${r.missing} published with no row on the site`] : []),
    ...(r.failed > 0 ? [`  ${r.failed} could not be projected (listed above)`] : []),
  ].join("\n");
}
