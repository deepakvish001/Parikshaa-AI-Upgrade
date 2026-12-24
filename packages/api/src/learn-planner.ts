import {
  bestTemplate,
  PLANNER_LIMITS,
  type CatalogCodeLang,
  type OrgId,
  type PlanDraft,
  type PlanEstimate,
  type PlannerConfig,
  type PlannerDashboard,
  type PlannerSetup,
  type PlannerSubject,
  type PlannerTask,
  type PlanPreview,
  type PlanStep,
  type ReviewItem,
  type ReviewSection,
  type ReviewSubject,
  type SavedDraft,
  type SprintDay,
  type SprintDetail,
  type SprintSummary,
  type SubjectLevel,
  type TaskBarView,
  type TextLanguage,
} from "@parikshaa/core";
import {
  LearnCatalogStore,
  LearnPlannerStore,
  practiceLearner,
  practiceStaff,
  type Learner,
  type LearnerScope,
  type NewTask,
  type PlanChange,
  type PlannerState,
  type PlannerTaskRow,
  type PracticeSite,
  type SprintWrap,
  type StoredLearnSettings,
} from "@parikshaa/store";
import { LearnCatalog } from "./learn-catalog.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import { PlanAsk } from "./plan-ask.js";
import { checkPlannerConfig, readPlanDraft, readPlannerConfig } from "./learn-planner-config.js";
import { interleave, layOut, minutesToFinish, onBreak, placeOf, REVISION_MINUTES, sprintDays, type Span, type Week } from "./learn-planner-days.js";
import { addDays } from "./prep-plan.js";
import { PracticeError } from "./practice.js";

/**
 * The planner (TP3). Lane C's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-planner-routes.ts, its rows in store learn-planner-store.ts (migration 0103).
 *
 * A plan is made from a draft the wizard saves step by step: subjects, each at a level that says which part of one of
 * the site's sheets or tracks it is (core learn-planner.ts), without what the learner has done or taken out, laid over
 * their days by learn-planner-days.ts. Code decides it; the same draft on the same day gives the same plan.
 *
 * The plan is the study plan of before with `mode = 'sprints'` (0103): a solved problem and a finished lesson complete
 * its tasks through PrepService, as ever. What it does not do is move missed work on by itself: the learner adjusts the
 * plan, or takes a break, and sees the new finish date first.
 */

const CONFIG_CACHE_MS = 30_000;
const SETUP_CACHE_MS = 5 * 60_000;
/** A wizard left alone this long is forgotten. */
const DRAFT_DAYS = 180;
const QUIZ_MINUTES = 5;
const PROBLEM_MINUTES = { easy: 20, medium: 40, hard: 60 } as const;
const MISSED_SHOWN = 50;

type Difficulty = "easy" | "medium" | "hard";
interface SourceItem {
  readonly kind: "lesson" | "problem";
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty | null;
  readonly estMinutes: number;
  readonly status: string | null;
  readonly locked: boolean;
  readonly languages: readonly string[];
}
interface SourceSection {
  readonly title: string;
  readonly modules: readonly { readonly id: string; readonly title: string; readonly items: readonly SourceItem[] }[];
}

/** One thing to do, on its way from a subject to a task. */
interface Work extends ReviewItem {
  readonly topic: string;
  readonly module: string;
}

export interface PlannerSettingsView {
  readonly config: PlannerConfig;
  readonly version: number;
  readonly updatedAt: string | null;
  readonly updatedBy: string | null;
}

const isoDate = (ms: number): string => new Date(ms + 5.5 * 3_600_000).toISOString().slice(0, 10);
const sum = <T>(list: readonly T[], of: (item: T) => number): number => list.reduce((n, item) => n + of(item), 0);
const moduleKey = (subject: string, id: string) => `module:${subject}:${id}`;

/** A module's items at a level: its lessons if it has them, its quizzes with them, its problems of the level's difficulties, up to the level's number. */
export function itemsAt(items: readonly SourceItem[], level: SubjectLevel): readonly SourceItem[] {
  let problems = 0;
  return items.filter((i) => {
    if (i.kind === "lesson" || i.languages.length === 0) return level.lessons;
    if (!level.difficulties.includes(i.difficulty ?? "medium")) return false;
    return level.perModule === null || problems++ < level.perModule;
  });
}

const workOf = (i: SourceItem, level: SubjectLevel): ReviewItem => {
  const kind = i.kind === "lesson" ? "lesson" : i.languages.length === 0 ? "quiz" : "problem";
  const minutes = kind === "lesson" ? i.estMinutes : kind === "quiz" ? QUIZ_MINUTES : Math.max(5, Math.round((PROBLEM_MINUTES[i.difficulty ?? "medium"] * level.pace) / 100));
  return { key: `${i.kind}:${i.slug}`, title: i.title, kind, minutes: Math.min(600, Math.max(1, minutes)), difficulty: kind === "problem" ? i.difficulty : null };
};

