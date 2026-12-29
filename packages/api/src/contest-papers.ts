import { randomInt } from "node:crypto";
import {
  anyContestCheck,
  examplesMayMove,
  isOrder,
  MARK_ALPHABET,
  MARK_LENGTH,
  ownOrder,
  ownTestNumber,
  questionId as toQuestionId,
  sampleTests,
  textsAroundExamples,
  type CandidateCodeQuestion,
  type CodeQuestion,
  type Exam,
  type OrgId,
} from "@parikshaa/core";
import { staffScope, type ContestChecksStore, type ContestPaper, type ContestProblemRecord, type ContestRecord, type KeptSet } from "@parikshaa/store";
import { TestsUnavailable } from "./test-sets.js";

/**
 * What each candidate of a contest is given (docs/learn/PROOF-BUILD.md, lane P3; migration 0127): the code on their
 * page, their order of the problems and of each problem's examples, and which set of hidden tests judges them. Dealt
 * once, as they enter the lobby, and kept: every load shows the same, and a reviewer reads what the candidate saw.
 *
 * A contest with none of the checks on is never asked here for anything: it runs as it did before there were any.
 *
 * The judge runs a problem's tests in the problem's own order for everyone, and a letter, its points and the board are
 * the same for everyone; only what the page shows is put in the candidate's order, and a test's number is told as the
 * candidate counts them.
 */

/** Papers kept in this process: a few contests' worth, none of them ever changes. */
const PAPERS_KEPT = 10_000;
/** Sets of tests kept inline (64 KiB each at most); stored ones are TestSets' to cache. */
const SETS_KEPT = 200;
/** Tries at a code no other candidate of the contest has. */
const MARK_TRIES = 8;

export const newMark = (): string => Array.from({ length: MARK_LENGTH }, () => MARK_ALPHABET[randomInt(MARK_ALPHABET.length)]!).join("");

interface HinglishText {
  readonly stem: string;
  readonly inputFormat: string | null;
  readonly outputFormat: string | null;
  readonly constraints: string | null;
  readonly sampleExplanations: readonly (string | null)[];
}

/** The examples' own order for each problem whose text names none of them by its place, and which has more than one. */
export function exampleOrders(contest: Pick<ContestRecord, "feedback">, problems: readonly ContestProblemRecord[], exam: Exam, attemptId: string): Record<string, readonly number[]> {
  const out: Record<string, readonly number[]> = {};
  // Every test's letter told, in the tests' order: the page's order is then the judge's.
  if (contest.feedback === "all_verdicts") return out;
  const questions = new Map(exam.questions.map((q) => [q.id as string, q]));
  for (const p of problems) {
    const question = questions.get(p.questionId);
    if (question?.kind !== "code") continue;
    const samples = sampleTests(question);
    if (samples.length < 2 || !examplesFirst(question)) continue;
    const hi = (p.textHiLatn as { readonly hiLatn?: HinglishText | null } | null)?.hiLatn ?? null;
    if (!examplesMayMove([...textsAroundExamples(question, samples), ...(hi === null ? [] : [hi.stem, hi.inputFormat, hi.outputFormat, hi.constraints, ...hi.sampleExplanations])])) continue;
    out[p.letter] = ownOrder(`${attemptId}:${p.questionId}:examples`, samples.map((_, i) => i));
  }
  return out;
}

/** The judge's first tests are the examples, so an example's place is its test's number. A stored set always keeps it so. */
function examplesFirst(question: CodeQuestion): boolean {
  if (question.storedTests !== undefined) return true;
  const tests = question.tests ?? [];
  const firstHidden = tests.findIndex((t) => t.hidden);
  return firstHidden === -1 || tests.slice(firstHidden).every((t) => t.hidden);
}

/** `items` as the candidate sees them; as they are when there is no order, or it is not one of as many. */
export const inOwnOrder = <T>(order: readonly number[] | undefined, items: readonly T[]): readonly T[] => (order === undefined || !isOrder(order, items.length) ? items : order.map((i) => items[i]!));

/** Problems in the candidate's order; one the paper does not name (never, once dealt) last. */
export function problemsInOrder<P extends { readonly letter: string }>(paper: ContestPaper | null, problems: readonly P[]): readonly P[] {
  if (paper?.letters == null) return problems;
  const place = new Map(paper.letters.map((l, i) => [l, i]));
  return [...problems].sort((a, b) => (place.get(a.letter) ?? 99) - (place.get(b.letter) ?? 99));
}

