import type { LabCell, LabDataView, LabLevel, LabSubject, OrgId, TextLanguage } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Labs (migration 0156; docs/learn/DATA-LABS.md): what is published, each learner's notebook in a lab, and where they
 * stand in its activities.
 *
 * Our answers and the second table stand in `learn_lab_versions`, which no learner's scope can read: the service
 * (packages/api learn-labs.ts) reads it as staff and shapes what a page shows. A learner reads their own rows; every
 * write is in staff's scope, by the service.
 */
const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));

/** What the lists say of it, in another language; a skill and tables only where it was published with them. */
export type LabTexts = Partial<Readonly<Record<TextLanguage, { readonly title: string; readonly summary: string; readonly skill?: string; readonly tables?: readonly LabDataView[] }>>>;
export interface LabRow {
  readonly id: string;
  readonly version: number;
  readonly title: string;
  readonly summary: string;
  readonly textLanguage: TextLanguage;
  /** Its title, summary, skill and tables in other languages. */
  readonly texts: LabTexts;
  readonly subject: LabSubject;
  readonly level: LabLevel;
  readonly minutes: number;
  /** The ids of its activities, in order. */
  readonly activities: readonly string[];
  /** Null for one published before migration 0159, until its next version. */
  readonly track: string | null;
  readonly skill: string | null;
  readonly tables: readonly LabDataView[];
  readonly published: boolean;
}
export interface LabDraft extends Omit<LabRow, "published"> {
  /** The whole of it, as its content was checked, and what its gates made. */
  readonly item: object;
  readonly built: object;
}
/** A learner's notebook in a lab. */
export interface LabWorkRow {
  readonly labId: string;
  readonly cells: readonly LabCell[];
  readonly saves: number;
  readonly startedAt: string;
  /** When they last worked in it. */
  readonly updatedAt: string;
  readonly finishedAt: string | null;
}
export interface LabStepRow {
  readonly labId: string;
  readonly activityId: string;
  readonly tries: number;
  readonly hints: number;
  readonly answerAt: string | null;
  readonly rightAt: string | null;
  /** Their best score, and what it was scored on; null where nothing is scored, or none was before our answer was opened. */
  readonly score: number | null;
  readonly scoreKey: string | null;
  /** When our answer was opened at all, before theirs was right or after. */
  readonly seenAt: string | null;
}
/** One place on a lab's board; whose it is stays with the service. */
export interface LabScoreRow {
  readonly learnerId: string;
  readonly score: number;
}
/** A lab for staff: how it is used. */
export interface LabUse {
  readonly id: string;
  readonly learners: number;
  readonly finished: number;
}
/** One activity for staff: how learners fare in it, so that one too hard, or badly asked, is seen. */
export interface LabActivityUse {
  readonly id: string;
  /** Learners who checked it, had it right, opened a hint, and opened our answer before theirs was right. */
  readonly tried: number;
  readonly right: number;
  readonly hinted: number;
  readonly helped: number;
  /** Checks a learner needed until it was right, on average; null before anyone had it right by a check. */
  readonly tries: number | null;
  /** Learners who have not finished, and whose first activity still to do this is. */
  readonly stopped: number;
}

interface LabSql {
  id: string; version: number; title: string; summary: string; text_language: TextLanguage; translations: LabTexts; subject: LabSubject; level: LabLevel; minutes: number; activities: string[]; track: string | null; skill: string | null; tables: LabDataView[]; published: boolean;
}
const LAB = "id, version, title, summary, text_language, translations, subject, level, minutes, activities, track, skill, tables, published";
const toLab = ({ text_language, translations, ...r }: LabSql): LabRow => ({ ...r, textLanguage: text_language, texts: translations });
interface WorkSql {
  lab_id: string; cells: LabCell[]; saves: number; started_at: string | Date; updated_at: string | Date; finished_at: string | Date | null;
}
const WORK = "lab_id, cells, saves, started_at, updated_at, finished_at";
const toWork = (r: WorkSql): LabWorkRow => ({ labId: r.lab_id, cells: r.cells, saves: r.saves, startedAt: iso(r.started_at), updatedAt: iso(r.updated_at), finishedAt: isoOrNull(r.finished_at) });
interface StepSql {
  lab_id: string; activity_id: string; tries: number; hints: number; answer_at: string | Date | null; right_at: string | Date | null; score: number | null; score_key: string | null; seen_at: string | Date | null;
}
const STEP = "lab_id, activity_id, tries, hints, answer_at, right_at, score, score_key, seen_at";
const toStep = (r: StepSql): LabStepRow => ({ labId: r.lab_id, activityId: r.activity_id, tries: r.tries, hints: r.hints, answerAt: isoOrNull(r.answer_at), rightAt: isoOrNull(r.right_at), score: r.score, scoreKey: r.score_key, seenAt: isoOrNull(r.seen_at) });

