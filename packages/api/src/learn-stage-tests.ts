import {
  repairOf,
  stageTestNeed,
  type CodeAnswer,
  type StageTestAttemptView,
  type StageTestList,
  type StageTestOutcome,
  type StageTestProblem,
  type StageTestRepairChapter,
  type StageTestRow,
  type StageTestRunning,
  type TextLanguage,
} from "@parikshaa/core";
import {
  LearnStageTestsStore,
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
import { istDay, PracticeError, type ProblemView, type ReadingOptions, type Verdict } from "./practice.js";

/**
 * Stage tests (P44, P45; docs/content/curriculum/DSA-CP.md §8): the timed tests at the end of a course's stages, on
 * problems reserved for them. Built once in learn-lanes.ts, its routes in learn-stage-tests-routes.ts, its rows in store
 * learn-stage-tests-store.ts (migration 0116). Off with the site's switch `stageTests` (the routes).
 *
 * - **The clock is the server's.** A submission counts by when it came in, not by when the judge was done with it.
 * - **A reserved problem is met only here:** while my attempt with it runs (no editorial, hints, tags or anything like
 *   it), and on that attempt's own pages once it is over, with its editorial. Never the test's other sets.
 * - **A retake** gives the next set, round and round. No page waits for a pass: a test locks nothing.
 * - **What an attempt pays:** nothing but the day's streak, for code accepted in it. No coins, no solved problem.
 */
export class LearnStageTests implements LaneService {
  readonly name = "stage tests";
  readonly base: LaneBase;
  readonly store: LearnStageTestsStore;
  readonly #practice: PracticeStore;
  readonly #streak: Pick<StreakEngine, "keep">;

  constructor(base: LaneBase, streak: Pick<StreakEngine, "keep">) {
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

  /** Every test by stage, in the course's order, with the learner's standing in each and their attempt under way. */
  async list(site: PracticeSite, learner: Learner | null, want?: TextLanguage): Promise<StageTestList> {
    const [tests, attempts, course] = await Promise.all([
      this.store.tests(site.orgId),
      learner === null ? [] : this.store.attempts(site.orgId, learner.id, this.#at()),
      this.base.practice.course(site.orgId),
    ]);
    const stages: { stage: string | null; title: string | null; track: string; stageTests: StageTestRow[] }[] = [];
    for (const test of tests) {
      const row = this.#row(test, attempts.filter((a) => a.testId === test.id), want);
      const last = stages.at(-1);
      if (last !== undefined && last.stage === test.stage && last.track === test.track) last.stageTests.push(row);
      else stages.push({ stage: test.stage, title: test.stage === null || test.track !== COURSE_TRACK ? null : stageTitle(test.stage, course, want), track: test.track, stageTests: [row] });
    }
    const running = attempts.find((a) => a.finishedAt === null);
    return { stages, running: running === undefined ? null : this.#runningView(running, tests, want) };
  }

  #row(test: StageTest, attempts: readonly StageTestAttempt[], want: TextLanguage | undefined): StageTestRow {
    // Newest first, as read.
    const over = attempts.filter((a) => a.finishedAt !== null).map(outcome);
    const best = [...over].sort((a, b) => Number(b.passed) - Number(a.passed) || b.solved / b.total - a.solved / a.total)[0] ?? null;
    const next = test.sets[attempts.length === 0 ? 0 : (attempts[0]!.setIndex + 1) % test.sets.length]!;
    return {
      id: test.id,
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

  #runningView(attempt: StageTestAttempt, tests: readonly StageTest[], want: TextLanguage | undefined): StageTestRunning {
    const test = tests.find((t) => t.id === attempt.testId);
    return { attemptId: attempt.id, testId: attempt.testId, title: test === undefined ? "" : this.#title(test, want).title, startedAt: attempt.startedAt, endsAt: attempt.endsAt, now: this.#now() };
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

  async attempt(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<StageTestAttemptView> {
    return this.#view(site, learner, await this.#own(site, learner, id), want);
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
    if (!learner.emailVerified && (await this.#practice.signInSettings(site.orgId)).requireVerified) {
      throw new PracticeError("email_not_verified", "Verify your email address first: open the link we sent you.");
    }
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
          verdict: mine[0]?.status ?? null,
          solvedAfter: first === undefined ? null : Math.round((Date.parse(first.createdAt) - started) / 1000),
        },
      ];
    });
    const over = attempt.finishedAt;
    const passed = attempt.passed === true;
    return {
      id: attempt.id,
      testId: test.id,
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
              repair: passed ? [] : await this.#repair(site, learner, test, problems.filter((p) => p.status !== "solved").map((p) => p.id), want),
            },
    };
  }

  /** The chapters that the wrong problems' authored `related` practice problems stand in, with what the learner has left there. */
  async #repair(site: PracticeSite, learner: Learner, test: StageTest, wrong: readonly string[], want: TextLanguage | undefined): Promise<readonly StageTestRepairChapter[]> {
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
      throw new PracticeError("test_running", "This problem is in your test now: this page opens again when the test ends");
    }
    return { attempt, problem };
  }

  /** The problem's page: the workspace's own view, with no help while the test runs and the editorial once it is over. */
  async problem(site: PracticeSite, learner: Learner, id: string, slug: string, reading: ReadingOptions = {}): Promise<ProblemView> {
    const { attempt, problem } = await this.#problem(site, learner, id, slug, { withTranslations: reading.textLang !== undefined, withExtras: true });
    const mine = await this.store.submissions(site.orgId, learner.id, attempt.id, problem.id);
    return this.base.practice.testProblem(site, learner, problem, { over: attempt.finishedAt !== null, mine: mine.map((s) => asSubmission(learner, s)) }, reading);
  }

  /** One of its editorial's dry runs: once the attempt is over. */
  async visual(site: PracticeSite, learner: Learner, id: string, slug: string, key: string, ifNoneMatch?: string): Promise<VisualAnswer> {
    const { attempt, problem } = await this.#problem(site, learner, id, slug);
    if (attempt.finishedAt === null) return { kind: "locked" };
    return this.base.practice.editorialVisual(site.orgId, problem.id, key, ifNoneMatch);
  }

  /** My submissions of it in this attempt, newest first, with their code. */
  async submissions(site: PracticeSite, learner: Learner, id: string, slug: string): Promise<readonly StageTestSubmission[]> {
    const { attempt, problem } = await this.#problem(site, learner, id, slug);
    return this.store.submissions(site.orgId, learner.id, attempt.id, problem.id);
  }

  /** The same for an answer that came in at `at`: refused from the attempt's end on, whether the learner ended it or its clock. */
  async #open(site: PracticeSite, learner: Learner, id: string, slug: string, at: Date): Promise<{ readonly attempt: StageTestAttempt; readonly problem: PracticeProblem }> {
    const found = await this.#problem(site, learner, id, slug);
    if (at.getTime() >= Date.parse(found.attempt.finishedAt ?? found.attempt.endsAt)) throw new PracticeError("test_over", "This test is over: nothing more is judged in it");
    return found;
  }

  /** Run on the examples or on the learner's own input, as practice's Run, while the attempt runs. Records nothing. */
  async run(site: PracticeSite, learner: Learner, id: string, slug: string, answer: CodeAnswer, input?: string) {
    const { problem } = await this.#open(site, learner, id, slug, this.#at());
    return this.base.practice.runOn(learner, problem, answer, input, "practice");
  }

  /**
   * Submit, judged as practice judges. It counts when it came in before the attempt ended, however long the judge took;
   * one that comes in after is refused before the judge sees it.
   */
  async submit(site: PracticeSite, learner: Learner, id: string, slug: string, answer: string, language: string | null): Promise<Verdict> {
    const receivedAt = this.#at();
    const { attempt, problem } = await this.#open(site, learner, id, slug, receivedAt);
    await this.#mayContribute(site, learner);
    const before = await this.store.submissions(site.orgId, learner.id, attempt.id);
    const { verdict, given } = await this.base.practice.judgeOn(learner, problem, answer, language);
    const saved = await this.store.addSubmission(site.orgId, learner.id, attempt.id, { problemId: problem.id, ...given }, receivedAt);
    const passed = verdict.status === "passed";
    if (passed) {
      // The day's streak, as any code accepted that day. Its own failure leaves the submission as it stands: the hourly sweep keeps the day.
      await this.#streak.keep(site.orgId, learner.id, istDay(receivedAt.getTime())).catch((error: unknown) => this.base.warn(`Learn stage tests: a day's streak was not kept (${error instanceof Error ? error.name : typeof error})`));
    }
    return { ...verdict, submissionId: saved.id, firstSolve: passed && !before.some((s) => s.problemId === problem.id && s.status === "passed") };
  }
}

const noAttempt = () => new PracticeError("not_found", "There is no such attempt");

const outcome = (a: StageTestAttempt): StageTestOutcome => ({ attemptId: a.id, solved: a.score ?? 0, total: a.total, passed: a.passed === true, finishedAt: a.finishedAt! });

const asSubmission = (learner: Learner, s: StageTestSubmission): Submission => ({ ...s, learnerId: learner.id, contestId: null });

/** The module a test comes after, in the reading language where the course's curriculum has it (its own titles are in Hinglish). */
function moduleTitle(test: StageTest, want: TextLanguage | undefined): string {
  const module = CURRICULA[test.track]?.stages.flatMap((s) => s.modules).find((m) => [m.title, m.title_en, m.slug].includes(test.afterModule));
  if (module === undefined) return test.afterModule;
  return want === "hi-Latn" ? module.title : (module.title_en ?? test.afterModule);
}
