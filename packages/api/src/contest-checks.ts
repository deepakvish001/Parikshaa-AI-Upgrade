import { contestChecksOf, MARK_CLOSE, markDistance, readMark, showMark, type ContestChecks, type OrgId } from "@parikshaa/core";
import { staffScope, type CodeRoundRecord, type OwnTestsState, type SetMeasure } from "@parikshaa/store";
import { csv } from "./contest-csv.js";
import { over } from "./contest-code-round.js";
import { ContestError } from "./contest-errors.js";
import type { ContestStores } from "./contest-wiring.js";
import { refusalOf, type Actor } from "./staff-auth.js";

/**
 * What a reviewer reads of a contest's own checks (docs/learn/PROOF-BUILD.md, lane P3), in one place: whose page a code
 * in a photo is, what each candidate was given (their order of problems and examples, the set of hidden tests that
 * judged them), how each set was measured against the problem's own tests, and what a candidate answered about their own
 * code.
 *
 * All of it is something to read, for a person to weigh with the rest. Nothing here scores anything, opens a case or
 * closes one: that stays a reviewer's (integrity.ts), with a second person's agreement and the learner's appeal.
 */

export interface CheckedQuestion {
  readonly letter: string;
  readonly prompt: string;
  readonly code: string | null;
  /** What the program is given: one input, or a few. */
  readonly inputs: readonly string[];
  /** What the program does. */
  readonly expected: string;
  /** What the candidate answered; null: nothing. */
  readonly answer: string | null;
  readonly right: boolean;
}

export interface ContestChecksReviewOptions {
  readonly stores: ContestStores;
  readonly audit: (actor: Actor, action: string, target: string, detail: Readonly<Record<string, unknown>>) => Promise<unknown>;
  readonly now?: () => number;
  /** A round's questions opened (contest-code-round.ts); null when they were erased with the attempt. */
  readonly questions: (orgId: OrgId, round: CodeRoundRecord) => Promise<readonly CheckedQuestion[] | null>;
}

type RoundState = "not_asked" | "making" | "ready" | "open" | "answered" | "expired" | "none";

const roundView = (round: CodeRoundRecord | undefined | null, now: number) =>
  round == null
    ? { state: "not_asked" as RoundState, asked: 0, correct: null, startedAt: null, finishedAt: null }
    : { state: (round.state === "open" && over(round, now) ? "expired" : round.state) as RoundState, asked: round.asked, correct: round.correct, startedAt: round.startedAt, finishedAt: round.finishedAt };

export class ContestChecksReview {
  readonly #o: ContestChecksReviewOptions;

  constructor(options: ContestChecksReviewOptions) {
    this.#o = options;
  }

