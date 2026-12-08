import { isTextLanguage, type CodeLimits, type OrgId, type TextLanguage } from "@parikshaa/core";
import {
  liveTextRefusal,
  moduleTextOverlay,
  trackTextOverlay,
  type ContentSeo,
  type ContentStore,
  type LiveChild,
  type LiveTextItem,
  type LiveVisual,
  type PracticeStore,
  type PrepStore,
  type Translations,
  type VisualInput,
} from "@parikshaa/store";
import type { z } from "zod";
import type { Built } from "./content-gates.js";
import { overlaysOf, pageSeo, project, TEXT_FORMATS, trackSpecs, trackTexts, type ProblemProjection, type RowTexts, type TextFormat } from "./content-publish.js";

/**
 * Write the live rows' text again as publishing writes it now (plan 142p,
 * 3 Dec 2026; plan 142r and lane 1A), with their texts in other languages
 * (plan H3, docs/learn/launch/NEXT-UI.md slice 4). The S0-S5 rows on staging
 * hold the text the server that published them wrote: the 112 lesson dry
 * runs without the loop's state, the 14 table visuals as their description,
 * the lessons' sections without their callouts, and no Hinglish at all
 * (`translations = {}`). A re-import skips an unchanged version by its hash,
 * so nothing else reaches them. Run as `npm run reproject -w @parikshaa/api`
 * (content-reproject-cli.ts), and in each content import after the move.
 *
 * For each published item whose kept item is the published version (its
 * version and hash): project() it again and, where it differs, write in one
 * guarded write (`ContentStore.setLiveText`)
 * - a DSA, SQL or MCQ problem's `practice_problems.editorial`, a lesson's
 *   `prep_lessons.body`;
 * - their `translations`: each other language the item has, as publishing
 *   writes it (content-publish.ts `overlaysOf`);
 * - a DSA problem's `question.limits`, with each language's time limit
 *   (`timeMsByLanguage`, plan P35g; lane 2A): the S0-S5 rows have only the
 *   largest. Nothing else of the question;
 * - the row's search fields (`seo`, migration 0090), as the item gives them;
 * - the dry runs Learn draws (lane 3A, `visualsOf`): a DSA problem's traced
 *   ones whose doc its kept built holds for what it holds now (the visuals
 *   command builds them: content-visuals.ts), a lesson's hand-written ones;
 *   their `content_visuals` rows and the markers in the text, in the same
 *   write (a row published before lane 3A has each as text, and none);
 * - a lesson's quiz and hands-on problems' `translations` (their editorials
 *   are the quiz's explanation and the task's solution as written, which
 *   this changes in no language: their own text is never written).
 * Then each track a stored manifest declares (`ContentStore.latestManifests`):
 * its and its modules' texts in other languages (`trackTexts`). Nothing else:
 * never a question's tests or stored tests or anything but its limits, a
 * built, a title.
 *
 * Only a row that still holds what a publish wrote is written: its text as
 * publishing writes it now, or as it wrote it before (`TEXT_FORMATS`: from lane
 * 1A until lane 3A, from plan 142p until lane 1A, and before 142p), exactly; a
 * quiz or hands-on problem
 * whose title, stem and editorial are as the publish wrote them. A row holding
 * none was edited on the site (the console's PUT of a problem or a lesson does
 * not lock a content-managed row until P10), or published by an older server:
 * it is left, its texts in other languages with it (they would be of a text it
 * no longer shows), counted and named, so a staff fix outlives the next import
 * as it did before imports ran this (review of 142p, 3 Dec 2026). `force`
 * writes it too, the staff fix lost with it: by hand only (the command's
 * --force), never in an import. Each write is also guarded by the row's
 * `updated_at` as read: a row changed between the read and the write (a
 * publish, a staff edit) is left and named, and the next run reads it again.
 *
 * A row whose question no longer takes its texts in other languages (a staff
 * edit in the console hid a test their explanation is on, or changed an MCQ's
 * options; `liveTextRefusal`, the write's own checks on the question as read)
 * is left whole, counted (`unfit`) and named, in a dry run too, `force` or not;
 * a write that fails anyway is counted (`failed`) and named. Either way the
 * run, and the import after it, goes on (review of lane 1A, 3 Dec 2026).
 *
 * A slug whose newer version is kept as a draft over the live one is left and
 * named: the live version's item is no longer kept, so its text cannot be
 * worked out; publishing the draft writes it.
 *
 * The language rule (F1-A2) compares a lesson's new version with the live
 * row's body (`ContentStore.publishedTexts`, `shownText`): the content import
 * runs this before its stages, so it compares like with like
 * (scripts/content-import-vm.sh also refuses to import while the running API
 * writes the earlier text).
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
  /** Their text or their texts in other languages differ from what publishing writes now: written again (in a dry run, would be), unless `edited`. */
  readonly differ: number;
  /** Of `differ`, not `edited`: the text (an editorial, a body) differs. */
  readonly text: number;
  /** Of `differ`, not `edited`: the texts in other languages differ (a row live before plan H3 has none). */
  readonly translations: number;
  /** Of `differ`, not `edited`: a DSA problem's question's limits differ (a row live before lane 2A has no `timeMsByLanguage`). */
  readonly limits: number;
  /** Of `differ`, not `edited`: the search fields differ (`seo`, migration 0090). */
  readonly seo: number;
  /** Of `differ`, not `edited`: the dry runs Learn draws differ from the rows `content_visuals` holds (a row published before lane 3A has none). */
  readonly visuals: number;
  /** The dry runs Learn draws for the rows read (`visualsOf`): the `content_visuals` rows they hold once written. */
  readonly visualRows: number;
  /** Written again. */
  readonly rewritten: number;
  /** Left: the row changed between the read and the write (a publish, a staff edit). The next run takes it again. */
  readonly changed: number;
  /**
   * Left (of `differ`): the text is not as publishing writes it now nor as it wrote it before (`TEXT_FORMATS`), so it
   * was edited on the site or published by an older server. Written only with `force`.
   */
  readonly edited: number;
  /**
   * Left (of `differ`, not `edited`): the row would refuse its texts in other languages (`liveTextRefusal`: its
   * question edited on the site, a test hidden or an MCQ's options changed), so nothing of it is written, even with
   * `force`. Named in the log, in a dry run too.
   */
  readonly unfit: number;
}

