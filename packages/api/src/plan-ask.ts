import { bestTemplate, type PlanDraft, type PlanField, type PlanPicks, type PlanPreview, type PlannerConfig, type PlannerSetup, type PlanReading, type PlanUnderstanding, type TextLanguage } from "@parikshaa/core";
import { LearnSpaceStore, type Learner, type PracticeSite } from "@parikshaa/store";
import type { LaneBase } from "./learn-lane-base.js";
import type { LearnPlanner } from "./learn-planner.js";
import { rulesReader, tutorReader } from "./plan-reader.js";
import { daysAWeek, plain, type PlanOptions } from "./plan-rules.js";
import { addDays } from "./prep-plan.js";
import { PracticeError } from "./practice.js";
import { PLAN_READ_CREDITS, type Sahayak } from "./sahayak.js";

/**
 * The plan page (owner, 24 Dec 2026): what a learner wrote becomes a draft of the planner's, with what was not said
 * named, never filled in silently. The rules read it; the AI tutor instead when the site has it on, the learner is
 * signed in and asked for it, and falls back to the rules when it cannot. What was written is kept nowhere: it is in
 * the request, and in the tutor's answer to it.
 */

const COMPANIES_CACHE_MS = 5 * 60_000;
const DAYS = 90;
const MINUTES = 60;

