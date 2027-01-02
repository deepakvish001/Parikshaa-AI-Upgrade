import { rootAliveSql } from "./session-root.js";
import { readCourseOrder, readProblemListStamp, readTrackPlaces, type CourseChapter, type CourseModule, type CourseOrder, type TrackPlace } from "./course-order.js";
import { normalizeProblemExtras, PROBLEM_EXTRAS_LIMITS, PROBLEM_LEVELS, TEXT_LANGUAGES, type OrgId, type ProblemExtras, type ProblemExtrasText, type ProblemLevel, type Question, type TextLanguage } from "@parikshaa/core";
import { z } from "zod";
import type { Difficulty } from "./question-bank.js";
import { moveTimeout, storedFloor } from "./inline-tests.js";
import { enqueue } from "./outbox-store.js";
import type { SqlExecutor, TransactionSettings } from "./sql.js";
import { readTranslations, storedTranslations, translationsOf, type Translations } from "./translations.js";
import { VisualStore } from "./visual-store.js";
import { learnerDataParts } from "./learner-data.js";
import { LearnReactionStore } from "./learn-reaction-store.js";
import { PeerSolutionStore } from "./peer-solution-store.js";

export type { Translations } from "./translations.js";

/**
 * Practice (ROADMAP §15): an organisation's practice site, its learners, the
 * problems it publishes, and what learners do with them.
 *
 * Learners are a third kind of actor, beside staff and candidates, and have
 * their own scope: a learner scope cannot be passed to anything that touches
 * exams or the ledger, because it is not the type those take. Row-level
 * security admits a learner to published problems, contests, visible comments,
 * and their own submissions — nothing else. Aggregates over every learner (a
 * leaderboard, a scoreboard, how often a problem is solved) are read by the
 * service in the organisation's staff scope and published as names and counts.
 */

export type PracticeScope =
  | { readonly orgId: OrgId; readonly actor: "staff" }
  /** `learnerId` null: a visitor who has not signed in, who may read what is published. */
  | { readonly orgId: OrgId; readonly actor: "learner"; readonly learnerId: string | null };

export const practiceStaff = (orgId: OrgId): PracticeScope => ({ orgId, actor: "staff" });
export const practiceLearner = (orgId: OrgId, learnerId: string | null): PracticeScope & { readonly actor: "learner" } => ({ orgId, actor: "learner", learnerId });

/** In the scope's transaction; `extra`, settings of the caller's code (the move's statement timeout), with it. */
function scoped<T>(sql: SqlExecutor, scope: PracticeScope, fn: (tx: SqlExecutor) => Promise<T>, extra: TransactionSettings = {}): Promise<T> {
  return sql.transaction(fn, {
    ...extra,
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
  });
}

/** A code problem whose question holds its tests inline (`PracticeStore.inlineTestProblems`). */
export interface InlineTestProblem {
  readonly id: string;
  readonly slug: string;
  /** The row's `updated_at` as read. */
  readonly seen: string;
  /** The inline tests' JSON as Postgres writes it (`octet_length((question->'tests')::text)`), in bytes. */
  readonly textBytes: number;
  /** What the row's question takes on disk now, compressed or not. */
  readonly storedBytes: number;
  /** With `withQuestion` only: the question read, with its inline tests. */
  readonly question?: Question;
}

/** A page of `PracticeStore.inlineTestProblems`. */
export interface InlineTestProblemsPage {
  /** The rows read whose inline tests are over the size asked, by id. */
  readonly items: readonly InlineTestProblem[];
  /** Where the next page starts: the last id read, listed or skipped. Null when this page read the last. */
  readonly next: string | null;
}

export interface PracticeSite {
  readonly orgId: OrgId;
  readonly slug: string;
  readonly title: string;
  readonly welcome: string;
  readonly open: boolean;
}

export interface Learner {
  readonly id: string;
  readonly orgId: OrgId;
  readonly email: string;
  readonly name: string;
  readonly createdAt: string;
  readonly erased: boolean;
  /** The learner proved the address is theirs: by the emailed link, or a provider that vouched for it. */
  readonly emailVerified: boolean;
  /** They said they are 18 or older (0172). */
  readonly adult?: boolean;
}

/** How a site's learners may sign in. The Google secret is sealed by the caller. */
export interface PracticeSignIn {
  readonly requireVerified: boolean;
  /** Nobody makes an account, submits or comments without having said they are 18 or older. */
  readonly adultsOnly: boolean;
  readonly googleEnabled: boolean;
  readonly googleClientId: string | null;
  readonly googleClientSecret: string | null;
}

export interface LearnerWithSecret extends Learner {
  readonly passwordHash: string;
}

/**
 * A problem's texts in one language (plan P09; docs/learn/launch/F1-bilingual.md §3.4): what its `translations[lang]`
 * holds, as publishing makes it (packages/api content-publish.ts `textOf`, whose type this is). Text only: never an
 * answer key, a tolerance, an expected output, a hidden test or anything a learner does not read. The strict schema
 * (`problemTextOverlay`) has no key for one and refuses a key it does not have, on every write and read; a write also
 * checks it against the problem's question (`checkFit`: no hidden test's explanation, an MCQ's options one for each).
 * Not `ProblemText`, the duplicate check's title and stem.
 */
export interface ProblemTextOverlay {
  readonly title: string;
  readonly stem: string;
  readonly inputFormat?: string;
  readonly outputFormat?: string;
  readonly constraints?: string;
  /** An MCQ's, in the question's order: its key holds in every language. */
  readonly options?: readonly string[];
  readonly passage?: { readonly title?: string; readonly text: string };
  readonly editorial: string;
  readonly hint: string;
  /** The visible tests' explanations, by the gates' test id (`samples-1`): never a hidden test's. */
  readonly tests?: Readonly<Record<string, string>>;
  /**
   * The extras' text in this language (migration 0100; @parikshaa/core `ProblemExtrasText`): the same lists in the
   * same order as the row's `extras`, text only. A predict's answer, related slugs and the video are the row's.
   */
  readonly extras?: ProblemExtrasText;
}

const X = PROBLEM_EXTRAS_LIMITS;
const qaText = z.strictObject({ q: z.exactOptional(z.string().max(X.question)), a: z.exactOptional(z.string().max(X.answer)) });
/** `ProblemExtrasText`, strictly: never an answer, a slug or a link. */
const problemExtrasText: z.ZodType<ProblemExtrasText> = z.strictObject({
  hints: z.exactOptional(z.array(z.string().max(X.hint)).max(X.hints)),
  approaches: z.exactOptional(z.array(z.strictObject({ name: z.exactOptional(z.string().max(X.approachName)), summary: z.exactOptional(z.string().max(X.approachSummary)) })).max(X.approaches)),
  predict: z.exactOptional(z.strictObject({ input: z.exactOptional(z.string().max(X.predictInput)), options: z.exactOptional(z.array(z.string().max(X.option)).max(4)), why: z.exactOptional(z.string().max(X.why)) })),
  doubts: z.exactOptional(z.array(qaText).max(X.doubts)),
  followUps: z.exactOptional(z.array(qaText).max(X.followUps)),
  facts: z.exactOptional(z.array(z.string().max(X.fact)).max(X.facts)),
});

export const problemTextOverlay: z.ZodType<ProblemTextOverlay> = z.strictObject({
  // As practice_problems.title (0013).
  title: z.string().min(1).max(160),
  stem: z.string(),
  inputFormat: z.exactOptional(z.string()),
  outputFormat: z.exactOptional(z.string()),
  constraints: z.exactOptional(z.string()),
  options: z.exactOptional(z.array(z.string())),
  passage: z.exactOptional(z.strictObject({ title: z.exactOptional(z.string()), text: z.string() })),
  editorial: z.string(),
  hint: z.string(),
  tests: z.exactOptional(z.record(z.string(), z.string())),
  extras: z.exactOptional(problemExtrasText),
});
const problemTranslations = translationsOf(problemTextOverlay);

/**
 * Throws unless a problem's texts in other languages fit its question (F1 §3.4), as the strict overlay cannot see: an
 * explanation only under a test the learner is shown (a visible one), and an MCQ's options one for each of its own,
 * by position (its key holds in every language).
 */
function checkFit(question: Question, translations: Translations<ProblemTextOverlay> | undefined): void {
  const shown = new Set(question.kind === "code" ? (question.tests ?? question.storedTests?.samples ?? []).filter((t) => !t.hidden).map((t) => t.id) : []);
  const options = question.kind === "mcq" ? question.options.length : 0;
  for (const [lang, text] of Object.entries(translations ?? {})) {
    if (text === undefined) continue;
    for (const test of Object.keys(text.tests ?? {})) if (!shown.has(test)) throw new Error(`translations.${lang}.tests.${test}: not a test the learner is shown`);
    if (text.options !== undefined && text.options.length !== options) throw new Error(`translations.${lang}.options: ${text.options.length} of them, the question has ${options}`);
  }
}

