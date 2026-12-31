import {
  BOARD_PROJECT_NOTICE,
  encodeProject,
  leaderboardShows,
  projectLanguagesOf,
  projectScore,
  projectSetup,
  projectTests,
  projectText,
  projectVersions,
  PROJECT_BOARD_PLACES,
  PROJECT_CLOCK,
  PROJECT_VOTES_SHOWN,
  serverRunOf,
  startFiles,
  submittedFiles,
  type OrgId,
  type ProjectBoard,
  type ProjectCard,
  type ProjectCheckResult,
  type ProjectLanguage,
  type ProjectList,
  type ProjectPage,
  type ProjectReference,
  type ProjectRunBrief,
  type ProjectRunning,
  type ProjectRunState,
  type ProjectRunView,
  type ProjectSubmissionView,
  type ProjectVotes,
  type TextLanguage,
  type WebFiles,
} from "@parikshaa/core";
import type { RunResult } from "@parikshaa/runner";
import { LearnProjectsStore, LearnSocialStore, PracticeStore, type Learner, type PracticeSite, type ProjectPlace, type ProjectRow, type ProjectRun, type ProjectRunRefusal, type ProjectSubmission } from "@parikshaa/store";
import { localizeItem } from "./content-text.js";
import type { Project2Item } from "./content/types.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import type { StreakEngine } from "./learn-streak.js";
import { istDay, ownAsk, PracticeError } from "./practice.js";

/**
 * Projects (docs/learn/PROJECTS-PLAN.md): a small real system a learner builds or mends in a timed run, held to checks
 * for points out of 100. Built once in learn-lanes.ts, its routes in learn-projects-routes.ts, its rows in store
 * learn-projects-store.ts (migration 0155). Off unless staff turn on the site's switch `projects` (the routes).
 *
 * - **The clock is the server's.** What came in before it stopped counts, however late the judge gets to it. When it runs
 *   out, what the learner had is sent for them; they may go on without it, and that is marked as late.
 * - **A submission is kept before it is judged**, so one the judge has no room for is judged later: as the run is read
 *   again, or by the hourly sweep. The page asks for the run until its points are there.
 * - **What a learner is told of a hidden check** is whether it passed, and its title once they have submitted. Never its
 *   steps, nor what the judge saw. Our answer, and the questions that give it away, open once the run's clock has stopped
 *   with something submitted, or at 100 points.
 * - **All 100 points, the first time,** within the clock and before our answer, pay what a hard problem does (half, once
 *   Sahayak has answered in the run) and keep the day's streak. The same submissions, without Sahayak's, make a project's board, of those who joined the site's leaderboard and agreed that
 *   it names projects.
 */
const ID = "prj-";
/** A profile names a project from these points on: "Partly" on the project's own page. */
const PROFILE_POINTS = 60;
const slugOf = (id: string): string => id.slice(ID.length);

/** How long after a server took a submission to the judge it may still be at it: the judge's longest wait (60 s) and the run. */
const JUDGE_AGAIN_MS = 90_000;
/** One the judge had no room for may be tried again after this. */
const TURNED_AWAY_MS = 5_000;
/** A project's board is worked out again after this long. */
const BOARD_KEEP_MS = 60_000;
/** Full points nobody was paid for are looked for this far back, once an hour. */
const UNPAID_MS = 3 * 86_400_000;
/** Of what the judge says of one check, what is kept with a submission. */
const SAID_BYTES = 40_000;

export interface ProjectFilesGiven {
  readonly files: WebFiles;
  /** The run's `saves` as the page last read it. */
  readonly saves: number;
}
export interface ProjectStaffRow {
  readonly slug: string;
  readonly title: string;
  readonly kind: string;
  readonly difficulty: string;
  readonly minutes: number;
  readonly languages: readonly string[];
  readonly version: number;
  readonly published: boolean;
  readonly learners: number;
  readonly runs: number;
  readonly solved: number;
}

