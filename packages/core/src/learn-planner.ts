import type { CatalogCodeLang } from "./learn-catalog.js";
import type { LearnConfig } from "./learn-config.js";
import { DEFAULT_PLAN_ASK, type PlanAskWords } from "./plan-ask.js";

/**
 * Planner (TP3): the shapes and pure rules the API, the console and Learn share. Lane C's own file (migration 0103;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 *
 * What staff keep (`PlannerConfig`): the questions a learner is asked, the goals (plan templates), the subjects with
 * their levels, the rules for a break, and the page's words. A subject's content is one of the site's own sheets or
 * tracks, and a level says which part of it: a subject whose content is not published is never offered.
 */

/** The wizard's steps, in order; each is an address below `plan/new`. */
export const PLAN_STEPS = ["about", "goal", "subjects", "hours", "known", "review", "ready"] as const;
export type PlanStep = (typeof PLAN_STEPS)[number];

export const PLANNER_LIMITS = {
  questions: 8,
  options: 8,
  subjects: 12,
  levels: 5,
  templates: 12,
  /** Tasks one plan may hold. */
  tasks: 3_000,
  removed: 4_000,
  /** Problems of the learner's target companies one plan may take in, at most. */
  companyProblems: 40,
  /** A finish date is at least a week away, and within three years. */
  minDays: 6,
  maxDays: 1_095,
  /** Plans a learner may keep at once, the open one among them. */
  plans: 12,
  name: 60,
  /** Stretches of days with a time of their own that one plan may have. */
  spans: 60,
  reason: 40,
} as const;

/** The demo's screens (web planner-landing.tsx): one name and line each. */
export const DEMO_STEPS = 7;

export interface PlannerQuestion {
  readonly id: string;
  readonly text: string;
  readonly options: readonly { readonly id: string; readonly label: string }[];
}

export interface SubjectLevel {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  /** The part of the sheet or the track: its first and last section, counted from 1; `to` null for the end. */
  readonly from: number;
  readonly to: number | null;
  readonly difficulties: readonly ("easy" | "medium" | "hard")[];
  /** Its lessons too, or problems only. */
  readonly lessons: boolean;
  /** At most this many problems of a module, in order; null for all. */
  readonly perModule: number | null;
  /** Problem minutes against the usual, in percent: 125 is a slower pace. */
  readonly pace: number;
}

export interface PlannerSubject {
  readonly id: string;
  readonly name: string;
  readonly blurb: string;
  readonly on: boolean;
  /** Under "Recommended"; otherwise under "Other subjects". */
  readonly recommended: boolean;
  readonly source: { readonly type: "sheet" | "track"; readonly slug: string };
  readonly levels: readonly SubjectLevel[];
}

export interface SubjectPick {
  readonly subject: string;
  readonly level: string;
}

/** A goal a learner may start from: how long, how much a day, which subjects. */
export interface PlanTemplate {
  readonly id: string;
  readonly name: string;
  readonly blurb: string;
  readonly on: boolean;
  /** Answers it suits, as `question:option`; the goal that suits most answers is marked as the best match. */
  readonly fits: readonly string[];
  readonly days: number;
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  readonly subjects: readonly SubjectPick[];
}

export interface BreakPolicy {
  readonly on: boolean;
  /** The longest break, in days. */
  readonly maxDays: number;
  /** Breaks one plan may have. */
  readonly perPlan: number;
}

/** Problems asked at the companies a learner aims at, put in the last part of a plan. */
export interface CompanyPolicy {
  readonly on: boolean;
  /** At most this many in one plan. */
  readonly max: number;
}