export interface PracticeProblem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly question: Question;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly editorial: string;
  /** The author's first hint, given as rung 1 of the ladder in place of the tutor's. Empty when there is none. */
  readonly hint: string;
  readonly fromBank: string | null;
  readonly position: number;
  readonly published: boolean;
  /** True for a stage test's problem (migration 0116): never published, met only in an attempt. Absent for every other. */
  readonly reserved?: true;
  readonly updatedAt: string;
  /**
   * The language of the texts above (plan P09). Read only when asked (problemBySlug's `withTranslations`), never by a
   * list: a problem's texts in another language are as large as its own (F1-A7).
   */
  readonly textLanguage?: TextLanguage;
  /** Its texts in other languages: read only with `textLanguage`. */
  readonly translations?: Translations<ProblemTextOverlay>;
  /** Its page's search fields, null for none: read only when asked (problemBySlug's `withSeo`), for the page itself. */
  readonly seo?: PageSeo | null;
  /** The content's level (migration 0100), null for none: read only when asked (problemBySlug's `withExtras`). */
  readonly level?: ProblemLevel | null;
  /** Its extras as publishing projected them (migration 0100): read only with `level`, never by a list. */
  readonly extras?: ProblemExtras;
}

/**
 * A published page's search fields (`seo` on its row, migration 0090 of lane 2A; tracker 142w): what a search result
 * shows for a problem's or a lesson's page, in English. Publishing writes them, and checks them strictly as it does.
 */
export interface PageSeo {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
}
/** What a learner is served of a row's `seo`: lenient, so a field added later does not blank the rest. */
const pageSeo = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(400),
  keywords: z.array(z.string().min(1).max(100)).max(20),
});

/** A row's `seo` as a learner is served it: null for none, or for a value not of that shape (a page never fails over its search fields). */
export function readSeo(value: unknown): PageSeo | null {
  const parsed = pageSeo.safeParse(value);
  return parsed.success ? { title: parsed.data.title, description: parsed.data.description, keywords: parsed.data.keywords } : null;
}

/** The tables whose rows have search fields (migration 0090). */
export type SeoTable = "practice_problems" | "prep_lessons";

/**
 * Whether the database has `<table>.seo` (migration 0090, lane 2A's). Before that migration a page has no search
 * fields, and is read as before. The API is deployed after its migrations, so a store asks once and keeps the answer.
 */
export async function hasSeoColumn(tx: SqlExecutor, table: SeoTable): Promise<boolean> {
  const rows = await tx.query<{ has: boolean }>(
    `SELECT EXISTS (SELECT 1 FROM pg_attribute WHERE attrelid = to_regclass($1) AND attname = 'seo' AND NOT attisdropped) AS has`,
    [table],
  );
  return rows[0]?.has === true;
}

/** A problem's address, id and place, without its question (problemKeys). */
export type ProblemKey = Pick<PracticeProblem, "id" | "slug" | "position">;

/**
 * A problem as a list, a track or a plan shows it, without its question's
 * body, tests, editorial or hint (problemBriefs, problemBriefsByIds).
 */
export interface ProblemBrief {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly position: number;
  readonly published: boolean;
  /** True for a stage test's problem (migration 0116), in staff's scope alone. Absent for every other. */
  readonly reserved?: true;
  readonly kind: Question["kind"];
  /** A code question's default language; null for any other kind. */
  readonly language: string | null;
  /** The languages a code question may be answered in, as `languagesOf` gives them; none for any other kind. */
  readonly languages: readonly string[];
}

/** A problem's address, title and stem, without the rest of its question (problemTexts). */
export interface ProblemText {
  readonly slug: string;
  readonly title: string;
  readonly stem: string;
}

export interface ProblemDraft {
  readonly slug: string;
  readonly title: string;
  readonly question: Question;
  readonly difficulty: Difficulty;
  readonly tags: readonly string[];
  readonly editorial: string;
  /** Empty or absent: no author's hint. */
  readonly hint?: string;
  readonly fromBank: string | null;
  readonly position: number;
  readonly published: boolean;
  /** Kept for a stage test (migration 0116), and so never published. Absent: not for a new problem; for one saved before, as it was. */
  readonly reserved?: boolean;
  /** The language of its texts. Absent: English for a new problem; for one saved before, as it was. */
  readonly textLanguage?: TextLanguage;
  /** Its texts in other languages (strict: `ProblemTextOverlay`). Absent: none for a new problem; for one saved before, as they were. */
  readonly translations?: Translations<ProblemTextOverlay>;
  /** The content's level (migration 0100). Absent: none for a new problem; for one saved before, as it was. */
  readonly level?: ProblemLevel | null;
  /** Its extras (migration 0100), as publishing projects them. Absent: none for a new problem; for one saved before, as they were. */
  readonly extras?: ProblemExtras;
}

export interface Contest {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly problemIds: readonly string[];
}

export type ContestDraft = Omit<Contest, "id">;

export interface Submission {
  readonly id: string;
  readonly learnerId: string;
  readonly problemId: string;
  readonly contestId: string | null;
  readonly language: string | null;
  readonly answer: string;
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  readonly createdAt: string;
}

export type SubmissionDraft = Omit<Submission, "id" | "createdAt" | "learnerId">;

export interface ProblemStats {
  readonly problemId: string;
  readonly submissions: number;
  readonly accepted: number;
  /** Learners who have solved it. */
  readonly solvedBy: number;
}

export interface LearnerSummary extends Learner {
  readonly solved: number;
  readonly submissions: number;
  readonly lastActiveAt: string | null;
}

/** A learner's first accepted submission of each problem, and every day they were accepted anything. */
export interface Progress {
  readonly solved: readonly { readonly problemId: string; readonly at: string }[];
  readonly attempted: readonly string[];
  /** Accepted submissions by day (YYYY-MM-DD, India Standard Time). */
  readonly days: readonly { readonly day: string; readonly accepted: number; readonly submitted: number }[];
}

export class SlugTaken extends Error {
  constructor(what: string) {
    super(`That ${what} address is taken`);
    this.name = "SlugTaken";
  }
}

export class EmailTaken extends Error {
  constructor() {
    super("An account with that email already exists");
    this.name = "EmailTaken";
  }
}

/** Characters of submitted text one read returns, at most. */
const SUBMISSIONS_CHARS = 8_000_000;

const iso = (value: string | Date) => new Date(value).toISOString();

/**
 * Whose submissions a query reads: a learner only ever their own — named in the
 * query as well as enforced by row-level security — and staff whoever they ask
 * about. A visitor who has not signed in has none.
 */
const whose = (scope: PracticeScope, asked?: string): string | null =>
  scope.actor === "learner" ? scope.learnerId : (asked ?? null);
const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

interface ProblemRow {
  id: string;
  slug: string;
  title: string;
  question: Question;
  difficulty: Difficulty;
  tags: string[];
  editorial: string;
  hint: string;
  from_bank: string | null;
  position: number;
  published: boolean;
  reserved: boolean;
  updated_at: string | Date;
}
const toProblem = (r: ProblemRow): PracticeProblem => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  question: r.question,
  difficulty: r.difficulty,
  tags: r.tags,
  editorial: r.editorial,
  hint: r.hint,
  fromBank: r.from_bank,
  position: r.position,
  published: r.published,
  ...(r.reserved ? { reserved: true as const } : {}),
  updatedAt: iso(r.updated_at),
});
const PROBLEM_COLUMNS = "id, slug, title, question, difficulty, tags, editorial, hint, from_bank, position, published, reserved, updated_at";
/** A problem row as read with its language and its texts in other languages (problemBySlug's and problemsByIds' `withTranslations`). */
type TextRow = ProblemRow & { text_language?: TextLanguage; translations?: unknown };
const withTexts = (r: TextRow): PracticeProblem => ({ ...toProblem(r), textLanguage: r.text_language!, translations: readTranslations(problemTextOverlay, r.translations) });

/** A row's `level` as read: one of PROBLEM_LEVELS, else none. */
const levelOf = (value: unknown): ProblemLevel | null => ((PROBLEM_LEVELS as readonly unknown[]).includes(value) ? (value as ProblemLevel) : null);

/** A draft's level and extras as written: the extras checked as core reads them, and within migration 0100's size. */
function extrasParams(draft: ProblemDraft): { readonly given: boolean; readonly level: ProblemLevel | null; readonly extras: string | null } {
  if (draft.level === undefined && draft.extras === undefined) return { given: false, level: null, extras: null };
  const extras = draft.extras === undefined ? null : JSON.stringify(normalizeProblemExtras(draft.extras));
  if (extras !== null && Buffer.byteLength(extras) > PROBLEM_EXTRAS_LIMITS.bytes) throw new Error(`extras: at most ${PROBLEM_EXTRAS_LIMITS.bytes} bytes`);
  if (draft.level !== undefined && draft.level !== null && levelOf(draft.level) === null) throw new Error(`level: one of ${PROBLEM_LEVELS.join(", ")}`);
  return { given: true, level: draft.level ?? null, extras };
}

