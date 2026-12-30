import {
  CODE_QUESTION_LANGUAGES,
  PROOF_ASKS,
  PROOF_RECHECK_DAYS,
  PROOF_RECHECKS_FIRST,
  PROOF_RETRY_HOURS,
  proofScore,
  topicToRead,
  type CodeAnswerGiven,
  type OrgId,
  type Proof,
  type ProofCheckView,
  type ProofPage,
  type ProofStanding,
  type ProofWait,
  type ShownCodeQuestion,
} from "@parikshaa/core";
import { RunnerUnavailable } from "@parikshaa/runner";
import { LearnProofStore, practiceLearner, practiceStaff, PracticeStore, type Learner, type PracticeProblem, type PracticeSite, type ProofCheck, type StaffProofAppeal } from "@parikshaa/store";
import { z } from "zod";
import { answerRight, canAskAbout, CodeQuestions, shownQuestion, type CodeQuestionEngine, type MadeCodeQuestion } from "./code-questions.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { istDay, PracticeError } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";
import type { Actor } from "./staff-auth.js";

/**
 * "Verified" solves and the Pramaan Score (docs/learn/PROOF-BUILD.md, P2). Off with the feature `verified`. The formula and
 * the rules are core proof.ts; the questions, code-questions.ts; the rows, store learn-proof-store.ts (migration 0126).
 *
 * - A learner whose code was accepted may ask to have the solve Verified: two or three questions on that code, made then
 *   by running it on the judge, behind every learner's Submit. Until they are made the page waits; nothing else does.
 * - The questions are seen once, for a set time, and answered once. The answers are told after that.
 * - Not passed, the solve stays Solved, and there are other questions a day later: none whose answer was told before,
 *   while the code has others to ask. No solve is ever taken away.
 * - 7 to 30 days later one more question: passed, the solve counts a little more; not passed, it is Solved again.
 * - The score's history is only added to. A learner may appeal a row that took something away, and a person answers.
 */

const Made = z.array(
  z.object({
    kind: z.enum(["output", "change", "value"]),
    inputs: z.array(z.string()),
    line: z.number().int().nullable(),
    change: z.object({ from: z.string(), to: z.string() }).nullable(),
    variable: z.string().nullable(),
    answer: z.array(z.string()),
  }),
);
const Given = z.array(z.array(z.string()));

/** An answer sent as the time ran out is still taken: the way here is not the learner's. */
const GRACE_MS = 10_000;
/** A set nobody asks after waits this long for a page of its own, then the sweep makes it. */
const LEFT_MS = 5 * 60_000;
const DAY_MS = 86_400_000;
/** The sweep looks at the contests of the last days, each time: a look that finds nothing costs a read. */
const CONTESTS_LOOK_MS = 3 * DAY_MS;
/** What the score's page offers to have Verified next. */
const NEXT_MAX = 5;
/** Out of this many of the latest solves: quizzes and other languages are among them. */
const NEXT_LOOK = 60;
const GRAPH_MAX = 400;

type CheckView = ProofCheckView<ShownCodeQuestion>;
type Who = Pick<Learner, "orgId" | "id">;

const notFound = (what = "No such questions") => new PracticeError("not_found", what);

export class LearnProof implements LaneService {
  readonly name = "proof";
  /** For contests too (P3): `lanes.proof.questions.make(…)`. */
  readonly questions: CodeQuestionEngine;
  readonly store: LearnProofStore;
  readonly #base: LaneBase;
  readonly #practice: PracticeStore;
  /** Sets being made in this process, by id. */
  readonly #making = new Map<string, Promise<void>>();
  /** Each set costs the judge a few programs: a few in a row, then one in two minutes. */
  readonly #starts = new RateLimiter({ perSecond: 1 / 120, burst: 5 });

