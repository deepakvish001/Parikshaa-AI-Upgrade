import type { CaseEvidence, CaseOrigin, CaseSeverity, CaseState, ContestState, EventCount, EventCounts, IntegrityKind, OrgId, VerdictCode } from "@parikshaa/core";
import type { Scope } from "./ledger-store.js";
import type { PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Integrity cases, appeals and a contest's similarity pairs (docs/learn/CONTEST.md §4.3, §5.10, §5.11, §12.1;
 * migration 0094). A case is opened by a rule, a pair or a person; decided, countersigned, told, appealed and made
 * final by people. Who may take each step under the organisation's number of reviewers is core integrity.ts
 * (reviewRefusal); the store keeps the record and never changes a decided case quietly: new evidence of its kind
 * opens the next round.
 *
 * Staff methods take the staff scope; a learner reads their own cases (only countersigned, never cleared) and files
 * appeals in their Practice scope, where row-level security holds them to their own (0094). The reads a review needs
 * of the contest's other rows (the contest, who entered, the submissions, the counts the rules read, the evidence
 * around an event) are here too, in the staff scope, so the review stands on its own tables and the contest's.
 */

/** Evidence kept on one case at most: the first and the latest, so a long case keeps how it began. */
export const MAX_EVIDENCE = 200;
const EVIDENCE_HEAD = 50;
/** Emails a case's notice is tried before staff's queue says it did not reach the learner (§5.10). */
export const MAX_NOTIFY_TRIES = 3;
/** What an appeal's body becomes when the learner's account is erased: the case stays, their words go. */
export const ERASED_APPEAL = "Erased with the learner's account.";

/**
 * The name an erased learner's registration takes (§7.5), as SQL on a row of contest_registrations: "Deleted #" and the
 * last 12 characters of its random id. "#" is not a character a learner may put in a name (core displayNameProblem), so
 * it can never be a name someone chose, and two erased registrations of one contest do not share one either; the
 * registrations' unique index on the name (0092) therefore never refuses an erasure.
 */
export const erasedNameSql = (row: string): string => `'Deleted #' || right(${row}.id, 12)`;

/**
 * Whether a contest attempt of a learner whose account was erased may be erased now (§7.5, after review): its
 * contest's results are published and no case or pair that rests on it is still undecided (an open or appealed case,
 * a confirmed one not yet final, of it or naming one of its submissions; a pending pair with one of them), or its
 * evidence has run out (the contest's end + 180 days). Until then a throwaway account deleted mid-contest cannot take
 * its code out of the similarity run, or its events and photos away from a reviewer. SQL on a row `r` of
 * contest_registrations joined to its contest `c`; `$now` is the parameter holding the time.
 */
export const erasableSql = (now: string): string => `
  (c.ends_at + interval '180 days' <= ${now}::timestamptz
   OR (c.results_published_at IS NOT NULL
       AND NOT EXISTS (SELECT 1 FROM integrity_cases k
                        WHERE k.org_id = r.org_id AND k.contest_id = r.contest_id
                          AND (k.state IN ('open', 'appealed') OR (k.state = 'confirmed' AND k.final_at IS NULL))
                          AND (k.attempt_id = r.attempt_id
                               OR EXISTS (SELECT 1 FROM jsonb_array_elements(k.evidence) e
                                            JOIN contest_submissions s ON s.org_id = k.org_id AND s.id = e->>'id'
                                           WHERE e->>'type' = 'submission' AND s.attempt_id = r.attempt_id)))
       AND NOT EXISTS (SELECT 1 FROM contest_similarity p
                         JOIN contest_submissions s ON s.org_id = p.org_id AND s.id IN (p.a_submission, p.b_submission)
                        WHERE p.org_id = r.org_id AND p.contest_id = r.contest_id AND p.decision = 'pending' AND s.attempt_id = r.attempt_id)))`;

export interface CaseDraft {
  readonly id: string;
  readonly contestId: string | null;
  readonly examId: string;
  readonly attemptId: string;
  readonly learnerId: string | null;
  readonly kind: IntegrityKind;
  readonly severity: CaseSeverity;
  readonly origin: CaseOrigin;
  /** The rule's name (core INTEGRITY_RULES), when a rule opened it. */
  readonly rule: string | null;
  readonly summary: string;
  readonly evidence: readonly CaseEvidence[];
  /** The contest's ends_at + 180 days (core evidenceUntil). */
  readonly evidenceUntil: Date;
  /** Null: a rule opened it. */
  readonly openedBy: string | null;
  readonly at: Date;
}

/** A decision a countersigner disagreed with, kept on the case. */
export interface CaseHistoryEntry {
  readonly decidedBy: string;
  readonly decidedAt: string;
  readonly outcome: "cleared" | "confirmed";
  readonly reason: string;
  readonly disputedBy: string;
  readonly disputedAt: string;
  readonly disputeReason: string;
}

export interface CaseRecord {
  readonly id: string;
  readonly contestId: string | null;
  readonly examId: string;
  readonly attemptId: string;
  readonly learnerId: string | null;
  readonly kind: IntegrityKind;
  readonly round: number;
  readonly severity: CaseSeverity;
  readonly origin: CaseOrigin;
  readonly rule: string | null;
  readonly summary: string;
  readonly evidence: readonly CaseEvidence[];
  readonly evidenceUntil: string;
  readonly history: readonly CaseHistoryEntry[];
  readonly state: CaseState;
  readonly openedAt: string;
  readonly openedBy: string | null;
  readonly decidedAt: string | null;
  readonly decidedBy: string | null;
  readonly decisionReason: string | null;
  readonly countersignedAt: string | null;
  readonly countersignedBy: string | null;
  readonly appealDeadline: string | null;
  readonly notifiedAt: string | null;
  readonly notifyTries: number;
  readonly finalAt: string | null;
}

/** A learner's own case, with the contest it was in as they may see it (null: not a contest, or one withdrawn). */
export interface LearnerCaseRecord extends CaseRecord {
  readonly contest: { readonly slug: string; readonly title: string } | null;
}

export interface CaseFilter {
  readonly contestId?: string;
  readonly attemptId?: string;
  readonly state?: CaseState;
  readonly kind?: IntegrityKind;
  readonly severity?: CaseSeverity;
  readonly limit?: number;
}

export interface AppealRecord {
  readonly id: string;
  readonly caseId: string;
  readonly learnerId: string;
  readonly body: string;
  readonly filedAt: string;
  readonly late: boolean;
  readonly decidedAt: string | null;
  readonly decidedBy: string | null;
  readonly outcome: "upheld" | "overturned" | null;
  readonly reason: string | null;
}

/** Thrown when an appeal is filed for a case that has one: one appeal a case (0094). */
export class AppealExists extends Error {
  constructor() {
    super("This case has been appealed already");
    this.name = "AppealExists";
  }
}

// --- similarity pairs (§5.11) ---------------------------------------------------------------------------------------------

export type PairDecision = "pending" | "cleared" | "void_a" | "void_b" | "void_both" | "case";

