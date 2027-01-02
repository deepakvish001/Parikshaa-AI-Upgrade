import { createHash } from "node:crypto";
import {
  cellsUpTo,
  holdLab,
  labFirstCells,
  LAB_LIMITS,
  LAB_METRICS,
  betterScore,
  layCells,
  passesBar,
  scoreTold,
  type LabActivity,
  type LabActivityView,
  type LabAtHand,
  type LabBoard,
  type LabCard,
  type LabCell,
  type LabHeld,
  type LabList,
  type LabPage,
  type LabStep,
  type LabTables,
  type LabVariable,
  type LabVerdict,
  type LabWork,
  type TextLanguage,
} from "@parikshaa/core";
import { LearnLabsStore, PracticeStore, type LabActivityUse, type LabRow, type LabStepChange, type LabStepRow, type LabWorkRow, type Learner, type PracticeSite } from "@parikshaa/store";
import { LAB_RUN, labRuns, labTables, labTests, type LabBuilt } from "./content-lab.js";
import { localizeItem } from "./content-text.js";
import type { LabItem } from "./content/types.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import type { StreakEngine } from "./learn-streak.js";
import { assertMayContribute, istDay, PracticeError } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";

/**
 * Labs (docs/learn/DATA-LABS.md DL2): a real table and activities on it, done in a notebook in the learner's browser.
 * Built once in learn-lanes.ts, its routes in learn-labs-routes.ts, its rows in store learn-labs-store.ts (migration
 * 0156). Open while the site's screen `labs` is on (the routes).
 *
 * - **A variable is checked on the code judge**, never by what the browser says: the learner's cells down to the
 *   activity's run there, on their table and on a second one, and what comes out is held against ours here.
 * - **What is kept back:** the second table and our answers. An answer opens once the activity is right, or after its
 *   three hints; one opened first is marked as help.
 * - **A notebook has no clock.** It goes on with the newest version of the lab, and what was right stays right.
 * - **Guesses are scored here** against answers the judge never sees. A learner's best on the second table is kept until
 *   they open our answer; the board tells scores alone, never whose.
 * - **Some activities made right without our answer keep the day's streak** (learn-streak.ts, the site's rule `labRight`).
 */
const ID = "lab-";
/** How long an unfinished lab is offered to go on with: one left for longer was given up. */
const AT_HAND_MS = 14 * 86_400_000;
/** A lab's board tells of others from this many past the bar, and shows this many places. */
const BOARD_LEAST = 5;
const BOARD_PLACES = 10;
const slugOf = (id: string): string => id.slice(ID.length);

interface Version {
  readonly item: LabItem;
  readonly built: LabBuilt;
}
export interface LabGiven {
  readonly cells?: readonly LabCell[] | undefined;
  readonly number?: number | undefined;
  readonly choice?: number | undefined;
}
export interface LabStaffRow {
  readonly slug: string;
  readonly title: string;
  readonly subject: string;
  readonly level: string;
  readonly minutes: number;
  readonly activities: number;
  readonly version: number;
  readonly published: boolean;
  readonly learners: number;
  readonly finished: number;
}
export interface LabStaffActivity extends LabActivityUse {
  readonly title: string;
  readonly kind: LabActivity["kind"];
}

export class LearnLabs implements LaneService {
  readonly name = "labs";
  readonly base: LaneBase;
  readonly store: LearnLabsStore;
  readonly #practice: PracticeStore;
  readonly #streak: Pick<StreakEngine, "keep" | "checkBadges">;
  /** Versions read, which never change: the newest asked for are kept. One is a few megabytes. */
  readonly #versions = new Map<string, Promise<Version | null>>();

  constructor(base: LaneBase, streak: Pick<StreakEngine, "keep" | "checkBadges">) {
    this.base = base;
    this.#streak = streak;
    this.store = new LearnLabsStore(base.sql);
    this.#practice = new PracticeStore(base.sql);
  }

  #version(site: Pick<PracticeSite, "orgId">, row: LabRow): Promise<Version | null> {
    const key = `${site.orgId}/${row.id}/${row.version}`;
    const kept = this.#versions.get(key);
    if (kept !== undefined) return kept;
    const read = this.store.version(site.orgId, row.id, row.version) as Promise<Version | null>;
    this.#versions.set(key, read);
    read.then((v) => v === null && this.#versions.delete(key), () => this.#versions.delete(key));
    if (this.#versions.size > 8) this.#versions.delete(this.#versions.keys().next().value!);
    return read;
  }

  async #find(site: PracticeSite, slug: string): Promise<Version & { readonly row: LabRow }> {
    const row = (await this.store.labs(site.orgId)).find((l) => l.id === ID + slug);
    const version = row === undefined ? null : await this.#version(site, row);
    if (row === undefined || version === null) throw noLab();
    return { ...version, row };
  }