export class LearnPlanner implements LaneService {
  readonly name = "planner";
  readonly base: LaneBase;
  readonly store: LearnPlannerStore;
  /** The plan page: what a learner wrote, understood (plan-ask.ts). */
  readonly ask: PlanAsk;
  readonly #catalog: LearnCatalog;
  readonly #configs = new Map<string, { readonly at: number; readonly config: Promise<PlannerConfig> }>();
  readonly #setups = new Map<string, { readonly at: number; readonly setup: Promise<PlannerSetup> }>();

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnPlannerStore(base.sql);
    this.ask = new PlanAsk(base, this);
    this.#catalog = new LearnCatalog({ prep: base.prep, store: new LearnCatalogStore(base.sql) });
  }

  #today = () => isoDate(this.base.now());
  /** Today in India, as the plans count days. */
  today = (): string => this.#today();
  #scope = (site: PracticeSite, learner: Learner) => practiceLearner(site.orgId, learner.id) as LearnerScope;

  // --- what staff keep ----------------------------------------------------------------------------

  /** The site's planner setting, kept a short while; a save here forgets it at once. */
  config(orgId: OrgId): Promise<PlannerConfig> {
    const hit = this.#configs.get(orgId);
    if (hit !== undefined && this.base.now() - hit.at < CONFIG_CACHE_MS) return hit.config;
    const config = this.store.settings(practiceLearner(orgId, null)).then((stored) => readPlannerConfig(stored?.config));
    this.#configs.set(orgId, { at: this.base.now(), config });
    config.catch(() => this.#configs.delete(orgId));
    return config;
  }

  async settings(orgId: OrgId): Promise<PlannerSettingsView> {
    const stored: StoredLearnSettings | null = await this.store.settings(practiceStaff(orgId));
    return { config: readPlannerConfig(stored?.config), version: stored?.version ?? 0, updatedAt: stored?.updatedAt ?? null, updatedBy: stored?.updatedBy ?? null };
  }

  /** Save the whole setting, checked; LearnSettingsChanged when someone saved since `version`. Names the parts that changed. */
  async saveSettings(orgId: OrgId, input: unknown, version: number, by: string): Promise<{ readonly view: PlannerSettingsView; readonly changed: readonly string[] }> {
    const checked = checkPlannerConfig(input);
    if (checked.problems !== undefined) throw new PracticeError("invalid", checked.problems.join("; "));
    const before = (await this.settings(orgId)).config;
    const stored = await this.store.saveSettings(orgId, checked.config, by, version);
    this.#forget(orgId);
    const changed = (Object.keys(checked.config) as (keyof PlannerConfig)[]).filter((k) => JSON.stringify(before[k]) !== JSON.stringify(checked.config[k]));
    return { view: { config: checked.config, version: stored.version, updatedAt: stored.updatedAt, updatedBy: stored.updatedBy }, changed };
  }

  #forget(orgId: OrgId) {
    this.#configs.delete(orgId);
    for (const key of this.#setups.keys()) if (key.startsWith(`${orgId}|`)) this.#setups.delete(key);
  }

  /** For the console: each subject as the site has it now, its sections by number, or that its content is missing. */
  async sources(site: PracticeSite): Promise<readonly { readonly subject: string; readonly found: boolean; readonly sections: readonly string[]; readonly levels: readonly { readonly id: string; readonly tasks: number; readonly minutes: number }[] }[]> {
    const config = (await this.settings(site.orgId)).config;
    return Promise.all(
      config.subjects.map(async (s) => {
        const tree = await this.#tree(site, null, s, config.codeLangs[0]!);
        return {
          subject: s.id,
          found: tree !== null && tree.length > 0,
          sections: (tree ?? []).map((x) => x.title),
          levels: s.levels.map((l) => {
            const work = this.#work(s, l, tree ?? []).work;
            return { id: l.id, tasks: work.length, minutes: sum(work, (w) => w.minutes) };
          }),
        };
      }),
    );
  }

  // --- subjects -----------------------------------------------------------------------------------

  /** A subject's sheet or track as sections of modules, with the learner's standing; null when it is not published. */
  async #tree(site: PracticeSite, learner: Learner | null, subject: PlannerSubject, codeLang: CatalogCodeLang, textLang?: TextLanguage): Promise<readonly SourceSection[] | null> {
    try {
      if (subject.source.type === "sheet") {
        const sheet = await this.#catalog.sheet(site, subject.source.slug, learner, { codeLang, textLang });
        return sheet.sections.map((s) => ({ title: s.title, modules: s.subsections.map((m) => ({ id: m.id, title: m.title, items: m.items })) }));
      }
      const track = await this.base.prep.track(site, subject.source.slug, learner, { textLang });
      return track.modules
        .map((m, i) => ({
          title: m.title,
          modules: [{ id: `m${i + 1}`, title: m.title, items: m.items.filter((x) => x.kind === "lesson" || x.languages.length === 0 || x.languages.includes(codeLang) || !x.languages.some((l) => l === "cpp" || l === "java" || l === "python")) }],
        }))
        .filter((s) => s.modules[0]!.items.length > 0);
    } catch (error) {
      if (error instanceof PracticeError && error.code === "not_found") return null;
      throw error;
    }
  }

  /** A subject at a level: its tree without what is done or locked, and the same as work in order. */
  #work(subject: PlannerSubject, level: SubjectLevel, tree: readonly SourceSection[]): { readonly view: ReviewSubject; readonly work: readonly Work[] } {
    const work: Work[] = [];
    let done = 0;
    let locked = 0;
    const sections: ReviewSection[] = [];
    for (const section of tree.slice(level.from - 1, level.to ?? undefined)) {
      const modules = section.modules.flatMap((m) => {
        const all = itemsAt(m.items, level);
        const left = all.filter((i) => i.status !== "done");
        const open = left.filter((i) => !i.locked);
        done += all.length - left.length;
        locked += left.length - open.length;
        if (open.length === 0) return [];
        const items = open.map((i) => workOf(i, level));
        const key = moduleKey(subject.id, m.id);
        for (const i of items) work.push({ ...i, topic: m.title, module: key });
        return [{ key, title: m.title, minutes: sum(items, (i) => i.minutes), done: all.length - left.length, items }];
      });
      if (modules.length > 0) sections.push({ title: section.title, minutes: sum(modules, (m) => m.minutes), modules });
    }
    return { view: { id: subject.id, name: subject.name, level: level.label, minutes: sum(sections, (s) => s.minutes), done, locked, sections }, work };
  }

  /** What the wizard offers, the same for everyone, so kept for a few minutes. */
  setup(site: PracticeSite): Promise<PlannerSetup> {
    const key = `${site.orgId}|${site.slug}`;
    const hit = this.#setups.get(key);
    if (hit !== undefined && this.base.now() - hit.at < SETUP_CACHE_MS) return hit.setup;
    const setup = this.#setup(site);
    this.#setups.set(key, { at: this.base.now(), setup });
    setup.catch(() => this.#setups.delete(key));
    return setup;
  }

  async #setup(site: PracticeSite): Promise<PlannerSetup> {
    const config = await this.config(site.orgId);
    const subjects: PlannerSetup["subjects"][number][] = [];
    const trees = new Map<string, Promise<readonly SourceSection[] | null>>();
    for (const s of config.subjects.filter((x) => x.on)) {
      const from = `${s.source.type}:${s.source.slug}`;
      if (!trees.has(from)) trees.set(from, this.#tree(site, null, s, config.codeLangs[0]!));
      const tree = await trees.get(from)!;
      const levels = s.levels
        .map((l) => {
          const { work, view } = this.#work(s, l, tree ?? []);
          // A lesson that needs a paid plan is counted for nobody here; the review says how many were left out.
          return { id: l.id, label: l.label, hint: l.hint, minutes: view.minutes, tasks: work.length };
        })
        .filter((l) => l.tasks > 0);
      if (levels.length > 0) subjects.push({ id: s.id, name: s.name, blurb: s.blurb, recommended: s.recommended, levels });
    }
    const has = (p: { readonly subject: string; readonly level: string }) => subjects.some((s) => s.id === p.subject && s.levels.some((l) => l.id === p.level));
    return {
      landing: config.landing,
      ask: config.ask,
      questions: config.questions,
      codeLangs: config.codeLangs,
      templates: config.templates
        .filter((t) => t.on)
        .map(({ on: _on, fits: _fits, ...t }) => ({ ...t, subjects: t.subjects.filter(has) }))
        .filter((t) => t.subjects.length > 0),
      subjects,
      note: config.note,
      breaks: config.breaks,
    };
  }

  // --- the draft ----------------------------------------------------------------------------------

  /** A plan needs Plus when the site sells it, as every study plan does (prep.ts). */
  async allowed(site: PracticeSite, learner: Learner): Promise<boolean> {
    return (await this.base.plus.learnAccess(site, learner)).active;
  }

  async #mustBeAllowed(site: PracticeSite, learner: Learner) {
    if (!(await this.allowed(site, learner))) throw new PracticeError("plus_required", "A study plan comes with Plus");
  }

  async draft(site: PracticeSite, learner: Learner): Promise<{ readonly draft: SavedDraft | null; readonly best: string | null; readonly allowed: boolean }> {
    const [stored, config, allowed] = await Promise.all([this.store.draft(this.#scope(site, learner)), this.config(site.orgId), this.allowed(site, learner)]);
    const choices = stored === null ? null : readPlanDraft(stored.draft);
    return {
      draft: stored === null || choices === null ? null : { id: stored.id, step: stored.step as PlanStep, draft: choices, savedAt: stored.updatedAt },
      best: choices === null ? null : bestTemplate(config.templates, choices.answers),
      allowed,
    };
  }

  async saveDraft(site: PracticeSite, learner: Learner, step: PlanStep, draft: PlanDraft): Promise<{ readonly id: string; readonly savedAt: string; readonly best: string | null }> {
    const config = await this.config(site.orgId);
    const saved = await this.store.saveDraft(this.#scope(site, learner), step, draft, new Date(this.base.now()));
    return { id: saved.id, savedAt: saved.updatedAt, best: bestTemplate(config.templates, draft.answers) };
  }

  dropDraft = (site: PracticeSite, learner: Learner): Promise<void> => this.store.dropDraft(this.#scope(site, learner));

  /** The draft's subjects as the learner stands in them, in the site's order; one that is gone or off is refused. */
  async #subjects(site: PracticeSite, learner: Learner | null, draft: PlanDraft, textLang?: TextLanguage) {
    if (draft.subjects.length === 0) throw new PracticeError("invalid", "Choose at least one subject");
    const config = await this.config(site.orgId);
    const codeLang = draft.codeLang ?? config.codeLangs[0]!;
    const trees = new Map<string, Promise<readonly SourceSection[] | null>>();
    const out: { view: ReviewSubject; work: readonly Work[] }[] = [];
    const seen = new Set<string>();
    for (const p of draft.subjects) {
      const subject = config.subjects.find((s) => s.on && s.id === p.subject);
      const level = subject?.levels.find((l) => l.id === p.level);
      if (subject === undefined || level === undefined || seen.has(p.subject)) throw new PracticeError("invalid", "Choose the subjects again: one is no longer offered");
      seen.add(p.subject);
      const from = `${subject.source.type}:${subject.source.slug}`;
      if (!trees.has(from)) trees.set(from, this.#tree(site, learner, subject, codeLang, textLang));
      out.push(this.#work(subject, level, (await trees.get(from)!) ?? []));
    }
    return out;
  }

  #week(input: Pick<PlanDraft, "dailyMinutes" | "weekendMinutes" | "offDays">): Week {
    const offDays = [...new Set(input.offDays)].sort();
    if (offDays.length >= 7) throw new PracticeError("invalid", "Leave at least one day a week to study");
    return { dailyMinutes: input.dailyMinutes, weekendMinutes: input.weekendMinutes, offDays };
  }

  #deadline(day: string | null, today: string): string {
    if (day === null || day < addDays(today, PLANNER_LIMITS.minDays)) throw new PracticeError("invalid", "A finish date is at least a week away");
    if (day > addDays(today, PLANNER_LIMITS.maxDays)) throw new PracticeError("invalid", "A finish date is within three years");
    return day;
  }

  /** The draft's work laid over the learner's days. */
  #planOf(draft: PlanDraft, subjects: readonly { readonly work: readonly Work[] }[]) {
    const today = this.#today();
    const deadline = this.#deadline(draft.deadline, today);
    const week = this.#week(draft);
    const removed = new Set(draft.removed);
    const once = new Set<string>();
    const queues = subjects.map((s) =>
      s.work.filter((w) => {
        if (removed.has(w.key) || removed.has(w.module) || once.has(w.key)) return false;
        once.add(w.key);
        return true;
      }),
    );
    const items = interleave(queues);
    if (items.length > PLANNER_LIMITS.tasks) throw new PracticeError("invalid", `A plan holds ${PLANNER_LIMITS.tasks} tasks and this one has ${items.length}: take a subject or a part out`);
    const { laid, revisions, finishOn } = layOut({ items, start: today, from: today, week, breaks: [] });
    const fits = finishOn === null || finishOn <= deadline;
    const within = <T extends { readonly day: string }>(list: readonly T[]) => (draft.onlyFits ? list.filter((x) => x.day <= deadline) : list);
    const planned = within(laid);
    const last = planned.at(-1)?.day ?? today;
    const estimate: PlanEstimate = {
      tasks: planned.length,
      minutes: sum(planned, (l) => l.item.minutes),
      startOn: today,
      finishOn: last,
      deadline,
      fits: fits || draft.onlyFits,
      sprints: planned.at(-1)?.sprint ?? 0,
      minutesToFit: fits ? null : minutesToFinish(items, today, deadline, week, []),
      tasksThatFit: fits ? null : laid.filter((l) => l.day <= deadline).length,
    };
    return { today, deadline, week, laid: planned, revisions: within(revisions).filter((r) => planned.some((l) => l.sprint === r.sprint)), estimate };
  }

  /** The review step: the tree of what will be planned, with its hours, its titles in the reading language, and when it ends. */
  async review(site: PracticeSite, learner: Learner, draft: PlanDraft, withTree: boolean, textLang?: TextLanguage): Promise<{ readonly subjects: readonly ReviewSubject[] | null; readonly estimate: PlanEstimate }> {
    await this.#mustBeAllowed(site, learner);
    const subjects = await this.#subjects(site, learner, draft, withTree ? textLang : undefined);
    return { subjects: withTree ? subjects.map((s) => s.view) : null, estimate: this.#planOf(draft, subjects).estimate };
  }

  /** The plan page's preview, open to a visitor too: when the draft would end, and the sections it covers without what is taken out. */
  async preview(site: PracticeSite, learner: Learner | null, draft: PlanDraft, textLang?: TextLanguage): Promise<PlanPreview> {
    const subjects = await this.#subjects(site, learner, draft, textLang);
    return {
      estimate: this.#planOf(draft, subjects).estimate,
      subjects: subjects.map(({ view: v }) => ({ id: v.id, name: v.name, level: v.level, minutes: v.minutes, done: v.done, sections: v.sections.map((s) => ({ title: s.title, minutes: s.minutes })) })),
    };
  }

  /** Make the plan of the saved draft `id`. Sent twice, it is one plan. */
  async create(site: PracticeSite, learner: Learner, id: string): Promise<{ readonly plan: PlannerDashboard; readonly created: boolean }> {
    await this.#mustBeAllowed(site, learner);
    const scope = this.#scope(site, learner);
    const stored = await this.store.draft(scope);
    if (stored === null || stored.id !== id) {
      // The same request again, after it made the plan: the plan it made.
      if (!(await this.store.madeFrom(scope, id))) throw new PracticeError("not_found", "This plan was started again or finished in another tab");
      return { plan: (await this.dashboard(site, learner))!, created: false };
    }
    const draft = readPlanDraft(stored.draft);
    if (draft === null) throw new PracticeError("invalid", "Go through the steps again: what the planner offers has changed");
    const config = await this.config(site.orgId);
    const { today, deadline, week, laid, revisions } = this.#planOf(draft, await this.#subjects(site, learner, draft));
    if (laid.length === 0) throw new PracticeError("invalid", "Nothing is left to plan: put a part back, or choose another subject");
    const work = laid.map((l) => l.item);
    const slugs = (kind: string) => work.filter((w) => w.key.startsWith(`${kind}:`)).map((w) => w.key.slice(kind.length + 1));
    const ids = await this.store.itemIds(scope, slugs("lesson"), slugs("problem"));
    const tasks: NewTask[] = laid.flatMap(({ item, day, sprint, position }) => {
      const itemId = ids.get(item.key);
      if (itemId === undefined) return [];
      return [{ day, sprint, position, kind: item.kind === "lesson" ? "learn" : "practice", itemId, title: item.title, topic: item.topic, quiz: item.kind === "quiz", estMinutes: item.minutes }];
    });
    const template = config.templates.find((t) => t.id === draft.template);
    const { created } = await this.store.create(
      scope,
      {
        draftId: id,
        name: template?.name ?? "My plan",
        startsOn: today,
        deadline,
        dailyMinutes: week.dailyMinutes,
        weekendMinutes: week.weekendMinutes,
        offDays: week.offDays,
        setup: { answers: draft.answers, template: draft.template, codeLang: draft.codeLang, subjects: draft.subjects },
      },
      [...tasks, ...revisions.map(closing)],
    );
    return { plan: (await this.dashboard(site, learner))!, created };
  }

  // --- the dashboard ------------------------------------------------------------------------------

  /** The running plan's kind: the wizard's own, one of before, or none. */
  async mode(site: PracticeSite, learner: Learner): Promise<"sprints" | "track" | null> {
    return (await this.store.plan(this.#scope(site, learner)))?.mode ?? null;
  }

  async #read(site: PracticeSite, learner: Learner) {
    const state = await this.store.read(this.#scope(site, learner), new Date(this.base.now()));
    return state === null || state.plan.mode !== "sprints" ? null : state;
  }

  /** A task as a page shows it, its item's title in the reading language where it has one (a plan keeps the title it was made with). */
  async #views(site: PracticeSite, spent: ReadonlyMap<string, number>, textLang: TextLanguage | undefined): Promise<(t: PlannerTaskRow) => PlannerTask> {
    if (textLang === undefined) return (t) => taskView(t, spent);
    const titled = await this.base.prep.titlesIn(site, textLang);
    return (t) => {
      const kind = t.problem !== null ? "problem" : t.lesson !== null ? "lesson" : null;
      return taskView(kind === null || t.itemId === null ? t : { ...t, title: titled(kind, t.itemId, t.title) }, spent);
    };
  }

  /** The plan as its dashboard shows it; null when the learner has none of the planner's. */
  async dashboard(site: PracticeSite, learner: Learner, textLang?: TextLanguage): Promise<PlannerDashboard | null> {
    const state = await this.#read(site, learner);
    if (state === null) return null;
    const { plan, tasks, breaks, spent, running } = state;
    const config = await this.config(site.orgId);
    const today = this.#today();
    const view = await this.#views(site, spent, textLang);
    const open = tasks.filter((t) => t.doneAt === null);
    const todays = tasks.filter((t) => t.day === today);
    const missed = open.filter((t) => t.day < today);
    const sprintsTotal = Math.max(0, ...tasks.map((t) => t.sprint));
    const current = Math.max(1, Math.min(sprintsTotal, placeOf(plan.startsOn, breaks, today).sprint));
    const sprints = Array.from({ length: sprintsTotal }, (_, i) => sprintSummary(state, i + 1, current, wrapOf(state, i + 1) !== null));
    const done = tasks.length - open.length;
    const finishOn = endOf(tasks, today);
    const rest = onBreak(today, breaks);
    const link = (t: PlannerTaskRow) => t.problem !== null || t.lesson !== null;
    const next = open.find((t) => t.id === running) ?? todays.find((t) => t.doneAt === null && link(t)) ?? missed.find(link) ?? open.find((t) => t.day > today && link(t));
    return {
      name: plan.name,
      startedOn: plan.startsOn,
      deadline: plan.deadline,
      finishOn,
      onTrack: finishOn <= plan.deadline && missed.length === 0,
      dailyMinutes: plan.dailyMinutes,
      weekendMinutes: plan.weekendMinutes,
      offDays: plan.offDays,
      finished: tasks.length > 0 && open.length === 0,
      overall: {
        percent: tasks.length === 0 ? 0 : Math.floor((100 * done) / tasks.length),
        sprintsDone: sprints.filter((s) => s.state === "done").length,
        sprints: sprintsTotal,
        done,
        total: tasks.length,
        spentMinutes: Math.round(sum([...spent.values()], (s) => s) / 60),
        plannedMinutes: sum(tasks, (t) => t.estMinutes),
      },
      sprint: current,
      sprints,
      days: daysOf(state, current, today),
      today: { day: today, tasks: todays.map(view), spentMinutes: Math.round(sum(todays, (t) => spent.get(t.id) ?? 0) / 60), scheduledMinutes: sum(todays, (t) => t.estMinutes) },
      missed: missed.slice(0, MISSED_SHOWN).map(view),
      missedTotal: missed.length,
      onBreak: rest === null ? null : { from: rest.from, to: rest.to },
      breaks: { on: config.breaks.on, left: Math.max(0, config.breaks.perPlan - breaks.length), maxDays: config.breaks.maxDays },
      next: next === undefined ? null : view(next),
    };
  }

  /** One sprint, day by day, with its tasks. */
  async sprint(site: PracticeSite, learner: Learner, n: number, textLang?: TextLanguage): Promise<SprintDetail> {
    const state = await this.#read(site, learner);
    if (state === null || !state.tasks.some((t) => t.sprint === n)) throw new PracticeError("not_found", "No such sprint");
    const today = this.#today();
    const last = Math.max(...state.tasks.map((t) => t.sprint));
    const current = Math.max(1, Math.min(last, placeOf(state.plan.startsOn, state.breaks, today).sprint));
    const wrap = wrapOf(state, n);
    const view = await this.#views(site, state.spent, textLang);
    return {
      sprint: sprintSummary(state, n, current, wrap !== null),
      days: daysOf(state, n, today).map((d) => ({ ...d, tasks: state.tasks.filter((t) => t.sprint === n && t.day === d.day).map(view) })),
      wrap: wrap === null ? null : { on: wrap.on, tasks: wrap.tasks, spentMinutes: wrap.spentMinutes, plannedMinutes: wrap.plannedMinutes },
    };
  }

  /** Wrap a sprint up once every task of it is done: its numbers as they stand are kept. */
  async wrapSprint(site: PracticeSite, learner: Learner, n: number): Promise<SprintDetail> {
    const state = await this.#read(site, learner);
    const tasks = state?.tasks.filter((t) => t.sprint === n) ?? [];
    if (state === null || tasks.length === 0) throw new PracticeError("not_found", "No such sprint");
    const left = tasks.filter((t) => t.doneAt === null).length;
    if (left > 0) throw new PracticeError("invalid", left === 1 ? "One task of this sprint is still open" : `${left} tasks of this sprint are still open`);
    await this.store.wrapSprint(
      this.#scope(site, learner),
      state.plan.id,
      { sprint: n, tasks: tasks.length, spentMinutes: Math.round(sum(tasks, (t) => state.spent.get(t.id) ?? 0) / 60), plannedMinutes: sum(tasks, (t) => t.estMinutes) },
      new Date(this.base.now()),
    );
    return this.sprint(site, learner, n);
  }

  // --- a day that did not go to plan ----------------------------------------------------------------

  /**
   * Lay every open task out again from today, missed ones first, in the order they had: with new hours or days when
   * given. `preview` only says when it would end.
   */
  async adjust(
    site: PracticeSite,
    learner: Learner,
    input: { readonly dailyMinutes?: number | undefined; readonly weekendMinutes?: number | null | undefined; readonly offDays?: readonly number[] | undefined; readonly deadline?: string | undefined },
    preview: boolean,
    /** From the older plan page, open while the planner is off: it has no break to end there, so a break under way ends. */
    older = false,
  ): Promise<{ readonly was: string; readonly finishOn: string; readonly moved: number }> {
    const today = this.#today();
    return this.#change(site, learner, ({ plan, tasks, breaks: had }) => {
      const now = had.find((b) => b.from <= today && today <= b.to);
      if (now !== undefined && !older) throw new PracticeError("invalid", "End your break first, then adjust the plan");
      const to = addDays(today, -1);
      const breaks = had.map((b) => (b.id === now?.id ? { ...b, to } : b));
      const week = this.#week({ dailyMinutes: input.dailyMinutes ?? plan.dailyMinutes, weekendMinutes: input.weekendMinutes === undefined ? plan.weekendMinutes : input.weekendMinutes, offDays: input.offDays ?? plan.offDays });
      // Sent back as it is, a date now near or past stands; only a new one is checked.
      const deadline = input.deadline === undefined || input.deadline === plan.deadline ? plan.deadline : this.#deadline(input.deadline, today);
      const laid = relay(tasks, plan.startsOn, today, today, week, breaks);
      return { write: preview ? null : { ...laid.write, settings: { deadline, ...week }, ...(now === undefined ? {} : { endBreak: { id: now.id, to } }) }, result: laid.result };
    });
  }

  /** Stop for `days` days from today: everything still open waits until after. */
  async takeBreak(site: PracticeSite, learner: Learner, days: number, preview: boolean): Promise<{ readonly was: string; readonly finishOn: string; readonly moved: number }> {
    const { breaks: policy } = await this.config(site.orgId);
    if (!policy.on) throw new PracticeError("invalid", "This site gives no breaks in a plan");
    if (!Number.isInteger(days) || days < 1 || days > policy.maxDays) throw new PracticeError("invalid", `A break is 1 to ${policy.maxDays} days`);
    const today = this.#today();
    return this.#change(site, learner, ({ plan, tasks, breaks }) => {
      if (onBreak(today, breaks) !== null) throw new PracticeError("invalid", "You are on a break already");
      if (breaks.length >= policy.perPlan) throw new PracticeError("limit_reached", `A plan has ${policy.perPlan} breaks, and yours are taken`);
      if (!tasks.some((t) => t.doneAt === null)) throw new PracticeError("invalid", "Every task of this plan is done");
      const rest = { from: today, to: addDays(today, days - 1) };
      const laid = relay(tasks, plan.startsOn, today, addDays(rest.to, 1), plan, [...breaks, rest]);
      return { write: preview ? null : { ...laid.write, startBreak: rest }, result: laid.result };
    });
  }

  /** Come back early: the plan goes on from today. */
  async endBreak(site: PracticeSite, learner: Learner): Promise<{ readonly was: string; readonly finishOn: string; readonly moved: number }> {
    const today = this.#today();
    return this.#change(site, learner, ({ plan, tasks, breaks }) => {
      const now = breaks.find((b) => b.from <= today && today <= b.to);
      if (now === undefined) throw new PracticeError("invalid", "You are not on a break");
      const to = addDays(today, -1);
      const laid = relay(tasks, plan.startsOn, today, today, plan, breaks.map((b) => (b.id === now.id ? { ...b, to } : b)));
      return { write: { ...laid.write, endBreak: { id: now.id, to } }, result: laid.result };
    });
  }

  async #change<T>(site: PracticeSite, learner: Learner, change: (state: PlannerState) => { readonly write: PlanChange | null; readonly result: T }): Promise<T> {
    const result = await this.store.change(this.#scope(site, learner), change);
    if (result === null) throw new PracticeError("not_found", "There is no plan to change");
    return result;
  }

  // --- the task bar -------------------------------------------------------------------------------

  /** The task a page is, with the day's list and its clock; null when the page is in no task of the running plan. */
  async taskBar(site: PracticeSite, learner: Learner, kind: "problem" | "lesson", slug: string, textLang?: TextLanguage): Promise<TaskBarView | null> {
    const state = await this.#read(site, learner);
    if (state === null) return null;
    const today = this.#today();
    const same = state.tasks.filter((t) => (kind === "problem" ? t.problem?.slug : t.lesson?.slug) === slug);
    const current = same.find((t) => t.day === today) ?? same.find((t) => t.doneAt === null) ?? same.at(-1);
    if (current === undefined) return null;
    const todays = state.tasks.filter((t) => t.day === today);
    const view = await this.#views(site, state.spent, textLang);
    return { current: view(current), tasks: todays.map(view), running: state.running, dayMinutes: sum(todays, (t) => t.estMinutes) };
  }

  async timer(site: PracticeSite, learner: Learner, task: string, action: "start" | "beat" | "pause"): Promise<void> {
    if (!(await this.store.timer(this.#scope(site, learner), task, action, new Date(this.base.now())))) throw new PracticeError("not_found", "No such task in your plan");
  }

  // --- housekeeping -------------------------------------------------------------------------------

  /** Hourly: clocks left open by a closed tab end where they were last heard, and old drafts go. */
  async sweep(): Promise<void> {
    for (const org of await this.base.identity.listOrganisations()) await this.store.tidy(org.id, new Date(this.base.now()), DRAFT_DAYS);
  }
}

const closingTitle = (sprint: number) => `Sprint ${sprint} revision`;

const closing = (r: { readonly day: string; readonly sprint: number; readonly position: number }): NewTask => ({
  ...r,
  kind: "revise",
  itemId: null,
  title: closingTitle(r.sprint),
  topic: "",
  quiz: false,
  estMinutes: REVISION_MINUTES,
});

const taskView = (t: PlannerTaskRow, spent: ReadonlyMap<string, number>): PlannerTask => ({
  id: t.id,
  day: t.day,
  sprint: t.sprint,
  kind: t.kind,
  quiz: t.quiz,
  title: t.title,
  topic: t.topic,
  estMinutes: t.estMinutes,
  spentSeconds: spent.get(t.id) ?? 0,
  done: t.doneAt !== null,
  movedFrom: t.movedFrom,
  link: t.problem !== null ? { kind: "problem", slug: t.problem.slug } : t.lesson !== null ? { kind: "lesson", slug: t.lesson.slug } : null,
  difficulty: t.quiz ? null : (t.problem?.difficulty ?? null),
});

function sprintSummary(state: PlannerState, n: number, current: number, wrapped: boolean): SprintSummary {
  const tasks = state.tasks.filter((t) => t.sprint === n);
  const days = sprintDays(state.plan.startsOn, state.breaks, n);
  const done = tasks.filter((t) => t.doneAt !== null).length;
  return {
    n,
    from: days[0]!,
    to: days.at(-1)!,
    topics: [...new Set(tasks.map((t) => t.topic).filter((t) => t !== ""))].slice(0, 3),
    minutes: sum(tasks, (t) => t.estMinutes),
    done,
    total: tasks.length,
    state: tasks.length > 0 && done === tasks.length ? "done" : n <= current ? "now" : "next",
    wrapped,
  };
}

function daysOf(state: PlannerState, sprint: number, today: string): readonly SprintDay[] {
  return sprintDays(state.plan.startsOn, state.breaks, sprint).map((day) => {
    const tasks = state.tasks.filter((t) => t.day === day && t.sprint === sprint);
    const done = tasks.filter((t) => t.doneAt !== null).length;
    const resting = onBreak(day, state.breaks) !== null;
    const stateOf = (): SprintDay["state"] => {
      if (resting) return done === 0 ? "break" : "done";
      if (day === today && tasks.length > 0) return "today";
      if (tasks.length === 0) return "off";
      if (done === tasks.length) return "done";
      return day < today ? "missed" : "next";
    };
    return { day, no: placeOf(state.plan.startsOn, state.breaks, day).no, state: stateOf(), minutes: sum(tasks, (t) => t.estMinutes), done, total: tasks.length };
  });
}

/** The day a task was finished, in India; null while it is open. */
const doneOn = (t: PlannerTaskRow): string | null => (t.doneAt === null ? null : isoDate(Date.parse(t.doneAt)));

const latest = (days: readonly string[], none: string): string => days.reduce((a, b) => (b > a ? b : a), days[0] ?? none);

/** When a plan ends: its last open task's day; with none open, the day the last one was finished. */
const endOf = (tasks: readonly PlannerTaskRow[], today: string): string => {
  const open = tasks.filter((t) => t.doneAt === null);
  return open.length > 0 ? latest(open.map((t) => t.day), today) : latest(tasks.map((t) => doneOn(t)!), today);
};

/** The revision that closes the sprint it stands in. One carried on into a later sprint keeps its name, and is a task like any other there. */
const isClosing = (t: PlannerTaskRow): boolean => t.kind === "revise" && t.itemId === null && t.title === closingTitle(t.sprint);

/** A sprint's wrap-up while it stands: work laid into the sprint since opens it again, until it is wrapped up anew. */
function wrapOf(state: PlannerState & { readonly wraps: readonly SprintWrap[] }, n: number): SprintWrap | null {
  const wrap = state.wraps.find((w) => w.sprint === n);
  const tasks = state.tasks.filter((t) => t.sprint === n);
  return wrap !== undefined && wrap.tasks === tasks.length && tasks.every((t) => t.doneAt !== null) ? wrap : null;
}

/**
 * Every open task laid out again, in the order it had, from `from`. A learner's own task keeps a day still to come
 * that work may stand on; the revisions that close sprints are made anew. What was finished ahead of its day goes to
 * the day it was finished, so the days it was planned for are free; it takes its time out of that day only.
 */
export function relay(
  tasks: readonly PlannerTaskRow[],
  start: string,
  today: string,
  from: string,
  week: Week,
  breaks: readonly Span[],
): { readonly write: Pick<PlanChange, "moves" | "drop" | "add">; readonly result: { readonly was: string; readonly finishOn: string; readonly moved: number } } {
  const open = tasks.filter((t) => t.doneAt === null);
  const finished = tasks.filter((t) => t.doneAt !== null);
  const begun = new Set(open.filter((t) => !isClosing(t)).map((t) => t.sprint));
  // A sprint's own open revision is made anew with its work; one whose work is all done is still to do, as a task.
  const redone = open.filter((t) => isClosing(t) && begun.has(t.sprint));
  const stays = open.filter((t) => t.kind === "custom" && t.day >= from && onBreak(t.day, breaks) === null);
  const items = open.filter((t) => !redone.includes(t) && !stays.includes(t)).map((t) => ({ task: t, minutes: t.estMinutes }));

  const position = new Map<string, number>();
  for (const t of tasks) if (t.doneAt === null ? stays.includes(t) : t.day <= doneOn(t)!) position.set(t.day, Math.max(position.get(t.day) ?? -1, t.position));
  const ahead = finished
    .filter((t) => t.day > doneOn(t)!)
    .map((t) => {
      const day = doneOn(t)! < start ? start : doneOn(t)!;
      const at = (position.get(day) ?? -1) + 1;
      position.set(day, at);
      return { task: t, day, sprint: placeOf(start, breaks, day).sprint, position: at };
    });
  const kept = [
    ...stays.map((t) => ({ day: t.day, minutes: t.estMinutes, position: t.position })),
    ...finished.map((t) => ({ day: doneOn(t)!, minutes: t.estMinutes, position: position.get(doneOn(t)!) ?? -1 })),
  ].filter((k) => k.day >= from);
  // A finished sprint that work is laid into again gets a revision again.
  const revised = new Set(finished.filter((t) => isClosing(t) && begun.has(t.sprint) && !ahead.some((a) => a.task.id === t.id)).map((t) => t.sprint));
  const { laid, revisions } = layOut({ items, start, from, week, breaks, kept, revised });
  const carried = new Set(laid.filter((l) => l.item.task.kind === "revise" && l.item.task.title === closingTitle(l.sprint)).map((l) => l.sprint));
  const placed = [
    ...laid.map((l) => ({ task: l.item.task, day: l.day, sprint: l.sprint, position: l.position })),
    ...stays.map((t) => ({ task: t, day: t.day, sprint: placeOf(start, breaks, t.day).sprint, position: t.position })),
  ];
  const moves = [...ahead, ...placed]
    .filter((p) => p.day !== p.task.day || p.sprint !== p.task.sprint || p.position !== p.task.position)
    .map((p) => ({ id: p.task.id, day: p.day, sprint: p.sprint, position: p.position, done: p.task.doneAt !== null, missed: p.task.doneAt === null && p.task.day < today && p.day !== p.task.day }));
  return {
    write: { moves, drop: redone.map((t) => t.id), add: revisions.filter((r) => !carried.has(r.sprint)).map(closing) },
    result: { was: endOf(tasks, today), finishOn: placed.length > 0 ? latest(placed.map((p) => p.day), today) : endOf(tasks, today), moved: moves.filter((m) => m.missed).length },
  };
}
