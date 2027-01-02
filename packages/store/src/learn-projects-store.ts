import { newestText } from "./learn-export-text.js";
import type { OrgId, ProjectCheckResult, ProjectDifficulty, ProjectEdit, ProjectKind, ProjectLook, TextLanguage } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { BOARD_FROM, BOARD_SHOWN } from "./learn-social-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Projects (migration 0155; docs/learn/PROJECTS-PLAN.md §6): what is published, learners' runs with the server's clock,
 * and what they sent for points.
 *
 * A version's checks and answers stand in `learn_project_versions`, which no learner's scope can read: the service
 * (packages/api learn-projects.ts) reads it as staff and shapes what a page shows. A learner reads their own rows; every
 * write is in staff's scope, by the service, whose clock it is.
 */
const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));

/** A learner's files by their path. */
export type ProjectFiles = Readonly<Record<string, string>>;
export type ProjectTexts = Partial<Readonly<Record<TextLanguage, { readonly title: string; readonly summary: string }>>>;

export interface ProjectRow {
  readonly id: string;
  readonly version: number;
  readonly title: string;
  readonly summary: string;
  readonly textLanguage: TextLanguage;
  /** Its title and summary in other languages. */
  readonly texts: ProjectTexts;
  readonly kind: ProjectKind;
  readonly difficulty: ProjectDifficulty;
  readonly minutes: number;
  readonly topics: readonly string[];
  readonly languages: readonly string[];
  readonly published: boolean;
}
export interface ProjectDraft extends Omit<ProjectRow, "published"> {
  /** The whole of it, as its content was checked. */
  readonly item: object;
}

export interface ProjectRun {
  readonly id: string;
  readonly projectId: string;
  readonly version: number;
  readonly language: string;
  readonly startedAt: string;
  readonly endsAt: string;
  readonly extended: number;
  /** When its clock stopped; null while it runs. */
  readonly finishedAt: string | null;
  readonly closedAt: string | null;
  readonly files: ProjectFiles;
  readonly saves: number;
  readonly referenceAt: string | null;
}
export interface ProjectSubmission {
  readonly id: string;
  readonly runId: string;
  readonly createdAt: string;
  readonly sentBy: "learner" | "clock";
  /** Empty where only its result is asked for. */
  readonly files: ProjectFiles;
  readonly late: boolean;
  readonly afterReference: boolean;
  /** Sahayak had answered in its run before it was sent. */
  readonly withAi: boolean;
  /** Null until it is judged. */
  readonly points: number | null;
  readonly checks: readonly ProjectCheckResult[];
}
export interface ProjectWord {
  readonly question: number;
  readonly answer: string;
  readonly mark: number | null;
}
/** A project for staff: how it is used. */
export interface ProjectUse {
  readonly id: string;
  readonly learners: number;
  readonly runs: number;
  readonly solved: number;
}

/** Why a change to a run was not made. */
export type ProjectRunRefusal = "not_found" | "over" | "stale" | "no_more_time" | "waiting" | "too_many";
/** Why Sahayak was not asked, or a yes or no not taken. `asking`: it still answers. `undecided`: its last change waits. `moved`: the file is not as it was. */
export type ProjectAskRefusal = ProjectRunRefusal | "asking" | "undecided" | "no_asks" | "no_asks_today" | "spent" | "decided" | "moved";
type Changed<T> = T | { readonly refused: ProjectRunRefusal };
const refused = (why: ProjectRunRefusal) => ({ refused: why }) as const;
const notAsked = (why: ProjectAskRefusal) => ({ refused: why }) as const;

interface ProjectSql {
  id: string; version: number; title: string; summary: string; text_language: TextLanguage; translations: ProjectTexts; kind: ProjectKind; difficulty: ProjectDifficulty; minutes: number; topics: string[]; languages: string[]; published: boolean;
}
const PROJECT = "id, version, title, summary, text_language, translations, kind, difficulty, minutes, topics, languages, published";
const toProject = ({ text_language, translations, ...r }: ProjectSql): ProjectRow => ({ ...r, textLanguage: text_language, texts: translations });

interface RunSql {
  id: string; project_id: string; version: number; language: string; started_at: string | Date; ends_at: string | Date; extended: number; finished_at: string | Date | null; closed_at: string | Date | null; files: ProjectFiles; saves: number; reference_at: string | Date | null;
}
const RUN = "id, project_id, version, language, started_at, ends_at, extended, finished_at, closed_at, files, saves, reference_at";
const toRun = (r: RunSql): ProjectRun => ({
  id: r.id, projectId: r.project_id, version: r.version, language: r.language, startedAt: iso(r.started_at), endsAt: iso(r.ends_at), extended: r.extended,
  finishedAt: isoOrNull(r.finished_at), closedAt: isoOrNull(r.closed_at), files: r.files, saves: r.saves, referenceAt: isoOrNull(r.reference_at),
});

interface SubmissionSql {
  id: string; run_id: string; created_at: string | Date; sent_by: "learner" | "clock"; files: ProjectFiles; late: boolean; after_reference: boolean; with_ai: boolean; points: number | null; checks: ProjectCheckResult[];
}
const SUBMISSION = "id, run_id, created_at, sent_by, files, late, after_reference, with_ai, points, checks";
const toSubmission = (r: SubmissionSql): ProjectSubmission => ({
  id: r.id, runId: r.run_id, createdAt: iso(r.created_at), sentBy: r.sent_by, files: r.files, late: r.late, afterReference: r.after_reference, withAi: r.with_ai, points: r.points, checks: r.checks,
});