  // --- the list and a lab's page ----------------------------------------------------------------------------------------------

  async list(site: PracticeSite, learner: Learner | null, want?: TextLanguage): Promise<LabList> {
    const labs = await this.store.labs(site.orgId);
    const [work, steps] = learner === null ? [[], []] : await Promise.all([this.store.work(site.orgId, learner.id), this.store.steps(site.orgId, learner.id)]);
    return { labs: labs.map((l) => this.#card(l, work.find((w) => w.labId === l.id), steps.filter((s) => s.labId === l.id), want)) };
  }

  /** The lab the learner last worked in and has not finished, to go on with. */
  async atHand(site: PracticeSite, learner: Learner, want?: TextLanguage): Promise<LabAtHand> {
    const since = new Date(this.base.now() - AT_HAND_MS).toISOString();
    const [lab] = (await this.list(site, learner, want)).labs.filter((l) => l.lastAt !== null && l.lastAt >= since && l.done !== l.activities).sort((a, b) => b.lastAt!.localeCompare(a.lastAt!));
    return { lab: lab ?? null };
  }

  /** `work`: the learner's own in it, when they have begun; `steps`: theirs in this lab. */
  #card(l: LabRow, work: LabWorkRow | undefined, steps: readonly LabStepRow[], want: TextLanguage | undefined): LabCard {
    const own = want === undefined ? undefined : l.texts[want];
    return {
      slug: slugOf(l.id),
      title: own?.title ?? l.title,
      summary: own?.summary ?? l.summary,
      textLanguage: own === undefined ? l.textLanguage : want!,
      subject: l.subject,
      level: l.level,
      minutes: l.minutes,
      activities: l.activities.length,
      track: l.track,
      skill: own?.skill ?? l.skill,
      done: work === undefined ? null : steps.filter((s) => s.rightAt !== null && l.activities.includes(s.activityId)).length,
      lastAt: work?.updatedAt ?? null,
    };
  }

  async page(site: PracticeSite, learner: Learner | null, slug: string, want?: TextLanguage): Promise<LabPage> {
    const { row, item } = await this.#find(site, slug);
    const [[work], steps] = learner === null ? [[], []] : await Promise.all([this.store.work(site.orgId, learner.id, row.id), this.store.steps(site.orgId, learner.id, row.id)]);
    const shown = localized(item, want);
    return {
      ...this.#card(row, work, steps, want),
      version: row.version,
      learn: shown.learn,
      data: labTables(shown),
      parts: shown.parts,
      list: shown.activities.map(viewOf),
      work: work === undefined ? null : workView(item, shown, work, steps),
    };
  }

  /** Every table of the labs on the list, with what its columns hold and where it comes from. */
  async tables(site: PracticeSite, want?: TextLanguage): Promise<LabTables> {
    return {
      tables: (await this.store.labs(site.orgId)).flatMap((l) => {
        const own = want === undefined ? undefined : l.texts[want];
        return (own?.tables ?? l.tables).map((t) => ({ ...t, lab: slugOf(l.id), title: own?.title ?? l.title, textLanguage: own === undefined ? l.textLanguage : want!, subject: l.subject, version: l.version }));
      }),
    };
  }

  /** The learner's table, as it is read in their notebook. The second one is never served. */
  async file(site: PracticeSite, slug: string, file: string): Promise<{ readonly text: string; readonly version: number }> {
    const { row, item } = await this.#find(site, slug);
    const data = item.data.find((d) => d.file === file);
    if (data === undefined) throw new PracticeError("not_found", "There is no such file");
    return { text: data.content, version: row.version };
  }

  // --- a learner's work ---------------------------------------------------------------------------------------------------------

  async save(site: PracticeSite, learner: Learner, slug: string, given: { readonly cells: readonly LabCell[]; readonly saves: number }): Promise<{ readonly saves: number }> {
    const { row, item } = await this.#find(site, slug);
    const kept = await this.store.saveCells(site.orgId, learner.id, row.id, { cells: laid(item, given.cells), saves: given.saves }, this.#at());
    if (kept === null) throw new PracticeError("changed_elsewhere", "This notebook was changed on another page or device: read it again");
    return { saves: kept.saves };
  }

  #at = (): Date => new Date(this.base.now());

  /** Checks of a scored activity, for one learner: an evening's work at once, then one in ten minutes. */
  readonly #scored = new RateLimiter({ perSecond: 1 / 600, burst: 60 }, () => this.base.now());

  /** Holds an activity's answer against ours, and counts the try. What cannot be a try (an empty cell, a judge with no room) counts none. */
  async check(site: PracticeSite, learner: Learner, slug: string, id: string, given: LabGiven, want?: TextLanguage): Promise<LabVerdict> {
    const { row, item, built } = await this.#find(site, slug);
    const activity = item.activities.find((a) => a.id === id);
    if (activity === undefined) throw noActivity();
    await assertMayContribute(this.#practice, site.orgId, learner);
    const shown = localized(item, want);
    const own = shown.activities.find((a) => a.id === id)!;
    const cells = given.cells === undefined ? labFirstCells(item) : laid(item, given.cells);
    let held: Pick<LabHeld, "right" | "say" | "error" | "score"> & { readonly tables: LabHeld["tables"] | null };
    if (activity.kind === "variable") {
      if (given.cells === undefined) throw new PracticeError("invalid", "The notebook's cells are needed to check a variable");
      // Each score says a little of the second table's answers, so they are not told without end.
      if (activity.score !== undefined && !this.#scored.take(`${learner.id}:${row.id}:${id}`).ok) throw new PracticeError("too_many_runs", "That is a lot of models for one day. Try this one again in a while");
      held = await this.#held(learner, item, built, activity, cells);
    } else {
      const answer = activity.kind === "number" ? given.number : given.choice;
      if (answer === undefined) throw new PracticeError("invalid", activity.kind === "number" ? "This activity's answer is a number" : "This activity's answer is one of its options");
      if (activity.kind === "choice" && answer >= activity.options.length) throw new PracticeError("invalid", "There is no such option");
      const right = activity.kind === "number" ? Math.abs(answer - activity.answer) <= Math.max(activity.tolerance ?? 0, Math.abs(activity.answer) * 1e-9) : answer === activity.correct;
      const nudge = own.kind === "variable" ? "" : own.nudge;
      held = { right, tables: null, say: right ? null : { en: nudge, hg: nudge }, error: null, score: null };
    }
    const { step, finishedAt } = await this.#step(site, learner, row, item, id, { check: held.right, score: scoreOf(item, activity, held.score?.other ?? null) }, cells);
    // One done with our answer keeps no day by itself, but may finish the lab, which does.
    if (held.right) await this.#keepDay(site, learner, step.rightAt!);
    return { ...held, score: told(activity, held.score), step: stepView(item, activity, own, step), finished: finishedAt !== null };
  }

  async #held(learner: Learner, item: LabItem, built: LabBuilt, activity: LabVariable, cells: readonly LabCell[]): Promise<LabHeld> {
    const ours = built[activity.id];
    if (ours === undefined) throw noActivity();
    const upTo = cellsUpTo(cells, activity.id);
    if (upTo.at(-1)?.id !== activity.id) throw new PracticeError("invalid", "Write your code in this activity's cell first");
    if (upTo.reduce((n, c) => n + c.source.length, 0) > LAB_LIMITS.sources) throw new PracticeError("invalid", "There is too much code in the notebook to check it: take out what you do not need");
    // A program that does not end is not run on the second table too.
    const result = await this.base.practice.judgeLab(learner, { ...LAB_RUN, tests: labTests(item, upTo, activity.name), stop: { timeLimits: 1 } });
    return holdLab(item, activity, upTo, labRuns(result), ours);
  }

  #step(site: PracticeSite, learner: Learner, row: LabRow, item: LabItem, id: string, change: LabStepChange, cells: readonly LabCell[]) {
    return this.store.step(site.orgId, learner.id, row.id, id, change, item.activities.map((a) => a.id), cells, this.#at());
  }

  /** The day an activity was made right on, for the streak. Its own failure leaves the check as it stands: the hourly sweep finds the day. */
  async #keepDay({ orgId }: PracticeSite, learner: Learner, at: string): Promise<void> {
    try {
      if (await this.#streak.keep(orgId, learner.id, istDay(Date.parse(at)))) await this.#streak.checkBadges(orgId, learner.id, ["streak"]);
    } catch (error) {
      this.base.warn(`Learn labs: a day was not kept (${error instanceof Error ? error.name : typeof error})`);
    }
  }

  /** Opens an activity's hint number `n`, and those before it. */
  async hint(site: PracticeSite, learner: Learner, slug: string, id: string, n: number, want?: TextLanguage): Promise<LabStep> {
    const { row, item } = await this.#find(site, slug);
    const activity = item.activities.find((a) => a.id === id);
    if (activity === undefined) throw noActivity();
    if (n > activity.hints.length) throw new PracticeError("not_found", "There is no such hint");
    const { step } = await this.#step(site, learner, row, item, id, { hint: n }, labFirstCells(item));
    return stepView(item, activity, localized(item, want).activities.find((a) => a.id === id)!, step);
  }

  /** How everyone did in the lab's scored activity: scores alone, and where the learner's own stands. */
  async board(site: PracticeSite, learner: Learner, slug: string): Promise<LabBoard> {
    const { row, item } = await this.#find(site, slug);
    const activity = scoredOf(item);
    if (activity?.score === undefined) throw new PracticeError("not_found", "Nothing in this lab is scored");
    const { metric, bar } = activity.score;
    const [all, steps] = await Promise.all([this.store.scores(site.orgId, row.id, activity.id, scoreKey(item)), this.store.steps(site.orgId, learner.id, row.id)]);
    const sorted = [...all].sort((a, b) => (a.score === b.score ? 0 : betterScore(metric, a.score, b.score) ? -1 : 1));
    const rankOf = (score: number) => sorted.findIndex((x) => x.score === score) + 1;
    const open = sorted.length >= BOARD_LEAST;
    const best = bestOf(item, steps.find((s) => s.activityId === activity.id));
    const say = (score: number) => scoreTold(metric, bar, score);
    const placed = sorted.some((x) => x.learnerId === learner.id);
    return {
      metric,
      bar,
      people: open ? sorted.length : null,
      rows: open ? sorted.slice(0, BOARD_PLACES).map((x) => ({ rank: rankOf(x.score), score: say(x.score), you: x.learnerId === learner.id })) : [],
      middle: open ? say(sorted[Math.ceil(sorted.length / 2) - 1]!.score) : null,
      me: best === null ? null : { score: say(best), rank: open && placed ? rankOf(best) : null },
    };
  }

  /** Opens our answer: after every hint, or once theirs is right. */
  async answer(site: PracticeSite, learner: Learner, slug: string, id: string, want?: TextLanguage): Promise<LabStep> {
    const { row, item } = await this.#find(site, slug);
    const activity = item.activities.find((a) => a.id === id);
    if (activity === undefined) throw noActivity();
    const mine = (await this.store.steps(site.orgId, learner.id, row.id)).find((s) => s.activityId === id);
    if (mine === undefined || (mine.rightAt === null && mine.hints < activity.hints.length)) throw new PracticeError("not_yet", "The answer opens after the last hint");
    const { step } = await this.#step(site, learner, row, item, id, { answer: true }, labFirstCells(item));
    return stepView(item, activity, localized(item, want).activities.find((a) => a.id === id)!, step);
  }

  // --- staff --------------------------------------------------------------------------------------------------------------------------

  async staffList(orgId: PracticeSite["orgId"]): Promise<readonly LabStaffRow[]> {
    const [labs, use] = await Promise.all([this.store.labs(orgId, { all: true }), this.store.use(orgId)]);
    return labs.map((l) => {
      const u = use.find((x) => x.id === l.id);
      return { slug: slugOf(l.id), title: l.title, subject: l.subject, level: l.level, minutes: l.minutes, activities: l.activities.length, version: l.version, published: l.published, learners: u?.learners ?? 0, finished: u?.finished ?? 0 };
    });
  }

  /** How learners fare in each activity of a lab, on the list or off it, as its newest version has them. */
  async staffActivities(orgId: PracticeSite["orgId"], slug: string): Promise<readonly LabStaffActivity[]> {
    const row = (await this.store.labs(orgId, { all: true })).find((l) => l.id === ID + slug);
    const version = row === undefined ? null : await this.#version({ orgId }, row);
    if (row === undefined || version === null) throw noLab();
    const use = await this.store.activityUse(orgId, row.id, row.activities);
    return use.flatMap((u) => {
      const a = version.item.activities.find((x) => x.id === u.id);
      return a === undefined ? [] : [{ ...u, title: a.title, kind: a.kind }];
    });
  }

  /** Puts a lab on learners' list, or takes it off: their work in it stays. */
  async publish(orgId: PracticeSite["orgId"], slug: string, published: boolean): Promise<void> {
    if (!(await this.store.publish(orgId, ID + slug, published))) throw noLab();
  }
}

const localized = (item: LabItem, want: TextLanguage | undefined): LabItem => (want === undefined ? null : localizeItem("lab", item, want)) ?? item;
const laid = (item: LabItem, cells: readonly LabCell[]) => layCells(labFirstCells(item), cells);

const viewOf = (a: LabActivity): LabActivityView => ({
  id: a.id,
  part: a.part,
  kind: a.kind,
  title: a.title,
  ask: a.ask,
  name: a.kind === "variable" ? a.name : null,
  starter: a.kind === "variable" ? a.starter : "",
  options: a.kind === "choice" ? a.options : [],
  hints: a.hints.length,
  score: a.kind === "variable" && a.score !== undefined ? { metric: a.score.metric, bar: a.score.bar } : null,
});

const scoredOf = (item: LabItem): LabVariable | undefined => item.activities.find((a): a is LabVariable => a.kind === "variable" && a.score !== undefined);
const keys = new WeakMap<LabItem, string>();
/** What a lab's scores are measured on: the same as long as its answers, its metric and its tables are. */
function scoreKey(item: LabItem): string {
  const kept = keys.get(item);
  if (kept !== undefined) return kept;
  const { metric, content, other } = scoredOf(item)!.score!;
  const made = createHash("sha256").update(JSON.stringify([metric, content, other, item.data.map((d) => [d.file, d.content, d.other])])).digest("hex").slice(0, 32);
  keys.set(item, made);
  return made;
}
/** What a learner is told of a check's scores: roughly, and the second table's only once their own passes the bar. */
const told = (a: LabActivity, score: LabHeld["score"]): LabHeld["score"] => {
  if (score === null || a.kind !== "variable" || a.score === undefined) return null;
  const { metric, bar } = a.score;
  const say = (value: number | null) => (value === null ? null : scoreTold(metric, bar, value));
  return { shown: say(score.shown)!, other: passesBar(metric, bar, score.shown) ? say(score.other) : null };
};
/** A check's score as it is kept: the second table's, exactly. */
const scoreOf = (item: LabItem, a: LabActivity, value: number | null) => (value === null || a.kind !== "variable" || a.score === undefined ? undefined : { value, key: scoreKey(item), lower: LAB_METRICS[a.score.metric].lower });
const bestOf = (item: LabItem, s: LabStepRow | undefined): number | null => (s?.score == null || scoredOf(item)?.id !== s.activityId || s.scoreKey !== scoreKey(item) ? null : s.score);

const bestTold = (item: LabItem, a: LabActivity, s: LabStepRow): number | null => {
  const best = bestOf(item, s);
  return best === null || a.kind !== "variable" || a.score === undefined ? null : scoreTold(a.score.metric, a.score.bar, best);
};

/** Where a learner stands in an activity, with what of it is open to them. `shown`: the activity in their language. */
function stepView(item: LabItem, a: LabActivity, shown: LabActivity, s: LabStepRow): LabStep {
  const open = s.rightAt !== null || s.answerAt !== null;
  // A score can still be bettered once it is enough: our model is shown when it is asked for.
  const told = a.kind === "variable" && a.score !== undefined ? s.seenAt !== null : open;
  return {
    id: a.id,
    tries: s.tries,
    right: s.rightAt !== null,
    helped: s.answerAt !== null,
    hints: shown.hints.slice(0, s.hints),
    explain: open ? shown.explain : null,
    answer: told ? { source: a.solution ?? null, number: a.kind === "number" ? a.answer : null, choice: a.kind === "choice" ? a.correct : null } : null,
    best: bestTold(item, a, s),
  };
}

function workView(item: LabItem, shown: LabItem, work: LabWorkRow, steps: readonly LabStepRow[]): LabWork {
  return {
    cells: laid(item, work.cells),
    saves: work.saves,
    steps: item.activities.flatMap((a, i) => {
      const s = steps.find((x) => x.activityId === a.id);
      return s === undefined ? [] : [stepView(item, a, shown.activities[i]!, s)];
    }),
    finishedAt: work.finishedAt,
  };
}

const noLab = () => new PracticeError("not_found", "There is no such lab");
const noActivity = () => new PracticeError("not_found", "There is no such activity");
