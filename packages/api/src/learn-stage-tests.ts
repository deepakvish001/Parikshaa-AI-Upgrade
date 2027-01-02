import {
  repairOf,
  stageTestNeed,
  type CodeAnswer,
  type StageTestAttemptView,
  type StageTestKind,
  type StageTestList,
  type StageTestOutcome,
  type StageTestProblem,
  type StageTestRepairChapter,
  type StageTestRow,
  type TextLanguage,
} from "@parikshaa/core";
import {
  LearnStageTestsStore,
  STAGE_TEST_PENDING,
  PracticeStore,
  practiceStaff,
  type Learner,
  type PracticeProblem,
  type PracticeSite,
  type StageTest,
  type StageTestAttempt,
  type StageTestSubmission,
  type Submission,
} from "@parikshaa/store";
import { titleIn, type VisualAnswer } from "./content-view.js";
import { CURRICULA } from "./content/curricula.js";
import { COURSE_TRACK, stageTitle } from "./course-problems.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import type { StreakEngine } from "./learn-streak.js";
import { assertMayContribute, istDay, PracticeError, type JudgedAnswer, type ProblemView, type ReadingOptions, type Verdict } from "./practice.js";

/**
 * Stage tests (P44, P45; docs/content/curriculum/DSA-CP.md §8): the timed tests at the end of a course's stages, on
 * problems reserved for them. Built once in learn-lanes.ts, its routes in learn-stage-tests-routes.ts, its rows in store
 * learn-stage-tests-store.ts (migration 0116). Off with the site's switch `stageTests` (the routes).
 *
 * Practice contests (0119; DSA-CP.md §10) are the same thing with `kind` "contest": listed apart, by the stage they are
 * for, and no part of what makes a stage the learner's. No place, no rating.
 *
 * - **The clock is the server's.** A submission counts by when it came in, not by when the judge was done with it.
 *   It is kept as it comes in, so one the judge had no room for is judged on the next try, or as the attempt is read.
 * - **A reserved problem is met only here:** while my attempt with it runs (no editorial, hints, tags or anything like
 *   it), and on that attempt's own pages once it is over, with its editorial. Never the test's other sets.
 * - **A retake** gives the next set, round and round; the same one where there is only one. No page waits for a pass: a test locks nothing.
 * - **What an attempt pays:** nothing but the day's streak, for code accepted in it. No coins, no solved problem.
 */
export class LearnStageTests implements LaneService {
  readonly name = "stage tests";
  readonly base: LaneBase;
  readonly store: LearnStageTestsStore;
  readonly #practice: PracticeStore;
  readonly #streak: Pick<StreakEngine, "keep" | "checkBadges">;
  /** The answers with the judge now, by their id: a second ask for one waits for the first. */
  readonly #judging = new Map<string, Promise<JudgedAnswer["verdict"]>>();

  constructor(base: LaneBase, streak: Pick<StreakEngine, "keep" | "checkBadges">) {
    this.base = base;
    this.store = new LearnStageTestsStore(base.sql);
    this.#practice = new PracticeStore(base.sql);
    this.#streak = streak;
  }

