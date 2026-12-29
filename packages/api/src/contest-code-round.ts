import { randomUUID } from "node:crypto";
import { attemptId as toAttemptId, questionId as toQuestionId, type CodeAnswerGiven, type CodeQuestion, type OrgId } from "@parikshaa/core";
import { RunnerUnavailable } from "@parikshaa/runner";
import { openBytes, practiceLearner, sealBytes, staffScope, type CodeRoundRecord, type ContestRecord, type DataKeys, type RegistrationRecord } from "@parikshaa/store";
import { answerRight, canAskAbout, shownQuestion, type CodeQuestionEngine, type MadeCodeQuestion } from "./code-questions.js";
import type { CheckedQuestion } from "./contest-checks.js";
import { ContestError } from "./contest-errors.js";
import type { ContestStores } from "./contest-wiring.js";
import type { LearnerAccess } from "./contest.js";
import type { ExamService } from "./service.js";

/**
 * Two questions on a candidate's own accepted code, once they have finished a contest (docs/learn/PROOF-BUILD.md, lane
 * P3), made and answered by running that code (code-questions.ts, lane P2).
 *
 * - They are made when the candidate's result page asks, behind every learner's program on the judge: the request never
 *   waits for them, and the page asks again until they are there.
 * - They are shown once, for a set time, and answered once, within an hour of the contest's end (or of their own finish,
 *   where they were given longer).
 * - They change no score, no rank and nobody's standing, and open no case: the answers are for a reviewer to read
 *   (contest-checks.ts). A candidate is told at once only that the answers were received; what was right they read when
 *   the results are published, so anything said of it can be answered.
 * - What was asked and answered is sealed under the attempt's data key, and is gone when that is erased.
 */

export const ROUND_QUESTIONS = 2;
/** As practice's own questions have (core PROOF_ASKS): three minutes each. */
export const ROUND_MINUTES_EACH = 3;
/** An answer on its way as the time ran out is taken. */
const GRACE_MS = 15_000;
/** They may be opened until this long after the end. */
export const ROUND_OPEN_MS = 60 * 60_000;
/** Making them broke off with its process: another look begins again after this long. */
const STALE_MS = 3 * 60_000;
/** Problems tried for a fair question, at most. */
const PROBLEMS_TRIED = 4;

interface Asked {
  readonly letter: string;
  readonly title: string;
  readonly language: string;
  readonly source: string;
  readonly made: MadeCodeQuestion;
  readonly given: CodeAnswerGiven | null;
}

export type CodeRoundViewState = "off" | "finish_first" | "making" | "ready" | "open" | "done" | "none" | "closed";

export interface CodeRoundsOptions {
  readonly stores: ContestStores;
  readonly exams: Pick<ExamService, "contestAttempt" | "contestExam" | "contestSource">;
  readonly keys: DataKeys;
  readonly now?: () => number;
  readonly warn: (line: string) => void;
}

const aad = (attemptId: string) => `${attemptId}/code-round`;

export class CodeRounds {
  readonly #o: Required<CodeRoundsOptions>;
  #engine: CodeQuestionEngine | null = null;
  readonly #making = new Map<string, Promise<void>>();

  constructor(options: CodeRoundsOptions) {
    this.#o = { now: () => Date.now(), ...options };
  }

  /** The question engine, once Learn's lanes have built it (learn-lanes.ts). Until then no contest can ask. */
  useEngine(engine: CodeQuestionEngine): void {
    this.#engine = engine;
  }
  get ready(): boolean {
    return this.#engine !== null;
  }

  /** Whether a learner has a contest's questions open now: their practice programs wait until those are answered or over. */
  asking(orgId: OrgId, learnerId: string): Promise<boolean> {
    return this.#o.stores.checks.asking(orgId, learnerId, new Date(this.#o.now()));
  }