export interface PlannerConfig {
  /** The page of a learner with no plan: its words, whether the demo is on it, and the words of the demo's screens in their order (their pictures are Learn's). */
  readonly landing: { readonly headline: string; readonly line: string; readonly cta: string; readonly demo: boolean; readonly steps: readonly { readonly title: string; readonly line: string }[] };
  /** The words of the plan page, where a learner writes what they are preparing for (plan-ask.ts). */
  readonly ask: PlanAskWords;
  readonly questions: readonly PlannerQuestion[];
  /** Code languages a plan may be made in, first the default. */
  readonly codeLangs: readonly CatalogCodeLang[];
  readonly templates: readonly PlanTemplate[];
  readonly subjects: readonly PlannerSubject[];
  /** Said under the subjects: what is not covered yet. Empty for none. */
  readonly note: string;
  readonly breaks: BreakPolicy;
  readonly companies: CompanyPolicy;
  /** A quiz on a sprint's own questions, offered once the learner wraps the sprint up. */
  readonly sprintQuiz: boolean;
}

/** Why some days of a plan have a time of their own: days off, exams, or more time than usual. */
export const SPAN_KINDS = ["off", "exam", "free"] as const;
export type SpanKind = (typeof SPAN_KINDS)[number];

/** Days, the first and the last among them, with a time of their own; 0 minutes is no work. */
export interface PlanSpan {
  readonly from: string;
  readonly to: string;
  readonly minutes: number;
  readonly kind: SpanKind;
  /** The learner's own word for it; may be empty. */
  readonly reason: string;
}

/** What a learner has chosen so far; every step saves it. */
export interface PlanDraft {
  readonly answers: Readonly<Record<string, string>>;
  readonly template: string | null;
  readonly codeLang: CatalogCodeLang | null;
  readonly deadline: string | null;
  readonly subjects: readonly SubjectPick[];
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  /** Taken out by the learner: `lesson:<slug>`, `problem:<slug>`, or a whole module as `module:<subject>:<module>`. */
  readonly removed: readonly string[];
  /** Plan only what fits before the finish date. */
  readonly onlyFits: boolean;
  /** The learner's own name for it; without one, the goal's. */
  readonly name?: string | undefined;
  /** Minutes of each day of the week, Sunday first, 0 for a day off: when given, it says the week in place of the three above. */
  readonly dayMinutes?: readonly number[] | undefined;
  readonly spans?: readonly PlanSpan[] | undefined;
}

/** What the wizard offers: the site's goals and subjects that have content, each level with its hours. */
export interface PlannerSetup {
  readonly landing: PlannerConfig["landing"];
  readonly ask: PlanAskWords;
  readonly questions: readonly PlannerQuestion[];
  readonly codeLangs: readonly CatalogCodeLang[];
  readonly templates: readonly Omit<PlanTemplate, "on" | "fits">[];
  readonly subjects: readonly {
    readonly id: string;
    readonly name: string;
    readonly blurb: string;
    readonly recommended: boolean;
    readonly levels: readonly { readonly id: string; readonly label: string; readonly hint: string; readonly minutes: number; readonly tasks: number }[];
  }[];
  readonly note: string;
  readonly breaks: BreakPolicy;
  /** Whether a plan takes in problems of the learner's target companies. */
  readonly companies: boolean;
}

/** A learner's unfinished wizard. */
export interface SavedDraft {
  readonly id: string;
  readonly step: PlanStep;
  readonly draft: PlanDraft;
  readonly savedAt: string;
}

/** One item of the review tree. */
export interface ReviewItem {
  readonly key: string;
  readonly title: string;
  readonly kind: "lesson" | "problem" | "quiz";
  readonly minutes: number;
  readonly difficulty: "easy" | "medium" | "hard" | null;
}
/** A problem of the learner's target companies that a plan may take in, and which of them it was asked at. */
export interface CompanyItem extends ReviewItem {
  readonly askedBy: readonly string[];
}
export interface ReviewModule {
  readonly key: string;
  readonly title: string;
  readonly minutes: number;
  /** Items of it the learner has finished already: never planned again. */
  readonly done: number;
  readonly items: readonly ReviewItem[];
}
export interface ReviewSection {
  readonly title: string;
  readonly minutes: number;
  readonly modules: readonly ReviewModule[];
}
export interface ReviewSubject {
  readonly id: string;
  readonly name: string;
  readonly level: string;
  readonly minutes: number;
  readonly done: number;
  /** Lessons left out because they need a paid plan. */
  readonly locked: number;
  readonly sections: readonly ReviewSection[];
}

