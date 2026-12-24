import {
  contestSettingsProblems,
  nextBand,
  placeOf,
  RATING_BANDS,
  scoreRun,
  socialProof,
  type ContestKind,
  type ContestLearnSettings,
  type ContestWhen,
  type FieldRow,
  type OrgId,
  type RatingPoint,
  type TextLanguage,
} from "@parikshaa/core";
import {
  ContestStore,
  LearnContestsStore,
  PracticeStore,
  PrepStore,
  practiceLearner,
  practiceStaff,
  RunOpen,
  staffScope,
  type ContestRun,
  type Learner,
  type PracticeSite,
  type StaffContestAfter,
} from "@parikshaa/store";
import { ContestError } from "./contest-errors.js";
import { localizeProblem, NO_EMBEDS, servedMarkdown, type VisualAnswer } from "./content-view.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { PENALTY_MINUTES, scoreboard, type ProblemRun, type ScoreboardRow } from "./practice.js";
import { rateContest, START_RATING, titleOf } from "./prep-community.js";

/**
 * Contests, the rest (TP6). Lane F's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-contests-routes.ts, its rows in store learn-contests-store.ts (migration 0111).
 *
 * - **Rating** (feature `contestRating`): a proctored, rated contest whose results are published joins the rating the
 *   practice contests already keep (prep-community.ts): the same start, the same measure, one history. The first places
 *   get coins, once each. Worked out when it is first asked for and by the hourly sweep, in the order results came out.
 * - **After a contest:** staff release its problems and editorials; until then only its result is there.
 * - **Runs** (feature `contestVirtual`): a learner takes a past contest against its own clock, on its problems'
 *   practice pages; what they submitted in that time is scored as the contest was and set beside its board. No rating.
 * - **One list** (feature `contestOneList`): practice contests beside the proctored ones.
 *
 * Nothing here touches a contest under way, and no learner is shown another: a board's rows are only counted.
 */

const FIELD_KEEP_MS = 60_000;
const RATE_LOOK_MS = 60_000;
/** A run's own limits: a contest longer than this is not a sitting. */
const RUN_MAX_MINUTES = 12 * 60;
export const RATING_SPREAD_WIDTH = 100;

const notFound = () => new ContestError(404, "not_found", "No such contest");