  /** Every round being made here, for tests. */
  async settle(): Promise<void> {
    await Promise.all(this.#making.values());
  }

  // --- the candidate ------------------------------------------------------------------------------------------------------

  async #mine(access: LearnerAccess, slug: string): Promise<{ contest: ContestRecord; registration: RegistrationRecord; attemptId: string }> {
    const learner = access.learner;
    if (learner === null) throw new ContestError(403, "sign_in_required", "Sign in first");
    const orgId = access.site.orgId;
    const { contests } = this.#o.stores;
    const seen = await contests.bySlug(practiceLearner(orgId, learner.id), slug);
    const contest = seen === null ? null : await contests.get(staffScope(orgId), seen.id);
    if (contest === null) throw new ContestError(404, "not_found", "No such contest");
    const registration = await contests.registration(practiceLearner(orgId, learner.id), contest.id, learner.id);
    if (registration === null || registration.attemptId === null) throw new ContestError(404, "not_entered", "You did not take this contest");
    return { contest, registration, attemptId: registration.attemptId };
  }

  /** Where the candidate's questions stand, and the questions themselves while they are open. Changes nothing. */
  async view(access: LearnerAccess, slug: string) {
    const mine = await this.#mine(access, slug);
    return this.#view(access.site.orgId, mine);
  }