export interface PlanEstimate {
  readonly tasks: number;
  readonly minutes: number;
  readonly startOn: string;
  readonly finishOn: string;
  readonly deadline: string;
  readonly fits: boolean;
  readonly sprints: number;
  /** Late: the minutes a day that would finish in time. */
  readonly minutesToFit: number | null;
  /** Late: how many tasks fit before the finish date. */
  readonly tasksThatFit: number | null;
  /** The company problems (their `key`) that found room in the last part of the plan. */
  readonly companies: readonly string[];
}

export type DayState = "done" | "today" | "missed" | "next" | "off" | "break";
export type SprintState = "done" | "now" | "next";

export interface PlannerTask {
  readonly id: string;
  readonly day: string;
  readonly sprint: number;
  readonly kind: "learn" | "practice" | "revise" | "custom";
  /** A question with one answer, never counted as a problem. */
  readonly quiz: boolean;
  readonly title: string;
  /** The module it comes from. */
  readonly topic: string;
  /** The learner's target companies it was asked at: why it is in the plan. Empty for the plan's own work. */
  readonly askedBy: readonly string[];
  readonly estMinutes: number;
  /** Timed on it so far. */
  readonly spentSeconds: number;
  readonly done: boolean;
  readonly movedFrom: string | null;
  readonly link: { readonly kind: "problem" | "lesson"; readonly slug: string } | null;
  readonly difficulty: "easy" | "medium" | "hard" | null;
}

export interface SprintDay {
  readonly day: string;
  /** Its number in the sprint, 1 to 7. */
  readonly no: number;
  readonly state: DayState;
  readonly minutes: number;
  readonly done: number;
  readonly total: number;
}

export interface SprintSummary {
  readonly n: number;
  readonly from: string;
  readonly to: string;
  readonly topics: readonly string[];
  readonly minutes: number;
  readonly done: number;
  readonly total: number;
  readonly state: SprintState;
  /** Wrapped up by the learner. */
  readonly wrapped: boolean;
}

export interface PlannerDashboard {
  readonly id: string;
  readonly name: string;
  readonly startedOn: string;
  readonly deadline: string;
  readonly finishOn: string;
  readonly onTrack: boolean;
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  /** Minutes of each day of the week, Sunday first, 0 for a day off: the week as it is, however it was said. */
  readonly dayMinutes: readonly number[];
  /** Days with a time of their own. */
  readonly spans: readonly PlanSpan[];
  readonly finished: boolean;
  readonly overall: { readonly percent: number; readonly sprintsDone: number; readonly sprints: number; readonly done: number; readonly total: number; readonly spentMinutes: number; readonly plannedMinutes: number };
  readonly sprint: number;
  readonly sprints: readonly SprintSummary[];
  readonly days: readonly SprintDay[];
  readonly today: { readonly day: string; readonly tasks: readonly PlannerTask[]; readonly spentMinutes: number; readonly scheduledMinutes: number };
  readonly missed: readonly PlannerTask[];
  readonly missedTotal: number;
  readonly onBreak: { readonly from: string; readonly to: string } | null;
  readonly breaks: { readonly on: boolean; readonly left: number; readonly maxDays: number };
  readonly next: PlannerTask | null;
}

