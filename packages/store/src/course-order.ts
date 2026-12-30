import { familySql, TEXT_LANGUAGES, type OrgId, type TextLanguage } from "@parikshaa/core";
import type { TextTitles } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A course's code problems in the order the course teaches them (Practice, "from 1 to the last"): stage by stage, module
 * by module, item by item, numbered by the database. A problem that stands in two places has the number of its first.
 *
 * The stages are the curriculum's (packages/api content/curricula.ts), which the database does not have: the caller
 * gives each chapter (a lesson's slug) with its stage, in order. A module stands where its first lesson that is a
 * chapter stands, as in a sheet (learn-catalog.ts `placeModules`); one whose lessons are not written yet, where the
 * curriculum's module of its title starts; any other comes after them all, where the track has it.
 */

export interface CourseChapter {
  readonly slug: string;
  readonly stage: string;
}

/** A curriculum module, by a title its row may have: its stage, and the number (from 1) of its first chapter among all. */
export interface CourseModule {
  readonly title: string;
  readonly stage: string;
  readonly at: number;
}

export interface CourseOrder {
  /** The modules that hold a numbered problem, in the course's order. */
  readonly modules: readonly { readonly stage: string | null; readonly title: string; readonly texts: TextTitles }[];
  /** The stages' titles as staff keep them in the catalog, by stage; none where they never changed them. */
  readonly stages: ReadonlyMap<string, { readonly title: string; readonly texts: TextTitles }>;
  /** Each numbered problem by its id: its number, from 1, and its module's place in `modules`. */
  readonly problems: ReadonlyMap<string, { readonly no: number; readonly module: number }>;
}

const LANGS = TEXT_LANGUAGES.map((lang) => `'${lang}'`).join(", ");
const titlesOf = (language: TextLanguage, translations: unknown): TextTitles => {
  const titles: Partial<Record<TextLanguage, string>> = {};
  const all = (translations ?? {}) as Partial<Record<TextLanguage, { readonly title?: unknown } | null>>;
  for (const lang of TEXT_LANGUAGES) {
    const title = all[lang]?.title;
    if (lang !== language && typeof title === "string" && title.trim() !== "") titles[lang] = title;
  }
  return { textLanguage: language, titles };
};

/**
 * What `readCourseOrder` and the problem list read, as one line that moves when any of it could have: one query, asked
 * at every visit. A module or an item is only ever written with its track, whose `updated_at` moves with it.
 */
export async function readProblemListStamp(tx: SqlExecutor, orgId: OrgId): Promise<string> {
  const at = (table: string) => `(SELECT count(*) || ':' || coalesce(sum(extract(epoch FROM updated_at)::numeric), 0) FROM ${table} WHERE org_id = $1)`;
  const [row] = await tx.query<{ stamp: string }>(`SELECT concat_ws('|', ${["practice_problems", "prep_tracks", "prep_lessons", "learn_catalog_nodes"].map(at).join(", ")}) AS stamp`, [orgId]);
  return row!.stamp;
}

/** The order of the published track `track`; null when the scope reads no such track, or it holds no code problem. */
export async function readCourseOrder(tx: SqlExecutor, orgId: OrgId, track: string, chapters: readonly CourseChapter[], titled: readonly CourseModule[] = []): Promise<CourseOrder | null> {
  const rows = await tx.query<{ id: string; no: number | string; module_id: string; stage: string | null; title: string; text_language: TextLanguage; translations: unknown }>(
    `WITH chapter AS (
       SELECT slug, stage, at FROM unnest($3::text[], $4::text[]) WITH ORDINALITY AS c (slug, stage, at)
     ), titled AS (
       SELECT DISTINCT ON (title) title, stage, at FROM unnest($5::text[], $6::text[], $7::bigint[]) AS c (title, stage, at) ORDER BY title, at
     ), module AS (
       SELECT m.id, m.position, coalesce(place.stage, titled.stage) AS stage, coalesce(place.at, titled.at) AS at
         FROM prep_tracks t
         JOIN prep_modules m ON m.org_id = t.org_id AND m.track_id = t.id
         LEFT JOIN LATERAL (
           SELECT c.stage, c.at
             FROM prep_items i
             JOIN prep_lessons l ON l.org_id = i.org_id AND l.id = i.lesson_id AND l.published
             JOIN chapter c ON c.slug = l.slug
            WHERE i.org_id = m.org_id AND i.module_id = m.id
            ORDER BY i.position LIMIT 1
         ) place ON true
         LEFT JOIN titled ON titled.title = m.title
        WHERE t.org_id = $1 AND t.slug = $2 AND t.published
     ), first AS (
       SELECT DISTINCT ON (p.id) p.id, m.id AS module_id, m.stage, m.at, m.position AS module_at, i.position AS item_at
         FROM module m
         JOIN prep_items i ON i.org_id = $1 AND i.module_id = m.id
         JOIN practice_problems p ON p.org_id = i.org_id AND p.id = i.problem_id
        WHERE p.published AND p.question_kind = 'code'
        ORDER BY p.id, m.at NULLS LAST, m.position, i.position
     )
     SELECT f.id, row_number() OVER (ORDER BY f.at NULLS LAST, f.module_at, f.item_at, f.id) AS no, f.module_id, f.stage,
            m.title, t.text_language, m.translations
       FROM first f
       JOIN prep_modules m ON m.org_id = $1 AND m.id = f.module_id
       JOIN prep_tracks t ON t.org_id = m.org_id AND t.id = m.track_id
      ORDER BY no`,
    [orgId, track, chapters.map((c) => c.slug), chapters.map((c) => c.stage), titled.map((m) => m.title), titled.map((m) => m.stage), titled.map((m) => m.at)],
  );
  if (rows.length === 0) return null;
  const places = new Map<string, number>();
  const modules: CourseOrder["modules"][number][] = [];
  const problems = new Map<string, { readonly no: number; readonly module: number }>();
  for (const r of rows) {
    let module = places.get(r.module_id);
    if (module === undefined) {
      module = modules.length;
      places.set(r.module_id, module);
      modules.push({ stage: r.stage, title: r.title, texts: titlesOf(r.text_language, r.translations) });
    }
    problems.set(r.id, { no: Number(r.no), module });
  }
  // A stage's title is its section's on the course's sheet, which staff may word their own way.
  const named = await tx.query<{ stage: string; title: string; text_language: TextLanguage; translations: unknown }>(
    `SELECT s.source ->> 'stage' AS stage, s.title, s.text_language, s.translations
       FROM learn_catalog_nodes n
       JOIN learn_catalog_nodes s ON s.org_id = n.org_id AND s.parent_id = n.id AND s.kind = 'section'
      WHERE n.org_id = $1 AND n.kind = 'sheet' AND n.slug = $2 AND n.published AND s.published AND s.source ? 'stage'
        AND s.text_language IN (${LANGS})`,
    [orgId, track],
  );
  return { modules, problems, stages: new Map(named.map((s) => [s.stage, { title: s.title, texts: titlesOf(s.text_language, s.translations) }])) };
}

/** A problem of a track, where it stands: `readTrackPlaces`. */
export interface TrackPlace {
  readonly id: string;
  /** The track's place among those asked for, from 0. */
  readonly track: number;
  /** Its module's title, in the module's own words, and the module's place in the track. */
  readonly module: string;
  readonly moduleAt: number;
}

/**
 * The published code problems (and the choice and number questions of FDE, LLD and HLD Problems) of the published tracks `tracks`, in the tracks' order as given, then module by module,
 * item by item: the order of a family's page (ML Problems). One in two places stands at its first.
 */
export async function readTrackPlaces(tx: SqlExecutor, orgId: OrgId, tracks: readonly string[]): Promise<readonly TrackPlace[]> {
  if (tracks.length === 0) return [];
  const rows = await tx.query<{ id: string; at: number | string; title: string; module_at: number | string }>(
    `SELECT p.id, asked.at, m.title, m.position AS module_at
       FROM unnest($2::text[]) WITH ORDINALITY AS asked (slug, at)
       JOIN prep_tracks t ON t.org_id = $1 AND t.slug = asked.slug AND t.published
       JOIN prep_modules m ON m.org_id = t.org_id AND m.track_id = t.id
       JOIN prep_items i ON i.org_id = m.org_id AND i.module_id = m.id
       JOIN practice_problems p ON p.org_id = i.org_id AND p.id = i.problem_id
      WHERE p.published AND (p.question_kind = 'code' OR ${familySql("p.slug")} IN ('fde', 'lld', 'hld'))
      ORDER BY asked.at, m.position, i.position, p.id`,
    [orgId, tracks],
  );
  const seen = new Set<string>();
  return rows.flatMap((r) => {
    if (seen.has(r.id)) return [];
    seen.add(r.id);
    return [{ id: r.id, track: Number(r.at) - 1, module: r.title, moduleAt: Number(r.module_at) }];
  });
}