/**
 * A row's title in each language it has one in: its own (`textLanguage`, the title column) and each of its
 * `translations`. What a list or a track needs of a row's texts in other languages (plan P21; packages/api
 * published-content.ts), without the rest of them.
 */
export interface TextTitles {
  readonly textLanguage: TextLanguage;
  /** Its title in each language other than its own that it has a text in. */
  readonly titles: Readonly<Partial<Record<TextLanguage, string>>>;
}

/** The tables whose rows have titles in other languages (migration 0079). */
type TitledTable = "practice_problems" | "prep_lessons";

/** The column that holds a row's title in each language it is translated to (migration 0107), so `translations` is not read for it. */
const TITLE_COLUMNS: Readonly<Record<TextLanguage, string>> = { en: "title_en", "hi-Latn": "title_hinglish" };

/**
 * Every row's titles (TextTitles) of a table the scope may read, by id. A title the strict overlay would refuse (empty, or longer than a title may be) reads as missing.
 */
export async function readTextTitles(tx: SqlExecutor, table: TitledTable, orgId: OrgId): Promise<ReadonlyMap<string, TextTitles>> {
  const columns = TEXT_LANGUAGES.map((lang, i) => `${TITLE_COLUMNS[lang]} AS t${i}`).join(", ");
  const rows = await tx.query<Record<string, string | null> & { id: string; text_language: TextLanguage }>(`SELECT id, text_language, ${columns} FROM ${table} WHERE org_id = $1`, [orgId]);
  return new Map(
    rows.map((r) => {
      const titles: Partial<Record<TextLanguage, string>> = {};
      TEXT_LANGUAGES.forEach((lang, i) => {
        const title = r[`t${i}`];
        if (lang !== r.text_language && typeof title === "string" && title.trim() !== "" && title.length <= 160) titles[lang] = title;
      });
      return [r.id, { textLanguage: r.text_language, titles }];
    }),
  );
}

/**
 * Where a table's rows the scope may read stand, without reading their texts: how many, and the sum of their
 * `updated_at` (exact, in microseconds). Every write of a row moves its `updated_at`, so the stamp moves when any title
 * could have, also for a write committed after a later one (which a latest-change alone would miss).
 */
export async function readTitleStamp(tx: SqlExecutor, table: TitledTable, orgId: OrgId): Promise<string> {
  const [row] = await tx.query<{ n: number | string; s: string | number | null }>(
    `SELECT count(*) AS n, sum(extract(epoch FROM updated_at)::numeric) AS s FROM ${table} WHERE org_id = $1`,
    [orgId],
  );
  return `${Number(row?.n ?? 0)}:${row?.s ?? ""}`;
}

interface BriefRow {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  position: number;
  published: boolean;
  reserved: boolean;
  kind: Question["kind"];
  language: string | null;
  languages: unknown;
}
const toBrief = (r: BriefRow): ProblemBrief => {
  const language = r.kind === "code" ? r.language : null;
  const listed = Array.isArray(r.languages) ? (r.languages as string[]) : [];
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    difficulty: r.difficulty,
    tags: r.tags,
    position: Number(r.position),
    published: r.published,
    ...(r.reserved ? { reserved: true as const } : {}),
    kind: r.kind,
    language,
    // As languagesOf: the listed ones, or else the default alone.
    languages: r.kind !== "code" ? [] : listed.length > 0 ? listed : language === null ? [] : [language],
  };
};
/**
 * A brief's columns. The three fields of the question are the row's own
 * columns, which Postgres keeps from it (migration 0107): no question is read,
 * and the largest list costs the rows alone.
 */
const BRIEF_FROM = `SELECT p.id, p.slug, p.title, p.difficulty, p.tags, p.position, p.published, p.reserved,
         p.question_kind AS kind, p.question_language AS language, p.question_languages AS languages
  FROM practice_problems p`;

interface ContestRow {
  id: string;
  slug: string;
  title: string;
  description: string;
  starts_at: string | Date;
  ends_at: string | Date;
  problem_ids: string[];
}
const toContest = (r: ContestRow): Contest => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  description: r.description,
  startsAt: iso(r.starts_at),
  endsAt: iso(r.ends_at),
  problemIds: r.problem_ids,
});

interface SubmissionRow {
  id: string;
  learner_id: string;
  problem_id: string;
  contest_id: string | null;
  language: string | null;
  answer: string;
  status: string;
  passed: number;
  total: number;
  time_ms: number | null;
  memory_kb: number | null;
  created_at: string | Date;
}
const toSubmission = (r: SubmissionRow): Submission => ({
  id: r.id,
  learnerId: r.learner_id,
  problemId: r.problem_id,
  contestId: r.contest_id,
  language: r.language,
  answer: r.answer,
  status: r.status,
  passed: Number(r.passed),
  total: Number(r.total),
  timeMs: r.time_ms === null ? null : Number(r.time_ms),
  memoryKb: r.memory_kb === null ? null : Number(r.memory_kb),
  createdAt: iso(r.created_at),
});

interface LearnerRow {
  id: string;
  org_id: string;
  email: string;
  name: string;
  password_hash: string;
  created_at: string | Date;
  erased_at: string | Date | null;
  email_verified_at: string | Date | null;
  adult_at: string | Date | null;
}
const LEARNER_COLUMNS = "id, org_id, email, name, password_hash, created_at, erased_at, email_verified_at, adult_at";
const toLearner = (r: LearnerRow): LearnerWithSecret => ({
  id: r.id,
  orgId: r.org_id as OrgId,
  email: r.email,
  name: r.name,
  passwordHash: r.password_hash,
  createdAt: iso(r.created_at),
  erased: r.erased_at !== null,
  emailVerified: r.email_verified_at !== null && r.email_verified_at !== undefined,
  adult: r.adult_at !== null && r.adult_at !== undefined,
});
const withoutSecret = ({ passwordHash: _, ...learner }: LearnerWithSecret): Learner => learner;

/** How a session came to be (0134): with the address shown to be theirs, and from which session of Jobs, if it was. */
export interface SessionOrigin {
  readonly proved?: boolean | undefined;
  readonly root?: string | null | undefined;
}