/** One of the learner's plans, as their list shows it. */
export interface PlanCard {
  readonly id: string;
  readonly name: string;
  /** The one Today, the reminders and the task bar follow. */
  readonly open: boolean;
  /** `track`: made before the planner. */
  readonly mode: "sprints" | "track";
  readonly startedOn: string;
  readonly deadline: string;
  readonly finishOn: string;
  readonly done: number;
  readonly total: number;
  /** Open tasks of days gone by. */
  readonly missed: number;
  /** Its calendar weeks in order, from its first with a task: how many tasks, how many done. */
  readonly weeks: readonly { readonly from: string; readonly done: number; readonly total: number }[];
  /** The title of what comes next; null when everything is done. */
  readonly next: string | null;
}

export const CHANGE_KINDS = ["off", "exam", "free", "time", "move", "order", "break", "resume"] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

/** One change of a plan's days, as its history shows it. */
export interface PlanHistoryEntry {
  readonly id: string;
  readonly on: string;
  readonly kind: ChangeKind;
  /** The days a span or a break covers. */
  readonly span: { readonly from: string; readonly to: string; readonly minutes: number; readonly reason: string } | null;
  /** The week's time it set, Sunday first. */
  readonly dayMinutes: readonly number[] | null;
  /** The task moved by hand, and where to. */
  readonly task: { readonly title: string; readonly day: string } | null;
  /** Open tasks that changed their day. */
  readonly moved: number;
  readonly lastDayWas: string;
  readonly lastDay: string;
  /** The latest change, whose undo is still kept. */
  readonly undo: boolean;
}

/** A sprint's quiz, as its closing card shows it. */
export interface SprintQuizCard {
  readonly questions: number;
  /** The best sitting so far; null before the first. */
  readonly best: { readonly score: number; readonly total: number; readonly passed: boolean } | null;
}

export interface SprintDetail {
  readonly sprint: SprintSummary;
  readonly days: readonly (SprintDay & { readonly tasks: readonly PlannerTask[] })[];
  /** Its numbers once wrapped up. */
  readonly wrap: { readonly on: string; readonly tasks: number; readonly spentMinutes: number; readonly plannedMinutes: number } | null;
  /** Offered once it is wrapped up: null before that, with the quiz off, or when the sprint has no questions to ask. */
  readonly quiz: SprintQuizCard | null;
}

/** The task bar: the plan's day, and which of its tasks this page is. */
export interface TaskBarView {
  /** This page's task; it may be of another day than today. */
  readonly current: PlannerTask;
  /** Today's tasks, in order. */
  readonly tasks: readonly PlannerTask[];
  /** The task whose clock runs. */
  readonly running: string | null;
  readonly dayMinutes: number;
}

const DSA_ALL = ["easy", "medium", "hard"] as const;