  constructor(base: LaneBase, options: { readonly questions?: CodeQuestionEngine } = {}) {
    this.#base = base;
    this.store = new LearnProofStore(base.sql);
    this.#practice = new PracticeStore(base.sql);
    this.questions = options.questions ?? new CodeQuestions({ run: (request) => base.practice.judgeRun(request, "proof") });
    base.practice.questionsOpen = async (orgId, learnerId) => {
      if (!(await this.#on(orgId))) return false;
      const live = await this.store.live(orgId, learnerId);
      return live !== null && live.state === "open" && !this.#late(live);
    };
  }

  async #on(orgId: OrgId): Promise<boolean> {
    return (await this.#base.settings(orgId)).features.verified;
  }
  #at(): Date {
    return new Date(this.#base.now());
  }
  #late(check: ProofCheck): boolean {
    return check.endsAt !== null && this.#base.now() > Date.parse(check.endsAt) + GRACE_MS;
  }

  // --- a solve's standing, and its questions ---------------------------------------------------------------------------

  /** A published problem by its address. */
  async #problem(site: PracticeSite, slug: string): Promise<PracticeProblem> {
    const problem = await this.#practice.problemBySlug(practiceLearner(site.orgId, null), slug);
    if (problem === null) throw notFound("No such problem");
    return problem;
  }