/** A question as the candidate's page gets it, its examples in their order. */
export const questionInOrder = <Q extends { readonly kind: string }>(question: Q, order: readonly number[] | undefined): Q => {
  const samples = (question as unknown as Partial<CandidateCodeQuestion>).samples;
  return samples === undefined || order === undefined ? question : { ...question, samples: inOwnOrder(order, samples) };
};

/** A verdict's test number as the candidate counts them. */
export const ownNumber = (order: readonly number[] | undefined, n: number | null): number | null => (n === null ? null : ownTestNumber(order, n));

export interface ContestPapersOptions {
  readonly store: ContestChecksStore;
  readonly mark?: () => string;
}

export class ContestPapers {
  readonly #store: ContestChecksStore;
  readonly #mark: () => string;
  readonly #papers = new Map<string, ContestPaper>();
  readonly #sets = new Map<string, Promise<KeptSet | null>>();

  constructor(options: ContestPapersOptions) {
    this.#store = options.store;
    this.#mark = options.mark ?? newMark;
  }

  /** What an attempt was given, dealt now if it has nothing yet; null for a contest with none of the checks on. */
  async of(orgId: OrgId, contest: ContestRecord, attemptId: string, read: { readonly problems: readonly ContestProblemRecord[]; readonly exam: () => Promise<Exam> }): Promise<ContestPaper | null> {
    const checks = contest.checks;
    if (checks === undefined || !anyContestCheck(checks)) return null;
    const key = `${orgId}\u0000${attemptId}`;
    const kept = this.#papers.get(key);
    if (kept !== undefined) return kept;
    const scope = staffScope(orgId);
    let paper = await this.#store.paper(scope, attemptId);
    if (paper === null) {
      const letters = checks.order ? ownOrder(`${attemptId}:problems`, read.problems.map((p) => p.letter)) : null;
      const examples = checks.order ? exampleOrders(contest, read.problems, await read.exam(), attemptId) : null;
      const sets = checks.hiddenNumbers ? await this.#deal(orgId, contest.id, read.problems) : null;
      for (let i = 0; paper === null && i < MARK_TRIES; i++) {
        paper = await this.#store.deal(scope, contest.id, { attemptId, mark: checks.watermark ? this.#mark() : null, letters, examples, sets });
      }
      if (paper === null) throw new Error(`No free page code for attempt ${attemptId}`);
    }
    this.#papers.set(key, paper);
    if (this.#papers.size > PAPERS_KEPT) this.#papers.delete(this.#papers.keys().next().value!);
    return paper;
  }

  /** A set for each problem that has some, the problem's own tests among them, each as likely as another. */
  async #deal(orgId: OrgId, contestId: string, problems: readonly ContestProblemRecord[]): Promise<Record<string, number>> {
    const made = await this.#store.ownTests(staffScope(orgId), contestId);
    const out: Record<string, number> = {};
    for (const p of problems) {
      const sets = made.get(p.questionId)?.sets ?? [];
      if (sets.length === 0) continue;
      const pick = randomInt(sets.length + 1);
      if (pick > 0) out[p.letter] = sets[pick - 1]!;
    }
    return out;
  }

  /**
   * The tests an attempt is judged on for a problem, in place of the problem's own; null: the problem's own. A set that
   * was dealt and cannot be read is TestsUnavailable, as a stored set's would be: never judged on another's in silence.
   */
  async testsFor(orgId: OrgId, contest: ContestRecord, problem: Pick<ContestProblemRecord, "letter" | "questionId">, paper: ContestPaper | null): Promise<KeptSet | null> {
    const n = contest.checks?.hiddenNumbers === true ? paper?.sets?.[problem.letter] : undefined;
    if (n === undefined) return null;
    const key = `${orgId}\u0000${contest.id}\u0000${problem.questionId}\u0000${n}`;
    let set = this.#sets.get(key);
    if (set === undefined) {
      set = this.#store.ownSet(staffScope(orgId), contest.id, problem.questionId, n);
      this.#sets.set(key, set);
      set.catch(() => this.#sets.delete(key));
      if (this.#sets.size > SETS_KEPT) this.#sets.delete(this.#sets.keys().next().value!);
    }
    const found = await set;
    if (found === null) {
      this.#sets.delete(key);
      throw new TestsUnavailable(`Set ${n} of problem ${problem.letter}'s hidden tests is missing`);
    }
    return found;
  }
}

/** A question with another set of tests in place of its own. */
export function withTests(question: CodeQuestion, set: KeptSet | null): CodeQuestion {
  if (set === null) return question;
  const { tests: _tests, storedTests: _stored, ...rest } = question;
  return { ...rest, id: toQuestionId(question.id), ...set };
}
