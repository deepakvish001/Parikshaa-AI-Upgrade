import type { OrgId } from "@parikshaa/core";
import type { CandidateAccount, HireIntegrityStore, HireQuestion, HireQuestionStore, IdentityStore } from "@parikshaa/store";
import { HireRefused, offerAsksForMoney } from "./hire.js";
import type { HireApplications, MyApplication } from "./hire-apply.js";
import type { HireIntegrity } from "./hire-integrity.js";
import { MIN_REASON } from "./hire-pipeline.js";
import type { Actor } from "./staff-auth.js";

/**
 * Asking an applicant about something the company looked at (docs/hire/lanes/L2.md, section 6).
 *
 * They have a day to answer, in words, at /my. They read only what is asked: not what was seen, how, or how strong a
 * sign it was held to be. No answer is not a sign by itself. Question and answer stay with the application, sealed, and
 * go when it is erased.
 */

export const ANSWER_HOURS = 24;
export const MAX_QUESTION = 500;
export const MAX_ANSWER = 2000;
/** To one applicant, over the whole application. */
export const MAX_QUESTIONS = 5;
/** Words that judge, or say that something was watched: a question asks what happened, and leaves both out. */
const JUDGES = /\b(?:cheat\w*|fraud\w*|malpractice|suspicio\w*|suspect\w*|dishonest\w*|caught|flagged|detected|proctor\w*|integrity (?:check|score|level|sign)\w*)\b/i;

export type QuestionState = "waiting" | "answered" | "not_answered";
export interface QuestionView extends HireQuestion {
  readonly state: QuestionState;
}

export interface HireQuestionsOptions {
  readonly store: HireQuestionStore;
  readonly integrity: Pick<HireIntegrity, "allowed">;
  readonly signs: Pick<HireIntegrityStore, "get">;
  readonly applications: Pick<HireApplications, "one" | "orgOf">;
  readonly identity: IdentityStore;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  readonly now?: () => number;
}

export class HireQuestions {
  readonly #o: HireQuestionsOptions;
  readonly #now: () => number;

  constructor(o: HireQuestionsOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  // --- the company ---------------------------------------------------------------------------------

  async #list(orgId: OrgId, applicationId: string): Promise<readonly QuestionView[]> {
    const [of, users] = await Promise.all([this.#o.store.of(orgId, [applicationId]), this.#o.identity.listUsers(orgId)]);
    return (of.get(applicationId) ?? []).map((q) => ({
      ...q,
      askedBy: users.find((u) => u.id === q.askedBy)?.name ?? "A former member of staff",
      state: q.answer !== null ? "answered" : Date.parse(q.answerBy) > this.#now() ? "waiting" : "not_answered",
    }));
  }

  async list(actor: Actor, applicationId: string): Promise<readonly QuestionView[]> {
    await this.#o.integrity.allowed(actor, applicationId, "hire:decide");
    return this.#list(actor.orgId, applicationId);
  }

  async ask(actor: Actor, applicationId: string, input: { readonly question: string; readonly code: string | null }): Promise<readonly QuestionView[]> {
    await this.#o.integrity.allowed(actor, applicationId, "hire:decide");
    const question = input.question.trim();
    if (question.length < MIN_REASON || question.length > MAX_QUESTION) throw new HireRefused("invalid", `Ask in ${MIN_REASON} to ${MAX_QUESTION} characters`, ["question"]);
    if (JUDGES.test(question)) throw new HireRefused("invalid", "Ask only what happened. Leave out what was seen, how, and any judgement of it", ["question", "judges"]);
    if (offerAsksForMoney(question)) throw new HireRefused("invalid", "A question may not ask for money", ["question", "asks_for_money"]);
    if (input.code !== null && (await this.#o.signs.get(actor.orgId, applicationId))?.reasons.some((r) => r.code === input.code) !== true) {
      throw new HireRefused("not_found", "There is no such sign on this application", ["no_such_sign"]);
    }
    const now = new Date(this.#now());
    const answerBy = new Date(now.getTime() + ANSWER_HOURS * 3_600_000);
    const outcome = await this.#o.store.ask(actor.orgId, applicationId, { code: input.code, question, by: actor.id, answerBy, most: MAX_QUESTIONS }, now, (questionId) => [
      { kind: "hire", subject: { applicationId, answerBy: answerBy.toISOString() }, purpose: "mail_question", id: `hire:${applicationId}:question:${questionId}`, sendAfter: now },
      // Whoever asked hears once: now of an answer, or when the day is over without one.
      { kind: "hire", subject: { applicationId, questionId, to: actor.id, over: true }, purpose: "staff_question", id: `hire:${applicationId}:question:${questionId}:over`, sendAfter: answerBy },
    ]);
    switch (outcome) {
      case "asked":
        break;
      case "not_found":
        throw new HireRefused("not_found", "There is no such application");
      case "not_active":
        throw new HireRefused("conflict", "This application is not going any more", ["not_active"]);
      case "waiting":
        throw new HireRefused("conflict", "They have a question to answer already. Ask the next one after it", ["waiting"]);
      case "too_many":
        throw new HireRefused("conflict", `They have been asked ${MAX_QUESTIONS} questions. Talk to them instead`, ["too_many"]);
    }
    await this.#o.recordAudit(actor, "hire.question_asked", applicationId, input.code === null ? {} : { code: input.code });
    return this.#list(actor.orgId, applicationId);
  }

  // --- the applicant ---------------------------------------------------------------------------------

  /** Once, and within the day. What they wrote cannot be changed: the company may have read it. */
  async answer(account: CandidateAccount, applicationId: string, questionId: string, words: string): Promise<MyApplication> {
    const mine = await this.#o.applications.one(account, applicationId);
    const question = mine.questions.find((q) => q.id === questionId);
    if (question === undefined) throw new HireRefused("not_found", "There is no such question");
    if (question.answer !== null) throw new HireRefused("conflict", "You have answered this already", ["answered"]);
    const answer = words.trim();
    if (answer === "" || answer.length > MAX_ANSWER) throw new HireRefused("invalid", `Write your answer, in ${MAX_ANSWER} characters or fewer`, ["answer"]);
    const kept = question.open && (await this.#o.store.answer(await this.#o.applications.orgOf(account, applicationId), account.id, applicationId, questionId, answer, new Date(this.#now()), (to) => [
        { kind: "hire", subject: { applicationId, questionId, to }, purpose: "staff_question", id: `hire:${applicationId}:question:${questionId}:answered`, sendAfter: new Date(this.#now()) },
      ]));
    if (!kept) throw new HireRefused("conflict", "The time to answer this is over. It is not held against you", ["over"]);
    return this.#o.applications.one(account, applicationId);
  }
}
