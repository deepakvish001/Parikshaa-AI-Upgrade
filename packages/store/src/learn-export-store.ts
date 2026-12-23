import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { readLearnerData } from "./learner-data.js";
import { practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A practice learner's download (TP5, #78; DPDP: the right to see one's own data): what every older table (migrations
 * 0013 to 0100) keeps of them, beside the lanes' own parts (learner-data.ts). Lane E's own file.
 *
 * Each table is listed with the columns that are the learner's to read. `EXPORT_LEFT_OUT` names those that are not in
 * it, and why; learn-export-store.test.ts fails for a table with a `learner_id` that is in neither.
 */
interface ExportTable {
  readonly key: string;
  readonly table: string;
  /** SQL for what is read; every value comes out as JSON. `t` is the table. */
  readonly columns: string;
  readonly join?: string;
  readonly order: string;
  readonly limit?: number;
}

/** Submissions hold their code: at most this many, the newest, so one download stays a few megabytes. */
export const EXPORT_SUBMISSIONS = 2000;
const EXPORT_ROWS = 20_000;

const PROBLEM = `LEFT JOIN practice_problems p ON p.org_id = t.org_id AND p.id = t.problem_id`;

export const EXPORT_TABLES: readonly ExportTable[] = [
  { key: "submissions", table: "practice_submissions", columns: `p.slug AS problem, t.language, t.answer, t.status, t.passed, t.total, t.time_ms, t.memory_kb, t.created_at`, join: PROBLEM, order: "t.created_at DESC", limit: EXPORT_SUBMISSIONS },
  { key: "comments", table: "practice_comments", columns: `p.slug AS problem, t.body, t.created_at`, join: PROBLEM, order: "t.created_at" },
  { key: "lessonsDone", table: "prep_lessons_done", columns: `l.slug AS lesson, t.done_at`, join: `LEFT JOIN prep_lessons l ON l.org_id = t.org_id AND l.id = t.lesson_id`, order: "t.done_at" },
  { key: "lists", table: "prep_saved", columns: `t.list, p.slug AS problem, t.added_at`, join: PROBLEM, order: "t.added_at" },
  { key: "notes", table: "prep_notes", columns: `t.ref_kind AS kind, t.ref_id AS about, t.title, t.body, t.updated_at`, order: "t.updated_at" },
  { key: "revisionCards", table: "prep_cards", columns: `p.slug AS problem, t.due_on, t.interval_days, t.reps, t.last_grade, t.reviewed_at`, join: PROBLEM, order: "t.due_on" },
  { key: "coins", table: "prep_coins", columns: `t.rule, t.amount, t.created_at`, order: "t.created_at" },
  { key: "plans", table: "prep_plans", columns: `t.id, t.level, t.deadline, t.daily_minutes, t.off_days, t.goal, t.role, t.status, t.created_at`, order: "t.created_at" },
  { key: "planTasks", table: "prep_tasks", columns: `t.plan_id, t.day, t.kind, t.title, t.est_minutes, t.done_at`, order: "t.day, t.position" },
  { key: "sprintQuizzes", table: "prep_sprint_quizzes", columns: `t.plan_id, t.sprint, t.score, t.total, t.taken_at`, order: "t.taken_at" },
  { key: "focus", table: "prep_focus", columns: `t.started_at, t.ended_at, t.seconds`, order: "t.started_at" },
  { key: "daysOff", table: "prep_freezes", columns: `t.day`, order: "t.day" },
  { key: "tutor", table: "prep_tutor", columns: `t.mode, t.question, t.answer, t.credits, t.created_at`, order: "t.created_at" },
  { key: "aiCredits", table: "prep_credits", columns: `t.delta, t.reason, t.created_at`, order: "t.created_at" },
  { key: "plus", table: "prep_plus", columns: `t.starts_at, t.ends_at, t.source`, order: "t.starts_at" },
  { key: "orders", table: "prep_orders", columns: `t.id, t.title, t.amount_paise, t.tax_paise, t.status, t.created_at, t.paid_at`, order: "t.created_at" },
  { key: "coupons", table: "prep_coupons", columns: `t.code, t.kind, t.value, t.ends_at, t.created_at`, order: "t.created_at" },
  { key: "invoices", table: "prep_invoices", columns: `t.number, t.total_paise, t.document, t.issued_at`, order: "t.issued_at" },
  { key: "creditNotes", table: "prep_credit_notes", columns: `t.number, t.total_paise, t.document, t.issued_at`, order: "t.issued_at" },
  { key: "rewards", table: "prep_store_orders", columns: `t.title, t.price_coins, t.address, t.status, t.created_at`, order: "t.created_at" },
  { key: "contestRatings", table: "prep_ratings", columns: `t.contest_id AS contest, t.rank, t.before, t.after, t.rated_at`, order: "t.rated_at" },
  { key: "reminder", table: "prep_reminders", columns: `t.enabled, t.hour, t.updated_at`, order: "t.updated_at" },
  { key: "targetCompanies", table: "prep_targets", columns: `c.name AS company, t.created_at`, join: `LEFT JOIN prep_companies c ON c.org_id = t.org_id AND c.id = t.company_id`, order: "t.created_at" },
  { key: "profile", table: "prep_profiles", columns: `t.username, t.public, t.bio, t.updated_at`, order: "t.updated_at" },
  { key: "interviewExperiences", table: "prep_experiences", columns: `c.name AS company, t.role, t.interviewed, t.verdict, t.rounds, t.tips, t.author_name, t.status, t.created_at`, join: `LEFT JOIN prep_companies c ON c.org_id = t.org_id AND c.id = t.company_id`, order: "t.created_at" },
  { key: "experienceVotes", table: "prep_experience_votes", columns: `t.experience_id AS experience, t.created_at`, order: "t.created_at" },
  { key: "experienceFlags", table: "prep_experience_flags", columns: `t.experience_id AS experience, t.reason, t.note, t.created_at`, order: "t.created_at" },
  { key: "stories", table: "prep_stories", columns: `t.company, t.role, t.story, t.author_name, t.status, t.created_at`, order: "t.created_at" },
  { key: "sharedCode", table: "prep_code_shares", columns: `p.slug AS problem, t.language, t.source, t.listed, t.created_at`, join: PROBLEM, order: "t.created_at" },
  { key: "notificationDevices", table: "prep_push_subscriptions", columns: `t.created_at`, order: "t.created_at" },
  { key: "contestRegistrations", table: "contest_registrations", columns: `t.contest_id AS contest, t.state, t.display_name, t.adult_declared, t.birth_year, t.registered_at, t.withdrawn_at, t.disqualified_at, t.disqualified_reason`, order: "t.registered_at" },
  { key: "guardianConsents", table: "contest_guardian_consents", columns: `t.channel, t.contact, t.guardian_name, t.state, t.decided_at, t.created_at`, order: "t.created_at" },
  { key: "contestAppeals", table: "integrity_appeals", columns: `t.body, t.filed_at, t.decided_at, t.outcome, t.reason`, order: "t.filed_at" },
  { key: "reactions", table: "learn_reactions", columns: `t.kind, t.ref_id AS about, t.value, t.created_at`, order: "t.created_at" },
  { key: "announcementsClosed", table: "learn_announcement_dismissals", columns: `t.announcement_id AS announcement, t.dismissed_at`, order: "t.dismissed_at" },
];