  #at(): Date {
    return new Date(this.base.now());
  }
  #now = (): string => this.#at().toISOString();

  // --- the list ----------------------------------------------------------------------------------------------------------

  /** Every test by stage and, apart, every practice contest, in the course's order, with the learner's standing in each and their attempt under way. */
  async list(site: PracticeSite, learner: Learner | null, want?: TextLanguage): Promise<StageTestList> {
    const [tests, attempts, course] = await Promise.all([
      this.store.tests(site.orgId),
      learner === null ? [] : this.store.attempts(site.orgId, learner.id, this.#at()),
      this.base.practice.course(site.orgId),
    ]);
    const lists: Record<StageTestKind, { stage: string | null; title: string | null; track: string; stageTests: StageTestRow[] }[]> = { test: [], contest: [] };
    for (const test of tests) {
      const row = this.#row(test, attempts.filter((a) => a.testId === test.id), want);
      const stages = lists[test.kind];
      const last = stages.at(-1);
      if (last !== undefined && last.stage === test.stage && last.track === test.track) last.stageTests.push(row);
      else stages.push({ stage: test.stage, title: test.stage === null || test.track !== COURSE_TRACK ? null : stageTitle(test.stage, course, want), track: test.track, stageTests: [row] });
    }
    const both = { stages: lists.test, contests: lists.contest };
    const running = attempts.find((a) => a.finishedAt === null);
    if (running === undefined) return { ...both, running: null };
    // One that was taken down while the learner is at it still has its name.
    const test = tests.find((t) => t.id === running.testId) ?? (await this.store.test(site.orgId, running.testId));
    return { ...both, running: { attemptId: running.id, testId: running.testId, kind: test?.kind ?? "test", title: test === null ? "" : this.#title(test, want).title, startedAt: running.startedAt, endsAt: running.endsAt, now: this.#now() } };
  }

  #row(test: StageTest, attempts: readonly StageTestAttempt[], want: TextLanguage | undefined): StageTestRow {
    // Newest first, as read.
    const over = attempts.filter((a) => a.finishedAt !== null).map(outcome);
    const best = [...over].sort((a, b) => Number(b.passed) - Number(a.passed) || b.solved / b.total - a.solved / a.total)[0] ?? null;
    const next = test.sets[attempts.length === 0 ? 0 : (attempts[0]!.setIndex + 1) % test.sets.length]!;
    return {
      id: test.id,
      kind: test.kind,
      ...this.#title(test, want),
      afterModule: moduleTitle(test, want),
      minutes: test.minutes,
      problems: next.length,
      passPercent: test.passPercent,
      need: stageTestNeed(next.length, test.passPercent),
      sets: test.sets.length,
      attempts: over.length,
      passed: over.some((a) => a.passed),
      best,
      last: over[0] ?? null,
    };
  }

  #title(test: StageTest, want: TextLanguage | undefined): { readonly title: string; readonly textLanguage: TextLanguage } {
    const has = want !== undefined && test.texts.titles[want] !== undefined;
    return { title: want === undefined ? test.title : titleIn(test.texts, test.title, want), textLanguage: has ? want : test.texts.textLanguage };
  }

  /** The problems of the learner's attempt under way, or null when none runs (or the site has the tests off): the tutor is closed meanwhile. */
  async runningPaper(site: PracticeSite, learner: Learner): Promise<ReadonlySet<string> | null> {
    if (!(await this.base.settings(site.orgId)).features.stageTests) return null;
    const attempt = await this.store.running(site.orgId, learner.id, this.#at());
    return attempt === null ? null : new Set(attempt.problemIds);
  }

  // --- an attempt --------------------------------------------------------------------------------------------------------

  /** Starts the test's next set, or answers the attempt under way (of any test): two starts at once make one. */
  async start(site: PracticeSite, learner: Learner, testId: string, want?: TextLanguage): Promise<{ readonly fresh: boolean; readonly attempt: StageTestAttemptView }> {
    const [test] = await this.store.tests(site.orgId, testId);
    if (test === undefined) throw new PracticeError("not_found", "There is no such test");
    await this.#mayContribute(site, learner);
    const { attempt, fresh } = await this.store.start(site.orgId, learner.id, test, this.#at());
    return { fresh, attempt: await this.#view(site, learner, attempt, want) };
  }

  /** The attempt as it stands. Reading it also sends the judge again what it turned away, without waiting for it: `checking` says so. */
  async attempt(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<StageTestAttemptView> {
    const attempt = await this.#own(site, learner, id);
    const view = await this.#view(site, learner, attempt, want);
    if (view.problems.some((p) => p.checking)) void this.#judgeAgain(site, learner, attempt).catch((error: unknown) => this.#warn("an answer kept for later was not judged", error));
    return view;
  }

  /** The answers that no submit is waiting on any more: the judge, or a server with it, went away. */
  async #judgeAgain(site: PracticeSite, learner: Learner, attempt: StageTestAttempt): Promise<void> {
    for (const row of await this.store.pending(site.orgId, learner.id, attempt.id)) {
      // Another server may be at it: not before it must have given up.
      if (this.#judging.has(row.id) || this.#at().getTime() - Date.parse(row.createdAt) < JUDGE_AGAIN_MS) continue;
      const [problem] = await this.#practice.problemsByIds(practiceStaff(site.orgId), [row.problemId]);
      if (problem === undefined) await this.store.drop(site.orgId, row.id);
      else await this.#judge(learner, attempt.id, problem, row, true);
    }
  }

  #warn(what: string, error: unknown): void {
    this.base.warn(`Learn stage tests: ${what} (${error instanceof Error ? error.name : typeof error})`);
  }

  /** Ends my attempt now. Ending it again, or after its time, changes nothing. */
  async finish(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<StageTestAttemptView> {
    const attempt = await this.store.finish(site.orgId, learner.id, id, this.#at());
    if (attempt === null) throw noAttempt();
    return this.#view(site, learner, attempt, want);
  }

  /** The learner's own attempt as it stands now; another's is not found, as one that never was. */
  async #own(site: PracticeSite, learner: Learner, id: string): Promise<StageTestAttempt> {
    const [attempt] = await this.store.attempts(site.orgId, learner.id, this.#at(), id);
    if (attempt === undefined) throw noAttempt();
    return attempt;
  }

  /** As a practice submission: a site that asks for a verified address asks for it here too. */
  async #mayContribute(site: PracticeSite, learner: Learner): Promise<void> {
    await assertMayContribute(this.#practice, site.orgId, learner);
  }

  async #view(site: PracticeSite, learner: Learner, attempt: StageTestAttempt, want: TextLanguage | undefined): Promise<StageTestAttemptView> {
    const [test, rows, submissions] = await Promise.all([
      this.store.test(site.orgId, attempt.testId),
      this.store.problems(site.orgId, attempt.problemIds),
      this.store.submissions(site.orgId, learner.id, attempt.id),
    ]);
    if (test === null) throw noAttempt();
    const started = Date.parse(attempt.startedAt);
    const problems = attempt.problemIds.flatMap((id): (StageTestProblem & { readonly id: string })[] => {
      const p = rows.get(id);
      if (p === undefined) return [];
      const mine = submissions.filter((s) => s.problemId === id);
      const judged = mine.filter((s) => s.status !== STAGE_TEST_PENDING);
      const first = mine.filter((s) => s.status === "passed").at(-1);
      return [
        {
          id,
          slug: p.slug,
          title: want === undefined ? p.title : titleIn(p.texts, p.title, want),
          difficulty: p.difficulty,
          kind: p.kind,
          status: first !== undefined ? "solved" : mine.length > 0 ? "attempted" : null,
          tries: mine.length,
          verdict: judged[0]?.status ?? null,
          solvedAfter: first === undefined ? null : Math.round((Date.parse(first.createdAt) - started) / 1000),
          checking: first === undefined && judged.length < mine.length,
        },
      ];
    });
    const over = attempt.finishedAt;
    const passed = attempt.passed === true;
    return {
      id: attempt.id,
      testId: test.id,
      kind: test.kind,
      ...this.#title(test, want),
      stage: test.stage,
      track: test.track,
      state: over === null ? "running" : "over",
      startedAt: attempt.startedAt,
      endsAt: attempt.endsAt,
      now: this.#now(),
      minutes: Math.round((Date.parse(attempt.endsAt) - started) / 60_000),
      passPercent: attempt.passPercent,
      need: stageTestNeed(attempt.total, attempt.passPercent),
      set: attempt.setIndex + 1,
      sets: test.sets.length,
      problems: problems.map(({ id: _, ...p }) => p),
      result:
        over === null
          ? null
          : {
              solved: attempt.score ?? 0,
              total: attempt.total,
              passed,
              finishedAt: over,
              endedBy: over === attempt.endsAt ? "clock" : "learner",
              usedSeconds: Math.round((Date.parse(over) - started) / 1000),
              repair: passed && test.kind === "test" ? [] : await this.#repair(site, learner, test, problems.filter((p) => p.status !== "solved").map((p) => p.id), want),
            },
    };
  }

  /** The chapters that the wrong problems' authored `related` practice problems stand in, with what the learner has left there. */
  async #repair(site: PracticeSite, learner: Learner, test: StageTest, wrong: readonly string[], want: TextLanguage | undefined): Promise<readonly StageTestRepairChapter[]> {
    if (wrong.length === 0) return [];
    const [related, reader] = await Promise.all([this.store.related(site.orgId, wrong), this.base.prep.trackReader(site, learner, { textLang: want })]);
    const track = reader.track(test.track);
    if (track === null) return [];
    const places = track.modules.flatMap((m) => {
      const out: { module: string; lesson: { slug: string; title: string } | null; problems: { slug: string; title: string; difficulty: "easy" | "medium" | "hard"; status: "attempted" | null; solved: boolean }[] }[] = [];
      for (const item of m.items) {
        // A chapter is a lesson with the problems after it.
        if (item.kind === "lesson") out.push({ module: m.title, lesson: { slug: item.slug, title: item.title }, problems: [] });
        else {
          if (out.length === 0) out.push({ module: m.title, lesson: null, problems: [] });
          out.at(-1)!.problems.push({ slug: item.slug, title: item.title, difficulty: item.difficulty ?? "medium", status: item.status === "attempted" ? "attempted" : null, solved: item.status === "done" });
        }
      }
      return out;
    });
    return repairOf(wrong.map((id) => related.get(id) ?? []), places).map(({ place, problems }) => ({ lesson: place.lesson, module: place.module, problems: problems.map(({ solved: _, ...p }) => p) }));
  }

  // --- a problem of an attempt ----------------------------------------------------------------------------------------------

  /**
   * A problem of the learner's own attempt, by its address; anything else is not found. One whose attempt is over stays
   * shut while another attempt of theirs with it runs: its editorial would answer the test.
   */
  async #problem(site: PracticeSite, learner: Learner, id: string, slug: string, read: { readonly withTranslations?: boolean; readonly withExtras?: boolean } = {}): Promise<{ readonly attempt: StageTestAttempt; readonly problem: PracticeProblem }> {
    const [attempt, problem] = await Promise.all([this.#own(site, learner, id), this.#practice.problemBySlug(practiceStaff(site.orgId), slug, read)]);
    if (problem === null || !attempt.problemIds.includes(problem.id)) throw new PracticeError("not_found", "No such problem in this test");
    if (attempt.finishedAt !== null && (await this.store.running(site.orgId, learner.id, this.#at()))?.problemIds.includes(problem.id) === true) {
      throw new PracticeError("test_running", "This problem is in your test or contest under way: this page opens again when that ends");
    }
    return { attempt, problem };
  }

  /** The problem's page: the workspace's own view, with no help while the test runs and the editorial once it is over. */
  async problem(site: PracticeSite, learner: Learner, id: string, slug: string, reading: ReadingOptions = {}): Promise<ProblemView> {
    const { attempt, problem } = await this.#problem(site, learner, id, slug, { withTranslations: reading.textLang !== undefined, withExtras: true });
    const mine = await this.store.submissions(site.orgId, learner.id, attempt.id, problem.id);
    return this.base.practice.testProblem(site, learner, problem, { over: await this.#opened(site, attempt, problem), mine: mine.filter((s) => s.status !== STAGE_TEST_PENDING).map((s) => asSubmission(learner, s)) }, reading);
  }

  /** One of its visuals: its statement's scene, and its editorial's dry runs once the attempt is over. */
  async visual(site: PracticeSite, learner: Learner, id: string, slug: string, key: string, ifNoneMatch?: string): Promise<VisualAnswer> {
    const { attempt, problem } = await this.#problem(site, learner, id, slug);
    return this.base.practice.visualOf(site.orgId, problem.id, key, await this.#opened(site, attempt, problem), ifNoneMatch);
  }

  /** Whether the editorial is open: once the attempt is over, unless a contest with the problem runs now, as on the problem's own page. */
  async #opened(site: PracticeSite, attempt: StageTestAttempt, problem: PracticeProblem): Promise<boolean> {
    return attempt.finishedAt !== null && !(await this.base.practice.contestLocked(site.orgId, problem.id));
  }

  /** My judged submissions of it in this attempt, newest first, with their code. */
  async submissions(site: PracticeSite, learner: Learner, id: string, slug: string): Promise<readonly StageTestSubmission[]> {
    const { attempt, problem } = await this.#problem(site, learner, id, slug);
    return (await this.store.submissions(site.orgId, learner.id, attempt.id, problem.id)).filter((s) => s.status !== STAGE_TEST_PENDING);
  }

  /** Refuses what came in at `at` from the attempt's end on, whether the learner ended it or its clock. */
  #refuseOver(attempt: StageTestAttempt, at: Date): void {
    if (at.getTime() >= Date.parse(attempt.finishedAt ?? attempt.endsAt)) throw new PracticeError("test_over", "This test is over: nothing more is judged in it");
  }

  /** Run on the examples or on the learner's own input, as practice's Run, while the attempt runs. Records nothing. */
  async run(site: PracticeSite, learner: Learner, id: string, slug: string, answer: CodeAnswer, input?: string) {
    const at = this.#at();
    const { attempt, problem } = await this.#problem(site, learner, id, slug);
    this.#refuseOver(attempt, at);
    // The judge's lane for what has a clock, as a running contest's.
    return this.base.practice.runOn(learner, problem, answer, input, "contest");
  }

  /**
   * Submit, judged as practice judges. It counts when it came in before the attempt ended, however long the judge took;
   * one that comes in after is refused before the judge sees it. Kept before it is judged: when the judge turns it away
   * the learner is told so, and the same answer sent again, also after the end, is judged as the one that came in time.
   */
  async submit(site: PracticeSite, learner: Learner, id: string, slug: string, answer: string, language: string | null): Promise<Verdict> {
    const receivedAt = this.#at();
    const { attempt, problem } = await this.#problem(site, learner, id, slug);
    const kept = (await this.store.pending(site.orgId, learner.id, attempt.id)).find((s) => s.problemId === problem.id && s.answer === answer && s.language === language);
    if (kept === undefined) this.#refuseOver(attempt, receivedAt);
    if (problem.question.kind === "code") await this.base.practice.refuseWhileAsked(learner);
    await this.#mayContribute(site, learner);
    const before = await this.store.submissions(site.orgId, learner.id, attempt.id);
    const row = kept ?? (await this.store.receive(site.orgId, learner.id, attempt.id, { problemId: problem.id, language, answer }, receivedAt));
    const verdict = await this.#judge(learner, attempt.id, problem, row, kept !== undefined);
    return { ...verdict, submissionId: row.id, firstSolve: verdict.status === "passed" && !before.some((s) => s.problemId === problem.id && s.status === "passed") };
  }

  /** Has a kept answer judged, once however often it is asked for, and writes its verdict. */
  #judge(learner: Learner, attemptId: string, problem: PracticeProblem, row: StageTestSubmission, again: boolean): Promise<JudgedAnswer["verdict"]> {
    const under = this.#judging.get(row.id);
    if (under !== undefined) return under;
    const work = this.#judgeRow(learner, attemptId, problem, row, again).finally(() => this.#judging.delete(row.id));
    this.#judging.set(row.id, work);
    return work;
  }

  async #judgeRow(learner: Learner, attemptId: string, problem: PracticeProblem, row: StageTestSubmission, again: boolean): Promise<JudgedAnswer["verdict"]> {
    const orgId = learner.orgId;
    let judged: JudgedAnswer;
    try {
      judged = await this.base.practice.judgeOn(learner, problem, row.answer, row.language, { again });
    } catch (error) {
      // Refused for what it is, it was never an answer; anything else is the judge's trouble, and it waits.
      if (error instanceof PracticeError) await this.store.drop(orgId, row.id);
      throw error;
    }
    await this.store.judged(orgId, attemptId, row.id, judged.given);
    if (judged.verdict.status === "passed") {
      // The day's streak, as any code accepted that day, and its badge. Their own failure leaves the submission as it stands: the hourly sweep keeps the day.
      const day = istDay(Date.parse(row.createdAt));
      await this.#streak
        .keep(orgId, learner.id, day)
        .then((kept) => (kept ? this.#streak.checkBadges(orgId, learner.id, ["streak"]) : undefined))
        .catch((error: unknown) => this.#warn("a day's streak was not kept", error));
    }
    return judged.verdict;
  }
}

/** How long after an answer came in another server may still be at it: the judge's longest wait (judge-queue.ts, 60 s) and the run. */
const JUDGE_AGAIN_MS = 90_000;

const noAttempt = () => new PracticeError("not_found", "There is no such attempt");

const outcome = (a: StageTestAttempt): StageTestOutcome => ({ attemptId: a.id, solved: a.score ?? 0, total: a.total, passed: a.passed === true, finishedAt: a.finishedAt! });

const asSubmission = (learner: Learner, s: StageTestSubmission): Submission => ({ ...s, learnerId: learner.id, contestId: null });

/** The module a test comes after, in the reading language where the course's curriculum has it (its own titles are in Hinglish). */
function moduleTitle(test: StageTest, want: TextLanguage | undefined): string {
  const module = CURRICULA[test.track]?.stages.flatMap((s) => s.modules).find((m) => [m.title, m.title_en, m.slug].includes(test.afterModule));
  if (module === undefined) return test.afterModule;
  return want === "hi-Latn" ? module.title : (module.title_en ?? test.afterModule);
}