  async #accepted(learner: Who, problem: PracticeProblem) {
    const q = problem.question;
    if (q.kind !== "code") return null;
    const languages = CODE_QUESTION_LANGUAGES.filter((l) => canAskAbout(q, l));
    return languages.length === 0 ? null : this.store.accepted(learner.orgId, learner.id, problem.id, { languages });
  }

  async standing(site: PracticeSite, learner: Learner, slug: string): Promise<ProofStanding> {
    return (await this.#standing(site, learner, await this.#problem(site, slug))).standing;
  }

  async #standing(site: PracticeSite, learner: Learner, problem: PracticeProblem) {
    const { orgId } = site;
    const [live, last, solves, accepted, inContest, statuses] = await Promise.all([
      this.store.live(orgId, learner.id),
      this.store.lastOn(orgId, learner.id, problem.id),
      this.store.solves(orgId, learner.id),
      this.#accepted(learner, problem),
      this.#base.practice.contestLocked(orgId, problem.id),
      this.#practice.statusOf(practiceLearner(orgId, learner.id), [problem.id]),
    ]);
    const now = this.#base.now();
    const isDue = (s: { readonly recheckAt: string | null }) => s.recheckAt !== null && Date.parse(s.recheckAt) <= now;
    const solve = solves.find((s) => s.problemId === problem.id && s.state === "verified");
    const status = solve !== undefined ? ("verified" as const) : statuses.get(problem.id) === "solved" ? ("solved" as const) : ("none" as const);
    const mine = live !== null && live.problemId === problem.id ? live.id : null;
    const say = (ask: ProofStanding["ask"], wait: ProofWait | null, retryAt: string | null = null) => ({ standing: { status, ask, wait, retryAt, check: mine }, accepted, solve });
    if (status === "none") return say(null, "not_solved");
    const ask = solve === undefined ? "verify" : isDue(solve) ? "recheck" : null;
    if (ask === null) return say(null, null);
    if (accepted === null) return say(null, "not_yet");
    if (mine !== null) return say(ask, null);
    if (live !== null && live.state === "open" && !this.#late(live)) return say(null, "other_open");
    if (inContest) return say(null, "in_contest");
    // Code nothing fair could be asked of waits a day too, unless there is other code by then.
    const from = last === null || ask === "recheck" || (last.state === "none" && last.submissionId !== accepted.id) ? 0 : retryFrom(last);
    if (from > now) return say(null, "later", new Date(from).toISOString());
    if (ask === "verify" && solves.filter(isDue).length >= PROOF_RECHECKS_FIRST) return say(null, "rechecks_first");
    return say(ask, null);
  }

  /** Ask for a problem's questions. They are made behind this: the page asks after them (`check`). */
  async start(site: PracticeSite, learner: Learner, slug: string): Promise<CheckView> {
    const problem = await this.#problem(site, slug);
    const { standing, accepted, solve } = await this.#standing(site, learner, problem);
    if (standing.check !== null) return this.check(learner, standing.check);
    if (standing.ask === null || accepted === null) throw new PracticeError("not_yet", REFUSED[standing.wait ?? "none"]);
    if (!this.#base.practice.judging) throw new RunnerUnavailable("No code runner is configured");
    if (!this.#starts.take(learner.id).ok) throw new PracticeError("too_many_runs", "That was a lot of questions at once: try again in a few minutes");
    // A re-check is about the very code that was Verified, when it is still there.
    const own = solve === undefined ? null : await this.store.accepted(learner.orgId, learner.id, problem.id, { languages: CODE_QUESTION_LANGUAGES, submissionId: solve.submissionId });
    const code = own ?? accepted;
    const check = await this.store.begin(site.orgId, learner.id, { problemId: problem.id, submissionId: code.id, language: code.language, source: code.answer, kind: standing.ask }, this.#at());
    this.#kick(site.orgId, learner.id, check, problem);
    return this.#view(learner, check, problem);
  }

  /** A set as it stands. One still waiting is asked for again when nobody is making it (another process was, or the judge had no room). */
  async check(learner: Who, id: string): Promise<CheckView> {
    const check = await this.#settled(learner, await this.store.check(learner.orgId, learner.id, id));
    const problem = await this.#named(learner.orgId, check.problemId);
    if (check.state === "waiting") this.#kick(learner.orgId, learner.id, check, problem);
    return this.#view(learner, check, problem);
  }

  /** The learner is ready: the questions are shown, and their time begins. Opened before: as it stands, the clock running. */
  async open(learner: Who, id: string): Promise<CheckView> {
    const check = await this.#settled(learner, await this.store.check(learner.orgId, learner.id, id));
    const problem = await this.#named(learner.orgId, check.problemId);
    if (check.state !== "ready") return this.#view(learner, check, problem);
    if (await this.#base.practice.contestLocked(learner.orgId, check.problemId)) throw new PracticeError("in_live_contest", REFUSED.in_contest);
    const at = this.#at();
    const opened = await this.store.open(learner.orgId, learner.id, id, at, new Date(at.getTime() + minutesOf(check) * 60_000));
    return opened === null ? this.check(learner, id) : this.#view(learner, opened, problem);
  }

  /** The answers, once and all together. A set that is over already is given back as it ended. */
  async answer(learner: Who, id: string, given: readonly CodeAnswerGiven[]): Promise<CheckView> {
    const check = await this.#settled(learner, await this.store.check(learner.orgId, learner.id, id));
    if (check.state === "waiting" || check.state === "ready") throw new PracticeError("not_yet", "Open the questions first");
    const problem = await this.#named(learner.orgId, check.problemId);
    return this.#view(learner, check.state === "open" ? await this.#finish(learner, check, problem, given) : check, problem);
  }

  /** `check` once its time is over and nobody answered: it ends as one not passed. */
  async #settled(learner: Who, check: ProofCheck | null): Promise<ProofCheck> {
    if (check === null) throw notFound();
    if (check.state !== "open" || !this.#late(check)) return check;
    return this.#finish(learner, check, await this.#named(learner.orgId, check.problemId), []);
  }

  async #finish(learner: Who, check: ProofCheck, problem: PracticeProblem, given: readonly CodeAnswerGiven[]): Promise<ProofCheck> {
    const made = madeOf(check);
    const right = made.filter((q, i) => given[i] !== undefined && answerRight(q, given[i])).length;
    const at = this.#at();
    const done = await this.store.finish(
      learner.orgId,
      learner.id,
      check.id,
      { passed: right >= needOf(check.kind, made.length), answers: given.slice(0, made.length), right, at },
      { topic: topicOf(problem), level: problem.difficulty, recheckAt: await this.#recheckAt(learner, check, at) },
    );
    return done?.check ?? (await this.store.check(learner.orgId, learner.id, check.id))!;
  }

  /** Some day of the days a re-check may come on, by chance; the first of them for a solve worth a sooner second look. */
  async #recheckAt(learner: Who, check: ProofCheck, at: Date): Promise<Date> {
    const signals = check.kind === "verify" ? await this.store.signals(learner.orgId, learner.id, check.submissionId) : null;
    return new Date(at.getTime() + recheckDays(Math.random(), signals !== null && (signals.same || (signals.minutes !== null && signals.minutes < 2))) * DAY_MS);
  }

  /** Make a set's questions, behind whoever asked: a judge without room leaves it waiting, for the next look or the sweep. */
  #kick(orgId: OrgId, learnerId: string, check: ProofCheck, problem: PracticeProblem): void {
    if (this.#making.has(check.id)) return;
    const work = this.#make(orgId, learnerId, check, problem)
      .catch((error: unknown) => {
        if (!(error instanceof RunnerUnavailable)) this.#base.warn(`Learn proof: a set of questions was not made (${error instanceof Error ? error.name : typeof error})`);
      })
      .finally(() => this.#making.delete(check.id));
    this.#making.set(check.id, work);
  }
  /** For tests and the sweep: every set being made now. */
  async settle(): Promise<void> {
    await Promise.all(this.#making.values());
  }

  async #make(orgId: OrgId, learnerId: string, check: ProofCheck, problem: PracticeProblem): Promise<void> {
    const q = problem.question;
    let made: readonly MadeCodeQuestion[] = [];
    try {
      if (q.kind === "code") {
        const asked = (await this.store.askedOn(orgId, learnerId, check.problemId)).flatMap(madeFrom);
        const [count, least] = check.kind === "verify" ? [PROOF_ASKS.questions, PROOF_ASKS.least] : [1, 1];
        made = await this.questions.make({ question: q, language: check.language, source: check.source, count, seed: check.id, asked, least });
      }
    } catch (error) {
      // The judge read this very program and refused it: asked again it would again.
      if (!(error instanceof RunnerUnavailable) || ![400, 413, 422].includes(error.status ?? 0)) throw error;
    }
    if (made.length < (check.kind === "verify" ? PROOF_ASKS.least : 1)) made = [];
    await this.store.made(orgId, check.id, made, this.#at());
    if (made.length === 0 && check.kind === "recheck") await this.store.putOff(orgId, learnerId, check.problemId, new Date(this.#base.now() + PROOF_RECHECK_DAYS.from * DAY_MS));
  }

  /** The problem of a set, published still or not. */
  async #named(orgId: OrgId, problemId: string): Promise<PracticeProblem> {
    const [problem] = await this.#practice.problemsByIds(practiceStaff(orgId), [problemId]);
    if (problem === undefined) throw notFound();
    return problem;
  }

  async #view(learner: Who, check: ProofCheck, problem: Pick<PracticeProblem, "slug" | "title">): Promise<CheckView> {
    const made = madeOf(check);
    const over = check.state === "passed" || check.state === "failed";
    const given = over ? (Given.safeParse(check.answers).data ?? []) : [];
    const shown = over || check.state === "open";
    return {
      id: check.id,
      kind: check.kind,
      state: check.state,
      problem: { slug: problem.slug, title: problem.title },
      count: made.length,
      minutes: minutesOf(check),
      questions: shown ? made.map(shownQuestion) : [],
      code: shown ? { language: check.language, source: check.source } : null,
      endsAt: check.state === "open" ? check.endsAt : null,
      now: this.#at().toISOString(),
      result: over
        ? {
            right: check.rightCount ?? 0,
            need: needOf(check.kind, made.length),
            late: given.length === 0,
            answers: made.map((q, i) => ({ right: given[i] !== undefined && answerRight(q, given[i]), given: given[i] ?? null, answer: q.answer })),
            change: await this.store.changeOf(learner.orgId, learner.id, check.id),
            retryAt: check.state === "failed" ? new Date(retryFrom(check)).toISOString() : null,
          }
        : null,
    };
  }

  // --- the score's page ------------------------------------------------------------------------------------------------

  /**
   * A learner's proof, for their own pages, their public profile and its card: null while the site has the feature off,
   * and before their score has moved once (show nothing then). The caller decides who may see it: a company only when
   * `companies` is true.
   */
  async proofOf(learner: Who): Promise<Proof | null> {
    if (!(await this.#on(learner.orgId))) return null;
    return (await this.#read(learner)).proof;
  }

  async #read(learner: Who) {
    const { orgId, id } = learner;
    const [history, solves, contests, companies] = await Promise.all([this.store.history(orgId, id), this.store.solves(orgId, id), this.store.contests(orgId, id), this.store.companies(orgId, id)]);
    const verified = solves.filter((s) => s.state === "verified");
    const counted = contests.filter((c) => !c.setAside && c.solved.easy + c.solved.medium + c.solved.hard > 0);
    const parts = proofScore({ solves: verified, contests: counted });
    const last = history.at(-1);
    const days = new Map(history.map((row) => [istDay(Date.parse(row.at)), row.after]));
    const of = (level: "easy" | "medium" | "hard") => verified.filter((s) => s.level === level).length;
    const proof: Proof | null =
      last === undefined
        ? null
        : {
            // The history's own word: the parts say how it is made.
            score: last.after,
            practice: parts.practice,
            proctored: parts.proctored,
            verified: { easy: of("easy"), medium: of("medium"), hard: of("hard"), total: verified.length },
            contests: counted.length,
            graph: [...days].slice(-GRAPH_MAX).map(([day, score]) => ({ day, score })),
            companies,
            updatedAt: last.at,
          };
    return { proof, history, verified, topics: parts.topics, companies };
  }

  async page(site: PracticeSite, learner: Learner): Promise<ProofPage> {
    const { orgId } = site;
    await this.store.settleContests(orgId, learner.id, this.#at());
    const [read, progress] = await Promise.all([this.#read(learner), this.#practice.progress(practiceLearner(orgId, learner.id))]);
    const done = new Set(read.verified.map((s) => s.problemId));
    const lately = progress.solved.map((s) => s.problemId).filter((id) => !done.has(id)).reverse().slice(0, NEXT_LOOK);
    // Only the problems named here: a site has thousands.
    const named = [...read.verified.filter((s) => s.recheckAt !== null).map((s) => s.problemId), ...lately];
    const byId = new Map((await this.#practice.problemBriefsByIds(practiceLearner(orgId, null), named)).map((b) => [b.id, b]));
    const now = this.#base.now();
    return {
      proof: read.proof,
      topics: read.topics,
      history: [...read.history].reverse().map((row) => ({
        seq: row.seq,
        at: row.at,
        change: row.change,
        before: row.before,
        after: row.after,
        cause: row.cause,
        about: { kind: row.ref.kind, slug: row.ref.slug, title: row.ref.title },
        caseId: row.cause === "case_confirmed" || row.cause === "case_overturned" ? row.sourceId : null,
        appealable: row.cause === "recheck_failed" && row.appeal === null,
        appeal: row.appeal === null ? null : { body: row.appeal.body, filedAt: row.appeal.filedAt, outcome: row.appeal.outcome, reason: row.appeal.reason },
      })),
      rechecks: read.verified
        .flatMap((s) => {
          const b = byId.get(s.problemId);
          return s.recheckAt === null || b === undefined ? [] : [{ slug: b.slug, title: b.title, dueAt: s.recheckAt, due: Date.parse(s.recheckAt) <= now }];
        })
        .sort((a, b) => (a.dueAt < b.dueAt ? -1 : 1)),
      next: lately
        .flatMap((id) => {
          const b = byId.get(id);
          return b === undefined || b.kind !== "code" || !b.languages.some((l) => (CODE_QUESTION_LANGUAGES as readonly string[]).includes(l)) ? [] : [{ slug: b.slug, title: b.title, level: b.difficulty }];
        })
        .slice(0, NEXT_MAX),
      companies: read.companies,
    };
  }

  async setCompanies(learner: Who, yes: boolean): Promise<void> {
    await this.store.setCompanies(learner.orgId, learner.id, yes, this.#at());
  }

  async appeal(learner: Who, seq: number, body: string): Promise<void> {
    const filed = await this.store.appeal(learner.orgId, learner.id, seq, body.trim(), this.#at());
    if (filed === null) throw notFound("There is nothing to appeal there");
    if (!filed) throw new PracticeError("limit_reached", "You have appealed this already: a person answers it here");
  }

  // --- staff -----------------------------------------------------------------------------------------------------------

  appeals(orgId: OrgId, open: boolean): Promise<readonly StaffProofAppeal[]> {
    return this.store.appeals(orgId, open);
  }

  /** What an appeal is about: the questions as they were asked, and what was answered. */
  async appealed(orgId: OrgId, appealId: string): Promise<{ readonly appeal: StaffProofAppeal; readonly check: CheckView | null }> {
    const all = [...(await this.store.appeals(orgId, true)), ...(await this.store.appeals(orgId, false))];
    const appeal = all.find((a) => a.id === appealId);
    if (appeal === undefined) throw notFound("No such appeal");
    const check = appeal.row.sourceId === null ? null : await this.store.check(orgId, appeal.learnerId, appeal.row.sourceId);
    return { appeal, check: check === null ? null : await this.#view({ orgId, id: appeal.learnerId }, check, appeal.row.ref) };
  }

  /** A person's answer, final; in the audit log, by name. */
  async answerAppeal(actor: Actor, id: string, upheld: boolean, reason: string): Promise<void> {
    if (actor.kind !== "user") throw new PracticeError("invalid", "An appeal is answered by a person");
    const at = this.#at();
    const done = await this.store.answerAppeal(actor.orgId, id, { upheld, reason: reason.trim(), by: actor.name, at, recheckAt: new Date(at.getTime() + PROOF_RECHECK_DAYS.to * DAY_MS) });
    if (done === null) throw notFound("No such appeal is waiting: it may have been answered already");
    await this.#base.service.recordAudit(actor, upheld ? "learn.proof_appeal_upheld" : "learn.proof_appeal_declined", id, { learnerId: done.learnerId, reason: reason.trim() });
  }

  // --- the hourly sweep ------------------------------------------------------------------------------------------------

  /** Sets left behind are made or ended, and contests whose results or cases came out move the score of those in them. */
  sweep = async (): Promise<void> => {
    for (const orgId of await this.store.orgsWithSites()) {
      if (!(await this.#on(orgId))) continue;
      const now = this.#base.now();
      for (const check of await this.store.leftBehind(orgId, new Date(now - GRACE_MS), new Date(now - LEFT_MS))) {
        if (check.state === "open") await this.#settled({ orgId, id: check.learnerId }, check);
        else {
          this.#kick(orgId, check.learnerId, check, await this.#named(orgId, check.problemId));
          await this.settle();
        }
      }
      for (const learnerId of await this.store.contestLearners(orgId, new Date(now - CONTESTS_LOOK_MS))) await this.store.settleContests(orgId, learnerId, this.#at());
    }
  };
}

const REFUSED: Readonly<Record<ProofWait | "none", string>> = {
  not_yet: "Questions on this kind of code are not here yet: the solve stays as it is",
  not_solved: "Solve the problem first",
  in_contest: "This problem is in a contest running now: ask again once it ends",
  later: "There are new questions on this problem a day after the last ones",
  other_open: "Finish the questions that are open first",
  rechecks_first: "Do the re-checks that are due first",
  none: "There is nothing to ask about here now",
};

const madeFrom = (questions: unknown): readonly MadeCodeQuestion[] => Made.safeParse(questions).data ?? [];
const madeOf = (check: ProofCheck): readonly MadeCodeQuestion[] => madeFrom(check.questions);
const needOf = (kind: ProofCheck["kind"], count: number): number => (kind === "verify" ? Math.min(PROOF_ASKS.right, count) : 1);
const minutesOf = (check: ProofCheck): number => Math.max(1, madeOf(check).length) * PROOF_ASKS.minutesEach;
const retryFrom = (check: ProofCheck): number => Date.parse(check.finishedAt ?? check.createdAt) + PROOF_RETRY_HOURS * 3_600_000;
/** A problem's one topic, as the lists say it. */
const topicOf = (problem: PracticeProblem): string => topicToRead({ slug: problem.slug, tags: problem.tags, ...(problem.question.kind === "code" ? { languages: problem.question.languages ?? [problem.question.language] } : {}) }) ?? "Other";
/** The day a re-check comes, from a number in [0, 1). */
export const recheckDays = (random: number, soon: boolean): number => (soon ? PROOF_RECHECK_DAYS.from : PROOF_RECHECK_DAYS.from + Math.floor(random * (PROOF_RECHECK_DAYS.to - PROOF_RECHECK_DAYS.from + 1)));