/** The tracks the stored manifests declare (plan H3): their and their modules' texts in other languages. */
export interface ReprojectTracks {
  /** The manifests' track entries read (S0-S5: six manifests, each declaring dsa-cp). */
  readonly declared: number;
  /** Tracks on the site a manifest declares. */
  readonly rows: number;
  /** Of `rows`: their or their modules' texts in other languages differ: written again (in a dry run, would be). */
  readonly differ: number;
  readonly rewritten: number;
  /** Left: the track changed between the read and the write (a publish saves it whole). The next run takes it again. */
  readonly changed: number;
  /** Modules of those tracks with a text in another language from a manifest (S0-S5: 24). */
  readonly modules: number;
}

export interface ReprojectReport {
  readonly dryRun: boolean;
  /** DSA, SQL and MCQ problems: their editorial and texts in other languages. */
  readonly problems: ReprojectCounts;
  /** Lessons: their body and texts in other languages. */
  readonly lessons: ReprojectCounts;
  /** Lessons' quiz and hands-on problems: their texts in other languages. */
  readonly children: ReprojectCounts;
  readonly tracks: ReprojectTracks;
  /** Published items whose newer version is kept as a draft over the live one: left, named in the log. */
  readonly drafts: number;
  /** Published items whose live row is gone, and lessons' quiz and hands-on problems whose row is gone: nothing to write. */
  readonly missing: number;
  /** Items that could not be projected, and rows whose write failed (the database's error): left, named in the log. */
  readonly failed: number;
}

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
const counts = (): Mutable<ReprojectCounts> => ({ rows: 0, differ: 0, text: 0, translations: 0, limits: 0, seo: 0, visuals: 0, visualRows: 0, rewritten: 0, changed: 0, edited: 0, unfit: 0 });

