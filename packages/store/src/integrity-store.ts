import type { CaseEvidence, CaseOrigin, CaseSeverity, CaseState, IntegrityKind, OrgId } from "@parikshaa/core";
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
 * The contract of lane C0a; lane C1c builds it. Until then every method throws. Staff methods take the staff scope;
 * a learner reads their own cases (only countersigned, never cleared) and files appeals in their Practice scope.
 */

const notBuilt = (method: string): never => {
  throw new Error(`IntegrityStore.${method} is not built yet (docs/learn/CONTEST.md §8.2, lane C1c)`);
};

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

export class IntegrityStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  // --- cases -----------------------------------------------------------------------------------------------------------

  /**
   * Open a case, or add evidence to the open one of its attempt and kind (a high severity replaces a warn). When the
   * kind's latest case is decided already, this is the next round's case; a decided case never changes. `opened`:
   * whether a new case was made.
   */
  open(scope: Scope, draft: CaseDraft): Promise<{ readonly record: CaseRecord; readonly opened: boolean }> {
    return notBuilt("open");
  }

  cases(scope: Scope, filter: CaseFilter = {}): Promise<readonly CaseRecord[]> {
    return notBuilt("cases");
  }

  get(scope: Scope, id: string): Promise<CaseRecord | null> {
    return notBuilt("get");
  }

  /**
   * A reviewer clears or confirms an open case, with a reason. Null when it was not open. The service asks core
   * reviewRefusal("decide", by, { decidedBy, countersignedBy, history }, minReviewers) first: a case a dispute sent
   * back open goes to someone else.
   */
  decide(scope: Scope, id: string, outcome: "clear" | "confirm", by: string, reason: string, at: Date): Promise<CaseRecord | null> {
    return notBuilt("decide");
  }

  /**
   * The countersign of a confirmed case: agreed, it stands, to be told; disagreed, the decision goes to `history` and
   * the case is open again. Null when it was not confirmed and awaiting a countersign.
   */
  countersign(scope: Scope, id: string, by: string, agree: boolean, reason: string, at: Date): Promise<CaseRecord | null> {
    return notBuilt("countersign");
  }

  /** The learner was told (an email went, or they opened it first): the appeal days count from `at`. */
  markNotified(scope: Scope, id: string, at: Date, appealDays: number): Promise<CaseRecord | null> {
    return notBuilt("markNotified");
  }

  /** An email that did not go: tries + 1; after 3 with the learner not told, staff's queue says so. */
  notifyFailed(scope: Scope, id: string): Promise<number> {
    return notBuilt("notifyFailed");
  }

  /** Countersigned cases whose learner has not been told yet, oldest first. */
  unnotified(scope: Scope, limit: number): Promise<readonly CaseRecord[]> {
    return notBuilt("unnotified");
  }

  /** Cases told whose appeal deadline passed with no appeal: final. Returns how many. */
  finalise(scope: Scope, now: Date): Promise<number> {
    return notBuilt("finalise");
  }

  /** Open cases whose evidence ran out (evidence_until): cleared by the system, never public. Returns how many. */
  expireOpen(scope: Scope, now: Date): Promise<number> {
    return notBuilt("expireOpen");
  }

  /** A learner's account erased: their cases stay with the organisation, unnamed (§7.5). */
  forgetLearner(scope: Scope, learnerId: string): Promise<number> {
    return notBuilt("forgetLearner");
  }

  // --- appeals ------------------------------------------------------------------------------------------------------------

  /** The learner's own cases, in their Practice scope: only countersigned, never cleared (0094). */
  forLearner(scope: PracticeScope): Promise<readonly CaseRecord[]> {
    return notBuilt("forLearner");
  }

  /** The learner appeals, in their own scope; after the deadline too (`late`). The case is appealed with it. */
  fileAppeal(scope: PracticeScope, draft: { readonly id: string; readonly caseId: string; readonly body: string; readonly late: boolean }, at: Date): Promise<AppealRecord> {
    return notBuilt("fileAppeal");
  }

  appeal(scope: Scope | PracticeScope, caseId: string): Promise<AppealRecord | null> {
    return notBuilt("appeal");
  }

  /** The appeal heard: the case upheld or overturned, and final. Null when there was no appeal waiting. */
  decideAppeal(scope: Scope, caseId: string, by: string, outcome: "upheld" | "overturned", reason: string, at: Date): Promise<CaseRecord | null> {
    return notBuilt("decideAppeal");
  }

  // --- the organisation's number of reviewers (§12.1) ------------------------------------------------------------------------

  /** How many different people a case takes in this organisation (1-3; organisations.integrity_min_reviewers). */
  minReviewers(orgId: OrgId): Promise<number> {
    return notBuilt("minReviewers");
  }

  setMinReviewers(orgId: OrgId, reviewers: 1 | 2 | 3): Promise<void> {
    return notBuilt("setMinReviewers");
  }

  // --- similarity pairs ---------------------------------------------------------------------------------------------------------

  similarity(scope: Scope, contestId: string, filter: { readonly letter?: string; readonly decision?: PairDecision } = {}): Promise<readonly PairRecord[]> {
    return notBuilt("similarity");
  }

  /** Keep the pairs found; a pair found before keeps its decision. Returns how many are new. */
  upsertPairs(scope: Scope, contestId: string, pairs: readonly PairDraft[], at: Date): Promise<number> {
    return notBuilt("upsertPairs");
  }

  /** A person's decision on a pending pair; false when it was decided already. */
  decidePair(scope: Scope, contestId: string, a: string, b: string, decision: Exclude<PairDecision, "pending">, by: string, reason: string, at: Date): Promise<boolean> {
    return notBuilt("decidePair");
  }

  /** Pairs still waiting for a decision: results are not published while any are (§5.2 #38). */
  pendingPairs(scope: Scope, contestId: string): Promise<number> {
    return notBuilt("pendingPairs");
  }
}
