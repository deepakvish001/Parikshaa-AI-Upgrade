import { familySql, type OrgId, type ProblemFamily } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { LearnSettingsStore } from "./learn-settings-store.js";
import { practiceLearner, practiceStaff, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Learn's global search (TUF-PARITY-PLAN §2 item 3; docs/learn/launch/tp1/map-problem.md §3.2): per type one query over
 * titles in English and Hinglish (`to_tsvector('simple', title || ' ' || translations->'hi-Latn'->>'title')`, no
 * extension), ranked exact > prefix > words, in the learner's scope so only what is published is found.
 *
 * A problem's and a lesson's titles, words and kind are the row's own columns (migration 0107), so a search reads the
 * rows and none of their large JSON: `translations -> ... ->> 'title'` read and decompressed every row's whole
 * translations, up to six times each (2.6 s a search on staging, 23 Dec 2026).
 *
 * Every query takes the words twice: as typed (`text`, for equality and the word match) and escaped for LIKE
 * (`like`, `%`, `_` and `\` escaped; @parikshaa/core `escapeLike`), matched with `ESCAPE '\'`. A row whose title is
 * Hinglish keeps its English title in `translations.en`: both are matched.
 */

/** A title in each language a row has it in: its own language's, and its translations'. */
export type SearchTitles = Readonly<Partial<Record<"en" | "hi-Latn", string>>>;

export interface SearchWords {
  /** As typed (trimmed). */
  readonly text: string;
  /** Escaped for LIKE with ESCAPE '\'. */
  readonly like: string;
}

export interface SearchProblemRow {
  readonly slug: string;
  readonly title: string;
  /** The title in each language the problem has one. */
  readonly titles: SearchTitles;
  readonly difficulty: "easy" | "medium" | "hard";
  /** The question's kind: `code` or `mcq`. */
  readonly kind: string;
  /** A code problem's languages (`sql` for a SQL one). */
  readonly languages: readonly string[];
  /** The learner's standing; null signed out or untried. */
  readonly status: "solved" | "attempted" | null;
}

export interface SearchLessonRow {
  readonly slug: string;
  readonly title: string;
  readonly titles: SearchTitles;
  readonly estMinutes: number;
}

export interface SearchTagRow {
  readonly tag: string;
  /** The page whose problems have it: DSA, ML or Web Problems. */
  readonly family: ProblemFamily;
  /** Published problems with the tag. */
  readonly problems: number;
}

export interface SearchCompanyRow {
  readonly slug: string;
  readonly name: string;
  /** Published problems it was reported asking since the day given. */
  readonly problems: number;
}

export interface SearchCatalogRow {
  readonly slug: string;
  readonly kind: "course" | "sheet" | "roadmap";
  readonly title: string;
  readonly titles: SearchTitles;
}

const json = (value: unknown): Record<string, unknown> => {
  const parsed = typeof value === "string" ? (JSON.parse(value) as unknown) : value;
  return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
};

/** A row's titles by language: its own, and each translation's (a catalog node's, out of its `translations`). */
function titlesOf(title: string, language: string, translations: unknown): SearchTitles {
  const of = (lang: string) => json(json(translations)[lang])["title"];
  return titlesFrom(title, language, of("en"), of("hi-Latn"));
}

/** A row's titles by language: its own, and its translations' where they are text. */
function titlesFrom(title: string, language: string, en: unknown, hinglish: unknown): SearchTitles {
  const out: Partial<Record<"en" | "hi-Latn", string>> = {};
  if (typeof en === "string" && en.length > 0) out.en = en;
  if (typeof hinglish === "string" && hinglish.length > 0) out["hi-Latn"] = hinglish;
  if (language === "en" || language === "hi-Latn") out[language] = title;
  return out;
}

/** Where a table keeps what a search reads: SQL for a row's title in Hinglish and in English ('' for none) and its words. */
interface Searched {
  readonly hinglish: string;
  readonly en: string;
  readonly words: string;
}
/** A problem or a lesson (`t` the row's alias): its own columns, which Postgres keeps from its translations (0107). */
const CONTENT = (t: string): Searched => ({ hinglish: `coalesce(${t}.title_hinglish, '')`, en: `coalesce(${t}.title_en, '')`, words: `${t}.title_words` });
/** A catalog node: its translations are its few texts alone, read as they are. */
const NODE = (t: string): Searched => {
  const hinglish = `coalesce(${t}.translations -> 'hi-Latn' ->> 'title', '')`;
  return { hinglish, en: `coalesce(${t}.translations -> 'en' ->> 'title', '')`, words: `to_tsvector('simple'::regconfig, ${t}.title || ' ' || ${hinglish})` };
};

/** A title column and its translations' titles, matched and ranked (exact 4, prefix 2, words by ts_rank). */
const MATCH = (t: string, s: Searched, text: string, like: string) =>
  `(${t}.title ILIKE '%' || ${like} || '%' ESCAPE '\\' OR ${s.hinglish} ILIKE '%' || ${like} || '%' ESCAPE '\\' OR ${s.en} ILIKE '%' || ${like} || '%' ESCAPE '\\'
    OR ${s.words} @@ websearch_to_tsquery('simple'::regconfig, ${text}))`;
const RANK = (t: string, s: Searched, text: string, like: string) =>
  `((CASE WHEN lower(${text}) IN (lower(${t}.title), lower(${s.hinglish}), lower(${s.en})) THEN 4 ELSE 0 END)
    + (CASE WHEN lower(${t}.title) LIKE lower(${like}) || '%' ESCAPE '\\' OR lower(${s.hinglish}) LIKE lower(${like}) || '%' ESCAPE '\\' OR lower(${s.en}) LIKE lower(${like}) || '%' ESCAPE '\\' THEN 2 ELSE 0 END)
    + ts_rank(${s.words}, websearch_to_tsquery('simple'::regconfig, ${text})))`;

/**
 * The titles a found row answers with, for the few rows a search keeps (its LIMIT is inside): a translation's title
 * is one only when it is text, as every write of ours makes it; a number written by hand is matched, as `->>` reads
 * it, and not shown. Only a row with such a title has its translations read, for that check.
 */
const SHOWN = (t: string) =>
  `CASE WHEN ${t}.title_en IS NOT NULL AND jsonb_typeof(${t}.translations -> 'en' -> 'title') = 'string' THEN ${t}.title_en END AS title_en,
                CASE WHEN ${t}.title_hinglish IS NOT NULL AND jsonb_typeof(${t}.translations -> 'hi-Latn' -> 'title') = 'string' THEN ${t}.title_hinglish END AS title_hinglish`;

/** A tag as the pattern words name it (@parikshaa/core patternsOfTags): lower case, runs of other characters one hyphen. */
const TAG_SLUG = `trim(both '-' from regexp_replace(lower(trim(t)), '[^a-z0-9]+', '-', 'g'))`;

export class LearnSearchStore {
  readonly #sql: SqlExecutor;
  /** Learn's settings (0097): which screens are on, the patterns. */
  readonly settings: LearnSettingsStore;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
    this.settings = new LearnSettingsStore(sql);
  }

  /** The executor the lane's queries run on. */
  protected get sql(): SqlExecutor {
    return this.#sql;
  }

  // ---- TP1 L5b ----
  /**
   * Published problems whose title (either language) holds the words, matches them as words, or whose tag is them;
   * best first, then in the problem set's order. `learnerId`: with the learner's standing on each.
   */
  async problems(orgId: OrgId, learnerId: string | null, words: SearchWords, limit: number): Promise<readonly SearchProblemRow[]> {
    const scope: PracticeScope = practiceLearner(orgId, learnerId);
    return learnScoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        slug: string;
        title: string;
        text_language: string;
        title_en: string | null;
        title_hinglish: string | null;
        difficulty: "easy" | "medium" | "hard";
        kind: string | null;
        language: string | null;
        languages: unknown;
        status: "solved" | "attempted" | null;
      }>(
        // The rows kept are chosen first; the learner's standing and the titles' check are worked out for those alone.
        `SELECT f.slug, f.title, f.text_language, f.difficulty, f.question_kind AS kind, f.question_language AS language, f.question_languages AS languages,
                ${SHOWN("f")},
                CASE WHEN $5::text = '' THEN NULL
                     WHEN EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = $1 AND s.learner_id = $5 AND s.problem_id = f.id AND s.status = 'passed') THEN 'solved'
                     WHEN EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = $1 AND s.learner_id = $5 AND s.problem_id = f.id) THEN 'attempted'
                END AS status
           FROM (SELECT p.id, p.slug, p.title, p.text_language, p.translations, p.title_en, p.title_hinglish, p.difficulty,
                        p.question_kind, p.question_language, p.question_languages, p.position, p.created_at,
                        ${RANK("p", CONTENT("p"), "$2", "$3")} AS rank
                   FROM practice_problems p
                  WHERE p.org_id = $1 AND p.published
                    AND (${MATCH("p", CONTENT("p"), "$2", "$3")} OR lower($2) = ANY (SELECT lower(t) FROM unnest(p.tags) AS t))
                  ORDER BY rank DESC, p.position, p.created_at
                  LIMIT $4) f
          ORDER BY f.rank DESC, f.position, f.created_at`,
        [orgId, words.text, words.like, limit, learnerId ?? ""],
      );
      return rows.map((r) => {
        const listed = Array.isArray(r.languages) ? (r.languages as string[]) : typeof r.languages === "string" ? (JSON.parse(r.languages) as string[]) : [];
        const languages = r.kind !== "code" ? [] : listed.length > 0 ? listed : r.language === null ? [] : [r.language];
        return { slug: r.slug, title: r.title, titles: titlesFrom(r.title, r.text_language, r.title_en, r.title_hinglish), difficulty: r.difficulty, kind: r.kind ?? "code", languages, status: r.status };
      });
    });
  }

  /** Published lessons by title (either language), best first. A premium lesson's title is found; its body stays behind its lock. */
  async lessons(orgId: OrgId, words: SearchWords, limit: number): Promise<readonly SearchLessonRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ slug: string; title: string; text_language: string; title_en: string | null; title_hinglish: string | null; est_minutes: number }>(
        `SELECT f.slug, f.title, f.text_language, f.est_minutes,
                ${SHOWN("f")}
           FROM (SELECT l.slug, l.title, l.text_language, l.translations, l.title_en, l.title_hinglish, l.est_minutes,
                        ${RANK("l", CONTENT("l"), "$2", "$3")} AS rank
                   FROM prep_lessons l
                  WHERE l.org_id = $1 AND l.published AND ${MATCH("l", CONTENT("l"), "$2", "$3")}
                  ORDER BY rank DESC, l.title, l.slug
                  LIMIT $4) f
          ORDER BY f.rank DESC, f.title, f.slug`,
        [orgId, words.text, words.like, limit],
      );
      return rows.map((r) => ({ slug: r.slug, title: r.title, titles: titlesFrom(r.title, r.text_language, r.title_en, r.title_hinglish), estMinutes: Number(r.est_minutes) }));
    });
  }

  /** Tags of published problems holding the words, one for each page that has such problems (`family`), with how many problems have each: exact, then prefix, then the most used. */
  async tags(orgId: OrgId, words: SearchWords, limit: number): Promise<readonly SearchTagRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ tag: string; family: ProblemFamily; problems: string | number }>(
        `SELECT t AS tag, ${familySql("p.slug")} AS family, count(DISTINCT p.id) AS problems
           FROM practice_problems p CROSS JOIN LATERAL unnest(p.tags) AS t
          WHERE p.org_id = $1 AND p.published AND t ILIKE '%' || $3 || '%' ESCAPE '\\'
          GROUP BY 1, 2
          ORDER BY max(CASE WHEN lower(t) = lower($2) THEN 4 WHEN lower(t) LIKE lower($3) || '%' ESCAPE '\\' THEN 2 ELSE 0 END) DESC, count(DISTINCT p.id) DESC, t, family
          LIMIT $4`,
        [orgId, words.text, words.like, limit],
      );
      return rows.map((r) => ({ tag: r.tag, family: r.family, problems: Number(r.problems) }));
    });
  }

  /**
   * For each list of pattern words (lower case, hyphenated), how many problems of DSA Problems have a tag one of its words
   * names, in the lists' order: every list in one query. Each distinct tag is turned into its slug once, not once a
   * problem it is on.
   */
  async patternsProblems(orgId: OrgId, lists: readonly (readonly string[])[]): Promise<readonly number[]> {
    if (lists.every((words) => words.length === 0)) return lists.map(() => 0);
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ i: string | number; n: string | number }>(
        `WITH tags AS MATERIALIZED (SELECT t AS tag, ${TAG_SLUG} AS slug
                         FROM (SELECT DISTINCT unnest(p.tags) AS t FROM practice_problems p WHERE p.org_id = $1 AND p.published) every_tag),
              lists AS (SELECT l.i, array_agg(tags.tag) AS tags
                          FROM jsonb_array_elements($2::jsonb) WITH ORDINALITY AS l(words, i) JOIN tags ON l.words ? tags.slug
                         GROUP BY l.i)
         SELECT lists.i, (SELECT count(*) FROM practice_problems p WHERE p.org_id = $1 AND p.published AND ${familySql("p.slug")} = 'dsa' AND p.tags && lists.tags) AS n FROM lists`,
        [orgId, JSON.stringify(lists)],
      );
      const of = new Map(rows.map((r) => [Number(r.i), Number(r.n)]));
      return lists.map((_, i) => of.get(i + 1) ?? 0);
    });
  }

  /** How many published problems have a tag one of these pattern words name (lower case, hyphenated). */
  async patternProblems(orgId: OrgId, words: readonly string[]): Promise<number> {
    return (await this.patternsProblems(orgId, [words]))[0]!;
  }

  /** Companies by name or address, with the published problems they were reported asking since `since` (an IST day). */
  async companies(orgId: OrgId, words: SearchWords, since: string, limit: number): Promise<readonly SearchCompanyRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ slug: string; name: string; problems: string | number }>(
        `SELECT slug, name, problems FROM (
           SELECT c.slug, c.name,
                  (CASE WHEN lower(c.name) = lower($2) THEN 4 WHEN lower(c.name) LIKE lower($3) || '%' ESCAPE '\\' THEN 2 ELSE 0 END) AS rank,
                  (SELECT count(DISTINCT r.problem_id) FROM prep_company_reports r
                     JOIN practice_problems p ON p.org_id = r.org_id AND p.id = r.problem_id AND p.published AND ${familySql("p.slug")} = 'dsa'
                    WHERE r.org_id = c.org_id AND r.company_id = c.id AND r.reported_on >= $4::date) AS problems
             FROM prep_companies c
            WHERE c.org_id = $1 AND (c.name ILIKE '%' || $3 || '%' ESCAPE '\\' OR c.slug ILIKE '%' || $3 || '%' ESCAPE '\\')
         ) found
         ORDER BY rank DESC, problems DESC, name
         LIMIT $5`,
        [orgId, words.text, words.like, since, limit],
      );
      return rows.map((r) => ({ slug: r.slug, name: r.name, problems: Number(r.problems) }));
    });
  }

  /**
   * Published courses, sheets and roadmaps of the site's catalog (0099) by title, best first; null while the site has
   * no catalog rows at all (it is served the built-in one, which the caller searches).
   */
  async catalog(orgId: OrgId, words: SearchWords, limit: number): Promise<readonly SearchCatalogRow[] | null> {
    // Whether the site has rows at all (a draft counts, which only staff's scope sees) is asked at the same time, not before.
    const [any, found] = await Promise.all([this.#hasCatalog(orgId), this.#catalogRows(orgId, words, limit)]);
    return any ? found : null;
  }

  async #hasCatalog(orgId: OrgId): Promise<boolean> {
    const rows = await learnScoped(this.#sql, practiceStaff(orgId), (tx) =>
      tx.query<{ any: boolean }>(`SELECT EXISTS (SELECT 1 FROM learn_catalog_nodes WHERE org_id = $1) AS any`, [orgId]),
    );
    return rows[0]?.any === true;
  }

  async #catalogRows(orgId: OrgId, words: SearchWords, limit: number): Promise<readonly SearchCatalogRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ slug: string; kind: "course" | "sheet" | "roadmap"; title: string; text_language: string; translations: unknown }>(
        `SELECT slug, kind, title, text_language, translations FROM (
           SELECT n.slug, n.kind, n.title, n.text_language, n.translations, n.position, ${RANK("n", NODE("n"), "$2", "$3")} AS rank
             FROM learn_catalog_nodes n
            WHERE n.org_id = $1 AND n.published AND n.slug IS NOT NULL AND n.kind IN ('course', 'sheet', 'roadmap')
              -- As the catalog's own pages: a roadmap is there once the hub it is under is.
              AND (n.parent_id IS NULL OR EXISTS (SELECT 1 FROM learn_catalog_nodes up WHERE up.org_id = n.org_id AND up.id = n.parent_id AND up.published)) AND ${MATCH("n", NODE("n"), "$2", "$3")}
         ) found
         ORDER BY rank DESC, position, slug
         LIMIT $4`,
        [orgId, words.text, words.like, limit],
      );
      return rows.map((r) => ({ slug: r.slug, kind: r.kind, title: r.title, titles: titlesOf(r.title, r.text_language, r.translations) }));
    });
  }
  // ---- end L5b ----
}