export interface ProjectAskChange {
  readonly path: string;
  readonly edits: readonly ProjectEdit[];
  readonly why: string;
}
/** A message to Sahayak and what came of it. */
export interface ProjectAsk {
  readonly n: number;
  readonly askedAt: string;
  readonly ask: string;
  readonly state: "working" | "answered" | "failed";
  readonly answer: string;
  readonly looked: readonly ProjectLook[];
  readonly change: ProjectAskChange | null;
  readonly said: "accepted" | "rejected" | null;
  readonly reason: string | null;
}
interface AskSql {
  n: number; asked_at: string | Date; ask: string; state: ProjectAsk["state"]; answer: string; looked: ProjectLook[]; change: ProjectAskChange | null; said: ProjectAsk["said"]; reason: string | null;
}
const ASK = "n, asked_at, ask, state, answer, looked, change, said, reason";
const toAsk = ({ asked_at, ...r }: AskSql): ProjectAsk => ({ ...r, askedAt: iso(asked_at) });

/** The most a learner may ask, and what it may cost (millionths of a dollar): in a run, and since the day began. */
export interface ProjectAskLimits {
  readonly asks: number;
  readonly cost: number;
  readonly day: { readonly from: Date; readonly asks: number; readonly cost: number };
  /** One that has worked since before this has no server behind it any more. */
  readonly gone: Date;
}
export interface ProjectAskUse {
  readonly asks: number;
  readonly asksToday: number;
  /** What the run or the day may cost is spent. */
  readonly spent: boolean;
}

export interface ProjectPlace {
  /** For the server alone, to mark their own row. */
  readonly learnerId: string;
  readonly rank: number;
  readonly name: string;
  readonly points: number;
  readonly seconds: number;
  readonly language: string;
}
export interface ProjectDone {
  readonly title: string;
  readonly kind: string;
  readonly difficulty: string;
  readonly language: string;
  readonly points: number;
  readonly at: string;
}
export interface ProjectVoteCounts {
  readonly helpful: { readonly yes: number; readonly of: number };
  readonly interview: { readonly yes: number; readonly of: number };
  readonly mine: { readonly helpful: boolean | null; readonly interview: boolean | null };
}

/** Submissions of one run: enough for any learner, and the judge is not one learner's. */
export const PROJECT_SUBMISSIONS = 60;