/** What a site that never saved its planner uses. A subject whose sheet or track is not published is not offered. */
export const DEFAULT_PLANNER_CONFIG: PlannerConfig = {
  landing: {
    headline: "A study plan that fits your week",
    line: "Say what you want, what you know and when you are free. We lay the work out day by day, and move it when life gets in the way.",
    cta: "Make my plan",
    demo: true,
    steps: [
      { title: "Your answers", line: "A few questions, one tap each." },
      { title: "The plan is made", line: "What you said becomes work with dates on it." },
      { title: "Week by week", line: "Seven days at a time, each with its topics." },
      { title: "A day's work", line: "What to read and what to solve, with the time each takes." },
      { title: "The clock", line: "Your task and its time stay above your code." },
      { title: "Where you stand", line: "What is done, what is left and the day it ends." },
      { title: "A day that slips", line: "Lay the work out again, or rest for a few days." },
    ],
  },
  ask: DEFAULT_PLAN_ASK,
  questions: [
    {
      id: "aim",
      text: "What are you preparing for?",
      options: [
        { id: "internship", label: "An internship" },
        { id: "first-job", label: "My first job" },
        { id: "switch", label: "A job change" },
        { id: "contests", label: "Coding contests" },
      ],
    },
    {
      id: "experience",
      text: "How much work experience do you have?",
      options: [
        { id: "student", label: "Still studying" },
        { id: "0-2", label: "0 to 2 years" },
        { id: "2-5", label: "2 to 5 years" },
        { id: "5+", label: "More than 5 years" },
      ],
    },
    {
      id: "companies",
      text: "Which companies are you aiming at?",
      options: [
        { id: "campus", label: "Campus recruiters" },
        { id: "startups", label: "Startups" },
        { id: "product", label: "Product companies" },
        { id: "open", label: "Any of these" },
      ],
    },
    {
      id: "region",
      text: "Where do you want to work?",
      options: [
        { id: "india", label: "India" },
        { id: "abroad", label: "Outside India" },
      ],
    },
  ],
  codeLangs: ["cpp", "java"],
  templates: [
    { id: "campus", name: "Campus placement", blurb: "Array techniques to graphs and DP, at a steady pace.", on: true, fits: ["aim:first-job", "aim:internship", "experience:student", "companies:campus"], days: 90, dailyMinutes: 120, weekendMinutes: 180, offDays: [], subjects: [{ subject: "dsa", level: "basics" }, { subject: "sql", level: "interview" }] },
    { id: "zero", name: "From zero", blurb: "Your first program to interview problems, with every lesson.", on: true, fits: ["experience:student"], days: 180, dailyMinutes: 120, weekendMinutes: 180, offDays: [], subjects: [{ subject: "dsa", level: "zero" }] },
    { id: "switch", name: "Job change", blurb: "Short weekday sessions, longer weekends, problems by pattern.", on: true, fits: ["aim:switch", "experience:0-2", "experience:2-5", "experience:5+", "companies:product"], days: 60, dailyMinutes: 90, weekendMinutes: 240, offDays: [], subjects: [{ subject: "dsa", level: "patterns" }, { subject: "sql", level: "interview" }] },
    { id: "revise", name: "Interview in a month", blurb: "A quick pass over what is asked most.", on: true, fits: [], days: 30, dailyMinutes: 120, weekendMinutes: 240, offDays: [], subjects: [{ subject: "dsa", level: "revise" }] },
    { id: "contests", name: "Contest practice", blurb: "Competitive programming, one rating band at a time.", on: true, fits: ["aim:contests"], days: 120, dailyMinutes: 120, weekendMinutes: 180, offDays: [], subjects: [{ subject: "cp", level: "start" }] },
  ],
  subjects: [
    {
      id: "dsa",
      name: "Data structures and algorithms",
      blurb: "Lessons and problems, from arrays to graphs and DP.",
      on: true,
      recommended: true,
      source: { type: "sheet", slug: "dsa-cp" },
      levels: [
        { id: "zero", label: "New to coding", hint: "From your first program, with every lesson", from: 1, to: 9, difficulties: DSA_ALL, lessons: true, perModule: null, pace: 125 },
        { id: "basics", label: "I know a language", hint: "DSA from array techniques on, with lessons", from: 5, to: 9, difficulties: DSA_ALL, lessons: true, perModule: null, pace: 100 },
        { id: "patterns", label: "Practise patterns", hint: "Medium and hard problems, no lessons", from: 5, to: 9, difficulties: ["medium", "hard"], lessons: false, perModule: 6, pace: 100 },
        { id: "revise", label: "A short refresher", hint: "A few problems from each topic", from: 5, to: 9, difficulties: ["medium"], lessons: false, perModule: 3, pace: 75 },
      ],
    },
    {
      id: "sql",
      name: "SQL",
      blurb: "Queries, joins and grouping.",
      on: true,
      recommended: true,
      source: { type: "track", slug: "sql" },
      levels: [
        { id: "full", label: "Learn from the start", hint: "Every lesson and problem", from: 1, to: null, difficulties: DSA_ALL, lessons: true, perModule: null, pace: 100 },
        { id: "interview", label: "Interview practice", hint: "A few problems from each topic", from: 1, to: null, difficulties: DSA_ALL, lessons: false, perModule: 4, pace: 100 },
      ],
    },
    {
      id: "cp",
      name: "Competitive programming",
      blurb: "Contest problems by rating band.",
      on: true,
      recommended: false,
      source: { type: "sheet", slug: "dsa-cp" },
      levels: [
        { id: "start", label: "New to contests", hint: "The first rating band, with lessons", from: 10, to: 10, difficulties: DSA_ALL, lessons: true, perModule: null, pace: 125 },
        { id: "middle", label: "Comfortable in contests", hint: "The next two bands", from: 11, to: 12, difficulties: DSA_ALL, lessons: true, perModule: null, pace: 100 },
        { id: "full", label: "Start from the beginning", hint: "Every band and team contests", from: 10, to: 14, difficulties: DSA_ALL, lessons: true, perModule: null, pace: 100 },
      ],
    },
  ],
  note: "System design is not covered yet.",
  breaks: { on: true, maxDays: 14, perPlan: 3 },
  companies: { on: true, max: 10 },
  sprintQuiz: true,
};