  #now(): number {
    return this.#o.now?.() ?? Date.now();
  }

  async #open(actor: Actor, contestId: string) {
    const refusal = refusalOf(actor, "attempt:review");
    if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
    const contest = await this.#o.stores.contests.get(staffScope(actor.orgId), contestId);
    if (contest === null) throw new ContestError(404, "not_found", "No such contest");
    return contest;
  }

  /** The whole contest: its switches, each problem's hidden sets, and every candidate with their code and their answers' count. */
  async overview(actor: Actor, contestId: string) {
    const contest = await this.#open(actor, contestId);
    const scope = staffScope(actor.orgId);
    const { checks: store, contests } = this.#o.stores;
    const [problems, made, measures, papers, rounds, entrants] = await Promise.all([
      contests.problems(scope, contestId),
      store.ownTests(scope, contestId),
      store.measures(scope, contestId),
      store.papers(scope, contestId),
      store.rounds(scope, contestId),
      contests.entrants(scope, contestId),
    ]);
    const checks: ContestChecks = contestChecksOf(contest.checks);
    return {
      checks,
      problems: problems.map((p) => {
        const row = made.get(p.questionId);
        const sets = [...(measures.get(p.questionId) ?? new Map<number, SetMeasure>())].map(([set, m]) => ({ set, bytes: m.bytes, ownBytes: m.baseBytes, times: m.times.map((t) => ({ language: t.language, ownMs: t.baseMs, ms: t.ms })) }));
        return { letter: p.letter, state: (row?.state ?? (checks.hiddenNumbers ? "waiting" : "none")) as OwnTestsState, sets, reason: row?.reason ?? null };
      }),
      candidates: entrants.map((e) => {
        const mark = papers.get(e.attemptId)?.mark ?? null;
        return { attemptId: e.attemptId, displayName: e.displayName, learnerName: e.learnerName, mark: mark === null ? null : showMark(mark), questions: roundView(rounds.get(e.attemptId), this.#now()) };
      }),
    };
  }

  /**
   * checks.csv for the contest's whole download (contest-wiring.ts, with its permission): what each candidate was given,
   * and how their questions came out. Nothing for a contest with none of the checks on.
   */
  async exportTables(orgId: OrgId, contestId: string): Promise<readonly { readonly path: string; readonly data: Uint8Array }[]> {
    const scope = staffScope(orgId);
    const contest = await this.#o.stores.contests.get(scope, contestId);
    if (contest?.checks === undefined) return [];
    const [papers, rounds, entrants] = await Promise.all([this.#o.stores.checks.papers(scope, contestId), this.#o.stores.checks.rounds(scope, contestId), this.#o.stores.contests.entrants(scope, contestId)]);
    const rows = entrants.map((e) => {
      const paper = papers.get(e.attemptId);
      const round = roundView(rounds.get(e.attemptId), this.#now());
      return [
        e.attemptId,
        e.displayName,
        e.learnerName,
        e.learnerEmail,
        paper?.mark == null ? "" : showMark(paper.mark),
        (paper?.letters ?? []).join(" "),
        Object.entries(paper?.sets ?? {}).map(([letter, set]) => `${letter}:${set}`).join(" "),
        round.state,
        round.asked,
        round.correct ?? "",
      ];
    });
    return [{ path: "checks.csv", data: new TextEncoder().encode(csv([["attempt", "display_name", "account_name", "email", "page_code", "problem_order", "other_hidden_sets", "code_questions", "asked", "right"], ...rows])) }];
  }

  /**
   * Whose page a code is: the candidate with that very code, and, apart from them, any whose code is off by a character
   * or two, since a photo is read by eye. Audited: it names a person.
   */
  async find(actor: Actor, contestId: string, typed: string) {
    await this.#open(actor, contestId);
    const code = readMark(typed);
    if (code === null) throw new ContestError(422, "not_a_code", "A page code is six letters and digits, such as K7M-QX4");
    const scope = staffScope(actor.orgId);
    const [papers, entrants] = await Promise.all([this.#o.stores.checks.papers(scope, contestId), this.#o.stores.contests.entrants(scope, contestId)]);
    const matches = entrants
      .flatMap((e) => {
        const mark = papers.get(e.attemptId)?.mark ?? null;
        const off = mark === null ? Number.POSITIVE_INFINITY : markDistance(mark, code);
        return mark === null || off > MARK_CLOSE ? [] : [{ attemptId: e.attemptId, displayName: e.displayName, learnerName: e.learnerName, learnerEmail: e.learnerEmail, mark: showMark(mark), off }];
      })
      .sort((a, b) => a.off - b.off)
      .slice(0, 5);
    await this.#o.audit(actor, "contest.page_code_looked_up", contestId, { code: showMark(code), found: matches.filter((m) => m.off === 0).map((m) => m.attemptId), close: matches.filter((m) => m.off > 0).map((m) => m.attemptId) });
    return { code: showMark(code), matches };
  }

  /** One candidate: what they were given, and what they answered about their own code. */
  async candidate(actor: Actor, contestId: string, attemptId: string) {
    const contest = await this.#open(actor, contestId);
    const scope = staffScope(actor.orgId);
    const entrants = await this.#o.stores.contests.entrants(scope, contestId);
    if (!entrants.some((e) => e.attemptId === attemptId)) throw new ContestError(404, "not_found", "No such candidate in this contest");
    const [paper, round] = await Promise.all([this.#o.stores.checks.paper(scope, attemptId), this.#o.stores.checks.round(scope, attemptId)]);
    const view = roundView(round, this.#now());
    const items = round === null || (view.state !== "answered" && view.state !== "expired") ? null : await this.#o.questions(actor.orgId, round);
    return {
      attemptId,
      checks: contestChecksOf(contest.checks),
      mark: paper?.mark == null ? null : showMark(paper.mark),
      letters: paper?.letters ?? null,
      // Counted from 1, as people do.
      examples: Object.entries(paper?.examples ?? {}).map(([letter, order]) => ({ letter, order: order.map((i) => i + 1) })),
      sets: Object.entries(paper?.sets ?? {}).map(([letter, set]) => ({ letter, set })),
      questions: { ...view, items },
    };
  }
}