/** Tables with a `learner_id` the download says nothing of, each with why. */
export const EXPORT_LEFT_OUT: Readonly<Record<string, string>> = {
  learner_sessions: "Sessions hold only a token's hash and times; the open ones are on the Devices page.",
  prep_reminders_sent: "The days a reminder went out: a note of the server's own, against sending twice.",
  prep_cohort_members: "A college's roster, the college's own record.",
  integrity_cases: "A contest review's evidence, which could show how cheating is found; a learner is told each decision and may appeal it.",
};

/** `created_at` → `createdAt`. */
const camel = (name: string) => name.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());

export interface LearnerExport {
  /** What the older tables keep, by key, without those that hold none. */
  readonly records: Readonly<Record<string, readonly Readonly<Record<string, unknown>>[]>>;
  /** What the newer tables keep, part by part (learner-data.ts). */
  readonly parts: Readonly<Record<string, unknown>>;
  /** Keys cut at their limit: the newest rows are here. */
  readonly cut: readonly string[];
}

export function exportLearner(sql: SqlExecutor, orgId: OrgId, learnerId: string): Promise<LearnerExport> {
  return learnScoped(sql, practiceStaff(orgId), async (tx) => {
    const records: Record<string, readonly Readonly<Record<string, unknown>>[]> = {};
    const cut: string[] = [];
    for (const t of EXPORT_TABLES) {
      const limit = t.limit ?? EXPORT_ROWS;
      const rows = await tx.query<Record<string, unknown>>(`SELECT ${t.columns} FROM ${t.table} t ${t.join ?? ""} WHERE t.org_id = $1 AND t.learner_id = $2 ORDER BY ${t.order} LIMIT ${limit + 1}`, [orgId, learnerId]);
      if (rows.length === 0) continue;
      if (rows.length > limit) cut.push(t.key);
      records[t.key] = rows.slice(0, limit).map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [camel(k), v])));
    }
    return { records, parts: await readLearnerData(tx, orgId, learnerId), cut };
  });
}