export class LearnContests implements LaneService {
  readonly name = "contests";
  readonly base: LaneBase;
  readonly store: LearnContestsStore;
  readonly #contests: ContestStore;
  readonly #practice: PracticeStore;
  readonly #prep: PrepStore;
  readonly #fields = new Map<string, { readonly at: number; readonly rows: Promise<readonly FieldRow[]> }>();
  readonly #boards = new Map<string, { readonly at: number; readonly rows: Promise<readonly ScoreboardRow[]> }>();
  readonly #looked = new Map<string, number>();

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnContestsStore(base.sql);
    this.#contests = new ContestStore(base.sql);
    this.#practice = new PracticeStore(base.sql);
    this.#prep = new PrepStore(base.sql);
    // A learner's result names each problem's practice page once staff released it.
    if (base.contests?.contest !== undefined) base.contests.contest.released = (orgId, contestId) => this.store.releasedLetters(orgId, contestId);
    // A problem's page shows the clock of a run it is part of.
    base.practice.problemRun = this.#runWith;
  }

  /** Hourly: rate what is due on every site that has the rating on. */
  sweep = async (): Promise<void> => {
    for (const orgId of await this.store.orgsWithSites()) {
      try {
        await this.#rateDue(orgId, true);
      } catch (error) {
        this.base.warn(`Learn contests: a site's rating failed (${error instanceof Error ? error.name : typeof error})`);
      }
    }
  };

  // --- the rating ----------------------------------------------------------------------------------------------------

  /** Bring the rating up to date: practice contests that ended, then the proctored ones due. At most once a minute a site in this process, but for the sweep. */
  async #rateDue(orgId: OrgId, now = false): Promise<void> {
    const at = this.base.now();
    if (!(await this.base.settings(orgId)).features.contestRating) return;
    if (!now && at - (this.#looked.get(orgId) ?? -Infinity) < RATE_LOOK_MS) return;
    if (this.#looked.size > 1000) this.#looked.clear();
    this.#looked.set(orgId, at);
    await this.base.community.settleRatings(orgId);
    if (!(await this.store.settings(orgId)).autoRate) return;
    for (const contest of await this.store.due(orgId)) await this.#rate(orgId, contest.id);
  }

  /** Rate one contest: true when this call did it. The practice contests that ended go first, so the chain has one order. */
  async #rate(orgId: OrgId, contestId: string): Promise<boolean> {
    const service = this.base.contests?.contest;
    if (service === undefined) throw new ContestError(503, "unavailable", "Contests are not set up on this server");
    await this.base.community.settleRatings(orgId);
    const [settings, board, entrants, rows] = await Promise.all([
      this.store.settings(orgId),
      service.exportBoard(orgId, contestId),
      this.#contests.entrants(staffScope(orgId), contestId),
      this.#contests.boardRows(staffScope(orgId), contestId),
    ]);
    const who = new Map(entrants.map((e) => [e.attemptId, e.learnerId]));
    // Whoever only opened the contest is not rated: at least one judged submission, or marks (its MCQs).
    const tried = new Set(rows.filter((r) => r.verdict !== "pending").map((r) => r.attemptId));
    const took = board.rows.flatMap((r) => {
      const learnerId = who.get(r.attemptId);
      if (r.setAside !== null || r.rank === null || learnerId === undefined || !(tried.has(r.attemptId) || (r.score ?? 0) > 0)) return [];
      return [{ attemptId: r.attemptId, learnerId, rank: r.rank, won: r.solved > 0 || (r.score ?? 0) > 0, name: r.displayName }];
    });
    // An account deleted since takes no coins, no place and no part in the smallest field; those left close up.
    const here = await this.#practice.learnerNames(orgId, took.map((r) => r.learnerId));
    const left = took.filter((r) => here.has(r.learnerId));
    const field = left.map((r) => ({ ...r, rank: 1 + left.filter((x) => x.rank < r.rank).length }));
    const rated = field.length >= settings.minField ? field : [];
    // Coins before the rating, as for a practice contest: each is once a contest, so a stop in between never skips them.
    if (await this.#ratable(orgId, contestId)) {
      const last = new Map<string, number>();
      for (const r of rows) if (r.verdict === "accepted") last.set(r.attemptId, Math.max(last.get(r.attemptId) ?? 0, Date.parse(r.at)));
      const prizes = rated.filter((r) => r.won).sort((a, b) => a.rank - b.rank || (last.get(a.attemptId) ?? Infinity) - (last.get(b.attemptId) ?? Infinity) || a.name.localeCompare(b.name));
      for (const [i, amount] of settings.rankCoins.entries()) {
        const row = prizes[i];
        if (row === undefined) break;
        await this.#prep.award(orgId, row.learnerId, { rule: "contest_rank", amount, key: `contest_rank:${contestId}` }, new Date(this.base.now()));
      }
    }
    return this.store.rate(orgId, contestId, rated.map(({ learnerId, rank }) => ({ learnerId, rank })), START_RATING, (places) => (places.length < settings.minField ? [] : rateContest(places)), new Date(this.base.now()));
  }

  async #ratable(orgId: OrgId, contestId: string): Promise<boolean> {
    const contest = await this.store.one(orgId, "proctored", { id: contestId });
    return contest !== null && contest.ratedAt === null && !contest.ratingHeld;
  }

  /** The learner's own rating: their title, every contest that moved it, and how far the next title is. */
  async rating(site: PracticeSite, learner: Learner) {
    await this.#rateDue(site.orgId);
    const history = await this.store.history(site.orgId, learner.id);
    const rating = history.at(-1)?.after ?? null;
    return {
      rating,
      title: titleOf(rating),
      best: history.length === 0 ? null : Math.max(...history.map((h) => h.after)),
      contests: history.length,
      topThree: history.filter((h) => h.rank <= 3 && h.field >= 3).length,
      next: nextBand(rating),
      bands: RATING_BANDS.map((b) => ({ ...b })),
      history: history.slice(-100).map(({ contestId: _, ...h }): RatingPoint => h),
    };
  }

  // --- the one list ----------------------------------------------------------------------------------------------------

  async list(site: PracticeSite, learner: Learner | null) {
    const { orgId } = site;
    const config = await this.base.settings(orgId);
    const service = this.base.contests?.contest;
    const [settings, proctored, practice, afters, history, runs] = await Promise.all([
      this.store.settings(orgId),
      service === undefined ? { contests: [] } : service.learnerList({ site, learner }),
      this.store.practiceContests(orgId, learner?.id ?? null),
      this.store.afters(orgId),
      learner !== null && config.features.contestRating ? this.store.history(orgId, learner.id) : [],
      learner !== null && config.features.contestVirtual ? this.runsUnderWay(site, learner) : [],
    ]);
    const results = new Map(history.map((h) => [`${h.kind}:${h.slug}`, { rank: h.rank, field: h.field, change: h.after - h.before }]));
    const people = (n: number) => socialProof(n, config);
    const opens = (kind: ContestKind, slug: string, over: boolean) => {
      const after = afters.get(`${kind}:${slug}`);
      return { released: after?.releasedAt != null, practice: over && config.features.contestVirtual && (kind === "practice" || after?.releasedAt != null) };
    };
    const now = this.base.now();
    const contests = [
      ...proctored.contests.map((c) => {
        const when: ContestWhen = c.state === "scheduled" ? "upcoming" : c.state === "live" ? "live" : "past";
        return {
          kind: "proctored" as ContestKind,
          slug: c.slug,
          title: c.title,
          when,
          startsAt: c.startsAt,
          endsAt: c.endsAt,
          problems: c.problems,
          people: people(c.registered),
          preset: c.preset as string | null,
          rated: c.rated,
          invited: c.eligibilityKind !== "open",
          resultsOut: c.state === "published",
          mine: c.mine === null || c.mine.state === "withdrawn" ? null : c.mine.state,
          entered: c.mine?.entered ?? false,
          result: results.get(`proctored:${c.slug}`) ?? null,
          after: opens("proctored", c.slug, when === "past"),
        };
      }),
      ...practice.map((c) => {
        const when: ContestWhen = now < Date.parse(c.startsAt) ? "upcoming" : now < Date.parse(c.endsAt) ? "live" : "past";
        return {
          kind: "practice" as ContestKind,
          slug: c.slug,
          title: c.title,
          when,
          startsAt: c.startsAt,
          endsAt: c.endsAt,
          problems: c.problems,
          people: people(c.took),
          preset: null,
          rated: true,
          invited: false,
          resultsOut: when === "past",
          mine: c.mine ? ("took" as const) : null,
          entered: c.mine,
          result: results.get(`practice:${c.slug}`) ?? null,
          after: opens("practice", c.slug, when === "past"),
        };
      }),
    ];
    const order: Record<ContestWhen, number> = { live: 0, upcoming: 1, past: 2 };
    contests.sort((a, b) => order[a.when] - order[b.when] || (a.when === "past" ? b.startsAt.localeCompare(a.startsAt) : a.startsAt.localeCompare(b.startsAt)) || a.title.localeCompare(b.title));
    return { title: settings.title, lede: settings.lede, contests: contests.slice(0, 200), runs };
  }

  // --- once a contest is over ----------------------------------------------------------------------------------------------

  /** The contest behind an after-page, once it is over and the learner may see it. */
  async #over(site: PracticeSite, learner: Learner | null, kind: ContestKind, slug: string): Promise<{ readonly contest: StaffContestAfter; readonly mine: readonly { readonly solved: boolean }[] | null; readonly field: number }> {
    const contest = await this.store.one(site.orgId, kind, { slug });
    if (contest === null || contest.state === "draft" || contest.state === "cancelled") throw notFound();
    if (kind === "practice") {
      if (Date.parse(contest.endsAt) > this.base.now()) throw new ContestError(409, "not_over", "This contest is not over yet");
      const board = await this.#practiceBoard(site.orgId, slug);
      const mine = learner === null ? undefined : board.find((r) => r.learnerId === learner.id);
      return { contest, mine: mine === undefined ? null : mine.problems.map((p) => ({ solved: p.minutes !== null })), field: board.length };
    }
    const service = this.base.contests?.contest;
    if (service === undefined) throw notFound();
    // Asks as the contest's own board does: an invited learners' contest is found only by them.
    const board = await service.learnerBoard({ site, learner }, slug);
    if (contest.state === "scheduled" || contest.state === "live") throw new ContestError(409, "not_over", "This contest is not over yet");
    return { contest, mine: board.mine === null ? null : board.mine.cells.map((c) => ({ solved: c.solved })), field: board.total };
  }

  /** A practice contest's board once it is over, kept a minute: from its submissions alone, never its problems' tests. */
  #practiceBoard(orgId: OrgId, slug: string): Promise<readonly ScoreboardRow[]> {
    const key = `${orgId}:${slug}`;
    const kept = this.#boards.get(key);
    if (kept !== undefined && this.base.now() - kept.at < FIELD_KEEP_MS) return kept.rows;
    const rows = this.#practice.contestBySlug(practiceStaff(orgId), slug).then(async (contest) => (contest === null ? [] : scoreboard(contest, await this.#practice.contestSubmissions(orgId, contest.id))));
    if (this.#boards.size > 100) this.#boards.clear();
    this.#boards.set(key, { at: this.base.now(), rows });
    rows.catch(() => this.#boards.delete(key));
    return rows;
  }

  async #letters(orgId: OrgId, contest: StaffContestAfter) {
    return contest.kind === "proctored"
      ? this.store.letters(orgId, contest.id)
      : contest.problemIds.map((problemId, i) => ({ letter: String.fromCharCode(65 + i), points: 100, problemId, title: null }));
  }

  /** The contest's problems as they stand in practice. `slug` null: not open (not released, hidden, or not in the bank). */
  async #problems(orgId: OrgId, contest: StaffContestAfter) {
    const letters = await this.#letters(orgId, contest);
    const bank = await this.store.problems(orgId, letters.flatMap((l) => (l.problemId === null ? [] : [l.problemId])));
    const released = contest.releasedAt !== null;
    return letters.map((l) => {
      const p = l.problemId === null ? undefined : bank.get(l.problemId);
      const open = p !== undefined && p.published && (released || contest.kind === "practice");
      return { letter: l.letter, points: l.points, id: open ? p.id : null, title: open ? p.title : l.title, slug: open ? p.slug : null, difficulty: open ? p.difficulty : null, editorial: open && released && p.hasEditorial };
    });
  }

  /** Why no run can be started, in words for the page; null when one can. */
  #runsClosed(contest: StaffContestAfter, problems: readonly { readonly id: string | null }[]): "results" | "staff" | "problems" | null {
    if (contest.state !== "published") return "results";
    if (!contest.runsOpen) return "staff";
    return problems.length === 0 || problems.some((p) => p.id === null) ? "problems" : null;
  }

  readonly #minutes = (contest: Pick<StaffContestAfter, "startsAt" | "endsAt">): number =>
    Math.min(RUN_MAX_MINUTES, Math.max(1, Math.round((Date.parse(contest.endsAt) - Date.parse(contest.startsAt)) / 60_000)));

  async after(site: PracticeSite, learner: Learner | null, kind: ContestKind, slug: string) {
    const { contest, mine, field } = await this.#over(site, learner, kind, slug);
    const problems = await this.#problems(site.orgId, contest);
    const ids = problems.flatMap((p) => (p.id === null ? [] : [p.id]));
    const [status, runs, config] = await Promise.all([
      learner === null ? new Map<string, "solved" | "attempted">() : this.#practice.statusOf(practiceLearner(site.orgId, learner.id), ids),
      learner === null ? [] : this.#runsOf(site, learner, contest, problems),
      this.base.settings(site.orgId),
    ]);
    return {
      kind,
      slug: contest.slug,
      title: contest.title,
      startsAt: contest.startsAt,
      endsAt: contest.endsAt,
      minutes: this.#minutes(contest),
      released: contest.releasedAt !== null,
      people: socialProof(field, config),
      took: mine !== null,
      problems: problems.map(({ id, ...p }, i) => ({ ...p, status: (id === null ? undefined : status.get(id)) ?? null, inContest: mine?.[i]?.solved ?? false })),
      runs: { closed: this.#runsClosed(contest, problems), mine: runs },
    };
  }

  /** The id of a problem whose released editorial this reader may open now: once the contest is over, but not in the middle of the learner's own run of it. */
  async #editorialOf(site: PracticeSite, learner: Learner | null, kind: ContestKind, slug: string, letter: string): Promise<string> {
    const { contest } = await this.#over(site, learner, kind, slug);
    const problem = (await this.#problems(site.orgId, contest)).find((p) => p.letter === letter);
    if (problem === undefined || problem.id === null || !problem.editorial) throw new ContestError(404, "not_found", "No editorial is out for this problem yet");
    // Released once, a problem may be used again: while a contest with it runs, its editorial is shut here as everywhere.
    if (await this.base.practice.contestLocked(site.orgId, problem.id)) throw new ContestError(409, "contest_running", "This editorial opens again when a contest with the problem ends");
    if (learner !== null) {
      const open = await this.store.runs(site.orgId, learner.id, { kind, contestId: contest.id }, new Date(this.base.now()));
      if (open.some((r) => this.#underWay(r))) throw new ContestError(409, "run_open", "Editorials open again when your run ends");
    }
    return problem.id;
  }

  /**
   * A released problem's editorial, to everyone. With `embeds`, its Markdown keeps a marker for each dry run and
   * picture listed, as the problem's own page serves it; without, each comes as its alt text.
   */
  async editorial(site: PracticeSite, learner: Learner | null, kind: ContestKind, slug: string, letter: string, textLang: TextLanguage | undefined, embeds: boolean) {
    const id = await this.#editorialOf(site, learner, kind, slug, letter);
    const [row] = await this.#practice.problemsByIds(practiceStaff(site.orgId), [id], { withTranslations: true });
    if (row === undefined) throw new ContestError(404, "not_found", "No editorial is out for this problem yet");
    const { value, served, available } = localizeProblem(row, textLang ?? row.textLanguage ?? "en");
    // A practice contest may ask a question with one answer: read here, it pays no coins as a first try (0115).
    if (learner !== null && row.question.kind !== "code") await this.#prep.answersShown(practiceLearner(site.orgId, learner.id), [id], new Date(this.base.now()));
    const page = value.editorial.includes("[[") ? await this.base.practice.editorialEmbeds(site, row, value.editorial, learner, served) : NO_EMBEDS;
    return {
      letter,
      slug: row.slug,
      title: value.title,
      editorial: servedMarkdown(value.editorial, page, served, embeds),
      visuals: embeds ? page.visuals : [],
      media: embeds ? page.media.list : [],
      textLanguage: served,
      textLanguages: available,
    };
  }

  /** One of its dry runs: behind the same rules as the text that names it. */
  async editorialVisual(site: PracticeSite, learner: Learner | null, kind: ContestKind, slug: string, letter: string, key: string, ifNoneMatch?: string): Promise<VisualAnswer> {
    return this.base.practice.editorialVisual(site.orgId, await this.#editorialOf(site, learner, kind, slug, letter), key, ifNoneMatch);
  }

  // --- runs ------------------------------------------------------------------------------------------------------------------

  #underWay(run: ContestRun): boolean {
    return run.finishedAt === null && Date.parse(run.endsAt) > this.base.now();
  }

  /** The contest's own board as numbers, kept a minute: a run is set beside it. */
  #field(site: PracticeSite, contest: StaffContestAfter): Promise<readonly FieldRow[]> {
    const key = `${contest.kind}:${contest.id}`;
    const kept = this.#fields.get(key);
    if (kept !== undefined && this.base.now() - kept.at < FIELD_KEEP_MS) return kept.rows;
    const rows =
      contest.kind === "practice"
        ? this.#practiceBoard(site.orgId, contest.slug).then((board) => board.map((r) => ({ solved: r.solved, penalty: r.penalty, score: null })))
        : this.base.contests!.contest!.exportBoard(site.orgId, contest.id).then((b) => b.rows.filter((r) => r.setAside === null).map((r) => ({ solved: r.solved, penalty: r.penalty, score: r.score })));
    if (this.#fields.size > 100) this.#fields.clear();
    this.#fields.set(key, { at: this.base.now(), rows });
    rows.catch(() => this.#fields.delete(key));
    return rows;
  }

  async #runsOf(site: PracticeSite, learner: Learner, contest: StaffContestAfter, problems: readonly { readonly id: string | null; readonly letter: string; readonly points: number }[]) {
    const runs = await this.store.runs(site.orgId, learner.id, { kind: contest.kind, contestId: contest.id }, new Date(this.base.now()));
    if (runs.length === 0) return [];
    const counted = problems.flatMap((p) => (p.id === null ? [] : [{ id: p.id, points: p.points, letter: p.letter }]));
    const rules = contest.kind === "proctored" ? await this.#contests.get(staffScope(site.orgId), contest.id) : null;
    const [submissions, field] = await Promise.all([this.store.submissionsSince(site.orgId, learner.id, counted.map((p) => p.id), runs.at(-1)!.startedAt), this.#field(site, contest)]);
    const scoring = rules?.scoring ?? "icpc";
    return runs.map((run) => {
      const score = scoreRun({ problems: counted, submissions, startedAt: Date.parse(run.startedAt), endsAt: Date.parse(run.finishedAt ?? run.endsAt), penaltyMinutes: rules?.penaltyMinutes ?? PENALTY_MINUTES });
      const done = !this.#underWay(run);
      return {
        id: run.id,
        startedAt: run.startedAt,
        endsAt: run.endsAt,
        finishedAt: run.finishedAt ?? (done ? run.endsAt : null),
        scoring,
        solved: score.solved,
        of: counted.length,
        penalty: score.penalty,
        points: score.points,
        /** Once it is over: the place it would have had, and among how many. */
        place: done && score.solved > 0 ? { rank: placeOf(score, field, scoring), of: field.length + 1 } : null,
        problems: counted.map((p, i) => ({ letter: p.letter, ...score.cells[i]! })),
      };
    });
  }

  /** The learner's run under way (none, or one), with the contest it is of. */
  async runsUnderWay(site: PracticeSite, learner: Learner) {
    const runs = await this.store.runs(site.orgId, learner.id, null, new Date(this.base.now()));
    const out = [];
    for (const run of runs) {
      const contest = await this.store.one(site.orgId, run.kind, { id: run.contestId });
      if (contest !== null) out.push({ id: run.id, kind: run.kind, slug: contest.slug, title: contest.title, startedAt: run.startedAt, endsAt: run.endsAt });
    }
    return out;
  }

  /** The learner's run under way that `problemId` is part of, for that problem's page. */
  readonly #runWith = async (site: PracticeSite, learner: Learner, problemId: string): Promise<ProblemRun | null> => {
    const now = this.base.now();
    const [run] = await this.store.runs(site.orgId, learner.id, null, new Date(now));
    if (run === undefined) return null;
    const contest = await this.store.one(site.orgId, run.kind, { id: run.contestId });
    if (contest === null || !contest.problemIds.includes(problemId)) return null;
    const letter = (await this.#letters(site.orgId, contest)).find((l) => l.problemId === problemId)?.letter;
    return letter === undefined ? null : { id: run.id, kind: run.kind, slug: contest.slug, title: contest.title, letter, endsAt: run.endsAt, now: new Date(now).toISOString() };
  };

  async startRun(site: PracticeSite, learner: Learner, kind: ContestKind, slug: string) {
    const { contest } = await this.#over(site, learner, kind, slug);
    const problems = await this.#problems(site.orgId, contest);
    if (this.#runsClosed(contest, problems) !== null) throw new ContestError(409, "runs_closed", "This contest cannot be taken again yet");
    try {
      await this.store.startRun(site.orgId, learner.id, kind, contest.id, this.#minutes(contest), new Date(this.base.now()));
    } catch (error) {
      // With the one that is under way, so the page can go to it or end it.
      if (error instanceof RunOpen) throw new ContestError(409, "run_open", error.message, { run: (await this.runsUnderWay(site, learner))[0] });
      throw error;
    }
    return this.after(site, learner, kind, slug);
  }

  async finishRun(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    if ((await this.store.finishRun(site.orgId, learner.id, id, new Date(this.base.now()))) === null) throw new ContestError(404, "not_found", "No such run");
  }

  // --- staff -------------------------------------------------------------------------------------------------------------------

  async overview(orgId: OrgId) {
    const [settings, contests, spread, config] = await Promise.all([
      this.store.settings(orgId),
      this.store.over(orgId, new Date(this.base.now())),
      this.store.spread(orgId, RATING_SPREAD_WIDTH),
      this.base.settings(orgId),
    ]);
    const bank = await this.store.problems(orgId, [...new Set(contests.flatMap((c) => c.problemIds.filter((id) => id !== null)))]);
    return {
      settings,
      features: { rating: config.features.contestRating, runs: config.features.contestVirtual, oneList: config.features.contestOneList },
      spread,
      contests: contests.map(({ problemIds, ...c }) => {
        const known = problemIds.flatMap((id) => (id === null || !bank.has(id) ? [] : [bank.get(id)!]));
        return { ...c, problems: { total: problemIds.length, inBank: known.length, shown: known.filter((p) => p.published).length, withEditorial: known.filter((p) => p.hasEditorial).length, noEditorial: known.filter((p) => !p.hasEditorial).map((p) => p.title) } };
      }),
    };
  }

  async saveSettings(orgId: OrgId, settings: ContestLearnSettings, version: number, by: string) {
    const clean = { ...settings, title: settings.title.trim(), lede: settings.lede.trim() };
    const wrong = contestSettingsProblems(clean);
    if (wrong.length > 0) throw new ContestError(422, "invalid", wrong.join(". "));
    return this.store.saveSettings(orgId, clean, version, by, new Date(this.base.now()));
  }

  async #staffOne(orgId: OrgId, kind: ContestKind, id: string): Promise<StaffContestAfter> {
    const contest = await this.store.one(orgId, kind, { id });
    if (contest === null) throw notFound();
    const over = kind === "practice" ? Date.parse(contest.endsAt) <= this.base.now() : ["ended", "reviewing", "published"].includes(contest.state);
    if (!over) throw new ContestError(409, "not_over", "This contest is not over yet");
    return contest;
  }

  /** Give the contest's problems, with their editorials, to everyone in practice. Refused while another contest still to come has one of them. */
  async release(orgId: OrgId, kind: ContestKind, id: string, by: string): Promise<{ readonly shown: number; readonly problems: number }> {
    const contest = await this.#staffOne(orgId, kind, id);
    const ids = contest.problemIds.filter((p) => p !== null);
    if (ids.length === 0) throw new ContestError(409, "no_problems", "None of this contest's problems is in the practice bank");
    const now = new Date(this.base.now());
    const others = await this.store.inUse(orgId, ids, now);
    if (others.length > 0) throw new ContestError(409, "in_other_contest", `Another contest still to come has one of these problems: ${others.join(", ")}`, { contests: others });
    return { shown: await this.store.release(orgId, kind, contest.id, ids, by, now), problems: ids.length };
  }

  async setRuns(orgId: OrgId, kind: ContestKind, id: string, open: boolean): Promise<void> {
    const contest = await this.#staffOne(orgId, kind, id);
    await this.store.setRuns(orgId, kind, contest.id, open);
  }

  /** Rate a contest now, held or not: staff's word. */
  async rateNow(orgId: OrgId, id: string): Promise<{ readonly field: number }> {
    if (!(await this.base.settings(orgId)).features.contestRating) throw new ContestError(409, "off", "Contest rating is off: turn it on in Learn settings first");
    const contest = await this.#staffOne(orgId, "proctored", id);
    if (contest.state !== "published") throw new ContestError(409, "not_published", "Publish the contest's results first");
    if (!contest.rated) throw new ContestError(409, "unrated", "This contest was set up as unrated");
    if (contest.ratedAt !== null) throw new ContestError(409, "already_rated", "This contest is rated already");
    await this.store.holdRating(orgId, contest.id, false);
    await this.#rate(orgId, contest.id);
    return { field: (await this.store.one(orgId, "proctored", { id }))?.ratedField ?? 0 };
  }

  async undoRating(orgId: OrgId, id: string): Promise<{ readonly learners: number }> {
    const contest = await this.#staffOne(orgId, "proctored", id);
    if (contest.ratedAt === null) throw new ContestError(409, "not_rated", "This contest is not rated");
    const learners = await this.store.undoRating(orgId, contest.id);
    if (learners === null) throw new ContestError(409, "later_rated", "A later contest was rated since, and its ratings rest on this one's");
    return { learners };
  }

  async changes(orgId: OrgId, id: string) {
    const contest = await this.#staffOne(orgId, "proctored", id);
    return this.store.changes(orgId, contest.id, 500);
  }
}
