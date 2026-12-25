import { randomBytes } from "node:crypto";
import {
  attemptId as toAttemptId,
  examId as toExamId,
  mcqAnswerProblem,
  mcqDraftOf,
  mcqDraftProblems,
  mcqQuestionOf,
  normalMcqAnswer,
  questionId as toQuestionId,
  scoreMcqs,
  shuffledOrder,
  type ContestMcqDraft,
  type Exam,
  type McqQuestion,
  type OrgId,
  type QuestionImage,
  type Timestamp,
} from "@parikshaa/core";
import { ExamFrozen, practiceStaff, staffScope, type ContestRecord, type ContestStore, type PracticeStore } from "@parikshaa/store";
import type { AttemptClaims } from "./auth.js";
import { ContestError } from "./contest-errors.js";
import { lobbyOpensAt } from "./contest.js";
import { AttemptError, type ExamService } from "./service.js";
import { refusalOf, type Actor, type Permission } from "./staff-auth.js";

/**
 * MCQs in a proctored contest (owner, 16 Dec 2026; lane CB; core contest-mcq.ts). They are the contest exam's `mcq`
 * questions, after its coding problems: written in the console's wizard or copied from a practice MCQ, each answer
 * recorded on the attempt's ledger and scored here on the server. A candidate sees the questions in the order their
 * attempt's paper records (their own when the contest's proctoring shuffles, the contest's otherwise) and each
 * question's options in an order of their own unless its author keeps them as written, so neighbours in a classroom
 * with no camera do not share one sheet. Their marks are not shown while the contest runs (a mark would give the key away);
 * staff read them at any time, and a candidate reads their own once the results are published.
 */

export interface ContestMcqServiceOptions {
  readonly contests: ContestStore;
  readonly exams: ExamService;
  readonly practiceStore: PracticeStore;
  readonly now?: () => Timestamp;
}

/** An mcq as staff see it: its draft, key and all. */
export interface StaffMcq extends ContestMcqDraft {
  readonly id: string;
  readonly multiple: boolean;
}

/** An item of the wizard's list: an mcq kept (its id), written (its draft), or copied from a practice MCQ. */
export interface McqItem {
  readonly id?: string | undefined;
  readonly problemId?: string | undefined;
  readonly draft?: ContestMcqDraft | undefined;
  readonly points?: number | undefined;
  readonly negativeMarks?: number | undefined;
}

/** A candidate's mcq: options in their own order, each with its original position (what an answer names). */
export interface CandidateMcq {
  readonly id: string;
  readonly number: number;
  readonly stem: string;
  readonly images: readonly QuestionImage[];
  readonly options: readonly { readonly index: number; readonly text: string }[];
  readonly multiple: boolean;
  readonly points: number;
  readonly negativeMarks: number;
  /** The last answer recorded ("" for none). */
  readonly answer: string;
  /** Once results are published: the right options and the marks earned. */
  readonly review: { readonly correct: readonly number[]; readonly score: number } | null;
}

const newMcqId = (): string => `q_${randomBytes(17).toString("base64url").slice(0, 22)}`;
const mcqsOf = (exam: Exam): McqQuestion[] => exam.questions.filter((q): q is McqQuestion => q.kind === "mcq");

export class ContestMcqService {
  readonly #o: ContestMcqServiceOptions;
  readonly #now: () => Timestamp;

  constructor(options: ContestMcqServiceOptions) {
    this.#o = options;
    this.#now = options.now ?? Date.now;
  }