const most = (points: readonly (number | null)[]): number | null => points.reduce((a, b) => (b === null ? a : a === null ? b : Math.max(a, b)), null);
const best = (sent: readonly ProjectSubmission[]) => most(sent.filter((s) => !s.late).map((s) => s.points));
const lateBest = (sent: readonly ProjectSubmission[]) => most(sent.filter((s) => s.late).map((s) => s.points));
const stateOf = (run: ProjectRun): ProjectRunState => (run.closedAt !== null ? "over" : run.finishedAt === null ? "running" : "late");

export class LearnProjects implements LaneService {
  readonly name = "projects";
  readonly base: LaneBase;
  readonly store: LearnProjectsStore;
  readonly #practice: PracticeStore;
  readonly #social: LearnSocialStore;
  /** Versions read, which never change: the newest asked for are kept. */
  readonly #items = new Map<string, Promise<Project2Item | null>>();

  readonly #streak: Pick<StreakEngine, "keep" | "checkBadges">;
  /** How many the site wants on a board before it names anyone. */
  readonly #minMembers: (orgId: OrgId) => Promise<number>;
  readonly #boards = new Map<string, { readonly at: number; readonly board: Promise<{ readonly people: number; readonly places: readonly ProjectPlace[] }> }>();

  constructor(base: LaneBase, streak: Pick<StreakEngine, "keep" | "checkBadges">, minMembers: (orgId: OrgId) => Promise<number>) {
    this.base = base;
    this.#streak = streak;
    this.#minMembers = minMembers;
    this.store = new LearnProjectsStore(base.sql);
    this.#practice = new PracticeStore(base.sql);
    this.#social = new LearnSocialStore(base.sql);
  }

  #at = (): Date => new Date(this.base.now());
  #now = (): string => this.#at().toISOString();

