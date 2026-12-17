import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { LearnSettingsStore } from "./learn-settings-store.js";
import { practiceLearner, practiceStaff, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Learn's global search (migration 0100's title indexes; TUF-PARITY-PLAN §2 item 3; docs/learn/launch/tp1/map-problem.md
 * §3.2): per type one query over titles in English and Hinglish (`to_tsvector('simple', title || ' ' ||
 * translations->'hi-Latn'->>'title')`, no extension), ranked exact > prefix > words, in the learner's scope so only
 * what is published is found.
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

/** A row's titles by language: its own, and each translation's `title`. */
function titlesOf(title: string, language: string, translations: unknown): SearchTitles {
  const out: Partial<Record<"en" | "hi-Latn", string>> = {};
  for (const lang of ["en", "hi-Latn"] as const) {
    const t = json(json(translations)[lang])["title"];
    if (typeof t === "string" && t.length > 0) out[lang] = t;
  }
  if (language === "en" || language === "hi-Latn") out[language] = title;
  return out;
}

/** A title column and its translations' titles, matched and ranked (exact 4, prefix 2, words by ts_rank). */
const HG = (t: string) => `coalesce(${t}.translations -> 'hi-Latn' ->> 'title', '')`;
const EN = (t: string) => `coalesce(${t}.translations -> 'en' ->> 'title', '')`;
const VECTOR = (t: string) => `to_tsvector('simple'::regconfig, ${t}.title || ' ' || ${HG(t)})`;
const MATCH = (t: string, text: string, like: string) =>
  `(${t}.title ILIKE '%' || ${like} || '%' ESCAPE '\\' OR ${HG(t)} ILIKE '%' || ${like} || '%' ESCAPE '\\' OR ${EN(t)} ILIKE '%' || ${like} || '%' ESCAPE '\\'
    OR ${VECTOR(t)} @@ websearch_to_tsquery('simple'::regconfig, ${text}))`;