export interface PairDraft {
  readonly letter: string;
  /** a < b. */
  readonly a: string;
  readonly b: string;
  readonly similarity: number;
  readonly shared: number;
  readonly kind: "copy" | "probe";
}

export interface PairRecord extends PairDraft {
  readonly decision: PairDecision;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
  readonly reason: string | null;
  readonly foundAt: string;
}

// --- what a review reads of the contest ---------------------------------------------------------------------------------------

/** A contest as its review needs it (0091). */
export interface ReviewContest {
  readonly id: string;
  readonly examId: string;
  readonly slug: string;
  readonly title: string;
  readonly state: ContestState;
  readonly rated: boolean;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly appealDays: number;
  readonly mediaKeepDays: number;
  readonly identityReviewTop: number;
  readonly resultsPublishedAt: string | null;
}

/** Someone who entered the contest: their registration and the attempt it led to (0092). */
export interface IntegrityEntrant {
  readonly attemptId: string;
  readonly registrationId: string;
  readonly learnerId: string;
  readonly displayName: string;
  readonly state: "registered" | "withdrawn" | "disqualified";
}

/** A submission, as similarity reads it: never voided ones. */
export interface SimilarityInput {
  readonly id: string;
  readonly attemptId: string;
  readonly letter: string;
  readonly questionId: string;
  readonly language: string;
  readonly verdict: VerdictCode;
  readonly at: string;
  readonly afterEnd: boolean;
  readonly codeSha256: string;
  readonly seq: number;
}

/** One side of a pair, as staff read it. */
export interface PairSide {
  readonly submissionId: string;
  readonly attemptId: string;
  readonly displayName: string;
  readonly language: string;
  readonly verdict: VerdictCode;
  readonly at: string;
  readonly afterEnd: boolean;
}

/** An event in a case's evidence, as a reviewer or the learner reads it. */
export interface EvidenceEvent {
  readonly id: string;
  readonly kind: string;
  readonly at: string;
  readonly source: "page" | "phone" | "server";
}

/** A photo in a case's evidence. */
export interface EvidenceMedia {
  readonly id: string;
  readonly kind: "selfie" | "id" | "snapshot" | "screen" | "phone" | "room";
  readonly takenAt: string;
}

// --- rows -------------------------------------------------------------------------------------------------------------------------

type Time = string | Date;
const iso = (value: Time) => new Date(value).toISOString();
const isoOrNull = (value: Time | null) => (value === null ? null : iso(value));
const json = <T>(value: unknown): T => (typeof value === "string" ? (JSON.parse(value) as T) : (value as T));

interface CaseRow {
  id: string;
  contest_id: string | null;
  exam_id: string;
  attempt_id: string;
  learner_id: string | null;
  kind: IntegrityKind;
  round: number;
  severity: CaseSeverity;
  origin: CaseOrigin;
  rule: string | null;
  summary: string;
  evidence: unknown;
  evidence_until: Time;
  history: unknown;
  state: CaseState;
  opened_at: Time;
  opened_by: string | null;
  decided_at: Time | null;
  decided_by: string | null;
  decision_reason: string | null;
  countersigned_at: Time | null;
  countersigned_by: string | null;
  appeal_deadline: Time | null;
  notified_at: Time | null;
  notify_tries: number;
  final_at: Time | null;
}

const CASE_FIELDS = [
  "id",
  "contest_id",
  "exam_id",
  "attempt_id",
  "learner_id",
  "kind",
  "round",
  "severity",
  "origin",
  "rule",
  "summary",
  "evidence",
  "evidence_until",
  "history",
  "state",
  "opened_at",
  "opened_by",
  "decided_at",
  "decided_by",
  "decision_reason",
  "countersigned_at",
  "countersigned_by",
  "appeal_deadline",
  "notified_at",
  "notify_tries",
  "final_at",
];
const CASE_COLUMNS = CASE_FIELDS.join(", ");
/** The same columns of `integrity_cases c`, for a query that joins. */
const C_COLUMNS = CASE_FIELDS.map((c) => `c.${c}`).join(", ");

const toCase = (r: CaseRow): CaseRecord => ({
  id: r.id,
  contestId: r.contest_id,
  examId: r.exam_id,
  attemptId: r.attempt_id,
  learnerId: r.learner_id,
  kind: r.kind,
  round: Number(r.round),
  severity: r.severity,
  origin: r.origin,
  rule: r.rule,
  summary: r.summary,
  evidence: json<CaseEvidence[]>(r.evidence),
  evidenceUntil: iso(r.evidence_until),
  history: json<CaseHistoryEntry[]>(r.history),
  state: r.state,
  openedAt: iso(r.opened_at),
  openedBy: r.opened_by,
  decidedAt: isoOrNull(r.decided_at),
  decidedBy: r.decided_by,
  decisionReason: r.decision_reason,
  countersignedAt: isoOrNull(r.countersigned_at),
  countersignedBy: r.countersigned_by,
  appealDeadline: isoOrNull(r.appeal_deadline),
  notifiedAt: isoOrNull(r.notified_at),
  notifyTries: Number(r.notify_tries),
  finalAt: isoOrNull(r.final_at),
});

interface AppealRow {
  id: string;
  case_id: string;
  learner_id: string;
  body: string;
  filed_at: Time;
  late: boolean;
  decided_at: Time | null;
  decided_by: string | null;
  outcome: "upheld" | "overturned" | null;
  reason: string | null;
}
const APPEAL_COLUMNS = "id, case_id, learner_id, body, filed_at, late, decided_at, decided_by, outcome, reason";
const toAppeal = (r: AppealRow): AppealRecord => ({
  id: r.id,
  caseId: r.case_id,
  learnerId: r.learner_id,
  body: r.body,
  filedAt: iso(r.filed_at),
  late: r.late,
  decidedAt: isoOrNull(r.decided_at),
  decidedBy: r.decided_by,
  outcome: r.outcome,
  reason: r.reason,
});

interface PairRow {
  letter: string;
  a_submission: string;
  b_submission: string;
  similarity: string | number;
  shared: number;
  kind: "copy" | "probe";
  decision: PairDecision;
  decided_by: string | null;
  decided_at: Time | null;
  reason: string | null;
  found_at: Time;
}
const PAIR_COLUMNS = "letter, a_submission, b_submission, similarity, shared, kind, decision, decided_by, decided_at, reason, found_at";
const toPair = (r: PairRow): PairRecord => ({
  letter: r.letter,
  a: r.a_submission,
  b: r.b_submission,
  similarity: Number(r.similarity),
  shared: Number(r.shared),
  kind: r.kind,
  decision: r.decision,
  decidedBy: r.decided_by,
  decidedAt: isoOrNull(r.decided_at),
  reason: r.reason,
  foundAt: iso(r.found_at),
});

const evidenceKey = (e: CaseEvidence) => `${e.type}:${e.id}`;

/** A case's summary with one more observation after it ("; "), once; at most 300 characters, cut with "…". */
export function addedSummary(before: string, more: string): string {
  const text = more.trim();
  if (text === "" || before.includes(text)) return before;
  const both = `${before}; ${text}`;
  return both.length <= 300 ? both : `${both.slice(0, 299)}…`;
}