  #item(site: Pick<PracticeSite, "orgId">, id: string, version: number): Promise<Project2Item | null> {
    const key = `${site.orgId}/${id}/${version}`;
    const kept = this.#items.get(key);
    if (kept !== undefined) return kept;
    const read = this.store.item(site.orgId, id, version) as Promise<Project2Item | null>;
    this.#items.set(key, read);
    read.then((item) => item === null && this.#items.delete(key), () => this.#items.delete(key));
    if (this.#items.size > 60) this.#items.delete(this.#items.keys().next().value!);
    return read;
  }

  // --- the list and a project's page ---------------------------------------------------------------------------------------

  async list(site: PracticeSite, learner: Learner | null, want?: TextLanguage): Promise<ProjectList> {
    const projects = await this.store.projects(site.orgId);
    if (learner === null) return { projects: projects.map((p) => this.#card(p, [], want)), running: null };
    const runs = await this.store.runs(site.orgId, learner.id, this.#at());
    const sent = await this.store.submissions(site.orgId, learner.id);
    const of = (id: string) => new Set(runs.filter((r) => r.projectId === id).map((r) => r.id));
    return {
      projects: projects.map((p) => {
        const mine = of(p.id);
        return this.#card(p, sent.filter((s) => mine.has(s.runId)), want);
      }),
      running: await this.#running(site, runs, sent, want),
    };
  }

  #card(p: ProjectRow, sent: readonly ProjectSubmission[], want: TextLanguage | undefined): ProjectCard {
    const own = want === undefined ? undefined : p.texts[want];
    return {
      slug: slugOf(p.id),
      title: own?.title ?? p.title,
      summary: own?.summary ?? p.summary,
      textLanguage: own === undefined ? p.textLanguage : want!,
      kind: p.kind,
      difficulty: p.difficulty,
      minutes: p.minutes,
      topics: p.topics,
      languages: p.languages as readonly ProjectLanguage[],
      best: most(sent.map((s) => s.points)),
    };
  }

  /** The learner's run that is not over: the newest alone can be. Its project may be off the list by now. */
  async #running(site: PracticeSite, runs: readonly ProjectRun[], sent: readonly ProjectSubmission[], want: TextLanguage | undefined): Promise<ProjectRunning | null> {
    const run = runs.find((r) => r.closedAt === null);
    if (run === undefined) return null;
    const item = await this.#item(site, run.projectId, run.version);
    if (item === null) return null;
    const title = (want === undefined ? null : localizeItem("project", item, want))?.title ?? item.title;
    return { runId: run.id, slug: slugOf(run.projectId), title, state: run.finishedAt === null ? "running" : "late", endsAt: run.endsAt, now: this.#now(), best: most(sent.filter((s) => s.runId === run.id).map((s) => s.points)) };
  }

  async page(site: PracticeSite, learner: Learner | null, slug: string, want?: TextLanguage): Promise<ProjectPage> {
    const row = (await this.store.projects(site.orgId)).find((p) => p.id === ID + slug);
    const item = row === undefined ? null : await this.#item(site, row.id, row.version);
    if (row === undefined || item === null) throw noProject();
    const all = learner === null ? [] : await this.store.runs(site.orgId, learner.id, this.#at());
    const sent = learner === null ? [] : await this.store.submissions(site.orgId, learner.id);
    const runs = all.filter((r) => r.projectId === row.id);
    const shown = (want === undefined ? null : localizeItem("project", item, want)) ?? item;
    // No language is chosen yet: what the languages name is said as the first of them says it.
    const { words } = item.languages[projectLanguagesOf(item)[0]!]!;
    const checks = item.groups.flatMap((g) => g.checks);
    return {
      ...this.#card(row, sent.filter((s) => runs.some((r) => r.id === s.runId)), want),
      ai: item.ai,
      brief: projectText(shown.brief, words),
      groups: groupsOf(item),
      shownChecks: checks.filter((c) => !c.hidden).length,
      hiddenChecks: checks.filter((c) => c.hidden).length,
      runs: runs.map((run): ProjectRunBrief => {
        const mine = sent.filter((s) => s.runId === run.id);
        return { id: run.id, language: run.language as ProjectLanguage, state: stateOf(run), startedAt: run.startedAt, best: best(mine), lateBest: lateBest(mine), submissions: mine.length };
      }),
      running: await this.#running(site, all, sent, want),
      votes: await this.#votes(site.orgId, row.id, learner?.id ?? null),
      board: await this.#boardOn(site.orgId),
      startsLeft: learner === null ? null : Math.max(0, PROJECT_CLOCK.startsADay - (await this.store.started(site.orgId, learner.id, this.#today()))),
    };
  }

  /** When the day began, Indian time. */
  #today = (): Date => new Date(`${istDay(this.base.now())}T00:00:00+05:30`);

  // --- a run -----------------------------------------------------------------------------------------------------------------

  /** Starts a run in a language, or answers the one whose clock runs (of any project). */
  async start(site: PracticeSite, learner: Learner, slug: string, language: string, want?: TextLanguage): Promise<{ readonly fresh: boolean; readonly run: ProjectRunView }> {
    const row = (await this.store.projects(site.orgId)).find((p) => p.id === ID + slug);
    const item = row === undefined ? null : await this.#item(site, row.id, row.version);
    if (row === undefined || item === null) throw noProject();
    const side = item.languages[language as ProjectLanguage];
    if (side === undefined) throw new PracticeError("language_not_offered", `This project is done in ${projectLanguagesOf(item).join(" or ")}`);
    if (!learner.emailVerified && (await this.#practice.signInSettings(site.orgId)).requireVerified) {
      throw new PracticeError("email_not_verified", "Verify your email address first: open the link we sent you.");
    }
    const files = ownFiles(item, language as ProjectLanguage, startFiles(projectSetup(item, side)));
    const got = await this.store.start(site.orgId, learner.id, { projectId: row.id, version: row.version, language, minutes: item.minutes, files }, this.#at(), { from: this.#today(), most: PROJECT_CLOCK.startsADay });
    if ("refused" in got) throw new PracticeError("limit_reached", `You have started ${PROJECT_CLOCK.startsADay} runs today: the next one opens tomorrow`);
    return { fresh: got.fresh, run: await this.#view(site, learner, got.run, want) };
  }

  /** The learner's own run with its project's version; another's is not found, as one that never was. */
  async own(site: PracticeSite, learner: Learner, id: string): Promise<{ readonly run: ProjectRun; readonly item: Project2Item }> {
    const [run] = await this.store.runs(site.orgId, learner.id, this.#at(), { id });
    const item = run === undefined ? null : await this.#item(site, run.projectId, run.version);
    if (run === undefined || item === null) throw noRun();
    return { run, item };
  }

  /** The run as it stands. Reading it also sends the judge what it had no room for, without waiting for it. */
  async run(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<ProjectRunView> {
    const { run } = await this.own(site, learner, id);
    await this.#judgeWaiting(site, id);
    return this.#view(site, learner, run, want);
  }

  /** The learner's files as they are kept and judged: the project's own read-only ones are never among them. */
  #given(item: Project2Item, language: ProjectLanguage, files: WebFiles): WebFiles {
    const whole = submittedFiles(projectSetup(item, item.languages[language]!), files);
    if ("problem" in whole) throw new PracticeError("invalid", whole.problem);
    return ownFiles(item, language, whole.files);
  }
  #source(item: Project2Item, language: ProjectLanguage, files: WebFiles): string {
    const setup = projectSetup(item, item.languages[language]!);
    const whole = submittedFiles(setup, files);
    if ("problem" in whole) throw new PracticeError("invalid", whole.problem);
    return encodeProject(whole.files, serverRunOf(setup));
  }

  async save(site: PracticeSite, learner: Learner, id: string, given: ProjectFilesGiven): Promise<{ readonly saves: number }> {
    const { run, item } = await this.own(site, learner, id);
    const files = this.#given(item, run.language as ProjectLanguage, given.files);
    return { saves: held(await this.store.saveFiles(site.orgId, learner.id, id, { files, saves: given.saves }, this.#at())).saves };
  }

  /** Run on the checks that are shown, or on the learner's own requests. It gives no points, and saves nothing. `own`: the learner pressed it, not Sahayak for them. */
  async tryOut(site: PracticeSite, learner: Learner, id: string, files: WebFiles, input?: string, own = true) {
    const { run, item } = await this.own(site, learner, id);
    if (run.closedAt !== null) throw over();
    const language = run.language as ProjectLanguage;
    const source = this.#source(item, language, files);
    const tests = input === undefined ? projectTests(item.groups).filter((t) => !t.hidden) : [{ id: "custom", input: ownAsk(input, item.runs) }];
    const result = await this.base.practice.judgeProject(learner, source, tests, "run");
    if (input === undefined && own) await this.store.step(site.orgId, learner.id, id, this.#at(), "run");
    if (!result.compiled) return { compiled: false as const, compileOutput: result.compileOutput };
    return {
      compiled: true as const,
      results: result.tests.map((r, i) => ({ input: tests[i]!.input, expectedOutput: null, status: r.status, stdout: r.stdout, result: null, stderr: r.stderr, timeMs: r.timeMs, memoryKb: r.memoryKb, checkerMessage: null })),
    };
  }

  async extend(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<ProjectRunView> {
    return this.#view(site, learner, held(await this.store.extend(site.orgId, learner.id, id, PROJECT_CLOCK.extraMinutes, PROJECT_CLOCK.extras, this.#at())), want);
  }

  /** Keeps the files for points and has them judged; the answer does not wait for that. */
  async submit(site: PracticeSite, learner: Learner, id: string, given: ProjectFilesGiven, want?: TextLanguage): Promise<ProjectRunView> {
    const at = this.#at();
    const { run, item } = await this.own(site, learner, id);
    const files = this.#given(item, run.language as ProjectLanguage, given.files);
    this.base.practice.countSubmit(learner);
    held(await this.store.submit(site.orgId, learner.id, id, { files, saves: given.saves }, at));
    return this.run(site, learner, id, want);
  }

  /** The learner ends the run; what they changed since the last submission is sent. */
  async end(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<ProjectRunView> {
    held(await this.store.end(site.orgId, learner.id, id, this.#at()));
    return this.run(site, learner, id, want);
  }

  // --- the judge ---------------------------------------------------------------------------------------------------------------

  /** Has what waits judged, in the background: of one run, or of the whole site. */
  async #judgeWaiting(site: Pick<PracticeSite, "orgId">, runId: string | null): Promise<readonly Promise<void>[]> {
    const rows = await this.store.claim(site.orgId, this.#at(), new Date(this.base.now() - JUDGE_AGAIN_MS), runId);
    return rows.map((row) =>
      this.#judge(site, row).catch(async (error: unknown) => {
        this.base.warn(`Learn projects: a submission waits for the judge (${error instanceof Error ? error.name : typeof error})`);
        await this.store.letGo(site.orgId, row.id, new Date(this.base.now() - JUDGE_AGAIN_MS + TURNED_AWAY_MS)).catch(() => undefined);
      }),
    );
  }

  async #judge(site: Pick<PracticeSite, "orgId">, row: ProjectSubmission & { readonly learnerId: string; readonly run: ProjectRun }): Promise<void> {
    const item = await this.#item(site, row.run.projectId, row.run.version);
    if (item === null) throw new Error("No such version");
    const tests = projectTests(item.groups);
    const result = await this.base.practice.judgeProject({ orgId: site.orgId, id: row.learnerId }, this.#source(item, row.run.language as ProjectLanguage, row.files), tests, "submit");
    const checks = checksOf(tests, result);
    const { points } = projectScore(item.groups, new Set(checks.filter((c) => c.status === "passed").map((c) => c.id)));
    await this.store.judged(site.orgId, row.id, { points, checks });
    if (row.late || row.afterReference) return;
    this.#boards.delete(`${site.orgId}/${row.run.projectId}`);
    if (points === 100) await this.#paid(site.orgId, row.learnerId, row.run.projectId, istDay(Date.parse(row.createdAt)), row.withAi);
  }

  /** What full points give: coins under the project's own key, and the day. Their own failure leaves the submission as it stands: the hourly sweep finds what was missed. */
  async #paid(orgId: OrgId, learnerId: string, projectId: string, day: string, withAi: boolean): Promise<void> {
    try {
      await this.base.prep.projectDone({ orgId }, { id: learnerId }, projectId, withAi);
      if (await this.#streak.keep(orgId, learnerId, day)) await this.#streak.checkBadges(orgId, learnerId, ["streak"]);
    } catch (error) {
      this.base.warn(`Learn projects: full points were not paid (${error instanceof Error ? error.name : typeof error})`);
    }
  }

  /** Stops the clocks that ran out while nobody looked, and judges what still waits. */
  async sweep(): Promise<void> {
    for (const orgId of await this.store.siteOrgs()) {
      await this.store.stopClocks(orgId, this.#at());
      for (const work of await this.#judgeWaiting({ orgId }, null)) await work;
      // The day itself is the streak's own sweep's to find (learn-streak.ts).
      for (const owed of await this.store.unpaid(orgId, new Date(this.base.now() - UNPAID_MS))) {
        await this.base.prep.projectDone({ orgId }, { id: owed.learnerId }, owed.projectId, owed.withAi).catch((error: unknown) => this.base.warn(`Learn projects: full points were not paid (${error instanceof Error ? error.name : typeof error})`));
      }
    }
  }

  // --- the run's view --------------------------------------------------------------------------------------------------------------

  async #view(site: PracticeSite, learner: Learner, run: ProjectRun, want: TextLanguage | undefined): Promise<ProjectRunView> {
    const item = await this.#item(site, run.projectId, run.version);
    if (item === null) throw noRun();
    const [sent, steps, words] = await Promise.all([this.store.submissions(site.orgId, learner.id, run.id), this.store.steps(site.orgId, learner.id, run.id), this.store.words(site.orgId, learner.id, run.id)]);
    const shown = (want === undefined ? null : localizeItem("project", item, want)) ?? item;
    const language = run.language as ProjectLanguage;
    const side = item.languages[language]!;
    const say = (text: string) => projectText(text, side.words);
    const setup = projectSetup(item, side);
    const judged = sent.find((s) => s.points !== null);
    const open = mayOpen(run, sent);
    const waits = sent.some((s) => s.points === null);
    return {
      id: run.id,
      slug: slugOf(run.projectId),
      title: shown.title,
      textLanguage: shown.text_language ?? "en",
      state: stateOf(run),
      language,
      startedAt: run.startedAt,
      endsAt: run.endsAt,
      now: this.#now(),
      extrasLeft: run.finishedAt === null ? PROJECT_CLOCK.extras - run.extended : 0,
      endedBy: run.finishedAt === null ? null : run.finishedAt === run.endsAt ? "clock" : "learner",
      setup: { entry: setup.entry, allowNew: setup.allowNew, runs: item.runs, start: side.start, packages: side.packages ?? [], files: setup.files },
      readme: say(shown.readme),
      files: run.files,
      saves: run.saves,
      groups: groupsOf(item),
      // A hidden check's title is said with what became of it, not before.
      checks: item.groups.flatMap((g) => g.checks.filter((c) => !c.hidden || judged !== undefined).map((c) => ({ id: c.id, group: g.id, shown: !c.hidden, title: c.title }))),
      hiddenChecks: item.groups.reduce((n, g) => n + g.checks.filter((c) => c.hidden).length, 0),
      hints: shown.hints.map((h) => ({ title: say(h.title), steps: h.steps.map(say) })),
      submissions: sent.map((s): ProjectSubmissionView => {
        const passed = new Set(s.checks.filter((c) => c.status === "passed").map((c) => c.id));
        return {
          id: s.id,
          at: s.createdAt,
          after: Math.round((Date.parse(s.createdAt) - Date.parse(run.startedAt)) / 1000),
          late: s.late,
          by: s.sentBy,
          afterReference: s.afterReference,
          withAi: s.withAi,
          points: s.points,
          parts: s.points === null ? [] : projectScore(item.groups, passed).parts.map(({ weight, ...p }) => ({ ...p, worth: weight })),
          checks: s === judged ? s.checks : [],
        };
      }),
      queue: waits ? this.base.practice.projectsAhead() : null,
      best: best(sent),
      lateBest: lateBest(sent),
      runs: steps["run"] ?? 0,
      explain: open
        ? shown.explain.map((e, i) => {
            const mine = words.find((w) => w.question === i);
            return { q: say(e.q), answer: mine?.answer ?? null, good: mine === undefined ? null : say(e.a), mark: mine?.mark ?? null };
          })
        : [],
      reference: run.referenceAt !== null ? "seen" : open ? "open" : "closed",
      sahayak: await this.sahayak(site.orgId, item),
      aiUse: { asked: steps["ask"] ?? 0, accepted: steps["accept"] ?? 0, rejected: steps["reject"] ?? 0 },
    };
  }

  /** Whether Sahayak is in a project's workspace here: the server is opened for it, the site wants it, and the project allows it. */
  async sahayak(orgId: OrgId, item: Pick<Project2Item, "ai">): Promise<boolean> {
    if ((this.base.projectAgent ?? null) === null || item.ai === "off" || !(await this.base.settings(orgId)).features.projectAgent) return false;
    return (await this.base.plus.settings(orgId)).tutorEnabled;
  }

  // --- after it ----------------------------------------------------------------------------------------------------------------------

  /** Our answer and how it is reached. From then on what the learner submits is marked as after it. */
  async reference(site: PracticeSite, learner: Learner, id: string, want?: TextLanguage): Promise<ProjectReference> {
    const { run, item } = await this.own(site, learner, id);
    if (run.referenceAt === null && !mayOpen(run, await this.store.submissions(site.orgId, learner.id, id))) {
      throw new PracticeError("not_yet", "Our answer opens when your run is over and you have submitted once, or at 100 points");
    }
    await this.store.reference(site.orgId, learner.id, id, this.#at());
    const side = item.languages[run.language as ProjectLanguage]!;
    const own = want === undefined ? null : localizeItem("project", item, want);
    const shown = own ?? item;
    const changed = new Set(side.reference.map((f) => f.path));
    return { files: Object.fromEntries(Object.entries(projectVersions(item, side).reference).filter(([path]) => changed.has(path))), editorial: projectText(shown.editorial, side.words), textLanguage: shown.text_language ?? "en" };
  }

  /** The learner's own words to one of the project's questions, or how they held them against a good answer. */
  async say(site: PracticeSite, learner: Learner, id: string, question: number, given: { readonly answer: string } | { readonly mark: number }, want?: TextLanguage): Promise<ProjectRunView> {
    const { run, item } = await this.own(site, learner, id);
    if (question >= item.explain.length) throw new PracticeError("not_found", "There is no such question");
    if (!mayOpen(run, await this.store.submissions(site.orgId, learner.id, id))) throw new PracticeError("not_yet", "These questions open when your run is over and you have submitted once, or at 100 points");
    if (!(await this.store.say(site.orgId, learner.id, id, question, given, this.#at()))) throw new PracticeError("not_yet", "Write your own answer first");
    return this.#view(site, learner, run, want);
  }

  // --- what others did and say ---------------------------------------------------------------------------------------------------------

  async #boardOn(orgId: OrgId): Promise<boolean> {
    const config = await this.base.settings(orgId);
    return config.features.projectBoard && leaderboardShows(config);
  }

  #places(orgId: OrgId, projectId: string) {
    const key = `${orgId}/${projectId}`;
    const now = this.base.now();
    const kept = this.#boards.get(key);
    if (kept !== undefined && now >= kept.at && now - kept.at < BOARD_KEEP_MS) return kept.board;
    const board = this.store.board(orgId, projectId, BOARD_PROJECT_NOTICE, PROJECT_BOARD_PLACES);
    if (this.#boards.size > 300) this.#boards.clear();
    this.#boards.set(key, { at: now, board });
    board.catch(() => this.#boards.delete(key));
    return board;
  }

  /** Who did a project best, by their leaderboard names, and where the learner stands. */
  async board(site: PracticeSite, learner: Learner, slug: string): Promise<ProjectBoard> {
    const { orgId } = site;
    const row = (await this.store.projects(orgId)).find((p) => p.id === ID + slug);
    if (row === undefined) throw noProject();
    if (!(await this.#boardOn(orgId))) throw new PracticeError("not_found", "Projects have no board on this site");
    const [{ people, places }, least, member, best] = await Promise.all([this.#places(orgId, row.id), this.#minMembers(orgId), this.#social.member(orgId, learner.id), this.store.ownBest(orgId, learner.id, row.id)]);
    const open = people >= least;
    const joined = member !== null && !member.left;
    // The places may be a minute old: one who has left or is hidden is never told a rank.
    const shown = joined && member.hiddenReason === null && member.noticeVersion >= BOARD_PROJECT_NOTICE;
    return {
      open,
      people: open ? people : 0,
      rows: open ? places.map(({ learnerId, language, ...p }) => ({ ...p, language: language as ProjectLanguage, you: learnerId === learner.id })) : [],
      me: { joined, shown, rank: open && shown ? (places.find((p) => p.learnerId === learner.id)?.rank ?? null) : null, best },
    };
  }

  async #votes(orgId: OrgId, projectId: string, learnerId: string | null): Promise<ProjectVotes> {
    const { helpful, interview, mine } = await this.store.votes(orgId, projectId, learnerId);
    const enough = (v: { readonly yes: number; readonly of: number }) => (v.of >= PROJECT_VOTES_SHOWN ? v : null);
    return { helpful: enough(helpful), interview: enough(interview), mine };
  }

  /** The learner says whether a project helped them, and whether they met one like it in an interview; null takes a word back. */
  async vote(site: PracticeSite, learner: Learner, slug: string, said: { readonly helpful: boolean | null; readonly interview: boolean | null }): Promise<ProjectVotes> {
    const id = ID + slug;
    if (!(await this.store.projects(site.orgId, { all: true })).some((p) => p.id === id)) throw noProject();
    if (!(await this.store.vote(site.orgId, learner.id, id, said, this.#at()))) throw new PracticeError("not_yet", "Submit something for this project first");
    return this.#votes(site.orgId, id, learner.id);
  }

  /** The projects a learner did well in, for their profile. */
  done = (orgId: OrgId, learnerId: string) => this.store.done(orgId, learnerId, PROFILE_POINTS);

  // --- staff -------------------------------------------------------------------------------------------------------------------------

  async staffList(orgId: PracticeSite["orgId"]): Promise<readonly ProjectStaffRow[]> {
    const [projects, use] = await Promise.all([this.store.projects(orgId, { all: true }), this.store.use(orgId)]);
    return projects.map((p) => {
      const u = use.find((x) => x.id === p.id);
      return { slug: slugOf(p.id), title: p.title, kind: p.kind, difficulty: p.difficulty, minutes: p.minutes, languages: p.languages, version: p.version, published: p.published, learners: u?.learners ?? 0, runs: u?.runs ?? 0, solved: u?.solved ?? 0 };
    });
  }

  /** Puts a project on learners' list, or takes it off: runs of it go on. */
  async publish(orgId: PracticeSite["orgId"], slug: string, published: boolean): Promise<void> {
    if (!(await this.store.publish(orgId, ID + slug, published))) throw noProject();
  }
}

/** Whether our answer, and the questions on it, may be opened: at 100 points, or once the clock has stopped with something sent. */
export const mayOpen = (run: ProjectRun, sent: readonly ProjectSubmission[]): boolean => sent.some((s) => s.points === 100) || (run.finishedAt !== null && sent.length > 0);

const groupsOf = (item: Project2Item) => item.groups.map(({ id, title, weight }) => ({ id, title, worth: weight }));

const ownFiles = (item: Project2Item, language: ProjectLanguage, files: WebFiles): WebFiles => {
  const locked = new Set(item.languages[language]!.files.filter((f) => f.read_only === true).map((f) => f.path));
  return Object.fromEntries(Object.entries(files).filter(([path]) => !locked.has(path)));
};

/** Each check with the judge's verdict, and what it saw of those that are shown. */
function checksOf(tests: ReturnType<typeof projectTests>, result: RunResult): readonly ProjectCheckResult[] {
  if (!result.compiled) return tests.map((t) => ({ id: t.id, status: "runtime_error", said: t.hidden ? null : JSON.stringify({ message: { en: result.compileOutput, hg: result.compileOutput } }) }));
  const by = new Map(result.tests.map((r) => [r.id, r]));
  return tests.map((t) => {
    const r = by.get(t.id);
    return { id: t.id, status: r?.status ?? "not_run", said: t.hidden || r === undefined ? null : short(r.stdout) };
  });
}

/** What the judge said, or its message with the end of the log when it said very much. */
function short(said: string): string {
  if (said.length <= SAID_BYTES) return said;
  try {
    const { message, step, log } = JSON.parse(said) as { message?: unknown; step?: unknown; log?: unknown };
    return JSON.stringify({ message, step, seen: [], log: typeof log === "string" ? log.slice(-4_000) : "" });
  } catch {
    return "";
  }
}

const noProject = () => new PracticeError("not_found", "There is no such project");
const noRun = () => new PracticeError("not_found", "There is no such run");
const over = () => new PracticeError("test_over", "This run is over: start a new one to go on");
const REFUSALS: Readonly<Record<ProjectRunRefusal, () => PracticeError>> = {
  not_found: noRun,
  over,
  stale: () => new PracticeError("changed_elsewhere", "This run was changed on another page or device: read it again"),
  no_more_time: () => new PracticeError("limit_reached", "No more time can be added to this run"),
  waiting: () => new PracticeError("not_yet", "Your last submission is still being checked"),
  too_many: () => new PracticeError("limit_reached", "This run has had all the submissions it may: start a new one"),
};
export function held<T extends object>(got: T | { readonly refused: ProjectRunRefusal }): T {
  if ("refused" in got) throw REFUSALS[got.refused as ProjectRunRefusal]();
  return got;
}