const RANK = (t: string, text: string, like: string) =>
  `((CASE WHEN lower(${text}) IN (lower(${t}.title), lower(${HG(t)}), lower(${EN(t)})) THEN 4 ELSE 0 END)
    + (CASE WHEN lower(${t}.title) LIKE lower(${like}) || '%' ESCAPE '\\' OR lower(${HG(t)}) LIKE lower(${like}) || '%' ESCAPE '\\' OR lower(${EN(t)}) LIKE lower(${like}) || '%' ESCAPE '\\' THEN 2 ELSE 0 END)
    + ts_rank(${VECTOR(t)}, websearch_to_tsquery('simple'::regconfig, ${text})))`;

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
        translations: unknown;
        difficulty: "easy" | "medium" | "hard";
        kind: string | null;
        language: string | null;
        languages: unknown;
        status: "solved" | "attempted" | null;
      }>(
        `SELECT slug, title, text_language, translations, difficulty, kind, language, languages, status FROM (
           SELECT p.slug, p.title, p.text_language, p.translations, p.difficulty, x.kind, x.language, x.languages, p.position, p.created_at,
                  ${RANK("p", "$2", "$3")} AS rank,
                  CASE WHEN $5::text = '' THEN NULL
                       WHEN EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = p.org_id AND s.learner_id = $5 AND s.problem_id = p.id AND s.status = 'passed') THEN 'solved'
                       WHEN EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = p.org_id AND s.learner_id = $5 AND s.problem_id = p.id) THEN 'attempted'
                  END AS status
             FROM practice_problems p CROSS JOIN LATERAL jsonb_to_record(p.question) AS x(kind text, language text, languages jsonb)
            WHERE p.org_id = $1 AND p.published
              AND (${MATCH("p", "$2", "$3")} OR lower($2) = ANY (SELECT lower(t) FROM unnest(p.tags) AS t))
         ) found
         ORDER BY rank DESC, position, created_at
         LIMIT $4`,
        [orgId, words.text, words.like, limit, learnerId ?? ""],
      );
      return rows.map((r) => {
        const listed = Array.isArray(r.languages) ? (r.languages as string[]) : typeof r.languages === "string" ? (JSON.parse(r.languages) as string[]) : [];
        const languages = r.kind !== "code" ? [] : listed.length > 0 ? listed : r.language === null ? [] : [r.language];
        return { slug: r.slug, title: r.title, titles: titlesOf(r.title, r.text_language, r.translations), difficulty: r.difficulty, kind: r.kind ?? "code", languages, status: r.status };
      });
    });
  }

  /** Published lessons by title (either language), best first. A premium lesson's title is found; its body stays behind its lock. */
  async lessons(orgId: OrgId, words: SearchWords, limit: number): Promise<readonly SearchLessonRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ slug: string; title: string; text_language: string; translations: unknown; est_minutes: number }>(
        `SELECT slug, title, text_language, translations, est_minutes FROM (
           SELECT l.slug, l.title, l.text_language, l.translations, l.est_minutes, ${RANK("l", "$2", "$3")} AS rank
             FROM prep_lessons l
            WHERE l.org_id = $1 AND l.published AND ${MATCH("l", "$2", "$3")}
         ) found
         ORDER BY rank DESC, title, slug
         LIMIT $4`,
        [orgId, words.text, words.like, limit],
      );
      return rows.map((r) => ({ slug: r.slug, title: r.title, titles: titlesOf(r.title, r.text_language, r.translations), estMinutes: Number(r.est_minutes) }));
    });
  }

  /** Tags of published problems holding the words, with how many problems have each: exact, then prefix, then the most used. */
  async tags(orgId: OrgId, words: SearchWords, limit: number): Promise<readonly SearchTagRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ tag: string; problems: string | number }>(
        `SELECT t AS tag, count(DISTINCT p.id) AS problems
           FROM practice_problems p CROSS JOIN LATERAL unnest(p.tags) AS t
          WHERE p.org_id = $1 AND p.published AND t ILIKE '%' || $3 || '%' ESCAPE '\\'
          GROUP BY t
          ORDER BY max(CASE WHEN lower(t) = lower($2) THEN 4 WHEN lower(t) LIKE lower($3) || '%' ESCAPE '\\' THEN 2 ELSE 0 END) DESC, count(DISTINCT p.id) DESC, t
          LIMIT $4`,
        [orgId, words.text, words.like, limit],
      );
      return rows.map((r) => ({ tag: r.tag, problems: Number(r.problems) }));
    });
  }

  /** How many published problems have a tag one of these pattern words name (lower case, hyphenated). */
  async patternProblems(orgId: OrgId, words: readonly string[]): Promise<number> {
    if (words.length === 0) return 0;
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ n: string | number }>(
        `SELECT count(*) AS n FROM practice_problems p
          WHERE p.org_id = $1 AND p.published AND EXISTS (SELECT 1 FROM unnest(p.tags) AS t WHERE ${TAG_SLUG} = ANY ($2::text[]))`,
        [orgId, [...words]],
      );
      return Number(rows[0]?.n ?? 0);
    });
  }

  /** Companies by name or address, with the published problems they were reported asking since `since` (an IST day). */
  async companies(orgId: OrgId, words: SearchWords, since: string, limit: number): Promise<readonly SearchCompanyRow[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ slug: string; name: string; problems: string | number }>(
        `SELECT slug, name, problems FROM (
           SELECT c.slug, c.name,
                  (CASE WHEN lower(c.name) = lower($2) THEN 4 WHEN lower(c.name) LIKE lower($3) || '%' ESCAPE '\\' THEN 2 ELSE 0 END) AS rank,
                  (SELECT count(DISTINCT r.problem_id) FROM prep_company_reports r
                     JOIN practice_problems p ON p.org_id = r.org_id AND p.id = r.problem_id AND p.published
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
    const any = await learnScoped(this.#sql, practiceStaff(orgId), (tx) =>
      tx.query<{ any: boolean }>(`SELECT EXISTS (SELECT 1 FROM learn_catalog_nodes WHERE org_id = $1) AS any`, [orgId]),
    );
    if (any[0]?.any !== true) return null;
    return learnScoped(this.#sql, practiceLearner(orgId, null), async (tx) => {
      const rows = await tx.query<{ slug: string; kind: "course" | "sheet" | "roadmap"; title: string; text_language: string; translations: unknown }>(
        `SELECT slug, kind, title, text_language, translations FROM (
           SELECT n.slug, n.kind, n.title, n.text_language, n.translations, n.position, ${RANK("n", "$2", "$3")} AS rank
             FROM learn_catalog_nodes n
            WHERE n.org_id = $1 AND n.published AND n.slug IS NOT NULL AND n.kind IN ('course', 'sheet', 'roadmap') AND ${MATCH("n", "$2", "$3")}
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