  #require(actor: Actor, permission: Permission): void {
    const refusal = refusalOf(actor, permission);
    if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
  }

  async #contest(actor: Actor, id: string): Promise<ContestRecord> {
    const contest = await this.#o.contests.get(staffScope(actor.orgId), id);
    if (contest === null) throw new ContestError(404, "not_found", "No such contest");
    return contest;
  }

  async #exam(orgId: OrgId, contest: ContestRecord): Promise<Exam> {
    const exam = await this.#o.exams.contestExam(orgId, toExamId(contest.examId));
    if (exam === null) throw new ContestError(404, "not_found", "The contest's exam is missing");
    return exam;
  }

  /** Whether the questions may still change: a draft, or scheduled before its lobby opens (as for its problems). */
  #locked(contest: ContestRecord): boolean {
    if (contest.state === "draft") return false;
    return contest.state !== "scheduled" || this.#now() >= lobbyOpensAt(contest);
  }

  /** The contest's MCQs, key and all (content:read). */
  async list(actor: Actor, id: string): Promise<{ readonly mcqs: readonly StaffMcq[]; readonly locked: boolean }> {
    this.#require(actor, "content:read");
    const contest = await this.#contest(actor, id);
    const exam = await this.#exam(actor.orgId, contest);
    return { mcqs: mcqsOf(exam).map((q) => ({ ...mcqDraftOf(q), id: q.id, multiple: mcqDraftOf(q).multiple === true })), locked: this.#locked(contest) };
  }

  /**
   * Replace the contest's MCQs with this list, in its order (content:edit): an item with an `id` keeps that mcq (its
   * draft, if given, replaces its text), one with a `problemId` copies a practice MCQ under a fresh id, one with a draft
   * is written here. A rated contest refuses a published practice MCQ (409 problem_public), as it does a problem.
   */
  async replace(actor: Actor, id: string, items: readonly McqItem[]): Promise<{ readonly mcqs: readonly StaffMcq[]; readonly locked: boolean }> {
    this.#require(actor, "content:edit");
    const contest = await this.#contest(actor, id);
    if (this.#locked(contest)) throw new ContestError(409, "problems_locked", "The lobby has opened: the questions no longer change");
    const exam = await this.#exam(actor.orgId, contest);
    const before = new Map(mcqsOf(exam).map((q) => [q.id as string, q]));
    const wanted = items.flatMap((i) => (i.problemId === undefined ? [] : [i.problemId]));
    const sources = new Map((await this.#o.practiceStore.problemsByIds(practiceStaff(actor.orgId), wanted)).map((p) => [p.id, p]));
    // Private in the bank, and still seen with its answer: an aptitude set or a quiz has asked it.
    const asked = contest.rated ? await this.#o.practiceStore.askedInSets(practiceStaff(actor.orgId), wanted) : new Set<string>();
    const copies: { questionId: string; problemId: string }[] = [];
    const next: McqQuestion[] = [];
    const seen = new Set<string>();
    for (const [n, item] of items.entries()) {
      const at = `Question ${n + 1}`;
      let draft: ContestMcqDraft;
      let qid: string;
      if (item.problemId !== undefined) {
        const source = sources.get(item.problemId);
        if (source === undefined) throw new ContestError(404, "not_found", `${at}: no practice question ${item.problemId}`);
        if (source.reserved === true) throw new ContestError(409, "reserved", `${at}: ${source.title} is reserved for a stage test: learners meet it only there`, { problemId: source.id });
        if (source.question.kind !== "mcq") throw new ContestError(422, "not_mcq", `${at}: ${source.title} is not a multiple-choice question`);
        if (contest.rated && source.published) {
          throw new ContestError(409, "problem_public", `${at}: ${source.title} is published on Learn: learners could have seen it. Use a private question, or make the contest unrated.`, { problemId: source.id });
        }
        if (asked.has(source.id)) {
          throw new ContestError(409, "problem_public", `${at}: ${source.title} is in an aptitude set or a quiz on Learn: learners could have seen it. Use another question, or make the contest unrated.`, { problemId: source.id });
        }
        const copied = mcqDraftOf(source.question);
        draft = { ...copied, points: item.points ?? copied.points, negativeMarks: item.negativeMarks ?? copied.negativeMarks ?? 0 };
        qid = newMcqId();
        copies.push({ questionId: qid, problemId: source.id });
      } else if (item.id !== undefined) {
        const kept = before.get(item.id);
        if (kept === undefined) throw new ContestError(404, "not_found", `${at}: no mcq ${item.id} in this contest`);
        draft = item.draft ?? mcqDraftOf(kept);
        qid = item.id;
      } else if (item.draft !== undefined) {
        draft = item.draft;
        qid = newMcqId();
      } else throw new ContestError(422, "invalid", `${at}: write it, or choose one from the practice bank`);
      if (seen.has(qid)) throw new ContestError(422, "invalid", `${at} is given twice`);
      seen.add(qid);
      const problems = mcqDraftProblems(draft);
      if (problems.length > 0) throw new ContestError(422, "invalid_mcq", `${at}: ${problems.join(" ")}`, { question: n + 1, problems });
      next.push(mcqQuestionOf(toQuestionId(qid), draft));
    }
    const questions = [...exam.questions.filter((q) => q.kind !== "mcq"), ...next];
    // Before the questions are in the contest, so none is ever in it without its source known.
    await this.#o.contests.keepMcqSources(staffScope(actor.orgId), contest.id, copies);
    try {
      await this.#o.exams.saveContestExam(actor.orgId, { ...exam, questions }, { draft: contest.state === "draft" });
    } catch (error) {
      if (error instanceof ExamFrozen) throw new ContestError(409, "problems_locked", "Someone has entered the lobby: the questions no longer change");
      throw error;
    }
    await this.#o.contests.keepMcqSources(staffScope(actor.orgId), contest.id, [], next.map((q) => q.id));
    await this.#o.exams.recordAudit(actor, "contest.mcqs_changed", id, { count: next.length, copied: wanted.length, marks: next.reduce((s, q) => s + q.maxScore, 0) });
    return this.list(actor, id);
  }

  /** Practice MCQs that may be copied in (content:read): private ones first, a rated contest's published ones marked. */
  async bank(actor: Actor): Promise<readonly { readonly id: string; readonly slug: string; readonly title: string; readonly published: boolean; readonly stem: string; readonly options: number; readonly points: number }[]> {
    this.#require(actor, "content:read");
    const problems = await this.#o.practiceStore.problems(practiceStaff(actor.orgId), { kind: "mcq" });
    const asked = await this.#o.practiceStore.askedInSets(practiceStaff(actor.orgId), problems.map((p) => p.id));
    return problems
      .filter((p) => p.question.kind === "mcq" && p.reserved !== true)
      // Asked in a set or a quiz: as good as published, for whether learners could have seen it.
      .map((p) => ({ id: p.id, slug: p.slug, title: p.title, published: p.published || asked.has(p.id), stem: p.question.stem.slice(0, 280), options: (p.question as McqQuestion).options.length, points: p.question.maxScore }))
      .sort((a, b) => Number(a.published) - Number(b.published));
  }

  /** Each entrant's MCQ marks, best first (contest:read): read from their ledgers, scored here. */
  async results(actor: Actor, id: string): Promise<McqResults> {
    this.#require(actor, "contest:read");
    return this.#results(actor.orgId, await this.#contest(actor, id));
  }

  async #results(orgId: OrgId, contest: ContestRecord): Promise<McqResults> {
    const questions = mcqsOf(await this.#exam(orgId, contest));
    const entrants = await this.#o.contests.entrants(staffScope(orgId), contest.id);
    const rows: McqResultRow[] = [];
    for (const e of entrants) {
      let answers: ReadonlyMap<string, string> = new Map();
      try {
        answers = await this.#o.exams.contestAnswers({ orgId, attemptId: toAttemptId(e.attemptId) });
      } catch (error) {
        if (!(error instanceof AttemptError)) throw error;
      }
      const marks = scoreMcqs(questions, answers);
      rows.push({ attemptId: e.attemptId, displayName: e.displayName, name: e.learnerName, email: e.learnerEmail, setAside: e.setAside, score: marks.score, answered: marks.answered, right: marks.right, answers: marks.items.map((i) => i.answer) });
    }
    rows.sort((a, b) => Number(a.setAside !== null) - Number(b.setAside !== null) || b.score - a.score || a.displayName.localeCompare(b.displayName));
    return { maxScore: questions.reduce((s, q) => s + q.maxScore, 0), questions: questions.length, rows, mcqs: questions };
  }

  /** The results as CSV, one row an entrant (contest:export). */
  async resultsCsv(actor: Actor, id: string): Promise<string> {
    this.#require(actor, "contest:export");
    const { rows, questions } = await this.results(actor, id);
    return mcqResultsCsv(rows, questions);
  }

  /**
   * The MCQ tables for the contest's export ZIP (contest-export.ts; staff's export permission is checked by the job):
   * `mcqs.csv`, each question with its key, and `mcq-results.csv`, each entrant's answers and marks. None when the
   * contest has no MCQs.
   */
  async exportTables(orgId: OrgId, contestId: string): Promise<readonly { readonly path: string; readonly data: Uint8Array }[]> {
    const contest = await this.#o.contests.get(staffScope(orgId), contestId);
    if (contest === null) return [];
    const results = await this.#results(orgId, contest);
    if (results.questions === 0) return [];
    const bytes = (text: string) => new TextEncoder().encode(text);
    return [
      { path: "mcqs.csv", data: bytes(mcqQuestionsCsv(results.mcqs)) },
      { path: "mcq-results.csv", data: bytes(mcqResultsCsv(results.rows, results.questions)) },
    ];
  }

  // --- the candidate -----------------------------------------------------------------------------------------------

  async #ofAttempt(claims: AttemptClaims): Promise<ContestRecord> {
    const contest = await this.#o.contests.byExam(staffScope(claims.orgId), claims.examId);
    if (contest === null) throw new ContestError(404, "not_a_contest", "This attempt is not a proctored contest's");
    if (contest.state === "cancelled") throw new ContestError(409, "contest_cancelled", `${contest.title} was cancelled: nothing of it opens`);
    return contest;
  }

  /** The attempt's MCQs once the contest has started (none before), in this attempt's order, with its answers. */
  async sheet(claims: AttemptClaims): Promise<{ readonly started: boolean; readonly mcqs: readonly CandidateMcq[]; readonly maxScore: number; readonly score: number | null }> {
    const contest = await this.#ofAttempt(claims);
    const access = { orgId: claims.orgId, attemptId: claims.attemptId };
    const attempt = await this.#o.exams.contestAttempt(access);
    const questions = mcqsOf(attempt.exam);
    const maxScore = questions.reduce((s, q) => s + q.maxScore, 0);
    if (!attempt.started) return { started: false, mcqs: [], maxScore, score: null };
    const answers = await this.#o.exams.contestAnswers(access);
    const reviewed = contest.state === "published";
    const marks = reviewed ? scoreMcqs(questions, answers) : null;
    // `attempt.exam` is the attempt's paper (paperOf the questionIds its attempt_started entry records), so its MCQs
    // are already in this attempt's order: shuffled among themselves at the start (core resolvePaper) only when the
    // contest's proctoring has `shuffle` on. Reading that record, not drawing again, keeps a running sheet steady.
    const mcqs = questions.map((q, at): CandidateMcq => {
      const optionOrder = q.shuffleOptions === false ? q.options.map((_, i) => i) : shuffledOrder(`${claims.attemptId}:${q.id}`, q.options.length);
      const mark = marks?.items[at] ?? null;
      return {
        id: q.id,
        number: at + 1,
        stem: q.stem,
        images: q.images ?? [],
        options: optionOrder.map((i) => ({ index: i, text: q.options[i]! })),
        multiple: (q.correctIndices?.length ?? 0) > 0,
        points: q.maxScore,
        negativeMarks: q.negativeMarks ?? 0,
        answer: answers.get(q.id) ?? "",
        review: mark === null ? null : { correct: mark.correct, score: mark.score },
      };
    });
    return { started: true, mcqs, maxScore, score: marks?.score ?? null };
  }

  /** Record an answer ("" clears it). Its marks are not told. */
  async answer(claims: AttemptClaims, questionId: string, answer: string): Promise<{ readonly answer: string }> {
    await this.#ofAttempt(claims);
    const access = { orgId: claims.orgId, attemptId: claims.attemptId };
    const attempt = await this.#o.exams.contestAttempt(access);
    const question = mcqsOf(attempt.exam).find((q) => q.id === questionId);
    if (question === undefined) throw new ContestError(404, "unknown_question", "No such question in this contest");
    const problem = mcqAnswerProblem(question, answer);
    if (problem !== null) throw new ContestError(422, "invalid_answer", problem);
    const normal = normalMcqAnswer(answer);
    await this.#o.exams.contestMcqAnswer(access, question.id, normal);
    return { answer: normal };
  }
}

export interface McqResults {
  readonly maxScore: number;
  readonly questions: number;
  readonly rows: readonly McqResultRow[];
  /** The questions themselves, in the contest's order (key and all): staff only. */
  readonly mcqs: readonly McqQuestion[];
}

const letters = (answer: string): string => (answer === "" ? "" : answer.split(",").map((n) => String.fromCharCode(65 + Number(n))).join("+"));

function csvCell(v: string | number): string {
  const text = String(v);
  // A cell a spreadsheet would run as a formula is given as text.
  const safe = /^[=+\-@\t\r]/.test(text) && typeof v === "string" ? `'${text}` : text;
  return /[",\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

/** One row an entrant, best first: rank, names, marks, and each question's answer as letters. */
export function mcqResultsCsv(rows: readonly McqResultRow[], questions: number): string {
  const head = ["rank", "display_name", "name", "email", "mcq_score", "answered", "right", "set_aside", ...Array.from({ length: questions }, (_, i) => `q${i + 1}`)];
  const lines = rows.map((r, i) => [r.setAside === null ? i + 1 : "", r.displayName, r.name, r.email, r.score, r.answered, r.right, r.setAside ?? "", ...r.answers.map(letters)].map(csvCell).join(","));
  return [head.join(","), ...lines].join("\n") + "\n";
}

/** One row a question: its number, text, options, the right ones as letters, and its marks. */
export function mcqQuestionsCsv(questions: readonly McqQuestion[]): string {
  const head = ["question", "stem", "options", "correct", "points", "negative_marks"];
  const lines = questions.map((q, i) => {
    const draft = mcqDraftOf(q);
    return [i + 1, q.stem, q.options.map((o, n) => `${String.fromCharCode(65 + n)}) ${o}`).join("\n"), letters(draft.correct.join(",")), q.maxScore, q.negativeMarks ?? 0].map(csvCell).join(",");
  });
  return [head.join(","), ...lines].join("\n") + "\n";
}

export interface McqResultRow {
  readonly attemptId: string;
  readonly displayName: string;
  readonly name: string;
  readonly email: string;
  readonly setAside: "disqualified" | "void" | null;
  readonly score: number;
  readonly answered: number;
  readonly right: number;
  /** Each question's answer, in the contest's order ("" for none). */
  readonly answers: readonly string[];
}