/** JSON with every object's keys in order: two values with the same content give the same text, as jsonb keeps them in its own order. */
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

/** A projection's text: a problem's editorial, a lesson's body. Null for what Learn has no page for. */
function textOfProjection(projected: ReturnType<typeof project>): string | null {
  if (projected.kind === "problem") return projected.problem.editorial;
  if (projected.kind === "lesson") return projected.lesson.body;
  return null;
}

/** The text publishing writes for the item in a format. */
const textIn = (live: LiveTextItem, built: Built, format: TextFormat): string | null => textOfProjection(project(live.type, live.item, built, format));

/** What publishing writes for an item now: its text, its texts in other languages, and a lesson's quiz and hands-on problems as Learn shows them. */
interface Wanted {
  readonly text: string;
  /** Its text in each format a publish has written (`TEXT_FORMATS`, now first). */
  readonly published: readonly string[];
  readonly texts: RowTexts;
  readonly children: readonly ProblemProjection[];
  /** A code problem's question's limits as publishing writes them now; undefined for a question without them (an SQL problem, an MCQ, a lesson). */
  readonly limits: CodeLimits | undefined;
  /** Its search fields as publishing writes them now (null: none). */
  readonly seo: ContentSeo | null;
  /** The dry runs Learn draws, as publishing writes them now: the text marks each, and each is a `content_visuals` row. */
  readonly visuals: readonly VisualInput[];
}

function wanted(live: LiveTextItem): Wanted | null {
  // Only what the text needs of the built: an MCQ's values, a problem's visible tests (their explanations), a DSA
  // problem's traced dry runs.
  const built = (live.built ?? {}) as Built;
  const projected = project(live.type, live.item, built);
  const text = textOfProjection(projected);
  const texts = text === null ? null : overlaysOf(live.type, live.item, built);
  if (text === null || texts === null || projected.kind === "none") return null;
  const question = projected.kind === "problem" ? projected.problem.question : null;
  return {
    text,
    published: TEXT_FORMATS.map((f) => (f === "now" ? text : (textIn(live, built, f) ?? ""))),
    texts,
    children: projected.kind === "lesson" ? [...projected.quiz, ...projected.handsOn] : [],
    limits: question?.kind === "code" ? question.limits : undefined,
    seo: pageSeo(live.type, live.item),
    visuals: projected.visuals,
  };
}

/**
 * A visual's row as `content_visuals` keeps it, but its doc (its hash stands for it), and the item and version it is
 * from: equal for the rows a write would leave as they are (`VisualStore.replaceFor`).
 */
const visualRowKey = (v: VisualInput | LiveVisual, item: { readonly slug: string; readonly version: number }) =>
  canonical({ key: v.key, kind: v.kind, source: v.source, lockedWith: v.lockedWith, alt: v.alt, size: v.size, hash: v.hash, bytes: v.bytes, frames: v.frames, item });

/** Whether the live rows' visuals are not the ones the item's text marks now. */
function visualsDiffer(live: LiveTextItem, want: readonly VisualInput[], rows: readonly LiveVisual[]): boolean {
  const item = { slug: live.slug, version: live.version };
  const wanted = want.map((v) => visualRowKey(v, item)).sort();
  const held = rows.map((v) => visualRowKey(v, { slug: v.itemSlug, version: v.itemVersion })).sort();
  return wanted.join("\n") !== held.join("\n");
}

/** Whether a lesson's quiz or hands-on problem still holds what its publish wrote (its title, stem and editorial). */
const asPublished = (row: LiveChild, p: ProblemProjection) => row.title === p.title && row.stem === p.question.stem && row.editorial === p.editorial;