/** Whether the planner is open on a site: its feature, on the "My plan" screen. Off, a plan it made goes on as the older ones do. */
export const plannerOn = (config: Pick<LearnConfig, "features" | "screens">): boolean => config.features.planWizard && config.screens.some((s) => s.id === "plan" && s.state === "on");

const twice = (ids: readonly string[]): readonly string[] => [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];

/** What is wrong with a planner setting whose shape is right already, in words the console shows; empty when nothing is. */
export function plannerConfigProblems(config: PlannerConfig): readonly string[] {
  const out: string[] = [];
  const ids = (what: string, list: readonly { readonly id: string }[]) => {
    for (const id of twice(list.map((x) => x.id))) out.push(`Two ${what} have the id "${id}"`);
  };
  ids("questions", config.questions);
  ids("goals", config.templates);
  ids("subjects", config.subjects);
  if (config.codeLangs.length !== new Set(config.codeLangs).size) out.push("A code language is listed twice");
  const answers = new Set<string>();
  for (const q of config.questions) {
    ids(`options of "${q.text}"`, q.options);
    if (q.options.length < 2) out.push(`"${q.text}" needs at least two options`);
    for (const o of q.options) answers.add(`${q.id}:${o.id}`);
  }
  const levels = new Map(config.subjects.map((s) => [s.id, new Set(s.levels.map((l) => l.id))]));
  for (const s of config.subjects) {
    ids(`levels of ${s.name}`, s.levels);
    for (const l of s.levels) {
      if (l.to !== null && l.to < l.from) out.push(`${s.name}, ${l.label}: the last section is before the first`);
      if (l.difficulties.length === 0 && !l.lessons) out.push(`${s.name}, ${l.label}: choose lessons, a difficulty or both`);
    }
  }
  if (!config.subjects.some((s) => s.on)) out.push("Turn on at least one subject");
  for (const t of config.templates) {
    ids(`subjects of ${t.name}`, t.subjects.map((p) => ({ id: p.subject })));
    for (const p of t.subjects) if (levels.get(p.subject)?.has(p.level) !== true) out.push(`${t.name} names a subject or level that is not there: ${p.subject}, ${p.level}`);
    for (const f of t.fits) if (!answers.has(f)) out.push(`${t.name} suits an answer that is not there: ${f}`);
    if (new Set(t.offDays).size >= 7) out.push(`${t.name} leaves no day to study`);
  }
  return out;
}

/** The goal that suits the most answers, or null when none does. The first of equals. */
export function bestTemplate(templates: readonly PlanTemplate[], answers: Readonly<Record<string, string>>): string | null {
  const given = new Set(Object.entries(answers).map(([q, o]) => `${q}:${o}`));
  let best: { readonly id: string; readonly score: number } | null = null;
  for (const t of templates) {
    if (!t.on) continue;
    const score = t.fits.filter((f) => given.has(f)).length;
    if (score > (best?.score ?? 0)) best = { id: t.id, score };
  }
  return best?.id ?? null;
}