export class PracticeStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;
  /** Whether practice_problems has `seo` (hasSeoColumn), once asked. */
  #seoColumn: boolean | undefined;
  /**
   * The live visuals of the site's problems and lessons (visual-store.ts), on the same database. Staff's scope: the
   * learner routes read one only after the editorial's or the lesson's lock has let them (packages/api practice.ts,
   * prep.ts).
   */
  readonly visuals: VisualStore;
  /** Learners' likes of problems and lessons (migration 0100), on the same database. */
  readonly reactions: LearnReactionStore;
  /** Listed peer solutions (migration 0100), on the same database. */
  readonly peerSolutions: PeerSolutionStore;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
    this.visuals = new VisualStore(sql, options);
    this.reactions = new LearnReactionStore(sql);
    this.peerSolutions = new PeerSolutionStore(sql);
  }

  // --- the site -----------------------------------------------------------------

  async siteBySlug(slug: string): Promise<PracticeSite | null> {
    const rows = await this.#sql.query<{ org_id: string; slug: string; title: string; welcome: string; open: boolean }>(
      `SELECT org_id, slug, title, welcome, open FROM practice_sites WHERE slug = $1`,
      [slug],
    );
    const r = rows[0];
    return r === undefined ? null : { orgId: r.org_id as OrgId, slug: r.slug, title: r.title, welcome: r.welcome, open: r.open };
  }

  async siteOf(orgId: OrgId): Promise<PracticeSite | null> {
    const rows = await this.#sql.query<{ org_id: string; slug: string; title: string; welcome: string; open: boolean }>(
      `SELECT org_id, slug, title, welcome, open FROM practice_sites WHERE org_id = $1`,
      [orgId],
    );
    const r = rows[0];
    return r === undefined ? null : { orgId: r.org_id as OrgId, slug: r.slug, title: r.title, welcome: r.welcome, open: r.open };
  }

  async saveSite(site: PracticeSite): Promise<PracticeSite> {
    try {
      await this.#sql.query(
        `INSERT INTO practice_sites (org_id, slug, title, welcome, open) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (org_id) DO UPDATE SET slug = $2, title = $3, welcome = $4, open = $5, updated_at = now()`,
        [site.orgId, site.slug, site.title, site.welcome, site.open],
      );
    } catch (error) {
      if (isUnique(error)) throw new SlugTaken("site");
      throw error;
    }
    return site;
  }

  // --- learners -------------------------------------------------------------------

  /** `verified`: the address was vouched for already, by a provider it was signed in with. `adult`: they said they are 18 or older. */
  async createLearner(learner: { orgId: OrgId; email: string; name: string; passwordHash: string; verified?: boolean; adult?: boolean }): Promise<Learner> {
    try {
      const rows = await this.#sql.query<LearnerRow>(
        `INSERT INTO learners (id, org_id, email, name, password_hash, email_verified_at, adult_at)
         VALUES ($1, $2, $3, $4, $5, CASE WHEN $6 THEN now() END, CASE WHEN $7 THEN now() END)
         RETURNING ${LEARNER_COLUMNS}`,
        [this.#newId(), learner.orgId, learner.email.trim(), learner.name.trim(), learner.passwordHash, learner.verified === true, learner.adult === true],
      );
      return withoutSecret(toLearner(rows[0]!));
    } catch (error) {
      if (isUnique(error)) throw new EmailTaken();
      throw error;
    }
  }

  async learnerByEmail(orgId: OrgId, email: string): Promise<LearnerWithSecret | null> {
    const rows = await this.#sql.query<LearnerRow>(
      `SELECT ${LEARNER_COLUMNS} FROM learners
        WHERE org_id = $1 AND lower(email) = lower($2) AND erased_at IS NULL`,
      [orgId, email.trim()],
    );
    return rows[0] === undefined ? null : toLearner(rows[0]);
  }

  /** The account this Google account signs in to (0173), whatever its address is now. */
  async learnerByGoogle(orgId: OrgId, subject: string): Promise<LearnerWithSecret | null> {
    const rows = await this.#sql.query<LearnerRow>(`SELECT ${LEARNER_COLUMNS} FROM learners WHERE org_id = $1 AND google_sub = $2 AND erased_at IS NULL`, [orgId, subject]);
    return rows[0] === undefined ? null : toLearner(rows[0]);
  }

  /** Ties an account to the Google account that signed in to it. False when it is tied to another one. */
  async tieGoogle(orgId: OrgId, id: string, subject: string): Promise<boolean> {
    try {
      const rows = await this.#sql.query<{ id: string }>(
        `UPDATE learners SET google_sub = $3 WHERE org_id = $1 AND id = $2 AND erased_at IS NULL AND (google_sub IS NULL OR google_sub = $3) RETURNING id`,
        [orgId, id, subject],
      );
      return rows.length === 1;
    } catch (error) {
      if (isUnique(error)) return false;
      throw error;
    }
  }

  /**
   * `passwordHash`: the one the sign-in was checked against. False, and no session, when it is no longer the account's:
   * a password changed or reset while the sign-in was checked ends every session, so it must not leave this one behind
   * (the share lock waits for that change, then reads what it left).
   */
  async createSession(learnerId: string, tokenHash: string, expiresAt: Date, passwordHash?: string, how: SessionOrigin = {}): Promise<boolean> {
    if (passwordHash === undefined) {
      await this.#sql.query(`INSERT INTO learner_sessions (token_hash, learner_id, expires_at, address_proved, root_session) VALUES ($1, $2, $3, $4, $5)`, [
        tokenHash,
        learnerId,
        expiresAt,
        how.proved === true,
        how.root ?? null,
      ]);
      return true;
    }
    const rows = await this.#sql.query<{ token_hash: string }>(
      `WITH still AS (SELECT id FROM learners WHERE id = $2 AND password_hash = $4 AND erased_at IS NULL FOR SHARE)
       INSERT INTO learner_sessions (token_hash, learner_id, expires_at) SELECT $1, id, $3 FROM still RETURNING token_hash`,
      [tokenHash, learnerId, expiresAt, passwordHash],
    );
    return rows.length > 0;
  }

  async learnerForSession(tokenHash: string, now: Date): Promise<Learner | null> {
    const rows = await this.#sql.query<LearnerRow>(
      `SELECT l.id, l.org_id, l.email, l.name, l.password_hash, l.created_at, l.erased_at, l.email_verified_at, l.adult_at
         FROM learner_sessions s JOIN learners l ON l.id = s.learner_id
        WHERE s.token_hash = $1 AND s.revoked_at IS NULL AND s.expires_at > $2 AND l.erased_at IS NULL AND ${rootAliveSql("s", "$2")}`,
      [tokenHash, now],
    );
    return rows[0] === undefined ? null : withoutSecret(toLearner(rows[0]));
  }

  /** How a session in use came to be, for opening the other side from it (hire-learn.ts). */
  async sessionOrigin(tokenHash: string): Promise<{ readonly proved: boolean; readonly root: string | null; readonly expiresAt: string } | null> {
    const [r] = await this.#sql.query<{ address_proved: boolean; root_session: string | null; expires_at: string | Date }>(
      `SELECT address_proved, root_session, expires_at FROM learner_sessions WHERE token_hash = $1 AND revoked_at IS NULL`,
      [tokenHash],
    );
    return r === undefined ? null : { proved: r.address_proved, root: r.root_session, expiresAt: new Date(r.expires_at).toISOString() };
  }

  async learnerById(orgId: OrgId, id: string): Promise<Learner | null> {
    const rows = await this.#sql.query<LearnerRow>(
      `SELECT ${LEARNER_COLUMNS} FROM learners WHERE org_id = $1 AND id = $2 AND erased_at IS NULL`,
      [orgId, id],
    );
    return rows[0] === undefined ? null : withoutSecret(toLearner(rows[0]));
  }

  /** They said they are 18 or older: the first time is kept. */
  async sayAdult(orgId: OrgId, id: string): Promise<void> {
    await this.#sql.query(`UPDATE learners SET adult_at = coalesce(adult_at, now()) WHERE org_id = $1 AND id = $2 AND erased_at IS NULL`, [orgId, id]);
  }

  /** Mark the address verified — only if it is still the one the link was made for. */
  async markVerified(orgId: OrgId, id: string, email: string): Promise<boolean> {
    const rows = await this.#sql.query<{ id: string }>(
      `UPDATE learners SET email_verified_at = coalesce(email_verified_at, now())
        WHERE org_id = $1 AND id = $2 AND lower(email) = lower($3) AND erased_at IS NULL RETURNING id`,
      [orgId, id, email],
    );
    return rows.length > 0;
  }

  /**
   * Google says this person owns the address. An account whose address nobody had confirmed may have been opened by
   * someone else, waiting for its owner: its password stops working, its sessions and its browsers' notices end, and
   * the address is confirmed, all or nothing. An account already confirmed is left as it is. True: it was claimed now.
   */
  async claimAddress(orgId: OrgId, id: string, email: string): Promise<boolean> {
    return this.#sql.transaction(async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `UPDATE learners SET email_verified_at = now(), password_hash = '!'
          WHERE org_id = $1 AND id = $2 AND lower(email) = lower($3) AND erased_at IS NULL AND email_verified_at IS NULL RETURNING id`,
        [orgId, id, email],
      );
      if (rows.length === 0) return false;
      await tx.query(`UPDATE learner_sessions SET revoked_at = now() WHERE learner_id = $1 AND revoked_at IS NULL`, [id]);
      await tx.query(`DELETE FROM prep_push_subscriptions WHERE org_id = $1 AND learner_id = $2`, [orgId, id]);
      return true;
    }, { "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
  }

  /** Queue a verification email. The outbox row names the learner only; the message is built when sent. */
  async queueVerification(orgId: OrgId, learnerId: string, now: Date): Promise<void> {
    await enqueue(this.#sql, orgId, [{ kind: "learner_email", subject: { learnerId }, purpose: "verify_email", sendAfter: now }], this.#newId);
  }

  async signInSettings(orgId: OrgId): Promise<PracticeSignIn> {
    const rows = await this.#sql.query<{
      require_verified: boolean;
      adults_only: boolean;
      google_enabled: boolean;
      google_client_id: string | null;
      google_client_secret: string | null;
    }>(`SELECT require_verified, adults_only, google_enabled, google_client_id, google_client_secret FROM practice_sign_in WHERE org_id = $1`, [orgId]);
    const r = rows[0];
    return {
      requireVerified: r?.require_verified ?? false,
      adultsOnly: r?.adults_only ?? false,
      googleEnabled: r?.google_enabled ?? false,
      googleClientId: r?.google_client_id ?? null,
      googleClientSecret: r?.google_client_secret ?? null,
    };
  }

  async saveSignInSettings(orgId: OrgId, settings: PracticeSignIn): Promise<void> {
    await this.#sql.query(
      `INSERT INTO practice_sign_in (org_id, require_verified, google_enabled, google_client_id, google_client_secret, adults_only, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, now())
       ON CONFLICT (org_id) DO UPDATE SET require_verified = $2, google_enabled = $3, google_client_id = $4,
         google_client_secret = $5, adults_only = $6, updated_at = now()`,
      [orgId, settings.requireVerified, settings.googleEnabled, settings.googleClientId, settings.googleClientSecret, settings.adultsOnly],
    );
  }

  async revokeSession(tokenHash: string): Promise<void> {
    await this.#sql.query(`UPDATE learner_sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL`, [tokenHash]);
  }

  /**
   * Delete an account, as far as that can be done without losing the site's
   * history: name and email are replaced, every session ends, and the learner
   * can never sign in again. Their submissions stay, attributed to no one.
   */
  async eraseLearner(orgId: OrgId, learnerId: string): Promise<void> {
    await this.#sql.transaction(async (tx) => {
      await tx.query(
        `UPDATE learners SET name = 'Deleted account', email = id || '@erased.invalid', password_hash = '!', adult_at = NULL, google_sub = NULL, erased_at = now()
          WHERE org_id = $1 AND id = $2 AND erased_at IS NULL`,
        [orgId, learnerId],
      );
      await tx.query(`UPDATE learner_sessions SET revoked_at = now() WHERE learner_id = $1 AND revoked_at IS NULL`, [learnerId]);
      // What prep kept that is theirs to say or where they live (ROADMAP §16):
      // notes and what they asked the tutor go; a postal address is blanked; an
      // interview write-up stays for others to read, under no one's name.
      await tx.query(`DELETE FROM prep_notes WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      await tx.query(`DELETE FROM prep_tutor WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      await tx.query(`DELETE FROM prep_reminders WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      await tx.query(`DELETE FROM prep_push_subscriptions WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      // Which of Learn's announcements they closed (0098).
      await tx.query(`DELETE FROM learn_announcement_dismissals WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      // What they liked and disliked (0100); their likes of posts go with learn-social-store.ts, which counts them too.
      await tx.query(`DELETE FROM learn_reactions WHERE org_id = $1 AND learner_id = $2 AND kind <> 'comment'`, [orgId, learnerId]);
      await tx.query(`DELETE FROM prep_profiles WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      // Their study itself goes too (plan row 47; migration 0054): plan, cards,
      // lists, focus, coins, credits, ratings, shares, stories and reports.
      await tx.query(`SELECT prep_erase_study($1, $2)`, [orgId, learnerId]);
      await tx.query(`DELETE FROM prep_experience_votes WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      await tx.query(`DELETE FROM prep_targets WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      await tx.query(`UPDATE prep_store_orders SET address = '' WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      await tx.query(`UPDATE prep_experiences SET author_name = 'Anonymous' WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      // What TP2 to TP8's tables keep of them, each by its own store (learner-data.ts).
      for (const part of learnerDataParts()) await part.erase(tx, orgId, learnerId);
    }, { "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
  }

  /** Every learner, with how much they have done. Staff only. */
  /** The names of these learners, those not erased: cheaper than `learners` when a name is all that is wanted. */
  async learnerNames(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, string>> {
    if (ids.length === 0) return new Map();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string; name: string }>(`SELECT id, name FROM learners WHERE org_id = $1 AND id = ANY($2::text[]) AND erased_at IS NULL`, [orgId, [...ids]]);
      return new Map(rows.map((r) => [r.id, r.name]));
    });
  }

  async learners(orgId: OrgId): Promise<readonly LearnerSummary[]> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<LearnerRow & { solved: string; submissions: string; last_active_at: string | Date | null }>(
        `SELECT l.id, l.org_id, l.email, l.name, l.password_hash, l.created_at, l.erased_at,
                count(DISTINCT s.problem_id) FILTER (WHERE s.status = 'passed') AS solved,
                count(s.id) AS submissions,
                max(s.created_at) AS last_active_at
           FROM learners l LEFT JOIN practice_submissions s ON s.org_id = l.org_id AND s.learner_id = l.id
          WHERE l.org_id = $1 AND l.erased_at IS NULL
          GROUP BY l.id
          ORDER BY l.created_at DESC
          LIMIT 5000`,
        [orgId],
      );
      return rows.map((r) => ({
        ...withoutSecret(toLearner(r)),
        solved: Number(r.solved),
        submissions: Number(r.submissions),
        lastActiveAt: r.last_active_at === null ? null : iso(r.last_active_at),
      }));
    });
  }

  // --- problems --------------------------------------------------------------------

  /**
   * Every problem the scope may read (a learner's: the published ones), in
   * place order, each whole: question, editorial and all. No cap: staging held
   * 2,839 problems on 3 Dec 2026, and the 2,000 this once stopped at dropped
   * the highest places from every list, track and quiz without a word. A
   * caller that knows which problems it wants reads them by id
   * (`problemsByIds`); one that shows them in a list or a track,
   * `problemBriefs` or `problemBriefsByIds`; one that wants addresses or
   * texts alone, `problemKeys` or `problemTexts`. With `kind`, only the
   * questions of that kind: the others are not read.
   */
  async problems(scope: PracticeScope, options: { readonly kind?: Question["kind"] } = {}): Promise<readonly PracticeProblem[]> {
    const { kind } = options;
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<ProblemRow>(
          `SELECT ${PROBLEM_COLUMNS} FROM practice_problems WHERE org_id = $1${kind === undefined ? "" : " AND question_kind = $2"} ORDER BY position, created_at`,
          kind === undefined ? [scope.orgId] : [scope.orgId, kind],
        )
      ).map(toProblem),
    );
  }

  /**
   * The problems with these ids that the scope may read (a learner's: the
   * published ones, by row-level security), each once, in problems()' order.
   * An id that is not one of them is left out. What a track, a lesson's quiz,
   * a plan or a list names, read by its ids wherever the problems stand. With
   * `withTranslations`, each with its language and its texts in other languages
   * (plan P21: a lesson's quiz in the reading language).
   */
  async problemsByIds(scope: PracticeScope, ids: readonly string[], options: { readonly withTranslations?: boolean } = {}): Promise<readonly PracticeProblem[]> {
    const wanted = [...new Set(ids)];
    if (wanted.length === 0) return [];
    const texts = options.withTranslations === true;
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<TextRow>(
          `SELECT ${PROBLEM_COLUMNS}${texts ? ", text_language, translations" : ""} FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[]) ORDER BY position, created_at`,
          [scope.orgId, wanted],
        )
      ).map(texts ? withTexts : toProblem),
    );
  }

  /**
   * Every problem the scope may read, in problems()' order, as a brief: what
   * the /problems list, progress and a plan's role extras show. problems()
   * reads each whole, question, tests and editorial (some 75 MB for 3,600
   * problems, measured 3 Dec 2026); a brief is a few hundred bytes. No cap.
   */
  async problemBriefs(scope: PracticeScope): Promise<readonly ProblemBrief[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<BriefRow>(`${BRIEF_FROM} WHERE p.org_id = $1 ORDER BY p.position, p.created_at`, [scope.orgId])).map(toBrief),
    );
  }

  /** problemsByIds as briefs: the problems with these ids the scope may read, each once, in problems()' order (a track's items). */
  async problemBriefsByIds(scope: PracticeScope, ids: readonly string[]): Promise<readonly ProblemBrief[]> {
    const wanted = [...new Set(ids)];
    if (wanted.length === 0) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<BriefRow>(`${BRIEF_FROM} WHERE p.org_id = $1 AND p.id = ANY($2::text[]) ORDER BY p.position, p.created_at`, [scope.orgId, wanted])).map(toBrief),
    );
  }

  /**
   * Every problem, in problems()' order, as its address, id and place only:
   * for a caller that matches addresses to ids (publishing content). problems()
   * reads each question with its tests, some 67 MB on staging's site, which ran
   * past the statement timeout (2 Dec 2026). No cap: a cut would drop the
   * highest places, so a publish would reuse them and miss the problems there.
   */
  async problemKeys(scope: PracticeScope): Promise<readonly ProblemKey[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ id: string; slug: string; position: number }>(`SELECT id, slug, position FROM practice_problems WHERE org_id = $1 ORDER BY position, created_at`, [
          scope.orgId,
        ])
      ).map((r) => ({ id: r.id, slug: r.slug, position: Number(r.position) })),
    );
  }

  /** The titles of the problems at these addresses, of those the scope may read. */
  async titlesAt(scope: PracticeScope, slugs: readonly string[]): Promise<ReadonlyMap<string, string>> {
    if (slugs.length === 0) return new Map();
    return scoped(this.#sql, scope, async (tx) =>
      new Map((await tx.query<{ slug: string; title: string }>(`SELECT slug, title FROM practice_problems WHERE org_id = $1 AND slug = ANY($2::text[])`, [scope.orgId, [...new Set(slugs)]])).map((r) => [r.slug, r.title])),
    );
  }

  /** Every problem's address, title and stem, in problems()' order, without the rest of its question (content's duplicate check). */
  async problemTexts(scope: PracticeScope): Promise<readonly ProblemText[]> {
    return scoped(this.#sql, scope, async (tx) =>
      tx.query<ProblemText>(`SELECT slug, title, COALESCE(question->>'stem', '') AS stem FROM practice_problems WHERE org_id = $1 ORDER BY position, created_at`, [scope.orgId]),
    );
  }

  /**
   * A problem; with `withTranslations`, its language and its texts in other languages too (plan P09); with `withSeo`,
   * its page's search fields (`seo`: null for none, and on a database before migration 0090).
   */
  async problemBySlug(
    scope: PracticeScope,
    slug: string,
    options: { readonly withTranslations?: boolean; readonly withSeo?: boolean; readonly withExtras?: boolean } = {},
  ): Promise<PracticeProblem | null> {
    const texts = options.withTranslations === true;
    const extras = options.withExtras === true;
    return scoped(this.#sql, scope, async (tx) => {
      const seo = options.withSeo === true && (this.#seoColumn ??= await hasSeoColumn(tx, "practice_problems"));
      const rows = await tx.query<TextRow & { seo?: unknown; level?: unknown; extras?: unknown }>(
        `SELECT ${PROBLEM_COLUMNS}${texts ? ", text_language, translations" : ""}${seo ? ", seo" : ""}${extras ? ", level, extras" : ""} FROM practice_problems WHERE org_id = $1 AND slug = $2`,
        [scope.orgId, slug],
      );
      const r = rows[0];
      if (r === undefined) return null;
      const problem = texts ? withTexts(r) : toProblem(r);
      const withSeo = options.withSeo === true ? { ...problem, seo: seo ? readSeo(r.seo) : null } : problem;
      // Read leniently (`normalizeProblemExtras`): a page never fails over its extras.
      return extras ? { ...withSeo, level: levelOf(r.level), extras: normalizeProblemExtras(r.extras) } : withSeo;
    });
  }

  /**
   * The level and extras of the problems with these ids, by id (staff's scope): what the extras' re-projection
   * compares (packages/api content-reproject-extras.ts), with each row's `updated_at` as read for its guarded write.
   */
  async problemExtrasByIds(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, { readonly level: ProblemLevel | null; readonly extras: unknown; readonly seen: string }>> {
    const wanted = [...new Set(ids)];
    if (wanted.length === 0) return new Map();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string; level: unknown; extras: unknown; seen: string }>(
        `SELECT id, level, extras, updated_at::text AS seen FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])`,
        [orgId, wanted],
      );
      return new Map(rows.map((r) => [r.id, { level: levelOf(r.level), extras: r.extras, seen: r.seen }]));
    });
  }

  /**
   * Writes a problem's level and extras alone (the extras' re-projection), if its row still has the `updated_at` it
   * was read with (`seen`): false when it changed since, or is gone. Nothing else of the row.
   */
  async setProblemExtras(orgId: OrgId, id: string, value: { readonly level: ProblemLevel | null; readonly extras: ProblemExtras }, seen: string): Promise<boolean> {
    const params = extrasParams({ level: value.level, extras: value.extras } as ProblemDraft);
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      (
        await tx.query<{ id: string }>(
          `UPDATE practice_problems SET level = $3, extras = $4::jsonb, updated_at = now() WHERE org_id = $1 AND id = $2 AND updated_at = $5::timestamptz RETURNING id`,
          [orgId, id, params.level, params.extras, seen],
        )
      ).length > 0,
    );
  }

  /**
   * The titles (TextTitles) of every problem the scope may read (a learner's: the published ones), by id: a list's or
   * a track's titles in another language (plan P21). Nearly the whole catalogue's, so a caller keeps them while
   * `problemTitleStamp` stays the same (packages/api published-content.ts).
   */
  async problemTitles(scope: PracticeScope): Promise<ReadonlyMap<string, TextTitles>> {
    return scoped(this.#sql, scope, (tx) => readTextTitles(tx, "practice_problems", scope.orgId));
  }

  /** Where the problems the scope may read stand (problemTitles): it moves when any of their titles could have. */
  async problemTitleStamp(scope: PracticeScope): Promise<string> {
    return scoped(this.#sql, scope, (tx) => readTitleStamp(tx, "practice_problems", scope.orgId));
  }

  /** The published course's code problems, numbered in its order (course-order.ts), kept with the list while `problemListStamp` stays the same. */
  async courseOrder(scope: PracticeScope, track: string, chapters: readonly CourseChapter[], titled: readonly CourseModule[] = []): Promise<CourseOrder | null> {
    return scoped(this.#sql, scope, (tx) => readCourseOrder(tx, scope.orgId, track, chapters, titled));
  }

  /** The code a learner has open on a problem, as last kept with their account (0124); null for none. */
  async codeDraft(scope: Extract<PracticeScope, { readonly actor: "learner" }>, problemId: string): Promise<{ readonly source: string; readonly updatedAt: string } | null> {
    const [row] = await scoped(this.#sql, scope, (tx) =>
      tx.query<{ source: string; updated_at: string | Date }>(`SELECT source, updated_at FROM learn_code_drafts WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3`, [scope.orgId, scope.learnerId ?? null, problemId]),
    );
    return row === undefined ? null : { source: row.source, updatedAt: new Date(row.updated_at).toISOString() };
  }

  /** Keeps it, over what was kept before: the last save counts. When it was kept. */
  async saveCodeDraft(scope: Extract<PracticeScope, { readonly actor: "learner" }>, problemId: string, source: string): Promise<string> {
    const [row] = await scoped(this.#sql, scope, (tx) =>
      tx.query<{ updated_at: string | Date }>(
        `INSERT INTO learn_code_drafts (org_id, learner_id, problem_id, source) VALUES ($1, $2, $3, $4)
         ON CONFLICT (org_id, learner_id, problem_id) DO UPDATE SET source = EXCLUDED.source, updated_at = now() RETURNING updated_at`,
        [scope.orgId, scope.learnerId ?? null, problemId, source],
      ),
    );
    return new Date(row!.updated_at).toISOString();
  }

  /** The published code problems of these tracks, in order (course-order.ts): a family's page, kept as `courseOrder` is. */
  async trackPlaces(scope: PracticeScope, tracks: readonly string[]): Promise<readonly TrackPlace[]> {
    return scoped(this.#sql, scope, (tx) => readTrackPlaces(tx, scope.orgId, tracks));
  }

  /** Where all that the problem list keeps stands: the problems with their titles, and the course's order. */
  async problemListStamp(scope: PracticeScope): Promise<string> {
    return scoped(this.#sql, scope, (tx) => readProblemListStamp(tx, scope.orgId));
  }

  async addProblem(orgId: OrgId, draft: ProblemDraft): Promise<PracticeProblem> {
    const translations = storedTranslations(problemTranslations, draft.translations);
    checkFit(draft.question, draft.translations);
    const more = extrasParams(draft);
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const id = this.#newId();
      try {
        const rows = await tx.query<ProblemRow>(
          `INSERT INTO practice_problems (org_id, id, slug, title, question, difficulty, tags, editorial, from_bank, position, published, hint, text_language, translations, level, extras, reserved)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, COALESCE($13, 'en'), COALESCE($14::jsonb, '{}'), $15, COALESCE($16::jsonb, '{}'), $17) RETURNING ${PROBLEM_COLUMNS}`,
          [
            orgId,
            id,
            draft.slug,
            draft.title,
            JSON.stringify({ ...draft.question, id }),
            draft.difficulty,
            [...draft.tags],
            draft.editorial,
            draft.fromBank,
            draft.position,
            draft.published,
            draft.hint ?? "",
            draft.textLanguage ?? null,
            translations,
            more.level,
            more.extras,
            draft.reserved ?? false,
          ],
        );
        return toProblem(rows[0]!);
      } catch (error) {
        if (isUnique(error)) throw new SlugTaken("problem");
        throw error;
      }
    });
  }

  async updateProblem(orgId: OrgId, id: string, draft: ProblemDraft): Promise<PracticeProblem | null> {
    const translations = storedTranslations(problemTranslations, draft.translations);
    checkFit(draft.question, draft.translations);
    const more = extrasParams(draft);
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      try {
        const rows = await tx.query<ProblemRow>(
          `UPDATE practice_problems
              SET slug = $3, title = $4, question = $5, difficulty = $6, tags = $7, editorial = $8, position = $9, published = $10, hint = $11,
                  text_language = COALESCE($12, text_language), translations = COALESCE($13::jsonb, translations),
                  level = CASE WHEN $14 THEN $15 ELSE level END, extras = CASE WHEN $14 THEN COALESCE($16::jsonb, extras) ELSE extras END,
                  reserved = COALESCE($17::boolean, reserved), updated_at = now()
            WHERE org_id = $1 AND id = $2 RETURNING ${PROBLEM_COLUMNS}`,
          [
            orgId,
            id,
            draft.slug,
            draft.title,
            JSON.stringify({ ...draft.question, id }),
            draft.difficulty,
            [...draft.tags],
            draft.editorial,
            draft.position,
            draft.published,
            draft.hint ?? "",
            draft.textLanguage ?? null,
            translations,
            more.given,
            more.level,
            more.extras,
            draft.reserved ?? null,
          ],
        );
        return rows[0] === undefined ? null : toProblem(rows[0]);
      } catch (error) {
        if (isUnique(error)) throw new SlugTaken("problem");
        throw error;
      }
    });
  }

  /**
   * Code problems whose question holds its tests inline, over `minBytes` of
   * JSON as Postgres writes it (`octet_length((question->'tests')::text)`), by
   * id after `after`: what moving tests to storage goes through
   * (content-tests-move.ts). `limit` rows are read at a time; those that are
   * not code, hold no inline tests or hold `minBytes` or less are skipped, and
   * `next` goes on past them. `seen` is the row's `updated_at` as read, for
   * `replaceQuestion`'s guard. With `withQuestion`, the question of each row
   * listed is given back; without it (a dry run) no question leaves Postgres.
   *
   * The WHERE holds no jsonb operator, which would detoast every row's
   * question for every page (inline-tests.ts): the page's ids are chosen
   * first, a row when its question takes more than `storedFloor(minBytes)` on
   * disk, and the tests are measured on those rows alone.
   */
  async inlineTestProblems(
    orgId: OrgId,
    options: { readonly after: string | null; readonly limit: number; readonly minBytes: number; readonly withQuestion: boolean },
  ): Promise<InlineTestProblemsPage> {
    const limit = Math.max(1, Math.floor(options.limit));
    return scoped(
      this.#sql,
      practiceStaff(orgId),
      async (tx) => {
        // After '' on the first page: every id sorts after the empty string. `k` is the page, chosen with no jsonb
        // operator; OFFSET 0 keeps each lateral a step of its own, so the tests are taken and measured once a row.
        const rows = await tx.query<{ id: string; slug: string; seen: string; stored_bytes: number | string; text_bytes: number | string | null; question: unknown }>(
          `SELECT k.id, k.slug, k.seen, k.stored_bytes, m.text_bytes,
                  CASE WHEN $5::boolean AND m.text_bytes > $6 THEN k.question END AS question
             FROM (SELECT id, slug, updated_at::text AS seen, pg_column_size(question) AS stored_bytes, question
                     FROM practice_problems
                    WHERE org_id = $1 AND pg_column_size(question) > $2 AND id > $3::text
                    ORDER BY id
                    LIMIT $4) k
            CROSS JOIN LATERAL (SELECT CASE WHEN k.question->>'kind' = 'code' THEN k.question->'tests' END AS tests OFFSET 0) t
            CROSS JOIN LATERAL (SELECT CASE WHEN jsonb_typeof(t.tests) = 'array' THEN octet_length(t.tests::text) END AS text_bytes OFFSET 0) m
            ORDER BY k.id`,
          [orgId, storedFloor(options.minBytes), options.after ?? "", limit, options.withQuestion, options.minBytes],
        );
        const items: InlineTestProblem[] = [];
        for (const r of rows) {
          if (r.text_bytes === null || Number(r.text_bytes) <= options.minBytes) continue;
          items.push({
            id: r.id,
            slug: r.slug,
            seen: r.seen,
            textBytes: Number(r.text_bytes),
            storedBytes: Number(r.stored_bytes),
            ...(options.withQuestion ? { question: r.question as Question } : {}),
          });
        }
        const last = rows.at(-1);
        return { items, next: rows.length < limit || last === undefined ? null : last.id };
      },
      moveTimeout,
    );
  }

  /** Replace a problem's question, only if the row is as it was read (`seen`, its `updated_at` as text). False when it changed since. */
  async replaceQuestion(orgId: OrgId, id: string, seen: string, question: Question): Promise<boolean> {
    return scoped(
      this.#sql,
      practiceStaff(orgId),
      async (tx) => {
        const rows = await tx.query<{ id: string }>(
          `UPDATE practice_problems SET question = $4, updated_at = now() WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz RETURNING id`,
          [orgId, id, seen, JSON.stringify(question)],
        );
        return rows.length > 0;
      },
      moveTimeout,
    );
  }

  /**
   * Put a problem's editorial in place of its own, only if the row is as it
   * was read (`seen`, its `updated_at`): the live rows' text written again as
   * publishing writes it now (content-reproject.ts). Nothing else of the row
   * changes. False when it changed since.
   */
  async setEditorial(orgId: OrgId, id: string, seen: string, editorial: string): Promise<boolean> {
    return scoped(
      this.#sql,
      practiceStaff(orgId),
      async (tx) => {
        const rows = await tx.query<{ id: string }>(
          `UPDATE practice_problems SET editorial = $4, updated_at = now() WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz RETURNING id`,
          [orgId, id, seen, editorial],
        );
        return rows.length > 0;
      },
      moveTimeout,
    );
  }

  /**
   * Put a problem's texts in other languages in place of its own, only if the row is as it was read (`seen`, its
   * `updated_at`): publishing's texts written to a live row (plan P09, slice H3's re-projection). Checked against the
   * strict overlay first, then against the row's question (checkFit): a key no overlay has, or a text that does not fit,
   * throws, and nothing is written. Nothing else of the row changes. False when it changed since.
   */
  async setTranslations(orgId: OrgId, id: string, seen: string, translations: Translations<ProblemTextOverlay>): Promise<boolean> {
    const json = storedTranslations(problemTranslations, translations);
    return scoped(
      this.#sql,
      practiceStaff(orgId),
      async (tx) => {
        const [row] = await tx.query<{ question: Question }>(
          `SELECT question FROM practice_problems WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz FOR UPDATE`,
          [orgId, id, seen],
        );
        if (row === undefined) return false;
        checkFit(row.question, translations);
        await tx.query(`UPDATE practice_problems SET translations = $3::jsonb, updated_at = now() WHERE org_id = $1 AND id = $2`, [orgId, id, json]);
        return true;
      },
      moveTimeout,
    );
  }

  // --- contests ---------------------------------------------------------------------

  async contests(scope: PracticeScope): Promise<readonly Contest[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<ContestRow>(
          `SELECT id, slug, title, description, starts_at, ends_at, problem_ids FROM contests WHERE org_id = $1 ORDER BY starts_at DESC LIMIT 500`,
          [scope.orgId],
        )
      ).map(toContest),
    );
  }

  async contestBySlug(scope: PracticeScope, slug: string): Promise<Contest | null> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<ContestRow>(
        `SELECT id, slug, title, description, starts_at, ends_at, problem_ids FROM contests WHERE org_id = $1 AND slug = $2`,
        [scope.orgId, slug],
      );
      return rows[0] === undefined ? null : toContest(rows[0]);
    });
  }

  async saveContest(orgId: OrgId, id: string | null, draft: ContestDraft): Promise<Contest | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const params = [orgId, id ?? this.#newId(), draft.slug, draft.title, draft.description, draft.startsAt, draft.endsAt, [...draft.problemIds]];
      try {
        const rows =
          id === null
            ? await tx.query<ContestRow>(
                `INSERT INTO contests (org_id, id, slug, title, description, starts_at, ends_at, problem_ids)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, slug, title, description, starts_at, ends_at, problem_ids`,
                params,
              )
            : await tx.query<ContestRow>(
                `UPDATE contests SET slug = $3, title = $4, description = $5, starts_at = $6, ends_at = $7, problem_ids = $8
                  WHERE org_id = $1 AND id = $2 RETURNING id, slug, title, description, starts_at, ends_at, problem_ids`,
                params,
              );
        return rows[0] === undefined ? null : toContest(rows[0]);
      } catch (error) {
        if (isUnique(error)) throw new SlugTaken("contest");
        throw error;
      }
    });
  }

  // --- submissions --------------------------------------------------------------------

  /** Record a submission; `at` is when it came in (a contest's, judged after waiting in the queue), the database's now when absent. */
  async addSubmission(scope: PracticeScope & { actor: "learner" }, draft: SubmissionDraft, at?: Date): Promise<Submission> {
    if (scope.learnerId === null) throw new Error("Only a signed-in learner submits");
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<SubmissionRow>(
        `INSERT INTO practice_submissions (org_id, id, learner_id, problem_id, contest_id, language, answer, status, passed, total, time_ms, memory_kb, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, COALESCE($13::timestamptz, now()))
         RETURNING id, learner_id, problem_id, contest_id, language, answer, status, passed, total, time_ms, memory_kb, created_at`,
        [
          scope.orgId,
          this.#newId(),
          scope.learnerId,
          draft.problemId,
          draft.contestId,
          draft.language,
          draft.answer,
          draft.status,
          draft.passed,
          draft.total,
          draft.timeMs,
          draft.memoryKb,
          at ?? null,
        ],
      );
      return toSubmission(rows[0]!);
    });
  }

  /**
   * Submissions, newest first: a learner's own, or — for staff — anyone's they name. 500 at most, and with their text no
   * more than `SUBMISSIONS_CHARS` of it, the newest. `bare`: how each went alone, its `answer` empty.
   */
  async submissions(scope: PracticeScope, filter: { learnerId?: string; problemId?: string; id?: string; limit?: number; bare?: boolean } = {}): Promise<readonly Submission[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    const columns = (answer: string) => `id, learner_id, problem_id, contest_id, language, ${answer}, status, passed, total, time_ms, memory_kb, created_at`;
    const newest = `SELECT ${columns(filter.bare === true ? "'' AS answer" : "answer")}
             FROM practice_submissions
            WHERE org_id = $1 AND ($2::text IS NULL OR learner_id = $2) AND ($3::text IS NULL OR problem_id = $3) AND ($5::text IS NULL OR id = $5)
            ORDER BY created_at DESC LIMIT $4`;
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<SubmissionRow>(
          filter.bare === true
            ? newest
            : `SELECT ${columns("answer")} FROM (SELECT n.*, sum(length(answer)) OVER (ORDER BY created_at DESC ROWS UNBOUNDED PRECEDING) AS so_far FROM (${newest}) n) s WHERE so_far <= ${SUBMISSIONS_CHARS} ORDER BY created_at DESC`,
          [scope.orgId, whose(scope, filter.learnerId), filter.problemId ?? null, Math.min(filter.limit ?? 50, 500), filter.id ?? null],
        )
      ).map(toSubmission),
    );
  }

  /** How many submissions a learner has sent since `since`, and the room their text takes as it is stored. */
  async submittedSince(scope: PracticeScope & { actor: "learner" }, since: Date): Promise<{ readonly count: number; readonly bytes: number }> {
    return scoped(this.#sql, scope, async (tx) => {
      const [row] = await tx.query<{ n: string; bytes: string }>(
        `SELECT count(*) AS n, coalesce(sum(pg_column_size(answer)), 0) AS bytes FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND created_at >= $3`,
        [scope.orgId, scope.learnerId, since],
      );
      return { count: Number(row!.n), bytes: Number(row!.bytes) };
    });
  }

  /** A learner's progress: their own, or — for staff — the one they name. */
  async progress(scope: PracticeScope, learnerId?: string): Promise<Progress> {
    const who = whose(scope, learnerId);
    if (who === null) return { solved: [], attempted: [], days: [] };
    return scoped(this.#sql, scope, async (tx) => {
      const solved = await tx.query<{ problem_id: string; at: string | Date }>(
        `SELECT problem_id, min(created_at) AS at FROM practice_submissions
          WHERE org_id = $1 AND learner_id = $2 AND status = 'passed' GROUP BY problem_id ORDER BY at`,
        [scope.orgId, who],
      );
      const attempted = await tx.query<{ problem_id: string }>(
        `SELECT DISTINCT problem_id FROM practice_submissions WHERE org_id = $1 AND learner_id = $2`,
        [scope.orgId, who],
      );
      const days = await tx.query<{ day: string; accepted: string; submitted: string }>(
        `SELECT to_char(created_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS day,
                count(*) FILTER (WHERE status = 'passed') AS accepted, count(*) AS submitted
           FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND created_at > now() - interval '400 days'
          GROUP BY 1 ORDER BY 1`,
        [scope.orgId, who],
      );
      return {
        solved: solved.map((r) => ({ problemId: r.problem_id, at: iso(r.at) })),
        attempted: attempted.map((r) => r.problem_id),
        days: days.map((r) => ({ day: r.day, accepted: Number(r.accepted), submitted: Number(r.submitted) })),
      };
    });
  }

  /** How many activities of labs a learner made right on each day of the last 400 (migration 0156). */
  async labDays(scope: PracticeScope, learnerId?: string): Promise<ReadonlyMap<string, number>> {
    const who = whose(scope, learnerId);
    if (who === null) return new Map();
    return scoped(this.#sql, scope, async (tx) =>
      new Map(
        (
          await tx.query<{ day: string; n: string }>(
            `SELECT to_char(right_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS day, count(*) AS n FROM learn_lab_steps
              WHERE org_id = $1 AND learner_id = $2 AND right_at > now() - interval '400 days' GROUP BY 1`,
            [scope.orgId, who],
          )
        ).map((r) => [r.day, Number(r.n)]),
      ),
    );
  }

  /**
   * The learner's standing on just these problems (a problem page's similar ones): `solved` once any submission
   * passed, `attempted` for one submitted to without a pass; a problem never submitted to is left out. One small
   * query, where `progress` reads every submission and the year's days.
   */
  async statusOf(scope: PracticeScope, problemIds: readonly string[], learnerId?: string): Promise<ReadonlyMap<string, "solved" | "attempted">> {
    const who = whose(scope, learnerId);
    const ids = [...new Set(problemIds)];
    if (who === null || ids.length === 0) return new Map();
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ problem_id: string; passed: boolean }>(
        `SELECT problem_id, bool_or(status = 'passed') AS passed FROM practice_submissions
          WHERE org_id = $1 AND learner_id = $2 AND problem_id = ANY($3::text[]) GROUP BY problem_id`,
        [scope.orgId, who, ids],
      );
      return new Map(rows.map((r) => [r.problem_id, r.passed ? ("solved" as const) : ("attempted" as const)]));
    });
  }

  // --- aggregates over every learner (read in the staff scope, published as counts) ----

  async problemStats(orgId: OrgId): Promise<readonly ProblemStats[]> {
    return this.#stats(orgId, null);
  }

  /** Which of these problems an aptitude set or a quiz asks learners now, or has asked one of them (0108). */
  async askedInSets(scope: PracticeScope, problemIds: readonly string[]): Promise<ReadonlySet<string>> {
    if (problemIds.length === 0) return new Set();
    const rows = await scoped(this.#sql, scope, (tx) =>
      tx.query<{ id: string }>(
        `SELECT i.problem_id AS id FROM learn_set_items i JOIN learn_sets s ON s.org_id = i.org_id AND s.id = i.set_id WHERE i.org_id = $1 AND s.published AND i.problem_id = ANY($2::text[])
         UNION SELECT q->>'problemId' FROM learn_set_attempts a, jsonb_array_elements(a.paper) q WHERE a.org_id = $1 AND q->>'problemId' = ANY($2::text[])`,
        [scope.orgId, [...problemIds]],
      ),
    );
    return new Set(rows.map((r) => r.id));
  }

  /** One problem's, by its address, without reading the rest of the site's submissions; null when nobody has tried it. */
  async problemStatsOf(orgId: OrgId, slug: string): Promise<ProblemStats | null> {
    return (await this.#stats(orgId, slug))[0] ?? null;
  }

  #stats(orgId: OrgId, slug: string | null): Promise<readonly ProblemStats[]> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      (
        await tx.query<{ problem_id: string; submissions: string; accepted: string; solved_by: string }>(
          `SELECT problem_id, count(*) AS submissions, count(*) FILTER (WHERE status = 'passed') AS accepted,
                  count(DISTINCT learner_id) FILTER (WHERE status = 'passed') AS solved_by
             FROM practice_submissions WHERE org_id = $1${slug === null ? "" : " AND problem_id = (SELECT id FROM practice_problems WHERE org_id = $1 AND slug = $2)"} GROUP BY problem_id`,
          slug === null ? [orgId] : [orgId, slug],
        )
      ).map((r) => ({ problemId: r.problem_id, submissions: Number(r.submissions), accepted: Number(r.accepted), solvedBy: Number(r.solved_by) })),
    );
  }

  /**
   * Every submission made in a contest, oldest first, with who made it: those sent to it, and the wrong ones that those
   * who take part sent to its problems from practice's own pages while it ran, so a wrong try costs wherever it was made.
   */
  async contestSubmissions(orgId: OrgId, contestId: string): Promise<readonly (Submission & { readonly name: string })[]> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      (
        await tx.query<SubmissionRow & { name: string }>(
          `SELECT s.id, s.learner_id, s.problem_id, s.contest_id, s.language, '' AS answer, s.status, s.passed, s.total, s.time_ms, s.memory_kb, s.created_at, l.name
             FROM practice_submissions s JOIN learners l ON l.id = s.learner_id
            WHERE s.org_id = $1 AND s.contest_id = $2
           UNION ALL
           SELECT s.id, s.learner_id, s.problem_id, s.contest_id, s.language, '', s.status, s.passed, s.total, s.time_ms, s.memory_kb, s.created_at, l.name
             FROM contests c
             JOIN (SELECT DISTINCT learner_id FROM practice_submissions WHERE org_id = $1 AND contest_id = $2) took ON true
             JOIN practice_submissions s ON s.org_id = c.org_id AND s.learner_id = took.learner_id AND s.created_at >= c.starts_at AND s.created_at < c.ends_at
              AND s.contest_id IS NULL AND s.status <> 'passed' AND s.problem_id = ANY(c.problem_ids)
             JOIN learners l ON l.id = s.learner_id
            WHERE c.org_id = $1 AND c.id = $2
            ORDER BY created_at`,
          [orgId, contestId],
        )
      ).map((r) => ({ ...toSubmission(r), name: r.name })),
    );
  }
}