export async function reprojectLive(options: {
  readonly content: ContentStore;
  /** Not read: every write goes through `content`, one guarded write a row (the command lines pass them as before). */
  readonly practice?: PracticeStore;
  readonly prep?: PrepStore;
  readonly orgId: OrgId;
  /** Read and compare, write nothing. */
  readonly dryRun: boolean;
  /** Also write a row whose text is not as a publish wrote it: a staff edit on it is lost. Never in an import. */
  readonly force?: boolean;
  readonly log?: (line: string) => void;
  /** Items read at once: each comes with its whole item (a lesson's an earlier server kept with its hands-on tests inline is up to a few MB, until the move). */
  readonly pageSize?: number;
}): Promise<ReprojectReport> {
  const { content, orgId, dryRun } = options;
  const force = options.force === true;
  const log = options.log ?? (() => undefined);
  const limit = Math.max(1, options.pageSize ?? 8);
  const problems = counts();
  const lessons = counts();
  const children = counts();
  let drafts = 0;
  let missing = 0;
  let failed = 0;
  /**
   * One guarded write (true: written; false: the row changed since it was read). An error, the database's or a check
   * the read could not make, is counted and named and the run goes on (null): one row never stops the import.
   */
  const guarded = async (write: () => Promise<boolean>, what: string): Promise<boolean | null> => {
    try {
      return await write();
    } catch (error) {
      failed++;
      log(`${orgId}: ${what} could not be written (${(error as Error).message}); left`);
      return null;
    }
  };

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
      let want: Wanted | null;
      try {
        want = wanted(live);
      } catch (error) {
        failed++;
        log(`${orgId}: ${what} v${live.version} could not be projected (${(error as Error).message}); left`);
        continue;
      }
      if (want === null) continue;
      const row = live.row;
      const c = live.namespace === "lesson" ? lessons : problems;
      c.rows++;
      const field = live.namespace === "lesson" ? "body" : "editorial";
      const textDiffers = want.text !== row.text;
      const translationsDiffer = canonical(row.translations) !== canonical(want.texts.main);
      const limitsDiffer = want.limits !== undefined && canonical(row.limits) !== canonical(want.limits);
      const seoDiffers = canonical(row.seo) !== canonical(want.seo);
      const visualRowsDiffer = visualsDiffer(live, want.visuals, row.visuals);
      const published = want.published.includes(row.text);
      c.visualRows += want.visuals.length;
      if (!textDiffers && !translationsDiffer && !limitsDiffer && !seoDiffers && !visualRowsDiffer) {
        // As publishing writes it: its quiz and hands-on problems below may still want theirs.
      } else if (!published && !force) {
        c.differ++;
        c.edited++;
        log(`${orgId}: ${what} v${live.version}: its ${field} is not as a publish wrote it (edited on the site, or published by an older server); left, its texts in other languages with it`);
      } else {
        c.differ++;
        const refused = liveTextRefusal({ namespace: live.namespace, textLanguage: row.textLanguage, fit: row.fit }, want.texts.main);
        if (refused !== null) {
          c.unfit++;
          log(`${orgId}: ${what} v${live.version}: the row would refuse its texts in other languages (${refused}); left, its ${field} with it`);
        } else {
          if (textDiffers) c.text++;
          if (translationsDiffer) c.translations++;
          if (limitsDiffer) c.limits++;
          if (seoDiffers) c.seo++;
          if (visualRowsDiffer) c.visuals++;
          if (!dryRun) {
            // The markers and their rows in one write: a text never marks a dry run that has no row.
            const write = {
              namespace: live.namespace,
              id: row.id,
              seen: row.seen,
              ...(textDiffers ? { text: want.text } : {}),
              translations: want.texts.main,
              ...(limitsDiffer && want.limits !== undefined ? { limits: want.limits } : {}),
              ...(seoDiffers ? { seo: want.seo } : {}),
              ...(visualRowsDiffer ? { visuals: { item: { slug: live.slug, version: live.version }, list: want.visuals } } : {}),
            };
            const wrote = await guarded(() => content.setLiveText(orgId, write), `${what} v${live.version}`);
            if (wrote === true) {
              c.rewritten++;
              const parts = [
                ...(textDiffers ? [`${field} (${row.text.length} to ${want.text.length} characters)`] : []),
                ...(translationsDiffer ? [`texts in ${Object.keys(want.texts.main).join(", ") || "no other language"}`] : []),
                ...(limitsDiffer ? ["time limits"] : []),
                ...(seoDiffers ? ["search fields"] : []),
                ...(visualRowsDiffer ? [`dry runs (${want.visuals.length} drawn, ${row.visuals.length} before)`] : []),
              ];
              log(`${orgId}: ${what} v${live.version}: ${parts.join(" and ")} written again${published ? "" : ", over text a publish did not write (--force)"}`);
            } else if (wrote === false) {
              c.changed++;
              log(`${orgId}: ${what} changed while its text was being written again; left for the next run`);
            }
          }
        }
      }
      // A lesson's quiz and hands-on problems: their texts in other languages, where they still show what the publish wrote.
      for (const p of want.children) {
        const kid = live.children.find((k) => k.slug === p.slug);
        if (kid === undefined) {
          missing++;
          log(`${orgId}: ${what}'s problem ${p.slug} has no row on the site: nothing to write`);
          continue;
        }
        children.rows++;
        const overlay = want.texts.children[p.slug] ?? {};
        if (canonical(kid.translations) === canonical(overlay)) continue;
        children.differ++;
        if (!asPublished(kid, p) && !force) {
          children.edited++;
          log(`${orgId}: ${what}'s problem ${p.slug}: its text is not as a publish wrote it (edited on the site); left`);
          continue;
        }
        const refused = liveTextRefusal({ namespace: "problem", textLanguage: kid.textLanguage, fit: kid.fit }, overlay);
        if (refused !== null) {
          children.unfit++;
          log(`${orgId}: ${what}'s problem ${p.slug}: the row would refuse its texts in other languages (${refused}); left`);
          continue;
        }
        children.translations++;
        if (dryRun) continue;
        const wrote = await guarded(() => content.setLiveText(orgId, { namespace: "problem", id: kid.id, seen: kid.seen, translations: overlay }), `${what}'s problem ${p.slug}`);
        if (wrote === true) children.rewritten++;
        else if (wrote === false) {
          children.changed++;
          log(`${orgId}: ${what}'s problem ${p.slug} changed while its texts were being written again; left for the next run`);
        }
      }
    }
    if (page.next === null) break;
    after = page.next;
  }
  const tracks = await reprojectTracks(content, orgId, dryRun, log);
  return { dryRun, problems, lessons, children, tracks, drafts, missing, failed };
}