/** What happens to one activity: a check that was right or not (with its score, where it has one), one more hint of so many, or our answer opened. */
export type LabStepChange = { readonly check: boolean; readonly score?: { readonly value: number; readonly key: string; readonly lower: boolean } | undefined } | { readonly hint: number } | { readonly answer: true };

/** Whether a check's score takes the place of the one kept: the first on these answers, or a better one, and none once our answer was opened. $12: less is better. */
const BETTER = `(excluded.score IS NOT NULL AND s.seen_at IS NULL AND (s.score IS NULL OR s.score_key IS DISTINCT FROM excluded.score_key OR CASE WHEN $12 THEN excluded.score < s.score ELSE excluded.score > s.score END))`;

export class LearnLabsStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }
  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceStaff(orgId), fn);
  }
  #own<T>(orgId: OrgId, learnerId: string, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceLearner(orgId, learnerId), fn);
  }

  // --- what is published -------------------------------------------------------------------------------------------------

  /** Publishes a version: its card, and the whole of it beside the versions before. One staff took off the list stays off. */
  async save(orgId: OrgId, d: LabDraft): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      await tx.query(
        `INSERT INTO learn_labs AS l (org_id, id, version, position, title, summary, text_language, translations, subject, level, minutes, activities, track, skill, tables)
         VALUES ($1, $2, $3, (SELECT coalesce(max(position), 0) + 1 FROM learn_labs WHERE org_id = $1), $4, $5, $6, $7::jsonb, $8, $9, $10, $11::text[], $12, $13, $14::jsonb)
         ON CONFLICT (org_id, id) DO UPDATE SET version = excluded.version, title = excluded.title, summary = excluded.summary, text_language = excluded.text_language,
           translations = excluded.translations, subject = excluded.subject, level = excluded.level, minutes = excluded.minutes, activities = excluded.activities, track = excluded.track, skill = excluded.skill, tables = excluded.tables, updated_at = now()`,
        [orgId, d.id, d.version, d.title, d.summary, d.textLanguage, JSON.stringify(d.texts), d.subject, d.level, d.minutes, [...d.activities], d.track, d.skill, JSON.stringify(d.tables)],
      );
      await tx.query(
        `INSERT INTO learn_lab_versions (org_id, lab_id, version, item, built) VALUES ($1, $2, $3, $4::jsonb, $5::jsonb)
         ON CONFLICT (org_id, lab_id, version) DO UPDATE SET item = excluded.item, built = excluded.built`,
        [orgId, d.id, d.version, JSON.stringify(d.item), JSON.stringify(d.built)],
      );
    });
  }

  /** The labs learners see, in the order they came; for staff, `all`. */
  async labs(orgId: OrgId, { all = false }: { readonly all?: boolean } = {}): Promise<readonly LabRow[]> {
    return this.#staff(orgId, async (tx) => (await tx.query<LabSql>(`SELECT ${LAB} FROM learn_labs WHERE org_id = $1 AND (published OR $2) ORDER BY position, id`, [orgId, all])).map(toLab));
  }

  /** A version whole: our answers, the second table, and what our answers make are in it. */
  async version(orgId: OrgId, id: string, version: number): Promise<{ readonly item: unknown; readonly built: unknown } | null> {
    return this.#staff(orgId, async (tx) => (await tx.query<{ item: unknown; built: unknown }>(`SELECT item, built FROM learn_lab_versions WHERE org_id = $1 AND lab_id = $2 AND version = $3`, [orgId, id, version]))[0] ?? null);
  }

  /** Puts a lab on learners' list or takes it off; false when there is none. */
  async publish(orgId: OrgId, id: string, published: boolean): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query(`UPDATE learn_labs SET published = $3, updated_at = now() WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id, published])).length > 0);
  }

  async use(orgId: OrgId): Promise<readonly LabUse[]> {
    return this.#staff(orgId, (tx) =>
      tx.query<LabUse & Record<string, unknown>>(`SELECT lab_id AS id, count(*)::int AS learners, count(finished_at)::int AS finished FROM learn_lab_work WHERE org_id = $1 GROUP BY lab_id`, [orgId]),
    );
  }

  /** How learners fare in each of a lab's activities, in the order given. */
  async activityUse(orgId: OrgId, labId: string, activities: readonly string[]): Promise<readonly LabActivityUse[]> {
    return this.#staff(orgId, (tx) =>
      tx.query<LabActivityUse & Record<string, unknown>>(
        `WITH steps AS (
           SELECT activity_id, count(*) FILTER (WHERE tries > 0)::int AS tried, count(right_at)::int AS "right", count(*) FILTER (WHERE hints > 0)::int AS hinted, count(answer_at)::int AS helped,
             round(avg(tries) FILTER (WHERE right_at IS NOT NULL AND tries > 0), 1)::float8 AS tries
           FROM learn_lab_steps WHERE org_id = $1 AND lab_id = $2 GROUP BY activity_id
         ), stopped AS (
           SELECT next.id, count(*)::int AS n FROM learn_lab_work w CROSS JOIN LATERAL (
             SELECT a.id FROM unnest($3::text[]) WITH ORDINALITY AS a (id, at)
             WHERE NOT EXISTS (SELECT 1 FROM learn_lab_steps s WHERE s.org_id = w.org_id AND s.learner_id = w.learner_id AND s.lab_id = w.lab_id AND s.activity_id = a.id AND s.right_at IS NOT NULL)
             ORDER BY a.at LIMIT 1
           ) next WHERE w.org_id = $1 AND w.lab_id = $2 AND w.finished_at IS NULL GROUP BY next.id
         )
         SELECT a.id, coalesce(s.tried, 0) AS tried, coalesce(s."right", 0) AS "right", coalesce(s.hinted, 0) AS hinted, coalesce(s.helped, 0) AS helped, s.tries, coalesce(p.n, 0) AS stopped
         FROM unnest($3::text[]) WITH ORDINALITY AS a (id, at) LEFT JOIN steps s ON s.activity_id = a.id LEFT JOIN stopped p ON p.id = a.id ORDER BY a.at`,
        [orgId, labId, [...activities]],
      ),
    );
  }

  // --- a learner's work -----------------------------------------------------------------------------------------------------

  /** The learner's notebooks: of one lab, or of all of them, then without their cells. */
  async work(orgId: OrgId, learnerId: string, labId: string | null = null): Promise<readonly LabWorkRow[]> {
    return this.#own(orgId, learnerId, async (tx) =>
      (await tx.query<WorkSql>(`SELECT lab_id, CASE WHEN $3::text IS NULL THEN '[]'::jsonb ELSE cells END AS cells, saves, started_at, updated_at, finished_at FROM learn_lab_work WHERE org_id = $1 AND learner_id = $2 AND ($3::text IS NULL OR lab_id = $3)`, [orgId, learnerId, labId])).map(toWork),
    );
  }
  async steps(orgId: OrgId, learnerId: string, labId: string | null = null): Promise<readonly LabStepRow[]> {
    return this.#own(orgId, learnerId, async (tx) => (await tx.query<StepSql>(`SELECT ${STEP} FROM learn_lab_steps WHERE org_id = $1 AND learner_id = $2 AND ($3::text IS NULL OR lab_id = $3)`, [orgId, learnerId, labId])).map(toStep));
  }

  /** Every learner's best score in an activity they have right, on the answers `key` names. */
  async scores(orgId: OrgId, labId: string, activityId: string, key: string): Promise<readonly LabScoreRow[]> {
    return this.#staff(orgId, (tx) =>
      tx.query<LabScoreRow & Record<string, unknown>>(`SELECT learner_id AS "learnerId", score FROM learn_lab_steps WHERE org_id = $1 AND lab_id = $2 AND activity_id = $3 AND score_key = $4 AND score IS NOT NULL AND right_at IS NOT NULL`, [orgId, labId, activityId, key]),
    );
  }

  /**
   * Keeps the learner's cells; the first save begins their work. `saves`: how many the page had seen when it wrote these
   * (0 before there were any); null when another page has saved since.
   */
  async saveCells(orgId: OrgId, learnerId: string, labId: string, given: { readonly cells: readonly LabCell[]; readonly saves: number }, now: Date): Promise<LabWorkRow | null> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<WorkSql>(
        `INSERT INTO learn_lab_work AS w (org_id, learner_id, lab_id, cells, saves, started_at, updated_at) SELECT $1, $2, $3, $4::jsonb, 1, $6, $6 WHERE $5 = 0 OR EXISTS (SELECT 1 FROM learn_lab_work WHERE org_id = $1 AND learner_id = $2 AND lab_id = $3)
         ON CONFLICT (org_id, learner_id, lab_id) DO UPDATE SET cells = excluded.cells, saves = w.saves + (w.cells <> excluded.cells)::int, updated_at = excluded.updated_at WHERE w.saves = $5 RETURNING ${WORK}`,
        [orgId, learnerId, labId, JSON.stringify(given.cells), given.saves, now],
      );
      return row === undefined ? null : toWork(row);
    });
  }

  /**
   * One activity's step, and whether that was the last of `all`. A check after it was right counts no more, and our
   * answer opened after it says nothing. Work that has no cells saved yet begins with `cells`.
   */
  async step(orgId: OrgId, learnerId: string, labId: string, activityId: string, change: LabStepChange, all: readonly string[], cells: readonly LabCell[], now: Date): Promise<{ readonly step: LabStepRow; readonly finishedAt: string | null }> {
    return this.#staff(orgId, async (tx) => {
      const mine = [orgId, learnerId, labId];
      await tx.query(`INSERT INTO learn_lab_work (org_id, learner_id, lab_id, cells, started_at, updated_at) VALUES ($1, $2, $3, $4::jsonb, $5, $5) ON CONFLICT DO NOTHING`, [...mine, JSON.stringify(cells), now]);
      // Two checks at once wait for each other here.
      await tx.query(`SELECT 1 FROM learn_lab_work WHERE org_id = $1 AND learner_id = $2 AND lab_id = $3 FOR UPDATE`, mine);
      const [tries, right, hint, answer] = ["check" in change ? 1 : 0, "check" in change && change.check, "hint" in change ? change.hint : 0, "answer" in change];
      const score = "check" in change ? change.score : undefined;
      const [row] = await tx.query<StepSql>(
        `INSERT INTO learn_lab_steps AS s (org_id, learner_id, lab_id, activity_id, tries, hints, answer_at, right_at, updated_at, seen_at, score, score_key, score_at)
         VALUES ($1, $2, $3, $4, $5, $6, CASE WHEN $7 THEN $9::timestamptz END, CASE WHEN $8 THEN $9::timestamptz END, $9, CASE WHEN $7 THEN $9::timestamptz END, $10::float8, $11::text, CASE WHEN $10::float8 IS NOT NULL THEN $9::timestamptz END)
         ON CONFLICT (org_id, learner_id, lab_id, activity_id) DO UPDATE SET
           tries = s.tries + CASE WHEN s.right_at IS NULL THEN excluded.tries ELSE 0 END,
           hints = greatest(s.hints, excluded.hints),
           answer_at = CASE WHEN s.right_at IS NULL THEN coalesce(s.answer_at, excluded.answer_at) ELSE s.answer_at END,
           right_at = coalesce(s.right_at, excluded.right_at), updated_at = excluded.updated_at, seen_at = coalesce(s.seen_at, excluded.seen_at),
           ${["score", "score_key", "score_at"].map((c) => `${c} = CASE WHEN ${BETTER} THEN excluded.${c} ELSE s.${c} END`).join(", ")}
         RETURNING ${STEP}`,
        [...mine, activityId, tries, hint, answer, right, now, score?.value ?? null, score?.key ?? null, score?.lower ?? false],
      );
      const [done] = await tx.query<{ finished_at: string | Date | null }>(
        `UPDATE learn_lab_work SET updated_at = $4, finished_at = coalesce(finished_at, CASE WHEN (SELECT count(*) FROM learn_lab_steps WHERE org_id = $1 AND learner_id = $2 AND lab_id = $3 AND right_at IS NOT NULL AND activity_id = ANY($5::text[])) = cardinality($5::text[]) THEN $4::timestamptz END)
         WHERE org_id = $1 AND learner_id = $2 AND lab_id = $3 RETURNING finished_at`,
        [...mine, now, [...all]],
      );
      return { step: toStep(row!), finishedAt: isoOrNull(done!.finished_at) };
    });
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_LABS_DATA: LearnerDataPart = {
  key: "labs",
  // Its steps go with each notebook (ON DELETE CASCADE).
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_lab_work WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const mine = [orgId, learnerId];
    const work = await tx.query<WorkSql & { title: string }>(`SELECT w.*, l.title FROM learn_lab_work w JOIN learn_labs l ON l.org_id = w.org_id AND l.id = w.lab_id WHERE w.org_id = $1 AND w.learner_id = $2 ORDER BY w.started_at LIMIT 1000`, mine);
    const steps = await tx.query<StepSql>(`SELECT ${STEP} FROM learn_lab_steps WHERE org_id = $1 AND learner_id = $2 ORDER BY lab_id, updated_at LIMIT 20000`, mine);
    if (work.length === 0) return null;
    return work.map((w) => ({
      lab: w.title,
      startedAt: iso(w.started_at),
      finishedAt: isoOrNull(w.finished_at),
      cells: w.cells,
      activities: steps.filter((s) => s.lab_id === w.lab_id).map((s) => ({ activity: s.activity_id, tries: s.tries, hints: s.hints, answerOpenedAt: isoOrNull(s.seen_at ?? s.answer_at), rightAt: isoOrNull(s.right_at), bestScore: s.score })),
    }));
  },
};
