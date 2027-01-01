import {
  bestTemplate,
  PLANNER_LIMITS,
  type CatalogCodeLang,
  type CompanyItem,
  type OrgId,
  type PlanCard,
  type PlanDraft,
  type PlanEstimate,
  type PlanHistoryEntry,
  type PlannerConfig,
  type PlannerDashboard,
  type PlannerSetup,
  type PlannerSubject,
  type PlannerTask,
  type PlanPreview,
  type PlanSpan,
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
  type PlannerPlan,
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
import { addWhatFits, halfOfLastPart, interleave, intoLastPart, layOut, minutesToFinish, onBreak, placeOf, REVISION_MINUTES, someOfEach, sprintDays, stretched, stretchToFit, weekMinutes, weekOf, type Span, type Week } from "./learn-planner-days.js";
import { addDays } from "./prep-plan.js";
import { PracticeError } from "./practice.js";
import { taskTitle } from "./prep.js";

/**
 * The planner (TP3). Lane C's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-planner-routes.ts, its rows in store learn-planner-store.ts (migration 0103).
 *
 * A plan is made from a draft the wizard saves step by step: subjects, each at a level that says which part of one of
 * the site's sheets or tracks it is (core learn-planner.ts), without what the learner has done or taken out, laid over
 * their days by learn-planner-days.ts. Code decides it; the same draft on the same day gives the same plan.
 *
 * The plan is the study plan of before with `mode = 'sprints'` (0103): a solved problem and a finished lesson complete
 * its tasks through PrepService, as ever. Its last part takes in problems asked at the companies the learner aims at, as
 * many as still end by the finish date, each saying where it was asked; adjusting the plan adds those it has not, and
 * nothing else does. What it does not do is move missed work on by itself: the learner adjusts the
 * plan, or takes a break, and sees the new finish date first.
 *
 * A learner keeps several plans (0120): the open one is what everything here is about, but `plans`, `open`, `rename` and
 * `remove`. Its week may have its own time for each day, some days may have a time of their own (`spans`: holidays,
 * exams, a long weekend), and one task may be moved to another day by hand. Every such change is in the plan's history,
 * and the latest can be taken back.
 */

const CONFIG_CACHE_MS = 30_000;
/** The most sprints a plan is shown as: the longest one (PLANNER_LIMITS.maxDays), and its breaks. */
const MAX_SPRINTS = 260;
const SETUP_CACHE_MS = 5 * 60_000;
/** A wizard left alone this long is forgotten. */
const DRAFT_DAYS = 180;
const QUIZ_MINUTES = 5;
const PROBLEM_MINUTES = { easy: 20, medium: 40, hard: 60 } as const;
const MISSED_SHOWN = 50;
/** Company problems the review lists, and those a plan remembers its learner took out. */
const COMPANY_LISTED = 60;
const NAMES_CACHE_MS = 5 * 60_000;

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
  readonly askedBy: readonly string[];
}

/** A target company's problem, as work for a plan. */
interface CompanyWork extends Work {
  readonly itemId: string;
  readonly languages: readonly string[];
}
/** Each item's modules in a sheet or a track, by `kind:slug`: the name as written, and in a reading language. */
type ModuleNames = ReadonlyMap<string, readonly { readonly own: string; readonly shown: string }[]>;

export interface PlannerSettingsView {
  readonly config: PlannerConfig;
  readonly version: number;
  readonly updatedAt: string | null;
  readonly updatedBy: string | null;
}