/** Each track a stored manifest declares: its and its modules' texts in other languages, from the manifests (`trackTexts`). */
async function reprojectTracks(content: ContentStore, orgId: OrgId, dryRun: boolean, log: (line: string) => void): Promise<ReprojectTracks> {
  const specs = (await content.latestManifests(orgId)).flatMap(trackSpecs);
  const out: Mutable<ReprojectTracks> = { declared: specs.length, rows: 0, differ: 0, rewritten: 0, changed: 0, modules: 0 };
  for (const track of await content.liveTracks(orgId)) {
    if (!specs.some((s) => s.slug === track.slug)) continue;
    out.rows++;
    // A title or description a language's manifests do not give stays as the track has it in that language (trackTexts).
    const texts = trackTexts({ ...track, modules: track.modules.map((m) => m.title) }, specs);
    out.modules += track.modules.filter((m) => texts.modules.has(m.title)).length;
    // As publishing writes them (content-uploads.ts saveTracks): a module no manifest names keeps its texts as they are,
    // so do the track's when no manifest gives one, and a language no manifest gives a text in keeps its own.
    const modules = track.modules.flatMap((m) => {
      const want = texts.modules.get(m.title);
      const merged = want === undefined ? undefined : { ...ownTexts(moduleTextOverlay, m.translations, track.textLanguage), ...want };
      return merged === undefined || canonical(m.translations) === canonical(merged) ? [] : [{ id: m.id, translations: merged }];
    });
    const translations = Object.keys(texts.translations).length === 0 ? null : { ...ownTexts(trackTextOverlay, track.translations, track.textLanguage), ...texts.translations };
    if (modules.length === 0 && (translations === null || canonical(translations) === canonical(track.translations))) continue;
    out.differ++;
    if (dryRun) continue;
    if (await content.setTrackTexts(orgId, { id: track.id, seen: track.seen, ...(translations === null ? {} : { translations }), modules })) {
      out.rewritten++;
      log(`${orgId}: track ${track.slug}: texts in other languages written again (${translations === null ? "" : "the track's and "}${modules.length} modules')`);
    } else {
      out.changed++;
      log(`${orgId}: track ${track.slug} changed while its texts were being written again; left for the next run`);
    }
  }
  return out;
}