/** "I am 16", "16 saal ka": a learner who says so is read by the rules alone. */
const SAYS_UNDER_18 = /\b(?:i am|i'm|im|main|age|umar)(?: is| hai)?:? (?:a |an |only |just |abhi )*(\d{1,2})\b(?! ?(?:%|percent|days?|weeks?|months?|hours?|h\b|min))|\b(\d{1,2})[ -]?(?:years?[ -]old|yrs? old|saal k[aie])\b/i;
export const saysUnder18 = (text: string): boolean => {
  const m = SAYS_UNDER_18.exec(plain(text));
  const age = m === null ? null : Number(m[1] ?? m[2]);
  return age !== null && age >= 5 && age < 18;
};

/** The draft of a reading and the chips, with the planner's suggestion for each part nobody said. */
export function draftOf(reading: PlanReading, picks: PlanPicks, o: { readonly setup: PlannerSetup; readonly config: Pick<PlannerConfig, "templates">; readonly today: string; readonly perWeek: number | null }): { readonly draft: PlanDraft; readonly missing: readonly PlanField[] } {
  const { setup, today } = o;
  const offered = (id: string | null | undefined) => (id === null || id === undefined ? undefined : setup.templates.find((t) => t.id === id));
  const goal = offered(picks.template) ?? offered(reading.template);
  // Nobody named a goal: the one their other words suit best, as a suggestion.
  const like = goal ?? offered(bestTemplate(o.config.templates, reading.answers));
  const missing: PlanField[] = goal === undefined && picks.name === undefined ? ["goal"] : [];

  const deadline = picks.deadline ?? reading.deadline;
  if (deadline === null) missing.push("date");
  const minutes = picks.dailyMinutes ?? reading.dailyMinutes;
  if (minutes === null && picks.dayMinutes === undefined) missing.push("minutes");
  const days = picks.offDays ?? reading.offDays;
  if (days === null && picks.dayMinutes === undefined) missing.push("days");

  const firstLevel = (subject: string) => like?.subjects.find((p) => p.subject === subject)?.level ?? setup.subjects.find((s) => s.id === subject)!.levels[0]!.id;
  let subjects = (picks.subjects ?? reading.subjects).filter((p) => setup.subjects.some((s) => s.id === p.subject));
  if (subjects.length === 0) {
    missing.push("subjects");
    const from = like?.subjects.map((p) => p.subject) ?? setup.subjects.filter((s) => s.recommended).map((s) => s.id);
    subjects = (from.length > 0 ? from : setup.subjects.slice(0, 1).map((s) => s.id)).map((subject) => ({ subject, level: null }));
  } else if (subjects.some((p) => p.level === null)) missing.push("level");
  const codeLang = setup.codeLangs.find((l) => l === picks.codeLang) ?? reading.codeLang;
  if (codeLang === null && setup.codeLangs.length > 1) missing.push("language");

  return {
    missing,
    draft: {
      answers: reading.answers,
      template: like?.id ?? null,
      codeLang: codeLang ?? setup.codeLangs[0] ?? null,
      deadline: deadline ?? addDays(today, like?.days ?? DAYS),
      subjects: subjects.map((p) => ({ subject: p.subject, level: p.level ?? firstLevel(p.subject) })),
      dailyMinutes: minutes ?? like?.dailyMinutes ?? MINUTES,
      // The goal's longer weekends go with the goal's own hours, not with hours somebody said.
      weekendMinutes: picks.dailyMinutes !== undefined ? null : (reading.weekendMinutes ?? (minutes === null ? (like?.weekendMinutes ?? null) : null)),
      // Only how many days a week was said: that many, the last days of the week free.
      offDays: [...(days ?? (o.perWeek === null ? (like?.offDays ?? []) : [0, 6, 5, 4, 3, 2].slice(0, 7 - o.perWeek)))].sort(),
      removed: [],
      // A plan that ends after its date is made only when the learner asks for all of it.
      onlyFits: true,
      ...(picks.name === undefined ? {} : { name: picks.name }),
      ...(picks.dayMinutes === undefined ? {} : { dayMinutes: picks.dayMinutes }),
      ...(picks.spans === undefined ? {} : { spans: picks.spans }),
    },
  };
}

export class PlanAsk {
  readonly #base: LaneBase;
  readonly #planner: LearnPlanner;
  readonly #space: LearnSpaceStore;
  readonly #companies = new Map<string, { readonly at: number; readonly list: Promise<PlanOptions["companies"]> }>();
  #tutor: Pick<Sahayak, "readPlan" | "readsPlans"> | null = null;

  constructor(base: LaneBase, planner: LearnPlanner) {
    this.#base = base;
    this.#planner = planner;
    this.#space = new LearnSpaceStore(base.sql);
  }

  /** The site's AI tutor, as a reader (server.ts). Without it, the rules read everything. */
  useTutor(tutor: Pick<Sahayak, "readPlan" | "readsPlans">): void {
    this.#tutor = tutor;
  }

  /** What the AI would cost this learner, when it would read their words now; null when the rules will. */
  async ai(site: PracticeSite, learner: Learner | null): Promise<{ readonly credits: number } | null> {
    if (learner === null || !learner.emailVerified || this.#tutor === null) return null;
    if (!(await this.#tutor.readsPlans(site)) || (await this.#space.saidUnder18(site.orgId, learner.id))) return null;
    return { credits: PLAN_READ_CREDITS };
  }

  async #options(site: PracticeSite, setup: PlannerSetup): Promise<PlanOptions> {
    const hit = this.#companies.get(site.orgId);
    let list = hit !== undefined && this.#base.now() - hit.at < COMPANIES_CACHE_MS ? hit.list : null;
    if (list === null) {
      list = this.#base.community.companies(site).then((all) => all.map(({ slug, name }) => ({ slug, name })));
      this.#companies.set(site.orgId, { at: this.#base.now(), list });
      list.catch(() => this.#companies.delete(site.orgId));
    }
    return { today: this.#planner.today(), templates: setup.templates, subjects: setup.subjects, questions: setup.questions, codeLangs: setup.codeLangs, companies: await list };
  }

  /** Understand `text` and the chips. `ai`: the learner was told of the AI and its cost, and left it on. */
  async understand(site: PracticeSite, learner: Learner | null, input: { readonly text: string; readonly picks: PlanPicks; readonly ai: boolean }): Promise<PlanUnderstanding> {
    const [setup, config] = await Promise.all([this.#planner.setup(site), this.#planner.config(site.orgId)]);
    if (setup.subjects.length === 0) throw new PracticeError("invalid", "This site has no content to plan yet");
    const options = await this.#options(site, setup);
    // A goal in the learner's own words says something of the plan too.
    const text = [input.picks.name, input.text].filter((part) => part !== undefined && part.trim() !== "").join(". ");
    let read = null;
    let aiMissed = false;
    if (input.ai && learner !== null && input.text.trim() !== "" && !saysUnder18(input.text) && (await this.ai(site, learner)) !== null) {
      try {
        read = await tutorReader(this.#tutor!, site, learner).read(input.text, options);
      } catch (error) {
        aiMissed = true;
        if (!(error instanceof PracticeError)) this.#base.warn(`Learn plan page: the tutor's reading failed (${error instanceof Error ? error.name : typeof error})`);
      }
    }
    const readBy = read === null ? "rules" : "ai";
    const { reading, notes } = read ?? (await rulesReader.read(text, options));
    const { draft, missing } = draftOf(reading, input.picks, { setup, config, today: options.today, perWeek: daysAWeek(input.text) });
    return {
      readBy,
      credits: readBy === "ai" ? PLAN_READ_CREDITS : 0,
      aiMissed,
      draft,
      missing,
      // A date or hours picked on a chip take the place of the text's.
      notes: notes.filter((n) => (n === "minutes_out_of_range" ? missing.includes("minutes") : missing.includes("date"))),
      companies: options.companies.filter((c) => reading.companies.includes(c.slug)),
      understood: missing.filter((m) => m !== "level" && m !== "language").length < 5 || reading.companies.length > 0 || reading.codeLang !== null || Object.keys(reading.answers).length > 0,
    };
  }

  today = (): string => this.#planner.today();
  preview = (site: PracticeSite, learner: Learner | null, draft: PlanDraft, companies: readonly string[], textLang?: TextLanguage): Promise<PlanPreview> => this.#planner.preview(site, learner, draft, companies, textLang);
}