export class LearnProjectsStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }
  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceStaff(orgId), fn);
  }
  #own<T>(orgId: OrgId, learnerId: string, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceLearner(orgId, learnerId), fn);
  }

  // --- what is published -------------------------------------------------------------------------------------------------

  /** Publishes a version: its card, and the whole of it beside the versions before. One staff took off the list stays off. */
  async save(orgId: OrgId, d: ProjectDraft): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      await tx.query(
        `INSERT INTO learn_projects AS p (org_id, id, version, position, title, summary, text_language, translations, kind, difficulty, minutes, topics, languages)
         VALUES ($1, $2, $3, (SELECT coalesce(max(position), 0) + 1 FROM learn_projects WHERE org_id = $1), $4, $5, $6, $7::jsonb, $8, $9, $10, $11::text[], $12::text[])
         ON CONFLICT (org_id, id) DO UPDATE SET version = excluded.version, title = excluded.title, summary = excluded.summary, text_language = excluded.text_language,
           translations = excluded.translations, kind = excluded.kind, difficulty = excluded.difficulty, minutes = excluded.minutes, topics = excluded.topics,
           languages = excluded.languages, updated_at = now()`,
        [orgId, d.id, d.version, d.title, d.summary, d.textLanguage, JSON.stringify(d.texts), d.kind, d.difficulty, d.minutes, [...d.topics], [...d.languages]],
      );
      await tx.query(
        `INSERT INTO learn_project_versions (org_id, project_id, version, item) VALUES ($1, $2, $3, $4::jsonb)
         ON CONFLICT (org_id, project_id, version) DO UPDATE SET item = excluded.item`,
        [orgId, d.id, d.version, JSON.stringify(d.item)],
      );
    });
  }

  /** The projects learners see, in the order they came; for staff, `all`. */
  async projects(orgId: OrgId, { all = false }: { readonly all?: boolean } = {}): Promise<readonly ProjectRow[]> {
    return this.#staff(orgId, async (tx) => (await tx.query<ProjectSql>(`SELECT ${PROJECT} FROM learn_projects WHERE org_id = $1 AND (published OR $2) ORDER BY position, id`, [orgId, all])).map(toProject));
  }

  /** A version's item, whole: its hidden checks and its answer are in it. */
  async item(orgId: OrgId, id: string, version: number): Promise<unknown> {
    return this.#staff(orgId, async (tx) => (await tx.query<{ item: unknown }>(`SELECT item FROM learn_project_versions WHERE org_id = $1 AND project_id = $2 AND version = $3`, [orgId, id, version]))[0]?.item ?? null);
  }

  /** Puts a project on learners' list or takes it off; false when there is none. Runs of it go on. */
  async publish(orgId: OrgId, id: string, published: boolean): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query(`UPDATE learn_projects SET published = $3, updated_at = now() WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id, published])).length > 0);
  }

  async use(orgId: OrgId): Promise<readonly ProjectUse[]> {
    return this.#staff(orgId, async (tx) =>
      tx.query<ProjectUse & Record<string, unknown>>(
        `SELECT r.project_id AS id, count(DISTINCT r.learner_id)::int AS learners, count(*)::int AS runs,
                (count(DISTINCT r.learner_id) FILTER (WHERE EXISTS (SELECT 1 FROM learn_project_submissions s WHERE s.org_id = r.org_id AND s.run_id = r.id AND s.points = 100)))::int AS solved
           FROM learn_project_runs r WHERE r.org_id = $1 GROUP BY r.project_id`,
        [orgId],
      ),
    );
  }

  // --- runs ----------------------------------------------------------------------------------------------------------------

  /** Stops the clock of the learner's run whose time is up, at its own end: what they had is sent for them, unless it was sent already or never touched. */
  async #overdue(tx: SqlExecutor, orgId: OrgId, learnerId: string, now: Date): Promise<void> {
    const late = await tx.query<RunSql>(`SELECT ${RUN} FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL AND ends_at <= $3 FOR UPDATE`, [orgId, learnerId, now]);
    for (const run of late) {
      await tx.query(`UPDATE learn_project_runs SET finished_at = ends_at WHERE org_id = $1 AND id = $2`, [orgId, run.id]);
      await this.#step(tx, orgId, learnerId, run.id, new Date(run.ends_at), "clock");
      await this.#send(tx, orgId, learnerId, run, new Date(run.ends_at), "clock");
    }
  }

  async #step(tx: SqlExecutor, orgId: OrgId, learnerId: string, runId: string, at: Date, kind: string, detail: object = {}): Promise<void> {
    await tx.query(`INSERT INTO learn_project_steps (org_id, run_id, learner_id, at, kind, detail) VALUES ($1, $2, $3, $4, $5, $6::jsonb)`, [orgId, runId, learnerId, at, kind, JSON.stringify(detail)]);
  }

  /** Keeps the run's files as a submission. With `changed`, not those that were never touched or are the last one's, which then stands for them (null). */
  async #send(tx: SqlExecutor, orgId: OrgId, learnerId: string, run: RunSql, at: Date, by: "learner" | "clock", changed = true): Promise<ProjectSubmission | null> {
    if (changed) {
      if (run.saves === 0) return null;
      const [last] = await tx.query<{ same: boolean }>(`SELECT files = $3::jsonb AS same FROM learn_project_submissions WHERE org_id = $1 AND run_id = $2 ORDER BY created_at DESC, id LIMIT 1`, [orgId, run.id, JSON.stringify(run.files)]);
      if (last?.same === true) return null;
    }
    const [row] = await tx.query<SubmissionSql>(
      `INSERT INTO learn_project_submissions (org_id, id, run_id, learner_id, created_at, sent_by, files, late, after_reference, with_ai)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8,
         EXISTS (SELECT 1 FROM learn_project_runs WHERE org_id = $1 AND learner_id = $4 AND project_id = $9 AND reference_at IS NOT NULL),
         EXISTS (SELECT 1 FROM learn_project_asks a JOIN learn_project_runs r ON r.org_id = a.org_id AND r.id = a.run_id
                  WHERE r.org_id = $1 AND r.learner_id = $4 AND r.project_id = $9 AND a.state = 'answered' AND a.answered_at <= $5)) RETURNING ${SUBMISSION}`,
      [orgId, this.#newId(), run.id, learnerId, at, by, JSON.stringify(run.files), run.finished_at !== null, run.project_id],
    );
    await this.#step(tx, orgId, learnerId, run.id, at, "submit", { by });
    return toSubmission(row!);
  }

  /** The learner's runs, newest first: of every project, one, or the run with this id. A clock that ran out is stopped first. */
  async runs(orgId: OrgId, learnerId: string, now: Date, only: { readonly projectId?: string; readonly id?: string } = {}): Promise<readonly ProjectRun[]> {
    const read = (tx: SqlExecutor) =>
      tx.query<RunSql>(
        `SELECT ${RUN} FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND ($3::text IS NULL OR project_id = $3) AND ($4::text IS NULL OR id = $4) ORDER BY started_at DESC, id LIMIT 500`,
        [orgId, learnerId, only.projectId ?? null, only.id ?? null],
      );
    const rows = await this.#own(orgId, learnerId, read);
    if (!rows.some((r) => r.finished_at === null && new Date(r.ends_at) <= now)) return rows.map(toRun);
    return this.#staff(orgId, async (tx) => {
      await this.#overdue(tx, orgId, learnerId, now);
      return (await read(tx)).map(toRun);
    });
  }

  /** Runs the learner has started since `from`. */
  async started(orgId: OrgId, learnerId: string, from: Date): Promise<number> {
    return this.#own(orgId, learnerId, async (tx) => (await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND started_at >= $3`, [orgId, learnerId, from]))[0]!.n);
  }

  /**
   * Starts a run, or answers the one whose clock runs (of any project): two starts at once wait for each other, so they
   * make one. One that went on after its clock is closed by it. `most` since `from`: past it, refused `too_many`.
   */
  async start(
    orgId: OrgId,
    learnerId: string,
    want: { readonly projectId: string; readonly version: number; readonly language: string; readonly minutes: number; readonly files: ProjectFiles },
    at: Date,
    limit: { readonly from: Date; readonly most: number },
  ): Promise<Changed<{ readonly run: ProjectRun; readonly fresh: boolean }>> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`project-run:${orgId}:${learnerId}`]);
      await this.#overdue(tx, orgId, learnerId, at);
      const [under] = await tx.query<RunSql>(`SELECT ${RUN} FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL`, [orgId, learnerId]);
      if (under !== undefined) return { run: toRun(under), fresh: false };
      const [today] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND started_at >= $3`, [orgId, learnerId, limit.from]);
      if (today!.n >= limit.most) return refused("too_many");
      await tx.query(`UPDATE learn_project_runs SET closed_at = $3 WHERE org_id = $1 AND learner_id = $2 AND closed_at IS NULL`, [orgId, learnerId, at]);
      const [row] = await tx.query<RunSql>(
        `INSERT INTO learn_project_runs (org_id, id, learner_id, project_id, version, language, started_at, ends_at, files) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb) RETURNING ${RUN}`,
        [orgId, this.#newId(), learnerId, want.projectId, want.version, want.language, at, new Date(at.getTime() + want.minutes * 60_000), JSON.stringify(want.files)],
      );
      await this.#step(tx, orgId, learnerId, row!.id, at, "start", { language: want.language });
      return { run: toRun(row!), fresh: true };
    });
  }

  /** The learner's own run, held until the transaction ends, its clock stopped if its time is up. `open`: refused once it is closed. */
  async #held<T, R extends string = ProjectRunRefusal>(orgId: OrgId, learnerId: string, id: string, now: Date, open: boolean, fn: (tx: SqlExecutor, run: RunSql) => Promise<T | { readonly refused: R | ProjectRunRefusal }>): Promise<T | { readonly refused: R | ProjectRunRefusal }> {
    return this.#staff(orgId, async (tx) => {
      await this.#overdue(tx, orgId, learnerId, now);
      const [run] = await tx.query<RunSql>(`SELECT ${RUN} FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND id = $3 FOR UPDATE`, [orgId, learnerId, id]);
      if (run === undefined) return refused("not_found");
      return open && run.closed_at !== null ? refused("over") : fn(tx, run);
    });
  }

  /** `saves`: how many the page had seen when it wrote these; another page has saved since: refused `stale`. */
  async #write(tx: SqlExecutor, orgId: OrgId, run: RunSql, files: ProjectFiles, saves: number): Promise<RunSql | null> {
    if (run.saves !== saves) return null;
    const [row] = await tx.query<RunSql>(`UPDATE learn_project_runs SET files = $3::jsonb, saves = saves + (files <> $3::jsonb)::int WHERE org_id = $1 AND id = $2 RETURNING ${RUN}`, [orgId, run.id, JSON.stringify(files)]);
    return row!;
  }

  async saveFiles(orgId: OrgId, learnerId: string, id: string, given: { readonly files: ProjectFiles; readonly saves: number }, now: Date): Promise<Changed<ProjectRun>> {
    return this.#held<ProjectRun>(orgId, learnerId, id, now, true, async (tx, run) => {
      const row = await this.#write(tx, orgId, run, given.files, given.saves);
      return row === null ? refused("stale") : toRun(row);
    });
  }

  /** Adds time to a clock that still runs. */
  async extend(orgId: OrgId, learnerId: string, id: string, minutes: number, most: number, now: Date): Promise<Changed<ProjectRun>> {
    return this.#held<ProjectRun>(orgId, learnerId, id, now, true, async (tx, run) => {
      if (run.finished_at !== null || run.extended >= most) return refused("no_more_time");
      const [row] = await tx.query<RunSql>(`UPDATE learn_project_runs SET extended = extended + 1, ends_at = ends_at + make_interval(mins => $3) WHERE org_id = $1 AND id = $2 RETURNING ${RUN}`, [orgId, id, minutes]);
      await this.#step(tx, orgId, learnerId, id, now, "extend");
      return toRun(row!);
    });
  }

  /** Saves the files and keeps them for the judge. The same files sent again while they wait are the one that waits. */
  async submit(orgId: OrgId, learnerId: string, id: string, given: { readonly files: ProjectFiles; readonly saves: number }, now: Date): Promise<Changed<ProjectSubmission>> {
    return this.#held<ProjectSubmission>(orgId, learnerId, id, now, true, async (tx, run) => {
      const [waits] = await tx.query<SubmissionSql & { same: boolean }>(`SELECT ${SUBMISSION}, files = $3::jsonb AS same FROM learn_project_submissions WHERE org_id = $1 AND run_id = $2 AND status = 'pending' ORDER BY created_at DESC, id LIMIT 1`, [orgId, id, JSON.stringify(given.files)]);
      if (waits !== undefined) return waits.same ? toSubmission(waits) : refused("waiting");
      const [sent] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_project_submissions WHERE org_id = $1 AND run_id = $2`, [orgId, id]);
      if (sent!.n >= PROJECT_SUBMISSIONS) return refused("too_many");
      const row = await this.#write(tx, orgId, run, given.files, given.saves);
      if (row === null) return refused("stale");
      return (await this.#send(tx, orgId, learnerId, row, now, "learner", false))!;
    });
  }

  /** The learner ends the run: its clock stops, what was changed since the last submission is sent, and it is closed. Ending it twice changes nothing. */
  async end(orgId: OrgId, learnerId: string, id: string, now: Date): Promise<Changed<ProjectRun>> {
    return this.#held<ProjectRun>(orgId, learnerId, id, now, false, async (tx, run) => {
      if (run.closed_at !== null) return toRun(run);
      await this.#send(tx, orgId, learnerId, run, now, "learner");
      const [row] = await tx.query<RunSql>(`UPDATE learn_project_runs SET finished_at = coalesce(finished_at, greatest(started_at, $3::timestamptz)), closed_at = $3 WHERE org_id = $1 AND id = $2 RETURNING ${RUN}`, [orgId, id, now]);
      await this.#step(tx, orgId, learnerId, id, now, "end");
      return toRun(row!);
    });
  }

  /** A step of the learner's own run that changes nothing else (a Run). */
  async step(orgId: OrgId, learnerId: string, id: string, at: Date, kind: string, detail: object = {}): Promise<void> {
    await this.#staff(orgId, (tx) => this.#step(tx, orgId, learnerId, id, at, kind, detail));
  }
  async steps(orgId: OrgId, learnerId: string, id: string): Promise<Readonly<Record<string, number>>> {
    const rows = await this.#own(orgId, learnerId, (tx) => tx.query<{ kind: string; n: number }>(`SELECT kind, count(*)::int AS n FROM learn_project_steps WHERE org_id = $1 AND learner_id = $2 AND run_id = $3 GROUP BY kind`, [orgId, learnerId, id]));
    return Object.fromEntries(rows.map((r) => [r.kind, r.n]));
  }

  // --- Sahayak ---------------------------------------------------------------------------------------------------------------

  /** The run's messages to Sahayak with what came of them, oldest first. */
  async asks(orgId: OrgId, learnerId: string, runId: string): Promise<readonly ProjectAsk[]> {
    return this.#own(orgId, learnerId, async (tx) => (await tx.query<AskSql>(`SELECT ${ASK} FROM learn_project_asks WHERE org_id = $1 AND learner_id = $2 AND run_id = $3 ORDER BY n`, [orgId, learnerId, runId])).map(toAsk));
  }

  async #askUse(tx: SqlExecutor, orgId: OrgId, learnerId: string, runId: string, limits: ProjectAskLimits): Promise<ProjectAskUse> {
    const [r] = await tx.query<{ asks: number; cost: string; today: number; cost_today: string }>(
      `SELECT count(*) FILTER (WHERE run_id = $3 AND state <> 'failed')::int AS asks, coalesce(sum(cost_micro_usd) FILTER (WHERE run_id = $3), 0) AS cost,
              count(*) FILTER (WHERE asked_at >= $4 AND state <> 'failed')::int AS today, coalesce(sum(cost_micro_usd) FILTER (WHERE asked_at >= $4), 0) AS cost_today
         FROM learn_project_asks WHERE org_id = $1 AND learner_id = $2 AND (run_id = $3 OR asked_at >= $4)`,
      [orgId, learnerId, runId, limits.day.from],
    );
    return { asks: r!.asks, asksToday: r!.today, spent: Number(r!.cost) >= limits.cost || Number(r!.cost_today) >= limits.day.cost };
  }
  askUse(orgId: OrgId, learnerId: string, runId: string, limits: ProjectAskLimits): Promise<ProjectAskUse> {
    return this.#own(orgId, learnerId, (tx) => this.#askUse(tx, orgId, learnerId, runId, limits));
  }

  /**
   * Keeps a message for Sahayak to answer, held to the limits; it is answered with the run's files as they are now. One at
   * a time, and not while its last change waits for a yes or no. Two sent at once: the lock on the run lets one in.
   */
  async ask(orgId: OrgId, learnerId: string, id: string, given: { readonly ask: string; readonly saves: number; readonly model: string }, limits: ProjectAskLimits, now: Date): Promise<{ readonly n: number; readonly run: ProjectRun; readonly before: readonly ProjectAsk[] } | { readonly refused: ProjectAskRefusal }> {
    return this.#held<{ readonly n: number; readonly run: ProjectRun; readonly before: readonly ProjectAsk[] }, ProjectAskRefusal>(orgId, learnerId, id, now, true, async (tx, run) => {
      if (run.saves !== given.saves) return refused("stale");
      await tx.query(`UPDATE learn_project_asks SET state = 'failed', answered_at = $3 WHERE org_id = $1 AND run_id = $2 AND state = 'working' AND asked_at < $4`, [orgId, id, now, limits.gone]);
      const before = (await tx.query<AskSql>(`SELECT ${ASK} FROM learn_project_asks WHERE org_id = $1 AND run_id = $2 ORDER BY n`, [orgId, id])).map(toAsk);
      if (before.some((a) => a.state === "working")) return notAsked("asking");
      if (before.some((a) => a.change !== null && a.said === null)) return notAsked("undecided");
      // Two runs of one learner may be asked in at once: what the day holds is counted by one of them at a time.
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`project-ask:${orgId}:${learnerId}`]);
      const use = await this.#askUse(tx, orgId, learnerId, id, limits);
      if (use.asks >= limits.asks) return notAsked("no_asks");
      if (use.asksToday >= limits.day.asks) return notAsked("no_asks_today");
      if (use.spent) return notAsked("spent");
      const n = (before.at(-1)?.n ?? 0) + 1;
      await tx.query(`INSERT INTO learn_project_asks (org_id, run_id, n, learner_id, asked_at, ask, model) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [orgId, id, n, learnerId, now, given.ask, given.model]);
      return { n, run: toRun(run), before };
    });
  }

  /** What Sahayak has done so far for a message, and what one more call cost. False once nobody waits for it: given up, or the account is gone. */
  async askGoes(orgId: OrgId, runId: string, n: number, looked: readonly ProjectLook[], cost: number): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{ state: string }>(`UPDATE learn_project_asks SET looked = $4::jsonb, cost_micro_usd = cost_micro_usd + $5 WHERE org_id = $1 AND run_id = $2 AND n = $3 RETURNING state`, [orgId, runId, n, JSON.stringify(looked), cost]);
      return rows[0]?.state === "working";
    });
  }

  /** Sahayak's answer, with the change it proposes, or null: none came. One given up meanwhile stays so. */
  async answered(orgId: OrgId, learnerId: string, runId: string, n: number, given: { readonly answer: string; readonly change: ProjectAskChange | null } | null, now: Date): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      const rows = await tx.query(
        `UPDATE learn_project_asks SET state = $4, answered_at = $5, answer = $6, change = $7::jsonb WHERE org_id = $1 AND run_id = $2 AND n = $3 AND state = 'working' RETURNING n`,
        [orgId, runId, n, given === null ? "failed" : "answered", now, given?.answer ?? "", given === null || given.change === null ? null : JSON.stringify(given.change)],
      );
      if (rows.length > 0 && given !== null) await this.#step(tx, orgId, learnerId, runId, now, "ask", { n });
    });
  }

  /**
   * The learner's yes or no to a change. A yes puts it into the files they have now (`put`; null: it no longer fits, and
   * nothing is said yet), as a save of its own. Said again the same way, it stands as it was.
   */
  async decide(
    orgId: OrgId,
    learnerId: string,
    id: string,
    n: number,
    given: { readonly yes: boolean; readonly reason: string; readonly saves: number },
    put: (files: ProjectFiles, change: ProjectAskChange) => ProjectFiles | null,
    now: Date,
  ): Promise<ProjectRun | { readonly refused: ProjectAskRefusal }> {
    return this.#held<ProjectRun, ProjectAskRefusal>(orgId, learnerId, id, now, true, async (tx, run) => {
      const [row] = await tx.query<AskSql>(`SELECT ${ASK} FROM learn_project_asks WHERE org_id = $1 AND run_id = $2 AND n = $3`, [orgId, id, n]);
      if (row === undefined || row.change === null) return refused("not_found");
      const said = given.yes ? "accepted" : "rejected";
      if (row.said !== null) return row.said === said ? toRun(run) : notAsked("decided");
      let after = run;
      if (given.yes) {
        if (run.saves !== given.saves) return refused("stale");
        const files = put(run.files, row.change);
        if (files === null) return notAsked("moved");
        after = (await this.#write(tx, orgId, run, files, given.saves))!;
      }
      await tx.query(`UPDATE learn_project_asks SET said = $4, reason = $5, said_at = $6 WHERE org_id = $1 AND run_id = $2 AND n = $3`, [orgId, id, n, said, given.reason, now]);
      await this.#step(tx, orgId, learnerId, id, now, given.yes ? "accept" : "reject", { n });
      return toRun(after);
    });
  }

  /** Marks our answer as opened in this run, the first time. */
  async reference(orgId: OrgId, learnerId: string, id: string, now: Date): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      const rows = await tx.query(`UPDATE learn_project_runs SET reference_at = $4 WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND reference_at IS NULL RETURNING id`, [orgId, learnerId, id, now]);
      if (rows.length > 0) await this.#step(tx, orgId, learnerId, id, now, "reference");
    });
  }

  // --- submissions ---------------------------------------------------------------------------------------------------------

  /** The learner's submissions, newest first, without their files: of one run, or of all of them. */
  async submissions(orgId: OrgId, learnerId: string, runId: string | null = null): Promise<readonly ProjectSubmission[]> {
    return this.#own(orgId, learnerId, async (tx) =>
      (
        await tx.query<SubmissionSql>(
          `SELECT id, run_id, created_at, sent_by, '{}'::jsonb AS files, late, after_reference, with_ai, points, CASE WHEN $3::text IS NULL THEN '[]'::jsonb ELSE checks END AS checks
             FROM learn_project_submissions WHERE org_id = $1 AND learner_id = $2 AND ($3::text IS NULL OR run_id = $3) ORDER BY created_at DESC, id LIMIT 5000`,
          [orgId, learnerId, runId],
        )
      ).map(toSubmission),
    );
  }

  /**
   * Takes what waits for the judge, oldest first, with its files: of one run, or anyone's. Each goes to one server: another
   * may take it when it was taken before `stale` and nothing came of it.
   */
  async claim(orgId: OrgId, now: Date, stale: Date, runId: string | null = null, most = 20): Promise<readonly (ProjectSubmission & { readonly learnerId: string; readonly run: ProjectRun })[]> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<SubmissionSql & { learner_id: string }>(
        `UPDATE learn_project_submissions SET claimed_at = $2 WHERE org_id = $1 AND status = 'pending' AND id IN (
           SELECT id FROM learn_project_submissions WHERE org_id = $1 AND status = 'pending' AND ($4::text IS NULL OR run_id = $4) AND (claimed_at IS NULL OR claimed_at < $3) ORDER BY created_at, id LIMIT $5 FOR UPDATE SKIP LOCKED)
         RETURNING ${SUBMISSION}, learner_id`,
        [orgId, now, stale, runId, most],
      );
      const runs = rows.length === 0 ? [] : await tx.query<RunSql>(`SELECT ${RUN} FROM learn_project_runs WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, rows.map((r) => r.run_id)]);
      return rows.map((r) => ({ ...toSubmission(r), learnerId: r.learner_id, run: toRun(runs.find((x) => x.id === r.run_id)!) })).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    });
  }

  /** Lets go of one the judge had no room for: it may be taken again as if it had been at `as`. */
  async letGo(orgId: OrgId, id: string, as: Date): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_project_submissions SET claimed_at = $3 WHERE org_id = $1 AND id = $2 AND status = 'pending'`, [orgId, id, as]));
  }

  /** The judge's word on a submission. Judged twice (two servers saw it waiting), the first stands. */
  async judged(orgId: OrgId, id: string, given: { readonly points: number; readonly checks: readonly ProjectCheckResult[] }): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_project_submissions SET status = 'judged', points = $3, checks = $4::jsonb WHERE org_id = $1 AND id = $2 AND status = 'pending'`, [orgId, id, given.points, JSON.stringify(given.checks)]));
  }

  /** Stops every clock that has run out, whoever's it is: up to `most` learners. */
  async stopClocks(orgId: OrgId, now: Date, most = 200): Promise<number> {
    const due = await this.#staff(orgId, (tx) => tx.query<{ learner_id: string }>(`SELECT learner_id FROM learn_project_runs WHERE org_id = $1 AND finished_at IS NULL AND ends_at <= $2 ORDER BY ends_at LIMIT $3`, [orgId, now, most]));
    for (const { learner_id } of due) await this.#staff(orgId, (tx) => this.#overdue(tx, orgId, learner_id, now));
    return due.length;
  }

  /** Who got all of a project's points since `since`, within the time and before our answer, and has no coins under its key yet. */
  async unpaid(orgId: OrgId, since: Date): Promise<readonly { readonly learnerId: string; readonly projectId: string; readonly withAi: boolean }[]> {
    return this.#staff(orgId, async (tx) =>
      tx.query<{ learnerId: string; projectId: string; withAi: boolean }>(
        `SELECT s.learner_id AS "learnerId", r.project_id AS "projectId", bool_and(s.with_ai) AS "withAi" FROM learn_project_submissions s JOIN learn_project_runs r ON r.org_id = s.org_id AND r.id = s.run_id
          WHERE s.org_id = $1 AND s.points = 100 AND NOT s.late AND NOT s.after_reference AND s.created_at >= $2
            AND NOT EXISTS (SELECT 1 FROM prep_coins c WHERE c.org_id = s.org_id AND c.learner_id = s.learner_id AND c.key = 'project:' || r.project_id) GROUP BY s.learner_id, r.project_id LIMIT 1000`,
        [orgId, since],
      ),
    );
  }

  // --- what others see ---------------------------------------------------------------------------------------------------------

  /**
   * A project's board: of each learner on the site's leaderboard who agreed to words of at least `notice`, the best
   * submission within the time, before our answer and without Sahayak. More points first, then less time. How many there are is counted
   * before the list is cut.
   */
  async board(orgId: OrgId, projectId: string, notice: number, most: number): Promise<{ readonly people: number; readonly places: readonly ProjectPlace[] }> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<ProjectPlace & { people: number }>(
        `WITH best AS (SELECT DISTINCT ON (s.learner_id) s.learner_id, s.points, extract(epoch FROM s.created_at - r.started_at)::int AS seconds, r.language
                         FROM learn_project_submissions s JOIN learn_project_runs r ON r.org_id = s.org_id AND r.id = s.run_id
                        WHERE s.org_id = $1 AND r.project_id = $2 AND s.points > 0 AND NOT s.late AND NOT s.after_reference AND NOT s.with_ai
                        ORDER BY s.learner_id, s.points DESC, s.created_at - r.started_at)
         SELECT b.learner_id AS "learnerId", m.name, b.points, b.seconds, b.language, (rank() OVER (ORDER BY b.points DESC, b.seconds))::int AS rank, (count(*) OVER ())::int AS people
           FROM best b JOIN ${BOARD_FROM} ON m.org_id = $1 AND m.learner_id = b.learner_id
          WHERE m.notice_version >= $3 AND ${BOARD_SHOWN} ORDER BY rank, m.name_key LIMIT $4`,
        [orgId, projectId, notice, most],
      );
      return { people: rows[0]?.people ?? 0, places: rows.map(({ people: _, ...r }) => r) };
    });
  }

  /** The learner's own best on it, by the board's rule. */
  async ownBest(orgId: OrgId, learnerId: string, projectId: string): Promise<{ readonly points: number; readonly seconds: number } | null> {
    return this.#own(orgId, learnerId, async (tx) =>
      (
        await tx.query<{ points: number; seconds: number }>(
          `SELECT s.points, extract(epoch FROM s.created_at - r.started_at)::int AS seconds FROM learn_project_submissions s JOIN learn_project_runs r ON r.org_id = s.org_id AND r.id = s.run_id
            WHERE s.org_id = $1 AND s.learner_id = $2 AND r.project_id = $3 AND s.points > 0 AND NOT s.late AND NOT s.after_reference AND NOT s.with_ai ORDER BY s.points DESC, s.created_at - r.started_at LIMIT 1`,
          [orgId, learnerId, projectId],
        )
      )[0] ?? null,
    );
  }

  /** The projects a learner did well in (`least` points or more, within the time and before our answer), best first: for their profile. */
  async done(orgId: OrgId, learnerId: string, least: number): Promise<readonly ProjectDone[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ title: string; kind: string; difficulty: string; language: string; points: number; at: string | Date }>(
          `SELECT * FROM (SELECT DISTINCT ON (r.project_id) p.title, p.kind, p.difficulty, r.language, s.points, s.created_at AS at
                            FROM learn_project_submissions s JOIN learn_project_runs r ON r.org_id = s.org_id AND r.id = s.run_id JOIN learn_projects p ON p.org_id = r.org_id AND p.id = r.project_id
                           WHERE s.org_id = $1 AND s.learner_id = $2 AND s.points >= $3 AND NOT s.late AND NOT s.after_reference ORDER BY r.project_id, s.points DESC, s.created_at) x ORDER BY points DESC, at DESC, title LIMIT 40`,
          [orgId, learnerId, least],
        )
      ).map((r) => ({ ...r, at: iso(r.at) })),
    );
  }

  /** What learners say of a project, and what this one does. */
  async votes(orgId: OrgId, projectId: string, learnerId: string | null): Promise<ProjectVoteCounts> {
    return this.#staff(orgId, async (tx) => {
      const [n] = await tx.query<{ helped: number; not_helped: number; met: number; not_met: number }>(
        `SELECT (count(*) FILTER (WHERE helpful))::int AS helped, (count(*) FILTER (WHERE NOT helpful))::int AS not_helped, (count(*) FILTER (WHERE interview))::int AS met, (count(*) FILTER (WHERE NOT interview))::int AS not_met
           FROM learn_project_votes WHERE org_id = $1 AND project_id = $2`,
        [orgId, projectId],
      );
      const [mine] = learnerId === null ? [] : await tx.query<{ helpful: boolean | null; interview: boolean | null }>(`SELECT helpful, interview FROM learn_project_votes WHERE org_id = $1 AND project_id = $2 AND learner_id = $3`, [orgId, projectId, learnerId]);
      return { helpful: { yes: n!.helped, of: n!.helped + n!.not_helped }, interview: { yes: n!.met, of: n!.met + n!.not_met }, mine: mine ?? { helpful: null, interview: null } };
    });
  }

  /** A learner's word on a project they have submitted something for; false for one they have not. Nothing said at all takes the row away. */
  async vote(orgId: OrgId, learnerId: string, projectId: string, said: { readonly helpful: boolean | null; readonly interview: boolean | null }, now: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const did = await tx.query(`SELECT 1 FROM learn_project_submissions s JOIN learn_project_runs r ON r.org_id = s.org_id AND r.id = s.run_id WHERE s.org_id = $1 AND s.learner_id = $2 AND r.project_id = $3 LIMIT 1`, [orgId, learnerId, projectId]);
      if (did.length === 0) return false;
      if (said.helpful === null && said.interview === null) await tx.query(`DELETE FROM learn_project_votes WHERE org_id = $1 AND learner_id = $2 AND project_id = $3`, [orgId, learnerId, projectId]);
      else
        await tx.query(
          `INSERT INTO learn_project_votes (org_id, project_id, learner_id, helpful, interview, updated_at) VALUES ($1, $2, $3, $4, $5, $6)
           ON CONFLICT (org_id, project_id, learner_id) DO UPDATE SET helpful = excluded.helpful, interview = excluded.interview, updated_at = excluded.updated_at`,
          [orgId, projectId, learnerId, said.helpful, said.interview, now],
        );
      return true;
    });
  }

  /** The sites there are, for the hourly sweep. */
  async siteOrgs(): Promise<readonly OrgId[]> {
    return (await this.#sql.query<{ org_id: OrgId }>(`SELECT org_id FROM practice_sites ORDER BY org_id`)).map((r) => r.org_id);
  }

  // --- what the learner says of their work -----------------------------------------------------------------------------------

  async words(orgId: OrgId, learnerId: string, runId: string): Promise<readonly ProjectWord[]> {
    return this.#own(orgId, learnerId, (tx) => tx.query<ProjectWord & Record<string, unknown>>(`SELECT question, answer, mark FROM learn_project_words WHERE org_id = $1 AND learner_id = $2 AND run_id = $3 ORDER BY question`, [orgId, learnerId, runId]));
  }

  /** Writes an answer over the one before, which takes its mark away; or marks the one that is there. False when there is nothing to mark. */
  async say(orgId: OrgId, learnerId: string, runId: string, question: number, given: { readonly answer: string } | { readonly mark: number }, now: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const rows =
        "answer" in given
          ? await tx.query(
              `INSERT INTO learn_project_words (org_id, run_id, question, learner_id, answer, updated_at) SELECT org_id, id, $4, learner_id, $5, $6 FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2 AND id = $3
               ON CONFLICT (org_id, run_id, question) DO UPDATE SET answer = excluded.answer, updated_at = excluded.updated_at,
                 mark = CASE WHEN learn_project_words.answer = excluded.answer THEN learn_project_words.mark END RETURNING question`,
              [orgId, learnerId, runId, question, given.answer, now],
            )
          : await tx.query(`UPDATE learn_project_words SET mark = $5, updated_at = $6 WHERE org_id = $1 AND learner_id = $2 AND run_id = $3 AND question = $4 RETURNING question`, [orgId, learnerId, runId, question, given.mark, now]);
      return rows.length > 0;
    });
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_PROJECTS_DATA: LearnerDataPart = {
  key: "projects",
  // Its submissions, steps, words and what was asked of Sahayak go with each run (ON DELETE CASCADE).
  erase: async (tx, orgId, learnerId) => {
    await tx.query(`DELETE FROM learn_project_votes WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_project_runs WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const mine = [orgId, learnerId];
    const runs = await tx.query<RunSql & { title: string }>(`SELECT r.*, p.title FROM learn_project_runs r JOIN learn_projects p ON p.org_id = r.org_id AND p.id = r.project_id WHERE r.org_id = $1 AND r.learner_id = $2 ORDER BY r.started_at LIMIT 2000`, mine);
    const sent = await tx.query<SubmissionSql>(`SELECT ${SUBMISSION.replace("files", `${newestText("files", "created_at DESC")} AS files`)} FROM learn_project_submissions WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at LIMIT 5000`, mine);
    const steps = await tx.query<{ run_id: string; at: string | Date; kind: string }>(`SELECT run_id, at, kind FROM learn_project_steps WHERE org_id = $1 AND learner_id = $2 ORDER BY n LIMIT 20000`, mine);
    const words = await tx.query<{ run_id: string; question: number; answer: string; mark: number | null }>(`SELECT run_id, question, answer, mark FROM learn_project_words WHERE org_id = $1 AND learner_id = $2 ORDER BY run_id, question`, mine);
    const asks = await tx.query<AskSql & { run_id: string }>(`SELECT run_id, ${ASK} FROM learn_project_asks WHERE org_id = $1 AND learner_id = $2 ORDER BY run_id, n LIMIT 5000`, mine);
    const votes = await tx.query<{ project_id: string; helpful: boolean | null; interview: boolean | null }>(`SELECT project_id, helpful, interview FROM learn_project_votes WHERE org_id = $1 AND learner_id = $2`, mine);
    if (runs.length === 0) return null;
    return runs.map((r) => ({
      project: r.title,
      language: r.language,
      startedAt: iso(r.started_at),
      endsAt: iso(r.ends_at),
      finishedAt: isoOrNull(r.finished_at),
      files: r.files,
      submissions: sent.filter((s) => s.run_id === r.id).map((s) => ({ at: iso(s.created_at), files: s.files, points: s.points, late: s.late, withAi: s.with_ai })),
      steps: steps.filter((s) => s.run_id === r.id).map((s) => ({ at: iso(s.at), kind: s.kind })),
      sahayak: asks.filter((a) => a.run_id === r.id).map((a) => ({ at: iso(a.asked_at), asked: a.ask, answer: a.answer, change: a.change, said: a.said, reason: a.reason })),
      said: votes.filter((v) => v.project_id === r.project_id).map(({ helpful, interview }) => ({ helpful, interview }))[0] ?? null,
      explained: words.filter((w) => w.run_id === r.id).map(({ question, answer, mark }) => ({ question: question + 1, answer, mark })),
    }));
  },
};