/**
 * A track's or module's texts in other languages as read: each language Learn has but the track's own, whose text the
 * store's strict overlay takes (as prep-store.ts reads them for publishing), so writing them back is never refused.
 */
function ownTexts<T>(overlay: z.ZodType<T>, value: unknown, own: TextLanguage): Translations<T> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const out: Partial<Record<TextLanguage, T>> = {};
  for (const [lang, text] of Object.entries(value)) {
    const parsed = overlay.safeParse(text);
    if (isTextLanguage(lang) && lang !== own && parsed.success) out[lang] = parsed.data;
  }
  return out;
}

/** The report as an operator reads it. */
export function formatReproject(orgId: OrgId, r: ReprojectReport): string {
  const edited = (c: ReprojectCounts) =>
    (c.edited > 0 ? `; ${c.edited} not as a publish wrote them, left (listed above)` : "") +
    (c.unfit > 0 ? `; ${c.unfit} whose row would refuse their texts in other languages (a question edited on the site), left (listed above)` : "");
  const parts = (c: ReprojectCounts) => `${c.text} text, ${c.translations} texts in other languages, ${c.limits} time limits, ${c.seo} search fields, ${c.visuals} dry runs`;
  const drawn = (c: ReprojectCounts) => (c.visualRows > 0 ? `; ${c.visualRows} dry runs drawn` : "");
  const line = (what: string, c: ReprojectCounts) =>
    r.dryRun
      ? `  ${what}: ${c.differ - c.edited - c.unfit} of ${c.rows} would be written again (${parts(c)})${edited(c)}${drawn(c)}`
      : `  ${what}: ${c.rewritten} written again (${parts(c)}), ${c.changed} changed meanwhile (run again), of ${c.rows}; ${c.rows - c.differ} already as publishing writes them${edited(c)}${drawn(c)}`;
  const t = r.tracks;
  return [
    `${orgId}: ${r.dryRun ? "dry run, nothing changed" : "the live rows' text written again as publishing writes it now"}`,
    line("problems' editorials", r.problems),
    line("lessons' bodies", r.lessons),
    line("lessons' quiz and hands-on problems", r.children),
    `  problem rows: ${r.problems.rows + r.children.rows} (${r.problems.rows} problems, ${r.children.rows} quiz and hands-on problems)`,
    `  tracks: ${t.rows} on the site of ${t.declared} the manifests declare, ${t.modules} modules with a text in another language; ${
      r.dryRun ? `${t.differ} would be written again` : `${t.rewritten} written again, ${t.changed} changed meanwhile (run again)`
    }`,
    ...(r.drafts > 0 ? [`  ${r.drafts} left: a newer version is kept as a draft over the live one (listed above); publishing it writes its text`] : []),
    ...(r.missing > 0 ? [`  ${r.missing} with no row on the site (listed above)`] : []),
    ...(r.failed > 0 ? [`  ${r.failed} could not be projected or written (listed above)`] : []),
  ].join("\n");
}