/** Evidence of a case and more of it, each piece once, in time order; at most {@link MAX_EVIDENCE}, the first and the latest. */
export function mergeEvidence(before: readonly CaseEvidence[], more: readonly CaseEvidence[]): readonly CaseEvidence[] {
  const seen = new Map<string, CaseEvidence>();
  for (const e of [...before, ...more]) if (!seen.has(evidenceKey(e))) seen.set(evidenceKey(e), e);
  const all = [...seen.values()].sort((x, y) => x.at.localeCompare(y.at) || evidenceKey(x).localeCompare(evidenceKey(y)));
  return all.length <= MAX_EVIDENCE ? all : [...all.slice(0, EVIDENCE_HEAD), ...all.slice(all.length - (MAX_EVIDENCE - EVIDENCE_HEAD))];
}

/** In the scope's transaction, whichever kind of scope: an attempt's, staff's, or a learner's in Practice. */
function inScope<T>(sql: SqlExecutor, scope: Scope | PracticeScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
  return sql.transaction(fn, {
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": scope.actor === "candidate" ? scope.attemptId : "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
  });
}

export class IntegrityStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  // --- cases -----------------------------------------------------------------------------------------------------------

  /**
   * Open a case, or add evidence to the open one of its attempt and kind (a high severity replaces a warn, with its
   * rule; a rule's summary is replaced by its latest, a person's or a pair's observation is added to it). When the kind's latest case is decided already, new evidence (a piece no earlier round held, a
   * higher severity, or a person opening it) makes the next round's case; a decided case never changes, and a rule that
   * finds nothing new opens nothing. `opened`: whether a new case was made.
   */
  open(scope: Scope, draft: CaseDraft): Promise<{ readonly record: CaseRecord; readonly opened: boolean }> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<CaseRow>(
        `SELECT ${CASE_COLUMNS} FROM integrity_cases WHERE org_id = $1 AND attempt_id = $2 AND kind = $3 ORDER BY round ASC FOR UPDATE`,
        [scope.orgId, draft.attemptId, draft.kind],
      );
      const rounds = rows.map(toCase);
      const latest = rounds.at(-1);
      if (latest !== undefined && latest.state === "open") {
        const evidence = mergeEvidence(latest.evidence, draft.evidence);
        const raise = latest.severity === "warn" && draft.severity === "high";
        const keep = latest.severity === "high" && draft.severity === "warn";
        const same = evidence.length === latest.evidence.length && evidence.every((e, i) => evidenceKey(e) === evidenceKey(latest.evidence[i]!));
        // A rule's summary is its latest count; a person's or a pair's observation is added to the one before, never
        // put in its place (two invigilators' notes on one attempt, two pairs sent to a case).
        const summary = draft.origin === "rule" ? (keep ? latest.summary : draft.summary.slice(0, 300)) : addedSummary(latest.summary, draft.summary);
        if (same && !raise && summary === latest.summary) return { record: latest, opened: false };
        const updated = await tx.query<CaseRow>(
          `UPDATE integrity_cases SET evidence = $3::jsonb, severity = $4, rule = $5, summary = $6
            WHERE org_id = $1 AND id = $2 RETURNING ${CASE_COLUMNS}`,
          [scope.orgId, latest.id, JSON.stringify(evidence), raise ? "high" : latest.severity, raise ? draft.rule : latest.rule, summary],
        );
        return { record: toCase(updated[0]!), opened: false };
      }
      if (latest !== undefined) {
        const known = new Set(rounds.flatMap((r) => r.evidence.map(evidenceKey)));
        const fresh = draft.evidence.some((e) => !known.has(evidenceKey(e)));
        const higher = latest.severity === "warn" && draft.severity === "high";
        if (!fresh && !higher && draft.origin !== "person") return { record: latest, opened: false };
      }
      const inserted = await tx.query<CaseRow>(
        `INSERT INTO integrity_cases (org_id, id, contest_id, exam_id, attempt_id, learner_id, kind, round, severity, origin, rule,
                                      summary, evidence, evidence_until, opened_at, opened_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::jsonb, $14, $15, $16) RETURNING ${CASE_COLUMNS}`,
        [
          scope.orgId,
          draft.id,
          draft.contestId,
          draft.examId,
          draft.attemptId,
          draft.learnerId,
          draft.kind,
          (latest?.round ?? 0) + 1,
          draft.severity,
          draft.origin,
          draft.rule,
          draft.summary.slice(0, 300),
          JSON.stringify(mergeEvidence([], draft.evidence)),
          draft.evidenceUntil.toISOString(),
          draft.at.toISOString(),
          draft.openedBy,
        ],
      );
      return { record: toCase(inserted[0]!), opened: true };
    });
  }

  cases(scope: Scope, filter: CaseFilter = {}): Promise<readonly CaseRecord[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<CaseRow>(
        `SELECT ${CASE_COLUMNS} FROM integrity_cases
          WHERE org_id = $1
            AND ($2::text IS NULL OR contest_id = $2) AND ($3::text IS NULL OR attempt_id = $3)
            AND ($4::text IS NULL OR state = $4) AND ($5::text IS NULL OR kind = $5) AND ($6::text IS NULL OR severity = $6)
          ORDER BY CASE state WHEN 'open' THEN 0 WHEN 'appealed' THEN 1 WHEN 'confirmed' THEN 2 ELSE 3 END,
                   CASE severity WHEN 'high' THEN 0 ELSE 1 END, opened_at ASC, id ASC
          LIMIT $7`,
        [scope.orgId, filter.contestId ?? null, filter.attemptId ?? null, filter.state ?? null, filter.kind ?? null, filter.severity ?? null, filter.limit ?? 1000],
      );
      return rows.map(toCase);
    });
  }

  get(scope: Scope, id: string): Promise<CaseRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<CaseRow>(`SELECT ${CASE_COLUMNS} FROM integrity_cases WHERE org_id = $1 AND id = $2`, [scope.orgId, id]);
      return rows[0] === undefined ? null : toCase(rows[0]);
    });
  }

  /**
   * A reviewer clears or confirms an open case, with a reason. Null when it was not open. The service asks core
   * reviewRefusal("decide", by, { decidedBy, countersignedBy, history }, minReviewers) first: a case a dispute sent
   * back open goes to someone else.
   */
  decide(scope: Scope, id: string, outcome: "clear" | "confirm", by: string, reason: string, at: Date): Promise<CaseRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<CaseRow>(
        `UPDATE integrity_cases SET state = $3, decided_at = $4, decided_by = $5, decision_reason = $6
          WHERE org_id = $1 AND id = $2 AND state = 'open' RETURNING ${CASE_COLUMNS}`,
        [scope.orgId, id, outcome === "clear" ? "cleared" : "confirmed", at.toISOString(), by, reason],
      );
      return rows[0] === undefined ? null : toCase(rows[0]);
    });
  }

  /**
   * The countersign of a confirmed case: agreed, it stands, to be told; disagreed, the decision goes to `history` and
   * the case is open again. Null when it was not confirmed and awaiting a countersign.
   */
  countersign(scope: Scope, id: string, by: string, agree: boolean, reason: string, at: Date): Promise<CaseRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      if (agree) {
        const rows = await tx.query<CaseRow>(
          `UPDATE integrity_cases SET countersigned_at = $3, countersigned_by = $4
            WHERE org_id = $1 AND id = $2 AND state = 'confirmed' AND countersigned_at IS NULL RETURNING ${CASE_COLUMNS}`,
          [scope.orgId, id, at.toISOString(), by],
        );
        return rows[0] === undefined ? null : toCase(rows[0]);
      }
      const current = await tx.query<CaseRow>(
        `SELECT ${CASE_COLUMNS} FROM integrity_cases WHERE org_id = $1 AND id = $2 AND state = 'confirmed' AND countersigned_at IS NULL FOR UPDATE`,
        [scope.orgId, id],
      );
      if (current[0] === undefined) return null;
      const before = toCase(current[0]);
      const entry: CaseHistoryEntry = {
        decidedBy: before.decidedBy ?? "",
        decidedAt: before.decidedAt ?? at.toISOString(),
        outcome: "confirmed",
        reason: before.decisionReason ?? "",
        disputedBy: by,
        disputedAt: at.toISOString(),
        disputeReason: reason,
      };
      const rows = await tx.query<CaseRow>(
        `UPDATE integrity_cases SET history = history || jsonb_build_array($3::jsonb),
                state = 'open', decided_at = NULL, decided_by = NULL, decision_reason = NULL
          WHERE org_id = $1 AND id = $2 RETURNING ${CASE_COLUMNS}`,
        [scope.orgId, id, JSON.stringify(entry)],
      );
      return rows[0] === undefined ? null : toCase(rows[0]);
    });
  }

  /** The learner was told (an email went, or they opened it first): the appeal days count from `at`. Null when it was told before, or is not to be told. */
  markNotified(scope: Scope, id: string, at: Date, appealDays: number): Promise<CaseRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<CaseRow>(
        `UPDATE integrity_cases SET notified_at = $3, appeal_deadline = $3::timestamptz + make_interval(days => $4::int)
          WHERE org_id = $1 AND id = $2 AND countersigned_at IS NOT NULL AND notified_at IS NULL AND state = 'confirmed'
          RETURNING ${CASE_COLUMNS}`,
        [scope.orgId, id, at.toISOString(), appealDays],
      );
      return rows[0] === undefined ? null : toCase(rows[0]);
    });
  }

  /** An email that did not go: tries + 1; after 3 with the learner not told, staff's queue says so. */
  notifyFailed(scope: Scope, id: string): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ notify_tries: number }>(
        `UPDATE integrity_cases SET notify_tries = notify_tries + 1 WHERE org_id = $1 AND id = $2 AND notified_at IS NULL RETURNING notify_tries`,
        [scope.orgId, id],
      );
      return rows[0] === undefined ? 0 : Number(rows[0].notify_tries);
    });
  }

  /**
   * A notice that can never go by email (the learner's account or the organisation's site is gone): its tries are
   * spent at once, so it leaves the queue and staff's list says the notice did not reach them. Returns whether it changed.
   */
  notifyGaveUp(scope: Scope, id: string): Promise<boolean> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `UPDATE integrity_cases SET notify_tries = $3 WHERE org_id = $1 AND id = $2 AND notified_at IS NULL AND notify_tries < $3 RETURNING id`,
        [scope.orgId, id, MAX_NOTIFY_TRIES],
      );
      return rows.length > 0;
    });
  }

  /**
   * Countersigned cases whose learner has not been told yet, and whose email has not failed {@link MAX_NOTIFY_TRIES}
   * times, fewest tries first, then oldest. A case whose learner's account is gone (learner_id NULL) is never in it:
   * nobody can be emailed, so it would sit at the head of the queue for good.
   */
  unnotified(scope: Scope, limit: number): Promise<readonly CaseRecord[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<CaseRow>(
        `SELECT ${CASE_COLUMNS} FROM integrity_cases
          WHERE org_id = $1 AND countersigned_at IS NOT NULL AND notified_at IS NULL AND state = 'confirmed' AND notify_tries < $2
            AND learner_id IS NOT NULL
          ORDER BY notify_tries ASC, countersigned_at ASC, id ASC LIMIT $3`,
        [scope.orgId, MAX_NOTIFY_TRIES, limit],
      );
      return rows.map(toCase);
    });
  }

  /**
   * Cases told whose appeal deadline passed with no appeal: final. Returns how many. A case whose appeal was filed but
   * not yet marked on the case (the two are written apart) is marked appealed here, never made final.
   */
  finalise(scope: Scope, now: Date): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      await tx.query(
        `UPDATE integrity_cases c SET state = 'appealed', final_at = NULL
          WHERE c.org_id = $1 AND c.state = 'confirmed' AND c.countersigned_at IS NOT NULL AND c.notified_at IS NOT NULL
            AND EXISTS (SELECT 1 FROM integrity_appeals a WHERE a.org_id = c.org_id AND a.case_id = c.id AND a.outcome IS NULL)`,
        [scope.orgId],
      );
      const rows = await tx.query<{ id: string }>(
        `UPDATE integrity_cases c SET final_at = $2
          WHERE c.org_id = $1 AND c.state = 'confirmed' AND c.notified_at IS NOT NULL AND c.final_at IS NULL AND c.appeal_deadline <= $2
            AND NOT EXISTS (SELECT 1 FROM integrity_appeals a WHERE a.org_id = c.org_id AND a.case_id = c.id)
          RETURNING c.id`,
        [scope.orgId, now.toISOString()],
      );
      return rows.length;
    });
  }

  /** Open cases whose evidence ran out (evidence_until): cleared by the system, never public. Returns how many. */
  expireOpen(scope: Scope, now: Date): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `UPDATE integrity_cases SET state = 'cleared', decided_at = $2, decided_by = 'system',
                decision_reason = 'Not decided before its evidence ran out (180 days after the contest): cleared by the system.'
          WHERE org_id = $1 AND state = 'open' AND evidence_until <= $2 RETURNING id`,
        [scope.orgId, now.toISOString()],
      );
      return rows.length;
    });
  }

  /** A learner's account erased: their cases stay with the organisation, unnamed, and their appeals' words go (§7.5). */
  forgetLearner(scope: Scope, learnerId: string): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      const appeals = await tx.query<{ id: string }>(
        `UPDATE integrity_appeals SET body = $3 WHERE org_id = $1 AND learner_id = $2 AND body <> $3 RETURNING id`,
        [scope.orgId, learnerId, ERASED_APPEAL],
      );
      const cases = await tx.query<{ id: string }>(`UPDATE integrity_cases SET learner_id = NULL WHERE org_id = $1 AND learner_id = $2 RETURNING id`, [scope.orgId, learnerId]);
      return cases.length + appeals.length;
    });
  }

  /**
   * A learner's account erased, in every contest of the organisation (§7.5; ContestStore.forgetLearner's contract, kept
   * here by the lane that erases): each registration's name becomes {@link erasedNameSql}'s, registrations that
   * never reached an attempt included, and every guardian consent of theirs loses its contact and the guardian's name,
   * a pending one revoked with its code. Returns how many rows changed.
   */
  forgetRegistrations(scope: Scope, learnerId: string, at: Date): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      const names = await tx.query<{ id: string }>(
        `UPDATE contest_registrations SET display_name = ${erasedNameSql("contest_registrations")}
          WHERE org_id = $1 AND learner_id = $2 AND display_name <> ${erasedNameSql("contest_registrations")} RETURNING id`,
        [scope.orgId, learnerId],
      );
      const guardians = await tx.query<{ id: string }>(
        `UPDATE contest_guardian_consents
            SET contact = '', guardian_name = '', code_hash = NULL, code_expires_at = NULL,
                state = CASE WHEN state = 'pending' THEN 'revoked' ELSE state END,
                decided_at = CASE WHEN state = 'pending' THEN $3::timestamptz ELSE decided_at END
          WHERE org_id = $1 AND learner_id = $2 AND (contact <> '' OR guardian_name <> '' OR code_hash IS NOT NULL OR state = 'pending')
          RETURNING id`,
        [scope.orgId, learnerId, at.toISOString()],
      );
      return names.length + guardians.length;
    });
  }

  // --- a learner's cases ------------------------------------------------------------------------------------------------------

  /** The learner's own cases, in their Practice scope: only countersigned, never cleared (0094); newest first. */
  forLearner(scope: PracticeScope): Promise<readonly LearnerCaseRecord[]> {
    return this.#learnerCases(scope, null);
  }

  /** One of the learner's own cases, in their Practice scope; null when it is not theirs to see. */
  async learnerCase(scope: PracticeScope, caseId: string): Promise<LearnerCaseRecord | null> {
    return (await this.#learnerCases(scope, caseId))[0] ?? null;
  }

  #learnerCases(scope: PracticeScope, caseId: string | null): Promise<readonly LearnerCaseRecord[]> {
    return inScope(this.#sql, scope, async (tx) => {
      // The contest's slug and title only: a learner's read of exam_contests names its columns (0091), never eligibility.
      const rows = await tx.query<CaseRow & { contest_slug: string | null; contest_title: string | null }>(
        `SELECT ${C_COLUMNS}, x.slug AS contest_slug, x.title AS contest_title
           FROM integrity_cases c
           LEFT JOIN exam_contests x ON x.org_id = c.org_id AND x.id = c.contest_id
          WHERE c.org_id = $1 AND ($2::text IS NULL OR c.id = $2)
          ORDER BY c.countersigned_at DESC, c.id ASC`,
        [scope.orgId, caseId],
      );
      return rows.map((r) => ({
        ...toCase(r),
        contest: r.contest_slug === null || r.contest_title === null ? null : { slug: r.contest_slug, title: r.contest_title },
      }));
    });
  }

  // --- appeals ------------------------------------------------------------------------------------------------------------

  /**
   * The learner appeals, in their own scope; after the deadline too (`late`). Row-level security lets them appeal only
   * a case of theirs they can see. Then, in the staff scope, the case is appealed (and no longer final: a late appeal is
   * heard before anything is public). The two writes are apart, as a learner may not change a case; finalise repairs a
   * case its appeal did not reach. Throws {@link AppealExists} for a second appeal.
   */
  async fileAppeal(scope: PracticeScope, draft: { readonly id: string; readonly caseId: string; readonly body: string; readonly late: boolean }, at: Date): Promise<AppealRecord> {
    if (scope.actor !== "learner" || scope.learnerId === null) throw new Error("An appeal is a signed-in learner's");
    const learnerId = scope.learnerId;
    let rows: AppealRow[];
    try {
      rows = await inScope(this.#sql, scope, (tx) =>
        tx.query<AppealRow>(
          `INSERT INTO integrity_appeals (org_id, id, case_id, learner_id, body, filed_at, late)
           VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${APPEAL_COLUMNS}`,
          [scope.orgId, draft.id, draft.caseId, learnerId, draft.body, at.toISOString(), draft.late],
        ),
      );
    } catch (error) {
      if (error instanceof Error && /integrity_appeals_org_id_case_id_key|duplicate key/.test(error.message)) throw new AppealExists();
      throw error;
    }
    await inScope(this.#sql, { orgId: scope.orgId, actor: "staff" }, (tx) =>
      tx.query(
        `UPDATE integrity_cases SET state = 'appealed', final_at = NULL
          WHERE org_id = $1 AND id = $2 AND state = 'confirmed' AND countersigned_at IS NOT NULL AND notified_at IS NOT NULL`,
        [scope.orgId, draft.caseId],
      ),
    );
    return toAppeal(rows[0]!);
  }

  appeal(scope: Scope | PracticeScope, caseId: string): Promise<AppealRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<AppealRow>(`SELECT ${APPEAL_COLUMNS} FROM integrity_appeals WHERE org_id = $1 AND case_id = $2`, [scope.orgId, caseId]);
      return rows[0] === undefined ? null : toAppeal(rows[0]);
    });
  }

  /** The appeal heard: the case upheld or overturned, and final. Null when there was no appeal waiting. */
  decideAppeal(scope: Scope, caseId: string, by: string, outcome: "upheld" | "overturned", reason: string, at: Date): Promise<CaseRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const appeal = await tx.query<{ id: string }>(
        `UPDATE integrity_appeals SET decided_at = $3, decided_by = $4, outcome = $5, reason = $6
          WHERE org_id = $1 AND case_id = $2 AND outcome IS NULL
            AND EXISTS (SELECT 1 FROM integrity_cases c WHERE c.org_id = $1 AND c.id = $2 AND c.state = 'appealed')
          RETURNING id`,
        [scope.orgId, caseId, at.toISOString(), by, outcome, reason],
      );
      if (appeal.length === 0) return null;
      const rows = await tx.query<CaseRow>(
        `UPDATE integrity_cases SET state = $3, final_at = $4 WHERE org_id = $1 AND id = $2 AND state = 'appealed' RETURNING ${CASE_COLUMNS}`,
        [scope.orgId, caseId, outcome, at.toISOString()],
      );
      return rows[0] === undefined ? null : toCase(rows[0]);
    });
  }

  // --- the organisation's number of reviewers (§12.1) ------------------------------------------------------------------------

  /** How many different people a case takes in this organisation (1-3; organisations.integrity_min_reviewers). */
  async minReviewers(orgId: OrgId): Promise<number> {
    const rows = await this.#sql.query<{ n: number }>(`SELECT integrity_min_reviewers AS n FROM organisations WHERE id = $1`, [orgId]);
    return rows[0] === undefined ? 3 : Number(rows[0].n);
  }

  async setMinReviewers(orgId: OrgId, reviewers: 1 | 2 | 3): Promise<void> {
    await this.#sql.query(`UPDATE organisations SET integrity_min_reviewers = $2 WHERE id = $1`, [orgId, reviewers]);
  }

  /** People of the organisation who may decide a case: an owner or a reviewer, not disabled, with two-step sign-in on. */
  async eligibleReviewers(orgId: OrgId): Promise<number> {
    const rows = await this.#sql.query<{ n: string | number }>(
      `SELECT count(*) AS n FROM staff_users
        WHERE org_id = $1 AND role IN ('owner', 'reviewer') AND disabled_at IS NULL AND totp_enabled_at IS NOT NULL`,
      [orgId],
    );
    return Number(rows[0]?.n ?? 0);
  }

  // --- similarity pairs ---------------------------------------------------------------------------------------------------------

  similarity(scope: Scope, contestId: string, filter: { readonly letter?: string; readonly decision?: PairDecision } = {}): Promise<readonly PairRecord[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<PairRow>(
        `SELECT ${PAIR_COLUMNS} FROM contest_similarity
          WHERE org_id = $1 AND contest_id = $2 AND ($3::text IS NULL OR letter = $3) AND ($4::text IS NULL OR decision = $4)
          ORDER BY CASE decision WHEN 'pending' THEN 0 ELSE 1 END, letter ASC, similarity DESC, shared DESC, a_submission, b_submission`,
        [scope.orgId, contestId, filter.letter ?? null, filter.decision ?? null],
      );
      return rows.map(toPair);
    });
  }

  /** One pair; null when it was never found. */
  pair(scope: Scope, contestId: string, a: string, b: string): Promise<PairRecord | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<PairRow>(
        `SELECT ${PAIR_COLUMNS} FROM contest_similarity WHERE org_id = $1 AND contest_id = $2 AND a_submission = $3 AND b_submission = $4`,
        [scope.orgId, contestId, a, b],
      );
      return rows[0] === undefined ? null : toPair(rows[0]);
    });
  }

  /** Keep the pairs found; a pair found before keeps its decision, and while pending takes the new measure. Returns how many are new. */
  upsertPairs(scope: Scope, contestId: string, pairs: readonly PairDraft[], at: Date): Promise<number> {
    if (pairs.length === 0) return Promise.resolve(0);
    return inScope(this.#sql, scope, async (tx) => {
      let added = 0;
      for (let i = 0; i < pairs.length; i += 500) {
        const chunk = pairs.slice(i, i + 500).map((p) => ({ ...p, similarity: Math.min(1, Math.max(0, Math.round(p.similarity * 1000) / 1000)) }));
        const rows = await tx.query<{ inserted: boolean }>(
          `INSERT INTO contest_similarity (org_id, contest_id, letter, a_submission, b_submission, similarity, shared, kind, found_at)
           SELECT $1, $2, p.letter, p.a, p.b, p.similarity, p.shared, p.kind, $3
             FROM jsonb_to_recordset($4::jsonb) AS p(letter text, a text, b text, similarity numeric, shared int, kind text)
           ON CONFLICT (org_id, contest_id, a_submission, b_submission) DO UPDATE
             SET similarity = CASE WHEN contest_similarity.decision = 'pending' THEN EXCLUDED.similarity ELSE contest_similarity.similarity END,
                 shared = CASE WHEN contest_similarity.decision = 'pending' THEN EXCLUDED.shared ELSE contest_similarity.shared END
           RETURNING (xmax = 0) AS inserted`,
          [scope.orgId, contestId, at.toISOString(), JSON.stringify(chunk)],
        );
        added += rows.filter((r) => r.inserted === true).length;
      }
      return added;
    });
  }

  /**
   * A person's decision on a pending pair; false when it was decided already. A void decision voids the submissions it
   * names in the same transaction (they stop counting on the board, whose version counts voided rows).
   */
  decidePair(scope: Scope, contestId: string, a: string, b: string, decision: Exclude<PairDecision, "pending">, by: string, reason: string, at: Date): Promise<boolean> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ a_submission: string }>(
        `UPDATE contest_similarity SET decision = $5, decided_by = $6, decided_at = $7, reason = $8
          WHERE org_id = $1 AND contest_id = $2 AND a_submission = $3 AND b_submission = $4 AND decision = 'pending'
          RETURNING a_submission`,
        [scope.orgId, contestId, a, b, decision, by, at.toISOString(), reason],
      );
      if (rows.length === 0) return false;
      const voided = decision === "void_a" ? [a] : decision === "void_b" ? [b] : decision === "void_both" ? [a, b] : [];
      if (voided.length > 0) {
        await tx.query(
          `UPDATE contest_submissions SET voided_at = $4, voided_by = $5, void_reason = $6
            WHERE org_id = $1 AND contest_id = $2 AND id = ANY($3::text[]) AND voided_at IS NULL`,
          [scope.orgId, contestId, voided, at.toISOString(), by, `Similarity: ${reason}`.slice(0, 500)],
        );
      }
      return true;
    });
  }

  /** Pairs still waiting for a decision: results are not published while any are (§5.2 #38). */
  pendingPairs(scope: Scope, contestId: string): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ n: string | number }>(
        `SELECT count(*) AS n FROM contest_similarity WHERE org_id = $1 AND contest_id = $2 AND decision = 'pending'`,
        [scope.orgId, contestId],
      );
      return Number(rows[0]?.n ?? 0);
    });
  }

  // --- what a review reads of the contest ---------------------------------------------------------------------------------------

  contest(scope: Scope, contestId: string): Promise<ReviewContest | null> {
    return this.#contest(scope, "id", contestId);
  }

  /** The contest an exam is, if it is one. */
  contestOfExam(scope: Scope, examId: string): Promise<ReviewContest | null> {
    return this.#contest(scope, "exam_id", examId);
  }

  #contest(scope: Scope, by: "id" | "exam_id", value: string): Promise<ReviewContest | null> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        id: string;
        exam_id: string;
        slug: string;
        title: string;
        state: ContestState;
        rated: boolean;
        starts_at: Time;
        ends_at: Time;
        appeal_days: number;
        media_keep_days: number;
        identity_review_top: number;
        results_published_at: Time | null;
      }>(
        `SELECT id, exam_id, slug, title, state, rated, starts_at, ends_at, appeal_days, media_keep_days, identity_review_top, results_published_at
           FROM exam_contests WHERE org_id = $1 AND ${by === "id" ? "id" : "exam_id"} = $2`,
        [scope.orgId, value],
      );
      const r = rows[0];
      if (r === undefined) return null;
      return {
        id: r.id,
        examId: r.exam_id,
        slug: r.slug,
        title: r.title,
        state: r.state,
        rated: r.rated,
        startsAt: iso(r.starts_at),
        endsAt: iso(r.ends_at),
        appealDays: Number(r.appeal_days),
        mediaKeepDays: Number(r.media_keep_days),
        identityReviewTop: Number(r.identity_review_top),
        resultsPublishedAt: isoOrNull(r.results_published_at),
      };
    });
  }

  /** Everyone who entered a contest (an attempt made), by attempt. */
  entrants(scope: Scope, contestId: string): Promise<readonly IntegrityEntrant[]> {
    return this.#entrants(scope, contestId, null);
  }

  /** The registration an attempt came from, and its contest; null for an attempt that is not a contest's. */
  async entrantOf(scope: Scope, attemptId: string): Promise<(IntegrityEntrant & { readonly contestId: string }) | null> {
    const rows = await inScope(this.#sql, scope, (tx) =>
      tx.query<{ contest_id: string }>(`SELECT contest_id FROM contest_registrations WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, attemptId]),
    );
    const contestId = rows[0]?.contest_id;
    if (contestId === undefined) return null;
    const entrant = (await this.#entrants(scope, contestId, attemptId))[0];
    return entrant === undefined ? null : { ...entrant, contestId };
  }

  #entrants(scope: Scope, contestId: string, attemptId: string | null): Promise<readonly IntegrityEntrant[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ attempt_id: string; id: string; learner_id: string; display_name: string; state: IntegrityEntrant["state"] }>(
        `SELECT attempt_id, id, learner_id, display_name, state FROM contest_registrations
          WHERE org_id = $1 AND contest_id = $2 AND attempt_id IS NOT NULL AND ($3::text IS NULL OR attempt_id = $3)
          ORDER BY attempt_id`,
        [scope.orgId, contestId, attemptId],
      );
      return rows.map((r) => ({ attemptId: r.attempt_id, registrationId: r.id, learnerId: r.learner_id, displayName: r.display_name, state: r.state }));
    });
  }

  /** A contest's submissions that count (none voided, none pending, no judge error), for similarity; in submission order. */
  similarityInputs(scope: Scope, contestId: string): Promise<readonly SimilarityInput[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        id: string;
        attempt_id: string;
        letter: string;
        question_id: string;
        language: string;
        verdict: VerdictCode;
        at: Time;
        after_end: boolean;
        code_sha256: string;
        seq: string | number;
      }>(
        `SELECT s.id, s.attempt_id, s.letter, s.question_id, s.language, s.verdict, s.at, s.after_end, s.code_sha256, s.seq
           FROM contest_submissions s
          WHERE s.org_id = $1 AND s.contest_id = $2 AND s.voided_at IS NULL AND s.verdict NOT IN ('pending', 'judge_error')
          ORDER BY s.seq ASC`,
        [scope.orgId, contestId],
      );
      return rows.map((r) => ({
        id: r.id,
        attemptId: r.attempt_id,
        letter: r.letter,
        questionId: r.question_id,
        language: r.language,
        verdict: r.verdict,
        at: iso(r.at),
        afterEnd: r.after_end,
        codeSha256: r.code_sha256.trim(),
        seq: Number(r.seq),
      }));
    });
  }

  /** A contest's submissions still waiting for the judge (not voided): similarity at the end waits for them. */
  pendingSubmissions(scope: Scope, contestId: string): Promise<number> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ n: number | string }>(
        `SELECT count(*) AS n FROM contest_submissions WHERE org_id = $1 AND contest_id = $2 AND voided_at IS NULL AND verdict = 'pending'`,
        [scope.orgId, contestId],
      );
      return Number(rows[0]?.n ?? 0);
    });
  }

  /** The two sides of pairs, by submission id, with the name each entrant chose. */
  sides(scope: Scope, contestId: string, submissionIds: readonly string[]): Promise<ReadonlyMap<string, PairSide>> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string; attempt_id: string; display_name: string | null; language: string; verdict: VerdictCode; at: Time; after_end: boolean }>(
        `SELECT s.id, s.attempt_id, r.display_name, s.language, s.verdict, s.at, s.after_end
           FROM contest_submissions s
           LEFT JOIN contest_registrations r ON r.org_id = s.org_id AND r.contest_id = s.contest_id AND r.attempt_id = s.attempt_id
          WHERE s.org_id = $1 AND s.contest_id = $2 AND s.id = ANY($3::text[])`,
        [scope.orgId, contestId, [...submissionIds]],
      );
      return new Map(
        rows.map((r) => [
          r.id,
          { submissionId: r.id, attemptId: r.attempt_id, displayName: r.display_name ?? "", language: r.language, verdict: r.verdict, at: iso(r.at), afterEnd: r.after_end },
        ]),
      );
    });
  }

  /** What an attempt's events add up to (proctor_event_counts, 0093): what the rules read. */
  counts(scope: Scope, attemptId: string): Promise<EventCounts> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ kind: string; n: number; away_ms: string | number; open_since: Time | null }>(
        `SELECT kind, n, away_ms, open_since FROM proctor_event_counts WHERE org_id = $1 AND attempt_id = $2`,
        [scope.orgId, attemptId],
      );
      const counts: Record<string, EventCount> = {};
      for (const r of rows) counts[r.kind] = { n: Number(r.n), awayMs: Number(r.away_ms), openSince: r.open_since === null ? null : new Date(r.open_since).getTime() };
      return counts;
    });
  }

  /**
   * A rule's evidence (§5.10): the attempt's latest events of the kinds it counts, and the photos taken within
   * `aroundMs` of them (on the server's clock), as many as `limit` of each; or, with no kinds, the identity photos.
   */
  ruleEvidence(scope: Scope, attemptId: string, kinds: readonly string[], aroundMs: number, limit: number): Promise<readonly CaseEvidence[]> {
    return inScope(this.#sql, scope, async (tx) => {
      if (kinds.length === 0) {
        const photos = await tx.query<{ id: string; taken_at: Time }>(
          `SELECT id, taken_at FROM proctor_media WHERE org_id = $1 AND attempt_id = $2 AND kind IN ('selfie', 'id') ORDER BY taken_at DESC LIMIT 4`,
          [scope.orgId, attemptId],
        );
        return photos.map((p) => ({ type: "media" as const, id: p.id, at: iso(p.taken_at) }));
      }
      const events = await tx.query<{ id: string; at: Time }>(
        `SELECT id, at FROM proctor_events WHERE org_id = $1 AND attempt_id = $2 AND kind = ANY($3::text[]) ORDER BY at DESC, seq DESC LIMIT $4`,
        [scope.orgId, attemptId, [...kinds], limit],
      );
      if (events.length === 0) return [];
      const photos = await tx.query<{ id: string; taken_at: Time }>(
        `SELECT m.id, m.taken_at FROM proctor_media m
          WHERE m.org_id = $1 AND m.attempt_id = $2 AND m.kind IN ('snapshot', 'screen', 'phone')
            AND EXISTS (SELECT 1 FROM unnest($3::timestamptz[]) AS e(at)
                         WHERE m.taken_at BETWEEN e.at - make_interval(secs => $4::int / 1000.0) AND e.at + make_interval(secs => $4::int / 1000.0))
          ORDER BY m.taken_at DESC LIMIT $5`,
        [scope.orgId, attemptId, events.map((e) => iso(e.at)), aroundMs, limit],
      );
      return [
        ...events.map((e) => ({ type: "event" as const, id: e.id, at: iso(e.at) })),
        ...photos.map((p) => ({ type: "media" as const, id: p.id, at: iso(p.taken_at) })),
      ];
    });
  }

  /** The events a case names, as its reader sees them. */
  evidenceEvents(scope: Scope, attemptId: string, ids: readonly string[]): Promise<readonly EvidenceEvent[]> {
    if (ids.length === 0) return Promise.resolve([]);
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string; kind: string; at: Time; source: EvidenceEvent["source"] }>(
        `SELECT id, kind, at, source FROM proctor_events WHERE org_id = $1 AND attempt_id = $2 AND id = ANY($3::text[]) ORDER BY at, seq`,
        [scope.orgId, attemptId, [...ids]],
      );
      return rows.map((r) => ({ id: r.id, kind: r.kind, at: iso(r.at), source: r.source }));
    });
  }

  /** The photos a case names, still kept, of the attempt it is about. */
  evidenceMedia(scope: Scope, attemptId: string, ids: readonly string[]): Promise<readonly EvidenceMedia[]> {
    if (ids.length === 0) return Promise.resolve([]);
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string; kind: EvidenceMedia["kind"]; taken_at: Time }>(
        `SELECT id, kind, taken_at FROM proctor_media WHERE org_id = $1 AND attempt_id = $2 AND id = ANY($3::text[]) ORDER BY taken_at`,
        [scope.orgId, attemptId, [...ids]],
      );
      return rows.map((r) => ({ id: r.id, kind: r.kind, takenAt: iso(r.taken_at) }));
    });
  }

  /**
   * What the rules ask of the attempt's neighbours (§5.10): whether it shares a network with someone of the contest who
   * came in earlier, or a similarity pair with anyone; whether its identity photos are byte for byte another attempt's;
   * and whether it shares an address and a browser with another entrant of the contest.
   */
  neighbours(scope: Scope, contestId: string, attemptId: string): Promise<{ readonly sharedEarlier: boolean; readonly samePhoto: boolean; readonly sameOrigin: boolean }> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ shared_earlier: boolean; same_photo: boolean; same_origin: boolean }>(
        `WITH mine AS (
           SELECT d.ip_hmac, d.ua_hash, d.first_seen_at FROM contest_devices d WHERE d.org_id = $1 AND d.attempt_id = $3
         ), others AS (
           SELECT d.attempt_id, d.ip_hmac, d.ua_hash, d.first_seen_at
             FROM contest_devices d JOIN contest_registrations r ON r.org_id = d.org_id AND r.attempt_id = d.attempt_id
            WHERE d.org_id = $1 AND r.contest_id = $2 AND d.attempt_id <> $3
         )
         SELECT
           (EXISTS (SELECT 1 FROM mine m JOIN others o ON o.ip_hmac = m.ip_hmac AND o.first_seen_at < m.first_seen_at)
            OR EXISTS (SELECT 1 FROM contest_similarity p JOIN contest_submissions s
                         ON s.org_id = p.org_id AND s.id IN (p.a_submission, p.b_submission)
                        WHERE p.org_id = $1 AND p.contest_id = $2 AND s.attempt_id = $3)) AS shared_earlier,
           EXISTS (SELECT 1 FROM proctor_media m JOIN proctor_media o ON o.org_id = m.org_id AND o.sha256 = m.sha256 AND o.attempt_id <> m.attempt_id
                    WHERE m.org_id = $1 AND m.attempt_id = $3 AND m.kind IN ('selfie', 'id') AND o.kind IN ('selfie', 'id')) AS same_photo,
           EXISTS (SELECT 1 FROM mine m JOIN others o ON o.ip_hmac = m.ip_hmac AND o.ua_hash = m.ua_hash) AS same_origin`,
        [scope.orgId, contestId, attemptId],
      );
      const r = rows[0];
      return { sharedEarlier: r?.shared_earlier === true, samePhoto: r?.same_photo === true, sameOrigin: r?.same_origin === true };
    });
  }

  /** Attempts of the contest with a serious case that stands or waits (high, not cleared or overturned): their identity is looked at before results (§5.2 #38). */
  highCaseAttempts(scope: Scope, contestId: string): Promise<readonly string[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ attempt_id: string }>(
        `SELECT DISTINCT attempt_id FROM integrity_cases
          WHERE org_id = $1 AND contest_id = $2 AND severity = 'high' AND state NOT IN ('cleared', 'overturned') ORDER BY attempt_id`,
        [scope.orgId, contestId],
      );
      return rows.map((r) => r.attempt_id);
    });
  }

  /**
   * Learners whose account was erased and who have a contest's data in this organisation that can go now: a
   * registration still named, a guardian's contact still kept, a case still naming them, or an attempt not erased that
   * {@link erasableSql} lets go (§7.5: the sweep reaches them without the account's own deletion knowing of contests).
   * A learner whose attempts wait for their contest's review is not in it until then, so they cannot fill the batch.
   */
  erasedLearners(scope: Scope, limit: number, now: Date): Promise<readonly string[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `SELECT l.id FROM learners l
          WHERE l.org_id = $1 AND l.erased_at IS NOT NULL
            AND (EXISTS (SELECT 1 FROM contest_registrations r WHERE r.org_id = l.org_id AND r.learner_id = l.id AND r.display_name <> ${erasedNameSql("r")})
                 OR EXISTS (SELECT 1 FROM contest_registrations r
                              JOIN exam_contests c ON c.org_id = r.org_id AND c.id = r.contest_id
                              JOIN attempts a ON a.org_id = r.org_id AND a.id = r.attempt_id
                             WHERE r.org_id = l.org_id AND r.learner_id = l.id AND a.erased_at IS NULL AND ${erasableSql("$3")})
                 OR EXISTS (SELECT 1 FROM contest_guardian_consents g
                             WHERE g.org_id = l.org_id AND g.learner_id = l.id AND (g.contact <> '' OR g.guardian_name <> '' OR g.code_hash IS NOT NULL OR g.state = 'pending'))
                 OR EXISTS (SELECT 1 FROM integrity_cases k WHERE k.org_id = l.org_id AND k.learner_id = l.id))
          ORDER BY l.erased_at, l.id LIMIT $2`,
        [scope.orgId, limit, now.toISOString()],
      );
      return rows.map((r) => r.id);
    });
  }

  /** A learner's contest attempts not yet erased, and whether each may be erased now ({@link erasableSql}). */
  attemptsOfLearner(scope: Scope, learnerId: string, now: Date): Promise<readonly { readonly attemptId: string; readonly erasable: boolean }[]> {
    return inScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ attempt_id: string; erasable: boolean }>(
        `SELECT r.attempt_id, ${erasableSql("$3")} AS erasable
           FROM contest_registrations r
           JOIN exam_contests c ON c.org_id = r.org_id AND c.id = r.contest_id
           JOIN attempts a ON a.org_id = r.org_id AND a.id = r.attempt_id
          WHERE r.org_id = $1 AND r.learner_id = $2 AND a.erased_at IS NULL ORDER BY r.attempt_id`,
        [scope.orgId, learnerId, now.toISOString()],
      );
      return rows.map((r) => ({ attemptId: r.attempt_id, erasable: r.erasable === true }));
    });
  }
}