/** Whether a problem may be planned in a code language: it has it, or its languages are of another kind (SQL). */
const inCode = (languages: readonly string[], codeLang: string): boolean => languages.length > 0 && (languages.includes(codeLang) || !languages.some((l) => l === "cpp" || l === "java" || l === "python"));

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
  readonly #names = new Map<string, { readonly at: number; readonly names: Promise<ModuleNames> }>();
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
          modules: [{ id: `m${i + 1}`, title: m.title, items: m.items.filter((x) => x.kind === "lesson" || x.languages.length === 0 || inCode(x.languages, codeLang)) }],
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
        for (const i of items) work.push({ ...i, topic: m.title, module: key, askedBy: [] });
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
      companies: config.companies.on,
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

  /** Code problems of the learner's target companies, most asked first, a company at a time, their titles in the reading language. */
  async #companies(site: PracticeSite, learner: Learner | null, config: PlannerConfig, textLang?: TextLanguage, also: readonly string[] = []): Promise<readonly CompanyWork[]> {
    if (!config.companies.on) return [];
    const asked = await this.base.community.targetQuestions(site, learner, also);
    if (asked.length === 0) return [];
    const titled = textLang === undefined ? null : await this.base.prep.titlesIn(site, textLang);
    return asked.flatMap(({ problem: p, askedBy }) =>
      p.kind !== "code"
        ? []
        : [{ key: `problem:${p.slug}`, title: titled?.("problem", p.id, p.title) ?? p.title, kind: "problem" as const, minutes: PROBLEM_MINUTES[p.difficulty], difficulty: p.difficulty, topic: "", module: "", askedBy, itemId: p.id, languages: p.languages }],
    );
  }

  /** The week a draft or an adjustment says: day by day when it does, else by weekdays, weekends and days off. */
  #week(input: Pick<PlanDraft, "dailyMinutes" | "weekendMinutes" | "offDays" | "dayMinutes">): Required<Omit<Week, "spans">> {
    if (input.dayMinutes !== undefined) {
      if (!input.dayMinutes.some((m) => m > 0)) throw new PracticeError("invalid", "Give at least one day some time");
      return weekOf(input.dayMinutes);
    }
    const offDays = [...new Set(input.offDays)].sort();
    if (offDays.length >= 7) throw new PracticeError("invalid", "Leave at least one day a week to study");
    return { dailyMinutes: input.dailyMinutes, weekendMinutes: input.weekendMinutes, offDays, dayMinutes: null };
  }

  /** A stretch of days with a time of its own, not over yet and within the years a plan may take. */
  #span(span: PlanSpan, today: string): PlanSpan {
    if (span.to < span.from) throw new PracticeError("invalid", "The last of these days is before the first");
    if (span.to < today) throw new PracticeError("invalid", "These days are over already");
    if (span.to > addDays(today, PLANNER_LIMITS.maxDays)) throw new PracticeError("invalid", "Choose days within three years");
    return { ...span, reason: span.reason.trim() };
  }

  #deadline(day: string | null, today: string): string {
    if (day === null || day < addDays(today, PLANNER_LIMITS.minDays)) throw new PracticeError("invalid", "A finish date is at least a week away");
    if (day > addDays(today, PLANNER_LIMITS.maxDays)) throw new PracticeError("invalid", "A finish date is within three years");
    return day;
  }

  /** The draft's work laid over the learner's days, with the companies' problems that fit in its last part. */
  #planOf(draft: PlanDraft, config: PlannerConfig, subjects: readonly { readonly work: readonly Work[] }[], companies: readonly CompanyWork[]) {
    const today = this.#today();
    const deadline = this.#deadline(draft.deadline, today);
    const spans = (draft.spans ?? []).filter((s) => s.to >= today).map((s) => this.#span(s, today));
    const week = { ...this.#week(draft), spans };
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
    const lay = (list: readonly Work[]) => layOut({ items: list, start: today, from: today, week, breaks: [] });
    const alone = lay(items);
    const fits = alone.finishOn === null || alone.finishOn <= deadline;
    const within = <T extends { readonly day: string }>(list: readonly T[]) => (draft.onlyFits ? list.filter((x) => x.day <= deadline) : list);
    // What there is time for: some of every part, not all of the first parts and none of the last.
    const some = fits ? items : someOfEach(queues, (list) => lay(list).finishOn, deadline);
    const own = draft.onlyFits ? some : items;
    const has = new Set(own.map((w) => w.key));
    const codeLang = draft.codeLang ?? config.codeLangs[0]!;
    const extras: readonly Work[] = companies.filter((w) => !removed.has(w.key) && !has.has(w.key) && inCode(w.languages, codeLang)).slice(0, config.companies.max);
    // A plan cut at its finish date has no free room: there they take the place of its last work, half of the last part at most.
    const all = fits || !draft.onlyFits ? addWhatFits(items, extras, (list) => lay(list).finishOn, deadline) : intoLastPart(own, halfOfLastPart(own, extras));
    const { laid, revisions } = all === items ? alone : lay(all);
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
      tasksThatFit: fits ? null : some.length,
      companies: planned.flatMap((l) => (l.item.askedBy.length > 0 ? [l.item.key] : [])),
    };
    return { today, deadline, week, laid: planned, revisions: within(revisions).filter((r) => planned.some((l) => l.sprint === r.sprint)), estimate };
  }

  /**
   * The review step: the tree of what will be planned, with its hours, its titles in the reading language, and when it
   * ends; and the companies' problems it may take in (`estimate.companies` says which found room).
   */
  async review(site: PracticeSite, learner: Learner, draft: PlanDraft, withTree: boolean, textLang?: TextLanguage): Promise<{ readonly subjects: readonly ReviewSubject[] | null; readonly companies: readonly CompanyItem[] | null; readonly estimate: PlanEstimate }> {
    await this.#mustBeAllowed(site, learner);
    const config = await this.config(site.orgId);
    const reading = withTree ? textLang : undefined;
    const [subjects, companies] = await Promise.all([this.#subjects(site, learner, draft, reading), this.#companies(site, learner, config, reading)]);
    const codeLang = draft.codeLang ?? config.codeLangs[0]!;
    // Those the subjects do not have come first: a company asks mostly what the sheet has already.
    const has = new Set(subjects.flatMap((s) => s.work.map((w) => w.key)));
    const offered = companies.filter((w) => inCode(w.languages, codeLang));
    const listed = [...offered.filter((w) => !has.has(w.key)), ...offered.filter((w) => has.has(w.key))];
    return {
      subjects: withTree ? subjects.map((s) => s.view) : null,
      companies: withTree ? listed.slice(0, COMPANY_LISTED).map(({ key, title, kind, minutes, difficulty, askedBy }) => ({ key, title, kind, minutes, difficulty, askedBy })) : null,
      estimate: this.#planOf(draft, config, subjects, companies).estimate,
    };
  }

  /**
   * The plan page's preview, open to a visitor too: the very plan the draft would make today, with the problems of the
   * learner's target companies and of `aims`, those that join them when the plan is made. It names the sections that have
   * work in it, so a plan cut at its finish date names only what is before it.
   */
  async preview(site: PracticeSite, learner: Learner | null, draft: PlanDraft, aims: readonly string[] = [], textLang?: TextLanguage): Promise<PlanPreview> {
    const config = await this.config(site.orgId);
    const [subjects, companies] = await Promise.all([this.#subjects(site, learner, draft, textLang), this.#companies(site, learner, config, undefined, aims)]);
    const { laid, estimate } = this.#planOf(draft, config, subjects, companies);
    const planned = new Map<string, { minutes: number; tasks: number }>();
    for (const { item } of laid) {
      const had = planned.get(item.module) ?? { minutes: 0, tasks: 0 };
      planned.set(item.module, { minutes: had.minutes + item.minutes, tasks: had.tasks + 1 });
    }
    return {
      estimate,
      subjects: subjects.map(({ view: v }) => {
        const sections = v.sections.map((s) => ({ title: s.title, minutes: sum(s.modules, (m) => planned.get(m.key)?.minutes ?? 0), tasks: sum(s.modules, (m) => planned.get(m.key)?.tasks ?? 0) })).filter((s) => s.minutes > 0);
        return { id: v.id, name: v.name, level: v.level, minutes: sum(sections, (s) => s.minutes), done: v.done, sections };
      }),
    };
  }

  /** Make the plan of the saved draft `id`. Sent twice, it is one plan. */
  async create(site: PracticeSite, learner: Learner, id: string, textLang?: TextLanguage): Promise<{ readonly plan: PlannerDashboard; readonly created: boolean }> {
    await this.#mustBeAllowed(site, learner);
    const scope = this.#scope(site, learner);
    const stored = await this.store.draft(scope);
    if (stored === null || stored.id !== id) {
      // The same request again, after it made the plan: the plan it made.
      if (!(await this.store.madeFrom(scope, id))) throw new PracticeError("not_found", "This plan was started again or finished in another tab");
      return { plan: (await this.dashboard(site, learner, textLang))!, created: false };
    }
    const draft = readPlanDraft(stored.draft);
    if (draft === null) throw new PracticeError("invalid", "Go through the steps again: what the planner offers has changed");
    const config = await this.config(site.orgId);
    const [subjects, companies] = await Promise.all([this.#subjects(site, learner, draft), this.#companies(site, learner, config)]);
    const { today, deadline, week, laid, revisions } = this.#planOf(draft, config, subjects, companies);
    if (laid.length === 0) throw new PracticeError("invalid", "Nothing is left to plan: put a part back, or choose another subject");
    const work = laid.map((l) => l.item);
    const slugs = (kind: string) => work.filter((w) => w.key.startsWith(`${kind}:`)).map((w) => w.key.slice(kind.length + 1));
    const ids = await this.store.itemIds(scope, slugs("lesson"), slugs("problem"));
    const tasks: NewTask[] = laid.flatMap(({ item, day, sprint, position }) => {
      const itemId = ids.get(item.key);
      if (itemId === undefined) return [];
      return [{ day, sprint, position, kind: item.kind === "lesson" ? "learn" : "practice", itemId, title: item.title, topic: item.topic, askedBy: item.askedBy, quiz: item.kind === "quiz", estMinutes: item.minutes }];
    });
    const template = config.templates.find((t) => t.id === draft.template);
    const own = draft.name?.trim() ?? "";
    const made = await this.store.create(
      scope,
      {
        draftId: id,
        name: own !== "" ? own : (template?.name ?? "My prep"),
        startsOn: today,
        deadline,
        dailyMinutes: week.dailyMinutes,
        weekendMinutes: week.weekendMinutes,
        offDays: week.offDays,
        dayMinutes: week.dayMinutes,
        spans: week.spans,
        // `without`: adjusting the plan never brings back a company's problem its learner took out.
        setup: { answers: draft.answers, template: draft.template, codeLang: draft.codeLang, subjects: draft.subjects, without: companies.map((w) => w.key).filter((key) => draft.removed.includes(key)).slice(0, COMPANY_LISTED) },
      },
      [...tasks, ...revisions.map(closing)],
      PLANNER_LIMITS.plans,
    );
    if (made === null) throw new PracticeError("limit_reached", `You have ${PLANNER_LIMITS.plans} preps, the most you can keep. Delete one you no longer need, then make this one`);
    return { plan: (await this.dashboard(site, learner, textLang))!, created: made.created };
  }

  // --- the learner's plans ------------------------------------------------------------------------

  /** Every plan of the learner's list, the open one first, what comes next in the reading language. */
  async plans(site: PracticeSite, learner: Learner, textLang?: TextLanguage): Promise<readonly PlanCard[]> {
    const [cards, titled] = await Promise.all([this.store.plans(this.#scope(site, learner), this.#today()), textLang === undefined ? null : this.base.prep.titlesIn(site, textLang)]);
    return cards.map(({ next, startsOn, finishOn, ...c }) => ({
      ...c,
      startedOn: startsOn,
      finishOn: finishOn ?? startsOn,
      next: next === null ? null : titled === null || next.itemId === null || next.kind === "custom" ? next.title : taskTitle(next.title, (own) => titled(next.kind === "learn" ? "lesson" : "problem", next.itemId!, own)),
    }));
  }

  async open(site: PracticeSite, learner: Learner, plan: string): Promise<void> {
    if (!(await this.store.open(this.#scope(site, learner), plan))) throw new PracticeError("not_found", "No such prep");
  }

  /** Take a plan of before the planner on as the planner's own, as it stands. */
  async adopt(site: PracticeSite, learner: Learner, plan: string): Promise<void> {
    if (!(await this.store.adopt(this.#scope(site, learner), plan))) throw new PracticeError("not_found", "There is no older prep open to bring over");
  }

  async rename(site: PracticeSite, learner: Learner, plan: string, name: string): Promise<void> {
    if (!(await this.store.rename(this.#scope(site, learner), plan, name))) throw new PracticeError("not_found", "No such prep");
  }

  async remove(site: PracticeSite, learner: Learner, plan: string): Promise<void> {
    if (!(await this.store.remove(this.#scope(site, learner), plan))) throw new PracticeError("not_found", "No such prep");
  }

  /** Every task of the open plan, in order: its board and its sheet. */
  async tasks(site: PracticeSite, learner: Learner, textLang?: TextLanguage): Promise<{ readonly plan: string; readonly today: string; readonly tasks: readonly PlannerTask[] }> {
    const read = await this.#read(site, learner);
    if (read === null) throw new PracticeError("not_found", "There is no plan");
    const { plan, tasks, spent } = await this.#inLanguage(site, read, textLang);
    return { plan: plan.id, today: this.#today(), tasks: tasks.map((t) => taskView(t, spent)) };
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

  /** The names of a sheet's or a track's modules in a reading language, by the items in them; kept for a few minutes, the same for everyone. */
  #moduleNames(site: PracticeSite, subject: PlannerSubject, codeLang: CatalogCodeLang, textLang: TextLanguage): Promise<ModuleNames> {
    const key = `${site.orgId}|${subject.source.type}:${subject.source.slug}|${codeLang}|${textLang}`;
    const now = this.base.now();
    const hit = this.#names.get(key);
    if (hit !== undefined && now - hit.at < NAMES_CACHE_MS) return hit.names;
    const names = Promise.all([this.#tree(site, null, subject, codeLang), this.#tree(site, null, subject, codeLang, textLang)]).then(([own, shown]) => {
      const out = new Map<string, { own: string; shown: string }[]>();
      own?.forEach((section, i) =>
        section.modules.forEach((m, k) => {
          const name = { own: m.title, shown: shown?.[i]?.modules[k]?.title ?? m.title };
          for (const item of m.items) out.set(`${item.kind}:${item.slug}`, [...(out.get(`${item.kind}:${item.slug}`) ?? []), name]);
        }),
      );
      return out;
    });
    for (const [k, v] of this.#names) if (now - v.at >= NAMES_CACHE_MS) this.#names.delete(k);
    this.#names.set(key, { at: now, names });
    names.catch(() => this.#names.delete(key));
    return names;
  }

  /**
   * A plan's tasks with their items' titles and their modules' names in the reading language, where they have one: a plan
   * keeps the words it was made with, and only the module's name, so that is found through the item.
   */
  async #inLanguage<T extends { readonly plan: PlannerPlan; readonly tasks: readonly PlannerTaskRow[] }>(site: PracticeSite, state: T, textLang: TextLanguage | undefined): Promise<T> {
    if (textLang === undefined) return state;
    const config = await this.config(site.orgId);
    const codeLang = config.codeLangs.find((l) => l === state.plan.codeLang) ?? config.codeLangs[0]!;
    const from = state.plan.subjects.flatMap((p) => config.subjects.filter((s) => s.id === p.subject));
    const [titled, ...names] = await Promise.all([this.base.prep.titlesIn(site, textLang), ...from.map((s) => this.#moduleNames(site, s, codeLang, textLang))]);
    const topicOf = (t: PlannerTaskRow): string => {
      if (t.topic === "") return "";
      const key = t.problem !== null ? `problem:${t.problem.slug}` : t.lesson !== null ? `lesson:${t.lesson.slug}` : "";
      const found = names.flatMap((n) => n.get(key) ?? []);
      return (found.find((m) => m.own === t.topic) ?? found[0])?.shown ?? t.topic;
    };
    return {
      ...state,
      tasks: state.tasks.map((t) => {
        const kind = t.problem !== null ? "problem" : t.lesson !== null ? "lesson" : null;
        return kind === null || t.itemId === null ? t : { ...t, title: taskTitle(t.title, (own) => titled(kind, t.itemId!, own)), topic: topicOf(t) };
      }),
    };
  }

  /** The plan as its dashboard shows it; null when the learner has none of the planner's. */
  async dashboard(site: PracticeSite, learner: Learner, textLang?: TextLanguage): Promise<PlannerDashboard | null> {
    const read = await this.#read(site, learner);
    if (read === null) return null;
    const state = await this.#inLanguage(site, read, textLang);
    const { plan, tasks, breaks, spent, running } = state;
    const config = await this.config(site.orgId);
    const today = this.#today();
    const view = (t: PlannerTaskRow) => taskView(t, spent);
    const open = tasks.filter((t) => t.doneAt === null);
    const todays = tasks.filter((t) => t.day === today);
    const missed = open.filter((t) => t.day < today);
    const sprintsTotal = Math.min(MAX_SPRINTS, Math.max(0, ...tasks.map((t) => t.sprint)));
    const current = Math.max(1, Math.min(sprintsTotal, placeOf(plan.startsOn, breaks, today).sprint));
    const sprints = Array.from({ length: sprintsTotal }, (_, i) => sprintSummary(state, i + 1, current, wrapOf(state, i + 1) !== null));
    const done = tasks.length - open.length;
    const finishOn = endOf(tasks, today);
    const rest = onBreak(today, breaks);
    const link = (t: PlannerTaskRow) => t.problem !== null || t.lesson !== null;
    const next = open.find((t) => t.id === running) ?? todays.find((t) => t.doneAt === null && link(t)) ?? missed.find(link) ?? open.find((t) => t.day > today && link(t));
    return {
      id: plan.id,
      name: plan.name,
      startedOn: plan.startsOn,
      deadline: plan.deadline,
      finishOn,
      onTrack: finishOn <= plan.deadline && missed.length === 0,
      dailyMinutes: plan.dailyMinutes,
      weekendMinutes: plan.weekendMinutes,
      offDays: plan.offDays,
      dayMinutes: weekMinutes(plan),
      spans: plan.spans,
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
    const read = await this.#read(site, learner);
    if (read === null || !read.tasks.some((t) => t.sprint === n)) throw new PracticeError("not_found", "No such sprint");
    const state = await this.#inLanguage(site, read, textLang);
    const today = this.#today();
    const last = Math.max(...state.tasks.map((t) => t.sprint));
    const current = Math.max(1, Math.min(last, placeOf(state.plan.startsOn, state.breaks, today).sprint));
    const wrap = wrapOf(state, n);
    const view = (t: PlannerTaskRow) => taskView(t, state.spent);
    const quiz = wrap !== null && (await this.config(site.orgId)).sprintQuiz ? await this.base.prep.sprintQuizCard(site, learner, state.plan.id, n, state.tasks.filter((t) => t.sprint === n)) : null;
    return {
      sprint: sprintSummary(state, n, current, wrap !== null),
      days: daysOf(state, n, today).map((d) => ({ ...d, tasks: state.tasks.filter((t) => t.sprint === n && t.day === d.day).map(view) })),
      wrap: wrap === null ? null : { on: wrap.on, tasks: wrap.tasks, spentMinutes: wrap.spentMinutes, plannedMinutes: wrap.plannedMinutes },
      quiz,
    };
  }

  // --- the sprint's quiz --------------------------------------------------------------------------

  /** The quiz is the planner's while its switch is on, on a plan of the planner's own. */
  async #quizOpen(site: PracticeSite, learner: Learner): Promise<void> {
    if (!(await this.config(site.orgId)).sprintQuiz) throw new PracticeError("not_found", "This site has no sprint quiz");
    if ((await this.mode(site, learner)) !== "sprints") throw new PracticeError("not_found", "No such sprint");
  }

  /** A sprint's quiz (PrepService, as the older plan's): its questions once its work is done or its days are over. */
  async sprintQuiz(site: PracticeSite, learner: Learner, n: number, textLang?: TextLanguage) {
    await this.#quizOpen(site, learner);
    return this.base.prep.sprintQuiz(site, learner, n, { textLang });
  }

  async takeSprintQuiz(site: PracticeSite, learner: Learner, n: number, answers: Readonly<Record<string, string>>, textLang?: TextLanguage) {
    await this.#quizOpen(site, learner);
    return this.base.prep.takeSprintQuiz(site, learner, n, answers, { textLang });
  }

  /** Wrap a sprint up once every task of it is done: its numbers as they stand are kept. */
  async wrapSprint(site: PracticeSite, learner: Learner, n: number, textLang?: TextLanguage): Promise<SprintDetail> {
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
    return this.sprint(site, learner, n, textLang);
  }

  // --- a day that did not go to plan ----------------------------------------------------------------

  /**
   * Lay every open task out again from today, missed ones first, in the order they had: with a new week, or some days
   * with a time of their own, when given, and with the target companies' problems the plan has not, as many as still end
   * by its finish date and as the site lets one plan have. `preview` only says when it would end.
   *
   * `fit`: "move" lets the last day move, and the finish date with it when it goes past; "keep" holds the last day and
   * stretches the week as little as that takes. Without it the finish date stays as it is, as before there was a choice.
   */
  async adjust(
    site: PracticeSite,
    learner: Learner,
    input: AdjustRequest,
    preview: boolean,
    /** From the older plan page, open while the planner is off: it has no break to end there, so a break under way ends. */
    older = false,
  ): Promise<Changed> {
    const today = this.#today();
    const config = await this.config(site.orgId);
    const companies = older || input.fit === "keep" ? [] : await this.#companies(site, learner, config);
    return this.#change(site, learner, ({ plan, tasks, breaks: had }) => {
      if (input.plan !== undefined && input.plan !== plan.id) throw new PracticeError("invalid", "Another prep is open now. Load the page again");
      const now = had.find((b) => b.from <= today && today <= b.to);
      if (now !== undefined && !older) throw new PracticeError("invalid", "End your break first, then adjust the plan");
      const to = addDays(today, -1);
      const breaks = had.map((b) => (b.id === now?.id ? { ...b, to } : b));
      const hours = input.dailyMinutes !== undefined || input.weekendMinutes !== undefined || input.offDays !== undefined;
      const week =
        input.dayMinutes !== undefined || hours
          ? this.#week({ dailyMinutes: input.dailyMinutes ?? plan.dailyMinutes, weekendMinutes: input.weekendMinutes === undefined ? plan.weekendMinutes : input.weekendMinutes, offDays: input.offDays ?? plan.offDays, dayMinutes: input.dayMinutes })
          : { dailyMinutes: plan.dailyMinutes, weekendMinutes: plan.weekendMinutes, offDays: plan.offDays, dayMinutes: plan.dayMinutes };
      const span = input.span === undefined ? null : this.#span(input.span, today);
      // Those of days gone by change nothing any more, so they make room.
      const kept = plan.spans.filter((s) => span === null || s.to >= today);
      if (span !== null && kept.length >= PLANNER_LIMITS.spans) throw new PracticeError("limit_reached", `A prep takes ${PLANNER_LIMITS.spans} such stretches of days, and yours has them`);
      const spans = span === null ? plan.spans : [...kept, span];
      // Sent back as it is, a date now near or past stands; only a new one is checked.
      const date = input.deadline === undefined || input.deadline === plan.deadline ? plan.deadline : this.#deadline(input.deadline, today);
      const has = new Set(tasks.map((t) => t.itemId));
      const room = Math.max(0, config.companies.max - tasks.filter((t) => t.askedBy.length > 0).length);
      const codeLang = plan.codeLang ?? config.codeLangs[0]!;
      const extras = companies.filter((w) => !has.has(w.itemId) && !plan.without.includes(w.key) && inCode(w.languages, codeLang)).slice(0, room);
      const days = weekMinutes(week);
      const weekAt = (percent: number) => (percent === 100 ? week : weekOf(stretched(days, percent)));
      const lay = (percent: number) => relay(tasks, plan.startsOn, today, today, { ...weekAt(percent), spans }, breaks, { extras, deadline: date });
      const lastDay = endOf(tasks, today);
      const percent = input.fit === "keep" && tasks.some((t) => t.doneAt === null) ? stretchToFit((p) => lay(p).result.finishOn, lastDay < today ? today : lastDay) : 100;
      if (percent === null) throw new PracticeError("invalid", "This does not fit before your last day, even at four times the time. Move the last day instead");
      const laid = lay(percent);
      const deadline = input.fit === "move" && laid.result.finishOn > date ? laid.result.finishOn : date;
      const settings = { deadline, ...weekAt(percent), spans };
      const some = days.map((m, d) => weekMinutes(settings)[d]! - m).filter((_, d) => days[d]! > 0);
      const result = { ...laid.result, moreMinutes: Math.round(sum(some, (m) => m) / some.length / 5) * 5 };
      const kind = span !== null ? span.kind : input.dayMinutes !== undefined || hours ? ("time" as const) : ("order" as const);
      // Nothing to lay out again and nothing new said: no change, so none in the history.
      if (preview || (kind === "order" && deadline === plan.deadline && percent === 100 && laid.write.moves.length === 0 && result.added === 0 && now === undefined)) return { write: null, result };
      const info = span !== null ? { span } : kind === "time" ? { dayMinutes: days } : {};
      return { write: { ...laid.write, settings, ...(now === undefined ? {} : { endBreak: { id: now.id, to } }), note: { kind, info, moved: result.shifted, lastDayWas: result.was, lastDay: result.finishOn } }, result };
    });
  }

  /** Put one open task on another day, last there; everything else stays where it is. */
  async moveTask(site: PracticeSite, learner: Learner, id: string, day: string): Promise<{ readonly day: string; readonly finishOn: string }> {
    const today = this.#today();
    if (day < today) throw new PracticeError("invalid", "Choose today or a day to come");
    if (day > addDays(today, PLANNER_LIMITS.maxDays)) throw new PracticeError("invalid", "Choose a day within three years");
    return this.#change(site, learner, ({ plan, tasks, breaks }) => {
      const task = tasks.find((t) => t.id === id);
      if (task === undefined) throw new PracticeError("not_found", "No such task in the prep that is open");
      if (task.doneAt !== null) throw new PracticeError("invalid", "This is done already, so it stays on its day");
      const lastDayWas = endOf(tasks, today);
      if (task.day === day) return { write: null, result: { day, finishOn: lastDayWas } };
      const position = Math.max(-1, ...tasks.filter((t) => t.day === day).map((t) => t.position)) + 1;
      const moved = { id, day, sprint: placeOf(plan.startsOn, breaks, day).sprint, position, done: false, missed: task.day < today };
      const lastDay = endOf(tasks.map((t) => (t.id === id ? { ...t, day } : t)), today);
      return { write: { moves: [moved], drop: [], add: [], note: { kind: "move", info: { task: { title: task.title, day } }, moved: 1, lastDayWas, lastDay } }, result: { day, finishOn: lastDay } };
    });
  }

  /** What changed the open plan, latest first. */
  async history(site: PracticeSite, learner: Learner): Promise<readonly PlanHistoryEntry[]> {
    return (await this.store.history(this.#scope(site, learner))).map(({ info, ...c }) => {
      const about = info as { readonly span?: PlanSpan; readonly dayMinutes?: readonly number[]; readonly task?: { readonly title: string; readonly day: string } };
      const span = about.span === undefined ? null : { from: about.span.from, to: about.span.to, minutes: about.span.minutes, reason: about.span.reason };
      return { ...c, span, dayMinutes: about.dayMinutes ?? null, task: about.task ?? null };
    });
  }

  /** Take back the latest change of the open plan, which the caller names, so a page left open takes back no other. */
  async undo(site: PracticeSite, learner: Learner, change: string): Promise<void> {
    if (!(await this.store.undo(this.#scope(site, learner), change))) throw new PracticeError("invalid", "This change cannot be taken back any more: only the latest one can");
  }

  /** Stop for `days` days from today: everything still open waits until after. */
  async takeBreak(site: PracticeSite, learner: Learner, days: number, preview: boolean): Promise<Changed> {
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
      const note = { kind: "break" as const, info: { span: { ...rest, minutes: 0, reason: "" } }, moved: laid.result.shifted, lastDayWas: laid.result.was, lastDay: laid.result.finishOn };
      return { write: preview ? null : { ...laid.write, startBreak: rest, note }, result: laid.result };
    });
  }

  /** Come back early: the plan goes on from today. */
  async endBreak(site: PracticeSite, learner: Learner): Promise<Changed> {
    const today = this.#today();
    return this.#change(site, learner, ({ plan, tasks, breaks }) => {
      const now = breaks.find((b) => b.from <= today && today <= b.to);
      if (now === undefined) throw new PracticeError("invalid", "You are not on a break");
      const to = addDays(today, -1);
      const laid = relay(tasks, plan.startsOn, today, today, plan, breaks.map((b) => (b.id === now.id ? { ...b, to } : b)));
      const note = { kind: "resume" as const, info: {}, moved: laid.result.shifted, lastDayWas: laid.result.was, lastDay: laid.result.finishOn };
      return { write: { ...laid.write, endBreak: { id: now.id, to }, note }, result: laid.result };
    });
  }

  async #change<T>(site: PracticeSite, learner: Learner, change: (state: PlannerState) => { readonly write: PlanChange | null; readonly result: T }): Promise<T> {
    const result = await this.store.change(this.#scope(site, learner), new Date(this.base.now()), change);
    if (result === null) throw new PracticeError("not_found", "There is no plan to change");
    return result;
  }

  // --- the task bar -------------------------------------------------------------------------------

  /** The task a page is, with the day's list and its clock; null when the page is in no task of the running plan. */
  async taskBar(site: PracticeSite, learner: Learner, kind: "problem" | "lesson", slug: string, textLang?: TextLanguage): Promise<TaskBarView | null> {
    const read = await this.#read(site, learner);
    if (read === null) return null;
    const state = await this.#inLanguage(site, read, textLang);
    const today = this.#today();
    const same = state.tasks.filter((t) => (kind === "problem" ? t.problem?.slug : t.lesson?.slug) === slug);
    const current = same.find((t) => t.day === today) ?? same.find((t) => t.doneAt === null) ?? same.at(-1);
    if (current === undefined) return null;
    const todays = state.tasks.filter((t) => t.day === today);
    const view = (t: PlannerTaskRow) => taskView(t, state.spent);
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
  askedBy: [],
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
  askedBy: t.askedBy,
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
    // Its modules; a sprint of nothing but company problems is named by them.
    topics: [...new Set([...tasks.map((t) => t.topic).filter((t) => t !== ""), ...(tasks.some((t) => t.askedBy.length > 0) ? ["Company problems"] : [])])].slice(0, 3),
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

/** One thing to lay out again: a task the plan has, or a problem it takes in. */
type Laying = { readonly minutes: number } & ({ readonly task: PlannerTaskRow; readonly extra: null } | { readonly task: null; readonly extra: CompanyWork });

/** A change of a plan's days: when it ended, when it ends now, the missed tasks with a day again, and the company problems taken in. */
export interface Changed {
  readonly was: string;
  readonly finishOn: string;
  readonly moved: number;
  readonly added: number;
  /** Open tasks on another day than before, missed ones among them. */
  readonly shifted: number;
  /** Minutes more on a study day, on average: what holding the last day costs. */
  readonly moreMinutes: number;
}

/** What an adjustment may say; nothing at all only lays the open tasks out again. */
export interface AdjustRequest {
  /** The plan the page showed: refused when another has been opened since. */
  readonly plan?: string | undefined;
  readonly dailyMinutes?: number | undefined;
  readonly weekendMinutes?: number | null | undefined;
  readonly offDays?: readonly number[] | undefined;
  readonly dayMinutes?: readonly number[] | undefined;
  readonly span?: PlanSpan | undefined;
  readonly deadline?: string | undefined;
  readonly fit?: "move" | "keep" | undefined;
}

/**
 * Every open task laid out again, in the order it had, from `from`. A learner's own task keeps a day still to come
 * that work may stand on; the revisions that close sprints are made anew. What was finished ahead of its day goes to
 * the day it was finished, so the days it was planned for are free; it takes its time out of that day only. `more`: new
 * problems for the last part of what is open, as many as still end by the deadline.
 */
export function relay(
  tasks: readonly PlannerTaskRow[],
  start: string,
  today: string,
  from: string,
  week: Week,
  breaks: readonly Span[],
  more: { readonly extras: readonly CompanyWork[]; readonly deadline: string } = { extras: [], deadline: "" },
): { readonly write: Pick<PlanChange, "moves" | "drop" | "add">; readonly result: Changed } {
  const open = tasks.filter((t) => t.doneAt === null);
  const finished = tasks.filter((t) => t.doneAt !== null);
  const begun = new Set(open.filter((t) => !isClosing(t)).map((t) => t.sprint));
  // A sprint's own open revision is made anew with its work; one whose work is all done is still to do, as a task.
  const redone = open.filter((t) => isClosing(t) && begun.has(t.sprint));
  const stays = open.filter((t) => t.kind === "custom" && t.day >= from && onBreak(t.day, breaks) === null);
  const items = open.filter((t) => !redone.includes(t) && !stays.includes(t)).map((t): Laying => ({ task: t, extra: null, minutes: t.estMinutes }));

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
  const lay = (list: readonly Laying[]) => layOut({ items: list, start, from, week, breaks, kept, revised });
  const { laid, revisions } = lay(addWhatFits(items, more.extras.map((w): Laying => ({ task: null, extra: w, minutes: w.minutes })), (list) => lay(list).finishOn, more.deadline));
  const carried = new Set(laid.filter((l) => l.item.task?.kind === "revise" && l.item.task.title === closingTitle(l.sprint)).map((l) => l.sprint));
  const added = laid.flatMap(({ item: { extra: w }, day, sprint, position }): NewTask[] => (w === null ? [] : [{ day, sprint, position, kind: "practice", itemId: w.itemId, title: w.title, topic: "", askedBy: w.askedBy, quiz: false, estMinutes: w.minutes }]));
  const placed = [
    ...laid.flatMap((l) => (l.item.task === null ? [] : [{ task: l.item.task, day: l.day, sprint: l.sprint, position: l.position }])),
    ...stays.map((t) => ({ task: t, day: t.day, sprint: placeOf(start, breaks, t.day).sprint, position: t.position })),
  ];
  const moves = [...ahead, ...placed]
    .filter((p) => p.day !== p.task.day || p.sprint !== p.task.sprint || p.position !== p.task.position)
    .map((p) => ({ id: p.task.id, day: p.day, sprint: p.sprint, position: p.position, done: p.task.doneAt !== null, missed: p.task.doneAt === null && p.task.day < today && p.day !== p.task.day }));
  return {
    write: { moves, drop: redone.map((t) => t.id), add: [...revisions.filter((r) => !carried.has(r.sprint)).map(closing), ...added] },
    result: { was: endOf(tasks, today), finishOn: placed.length > 0 ? latest([...placed, ...added].map((p) => p.day), today) : endOf(tasks, today), moved: moves.filter((m) => m.missed).length, added: added.length, shifted: placed.filter((p) => p.day !== p.task.day).length, moreMinutes: 0 },
  };
}
