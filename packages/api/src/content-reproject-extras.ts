import type { OrgId, ProblemExtras, ProblemLevel } from "@parikshaa/core";
import type { ContentStore, PracticeStore } from "@parikshaa/store";
import { extrasOf } from "./content-extras.js";
import { defaultSet } from "./content-gates.js";
import type { DsaItem, SqlItem } from "./content/types.js";

/**
 * Write the live DSA and SQL problems' level and extras as publishing projects them now (migration 0100, TP1 lane L4a;
 * content-extras.ts): a problem published before 0100 has none (`level` null, `extras` '{}'), and a re-import skips an
 * unchanged version by its hash, so nothing else reaches it. Run as `npm run reproject -w @parikshaa/api -- --extras`
 * (content-reproject-cli.ts): a dry run first, which counts what would be written, then `--write`.
 *
 * For each published problem whose kept item is the published version (`ContentStore.liveTexts`, as the text's
 * re-projection reads them), its level and extras are worked out from that item (`extrasOf`, the default set, as
 * publishing does) and, where they differ from the row's, written alone in one guarded write
 * (`PracticeStore.setProblemExtras`): only while the row's `updated_at` is as read, so a row changed meanwhile (a
 * publish, a staff edit) is left, counted and named, for the next run. Nothing else of the row. Their Hinglish is in
 * the row's `translations` (`extras` in each overlay), which the text's re-projection writes (content-reproject.ts,
 * run with every content import); run it too.
 *
 * A slug whose newer version is kept as a draft over the live one is left and named (the live version's item is no
 * longer kept), as is one whose row is gone. Staff never edit a row's extras on the site (the console's PUT of a
 * problem leaves them), so no row is left as edited. Resumable and idempotent: a row written is passed over next time.
 */

export interface ExtrasReprojectReport {
  readonly dryRun: boolean;
  /** Live DSA and SQL problem rows read whose kept item is the published version. */
  readonly rows: number;
  /** Of `rows`: their level or extras differ from what publishing writes now (written again; in a dry run, would be). */
  readonly differ: number;
  readonly rewritten: number;
  /** Left: the row changed between the read and the write. The next run takes it again. */
  readonly changed: number;
  /** Published problems whose newer version is kept as a draft over the live one: left, named in the log. */
  readonly drafts: number;
  /** Published problems whose live row is gone: nothing to write. */
  readonly missing: number;
  /** Problems that could not be worked out, and rows whose write failed: left, named in the log. */
  readonly failed: number;
}

/** JSON with every object's keys in order: equal for two values with the same content, as jsonb keeps its own order. */
function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (typeof value === "object" && value !== null) {
    const o = value as Record<string, unknown>;
    return `{${Object.keys(o)
      .filter((k) => o[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonical(o[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value ?? null);
}

const PROBLEM_TYPES = new Set(["dsa-problem", "sql-problem", "web-problem"]);

export async function reprojectExtras(options: {
  readonly content: ContentStore;
  readonly practice: PracticeStore;
  readonly orgId: OrgId;
  /** Read and compare, write nothing. */
  readonly dryRun: boolean;
  readonly log?: (line: string) => void;
  /** Items read at once (each with its whole item). */
  readonly pageSize?: number;
}): Promise<ExtrasReprojectReport> {
  const { content, practice, orgId, dryRun } = options;
  const log = options.log ?? (() => undefined);
  const limit = Math.max(1, options.pageSize ?? 8);
  let rows = 0;
  let differ = 0;
  let rewritten = 0;
  let changed = 0;
  let drafts = 0;
  let missing = 0;
  let failed = 0;
  for (let after: { namespace: "problem" | "lesson"; slug: string } | null = null; ; ) {
    const page = await content.liveTexts(orgId, { after, limit });
    const wanted: { readonly id: string; readonly what: string; readonly level: ProblemLevel | null; readonly extras: ProblemExtras }[] = [];
    for (const live of page.items) {
      if (live.namespace !== "problem" || !PROBLEM_TYPES.has(live.type)) continue;
      const what = `problem ${live.slug}`;
      if (live.item === null) {
        drafts++;
        log(`${orgId}: ${what} v${live.publishedVersion} is live and v${live.version} is kept as a draft over it: its extras are left; publishing v${live.version} writes them`);
        continue;
      }
      if (live.row === null) {
        missing++;
        log(`${orgId}: ${what} v${live.publishedVersion} is published, and its row on the site is gone: nothing to write`);
        continue;
      }
      try {
        const item = defaultSet(live.item as DsaItem) as DsaItem | SqlItem;
        wanted.push({ id: live.row.id, what: `${what} v${live.version}`, level: item.level, extras: extrasOf(item) });
      } catch (error) {
        failed++;
        log(`${orgId}: ${what} v${live.version}: its extras could not be worked out (${(error as Error).message}); left`);
      }
    }
    const held = await practice.problemExtrasByIds(orgId, wanted.map((w) => w.id));
    for (const want of wanted) {
      const row = held.get(want.id);
      if (row === undefined) {
        missing++;
        continue;
      }
      rows++;
      if (row.level === want.level && canonical(row.extras) === canonical(want.extras)) continue;
      differ++;
      if (dryRun) continue;
      try {
        if (await practice.setProblemExtras(orgId, want.id, { level: want.level, extras: want.extras }, row.seen)) {
          rewritten++;
          log(`${orgId}: ${want.what}: level and extras written`);
        } else {
          changed++;
          log(`${orgId}: ${want.what} changed while its extras were being written; left for the next run`);
        }
      } catch (error) {
        failed++;
        log(`${orgId}: ${want.what}: its extras could not be written (${(error as Error).message}); left`);
      }
    }
    if (page.next === null) break;
    after = page.next;
  }
  return { dryRun, rows, differ, rewritten, changed, drafts, missing, failed };
}

/** One organisation's run, in a line. */
export function formatExtrasReproject(orgId: OrgId, r: ExtrasReprojectReport): string {
  return (
    `${orgId}: ${r.rows} live problems read, ${r.differ} whose level or extras differ` +
    (r.dryRun ? " (a dry run: nothing written)" : `, ${r.rewritten} written`) +
    (r.changed > 0 ? `, ${r.changed} changed meanwhile (run again)` : "") +
    (r.drafts > 0 ? `; ${r.drafts} with a newer draft, left` : "") +
    (r.missing > 0 ? `; ${r.missing} whose row is gone` : "") +
    (r.failed > 0 ? `; ${r.failed} failed (named above)` : "")
  );
}