  async #view(orgId: OrgId, { contest, registration, attemptId }: { contest: ContestRecord; registration: RegistrationRecord; attemptId: string }) {
    const round = contest.checks?.codeQuestions === true ? await this.#o.stores.checks.round(staffScope(orgId), attemptId) : null;
    const until = await this.#until(orgId, contest, attemptId);
    const now = this.#o.now();
    let state: CodeRoundViewState;
    if (contest.checks?.codeQuestions !== true || registration.state !== "registered" || until === "void") state = "off";
    else if (round?.state === "answered" || round?.state === "expired" || (round?.state === "open" && over(round, now))) state = "done";
    else if (round?.state === "open") state = "open";
    else if (round?.state === "none") state = "none";
    else if (until === "running") state = "finish_first";
    else if (now > until || contest.state === "published") state = "closed";
    else state = round?.state === "ready" ? "ready" : "making";
    const asked = round !== null && (state === "open" || (state === "done" && contest.state === "published")) ? await this.#read(orgId, round) : null;
    return {
      state,
      now: new Date(now).toISOString(),
      closesAt: typeof until === "number" ? new Date(until).toISOString() : null,
      questions: round?.asked ?? 0,
      minutes: (round?.asked || ROUND_QUESTIONS) * ROUND_MINUTES_EACH,
      dueAt: state === "open" ? round!.dueAt : null,
      asked: (asked ?? []).map((a) => ({
        letter: a.letter,
        title: a.title,
        language: a.language,
        source: a.source,
        question: shownQuestion(a.made),
        // Only once the results are published, for the candidate to answer what may be said of it.
        review: state === "done" ? { given: a.given, answer: a.made.answer, right: a.given !== null && answerRight(a.made, a.given) } : null,
      })),
    };
  }

  /** Until when they may be opened: "running" while the attempt is still open, "void" when it does not count. */
  async #until(orgId: OrgId, contest: ContestRecord, attemptId: string): Promise<number | "running" | "void"> {
    const attempt = await this.#o.exams.contestAttempt({ orgId, attemptId: toAttemptId(attemptId) });
    if (attempt.state === "void") return "void";
    // An attempt whose time is up is closed by the sweep a moment later: over all the same.
    if (attempt.state === "in_progress" && this.#o.now() < attempt.deadline) return "running";
    return Math.max(Date.parse(contest.endsAt), attempt.deadline) + ROUND_OPEN_MS;
  }

  /** Have them made, behind this answer, unless they are; the page asks again until they are ready. */
  async prepare(access: LearnerAccess, slug: string) {
    const orgId = access.site.orgId;
    const mine = await this.#mine(access, slug);
    const view = await this.#view(orgId, mine);
    if (view.state !== "making" || this.#engine === null) return view;
    const { contest, attemptId } = mine;
    if (!this.#making.has(attemptId)) {
      const now = this.#o.now();
      if (await this.#o.stores.checks.beginRound(staffScope(orgId), contest.id, attemptId, new Date(now), new Date(now - STALE_MS))) {
        const work = this.#make(orgId, contest, attemptId)
          .catch(async (error: unknown) => {
            // The judge had no room, or this failed: the next look begins again.
            if (!(error instanceof RunnerUnavailable)) this.#o.warn(`A contest's questions on code were not made (${attemptId}): ${error instanceof Error ? error.message : String(error)}`);
            await this.#o.stores.checks.dropRound(staffScope(orgId), attemptId, new Date(this.#o.now()), { retry: true });
          })
          .catch((error: unknown) => this.#o.warn(`A contest's questions on code: ${error instanceof Error ? error.message : String(error)}`))
          .finally(() => this.#making.delete(attemptId));
        this.#making.set(attemptId, work);
      }
    }
    return view;
  }

  /** The candidate is ready: shown now, and their time begins. Opened before: as it stands, the same clock running. */
  async open(access: LearnerAccess, slug: string) {
    const orgId = access.site.orgId;
    const mine = await this.#mine(access, slug);
    const view = await this.#view(orgId, mine);
    if (view.state === "open") return view;
    if (view.state !== "ready") throw new ContestError(409, "not_ready", view.state === "done" ? "You have had these questions" : "The questions are not open");
    const now = this.#o.now();
    await this.#o.stores.checks.openRound(staffScope(orgId), mine.attemptId, new Date(now), new Date(now + view.minutes * 60_000));
    return this.#view(orgId, mine);
  }

  /** The answers, once: received, and nothing told of them. */
  async answer(access: LearnerAccess, slug: string, answers: readonly CodeAnswerGiven[]) {
    const orgId = access.site.orgId;
    const scope = staffScope(orgId);
    const mine = await this.#mine(access, slug);
    const round = await this.#o.stores.checks.round(scope, mine.attemptId);
    if (round === null || round.state !== "open") throw new ContestError(409, round?.state === "answered" || round?.state === "expired" ? "answered_already" : "not_ready", round?.state === "answered" ? "Your answers are in already" : "The questions are not open");
    const at = new Date(this.#o.now());
    if (over(round, at.getTime())) {
      await this.#o.stores.checks.closeRound(scope, mine.attemptId, { state: "expired", at });
      throw new ContestError(409, "time_over", "The time for these questions is over");
    }
    const asked = await this.#read(orgId, round);
    if (asked === null) throw new ContestError(409, "not_ready", "The questions are gone");
    if (answers.length !== asked.length) throw new ContestError(422, "invalid", `There are ${asked.length} questions`);
    const done = asked.map((a, i) => ({ ...a, given: answers[i]! }));
    const sealed = await this.#seal(orgId, mine.attemptId, done);
    if (sealed === null) throw new ContestError(409, "not_ready", "The questions are gone");
    const closed = await this.#o.stores.checks.closeRound(scope, mine.attemptId, { state: "answered", correct: done.filter((a) => answerRight(a.made, a.given)).length, sealed, at });
    if (closed === null) throw new ContestError(409, "answered_already", "Your answers are in already");
    return this.#view(orgId, mine);
  }

  // --- making them ------------------------------------------------------------------------------------------------------------

  async #make(orgId: OrgId, contest: ContestRecord, attemptId: string): Promise<void> {
    const scope = staffScope(orgId);
    const { checks } = this.#o.stores;
    const asked = await this.#questions(orgId, contest, attemptId);
    const sealed = asked.length === 0 ? null : await this.#seal(orgId, attemptId, asked);
    if (sealed === null) return checks.dropRound(scope, attemptId, new Date(this.#o.now()), { retry: false });
    await checks.readyRound(scope, attemptId, { letters: [...new Set(asked.map((a) => a.letter))], asked: asked.length, sealed });
  }

  /** A question on each of two accepted problems, chosen by chance; two on the one there is. */
  async #questions(orgId: OrgId, contest: ContestRecord, attemptId: string): Promise<readonly Asked[]> {
    const scope = staffScope(orgId);
    const { contests } = this.#o.stores;
    const [exam, problems, submissions] = await Promise.all([this.#o.exams.contestExam(orgId, contest.examId as never), contests.problems(scope, contest.id), contests.attemptSubmissions(scope, attemptId)]);
    const questions = new Map((exam?.questions ?? []).map((q) => [q.id as string, q]));
    const can: { letter: string; title: string; question: CodeQuestion; submission: (typeof submissions)[number] }[] = [];
    for (const p of problems) {
      const question = questions.get(p.questionId);
      const submission = submissions.filter((s) => s.letter === p.letter && s.verdict === "accepted" && s.voidedAt === null).sort((a, b) => b.seq - a.seq)[0];
      if (question?.kind !== "code" || submission === undefined || !canAskAbout(question, submission.language)) continue;
      const title = (p.textHiLatn as { readonly title?: unknown } | null)?.title;
      can.push({ letter: p.letter, title: typeof title === "string" ? title : `Problem ${p.letter}`, question, submission });
    }
    const seed = randomUUID();
    const mixed = can.map((c) => ({ c, by: Math.random() })).sort((a, b) => a.by - b.by).map(({ c }) => c).slice(0, PROBLEMS_TRIED);
    const each = mixed.length === 1 ? ROUND_QUESTIONS : 1;
    const out: Asked[] = [];
    for (const { letter, title, question, submission } of mixed) {
      if (out.length >= ROUND_QUESTIONS) break;
      const code = await this.#o.exams.contestSource(orgId, toAttemptId(attemptId), toQuestionId(submission.questionId), Date.parse(submission.at), submission.codeSha256);
      if (code === null) continue;
      let made: readonly MadeCodeQuestion[] = [];
      try {
        made = await this.#engine!.make({ question, language: code.language, source: code.source, count: each, seed: `${seed}/${letter}` });
      } catch (error) {
        // The judge read this very program and refused it: asked again it would again.
        if (!(error instanceof RunnerUnavailable) || ![400, 413, 422].includes(error.status ?? 0)) throw error;
      }
      out.push(...made.slice(0, ROUND_QUESTIONS - out.length).map((m) => ({ letter, title, language: code.language, source: code.source, made: m, given: null })));
    }
    return out;
  }

  // --- sealed -----------------------------------------------------------------------------------------------------------------

  async #key(orgId: OrgId, attemptId: string): Promise<Buffer | null> {
    const wrapped = await this.#o.stores.live.wrappedKey(staffScope(orgId), attemptId);
    return wrapped === null ? null : this.#o.keys.unwrap(orgId, attemptId, wrapped);
  }

  async #seal(orgId: OrgId, attemptId: string, asked: readonly Asked[]): Promise<string | null> {
    const key = await this.#key(orgId, attemptId);
    return key === null ? null : sealBytes(key, Buffer.from(JSON.stringify(asked), "utf8"), aad(attemptId)).toString("base64");
  }

  /** What was asked, and answered; null once the attempt is erased. */
  async #read(orgId: OrgId, round: CodeRoundRecord): Promise<readonly Asked[] | null> {
    if (round.sealed === null) return null;
    const key = await this.#key(orgId, round.attemptId);
    if (key === null) return null;
    return JSON.parse(openBytes(key, Buffer.from(round.sealed, "base64"), aad(round.attemptId)).toString("utf8")) as readonly Asked[];
  }

  // --- the reviewer ------------------------------------------------------------------------------------------------------------

  /** A round as a reviewer reads it. */
  async review(orgId: OrgId, round: CodeRoundRecord): Promise<readonly CheckedQuestion[] | null> {
    const asked = await this.#read(orgId, round);
    return asked === null
      ? null
      : asked.map((a) => ({
          letter: a.letter,
          prompt: promptOf(a.made),
          code: a.source,
          inputs: a.made.inputs,
          expected: said(a.made, a.made.answer),
          answer: a.given === null ? null : said(a.made, a.given),
          right: a.given !== null && answerRight(a.made, a.given),
        }));
  }
}

/** Its time is over, an answer on its way let in. */
export const over = (round: Pick<CodeRoundRecord, "dueAt">, now: number): boolean => round.dueAt !== null && now > Date.parse(round.dueAt) + GRACE_MS;

function promptOf(q: MadeCodeQuestion): string {
  if (q.kind === "change") return `Line ${q.line} is changed from "${q.change?.from.trim()}" to "${q.change?.to.trim()}". On which of these inputs does the program then give something else?`;
  if (q.kind === "value") return `What does ${q.variable} hold once the loop that starts on line ${q.line} has ended?`;
  return q.inputs.length > 1 ? "What does the program give on each of these inputs?" : "What does the program give on this input?";
}

/** An answer in words: a changed line's by the input it points at. */
const said = (q: MadeCodeQuestion, answer: readonly string[]): string => (q.kind === "change" ? `Input ${Number(answer[0]) + 1 || "?"}` : answer.map((a) => (a === "" ? "(nothing)" : a)).join(" | "));
