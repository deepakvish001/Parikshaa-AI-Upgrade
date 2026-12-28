import type { CatalogCodeLang } from "./learn-catalog.js";
import type { PlanDraft, PlanEstimate, PlanSpan, SubjectPick } from "./learn-planner.js";

/**
 * The plan page, "What are you preparing for?" (owner, 24 Dec 2026): a learner writes their goal in their own words,
 * sees what was understood as rows they can change, and gets a plan of the planner's. The shapes the API, the console
 * and Learn share. A client gets the types only (browser.ts).
 */

export const PLAN_ASK_LIMITS = { text: 2_000, heading: 120, placeholder: 160, examples: 4, exampleTitle: 60, exampleText: 300 } as const;

/** The page's words, staff's to change. An example's text fills the box when it is chosen. */
export interface PlanAskWords {
  readonly heading: string;
  readonly placeholder: string;
  readonly examples: readonly { readonly title: string; readonly text: string }[];
}

export const DEFAULT_PLAN_ASK: PlanAskWords = {
  heading: "What are you preparing for?",
  placeholder: "Your goal, your date and how much time you have",
  examples: [
    { title: "Campus placement in 3 months", text: "Campus placement in 3 months. I know C++ basics and can study 2 hours a day." },
    { title: "Product company in 6 weeks", text: "A product company interview in 6 weeks, 2 hours a day. I want to practise patterns." },
    { title: "Starting from zero", text: "I am starting from zero. I have 45 minutes a day and Sundays off." },
    { title: "A better contest rating", text: "I want a better contest rating in 4 months, 1 hour on weekdays and 3 hours on weekends." },
  ],
};

/** What the chips under the box were set to: each wins over the text. */
export interface PlanPicks {
  readonly template?: string | undefined;
  readonly deadline?: string | undefined;
  readonly dailyMinutes?: number | undefined;
  readonly offDays?: readonly number[] | undefined;
  /** The learner's own name for what they prepare for, in place of one of the goals. */
  readonly name?: string | undefined;
  readonly codeLang?: CatalogCodeLang | undefined;
  readonly subjects?: readonly SubjectPick[] | undefined;
  /** Minutes of each day of the week, Sunday first, 0 for a day off: in place of `dailyMinutes` and `offDays`. */
  readonly dayMinutes?: readonly number[] | undefined;
  readonly spans?: readonly PlanSpan[] | undefined;
}

/** What a reader found in the text. Null: not said, or not clear enough to say it was. */
export interface PlanReading {
  /** One of the site's goals. */
  readonly template: string | null;
  readonly deadline: string | null;
  readonly dailyMinutes: number | null;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[] | null;
  readonly subjects: readonly { readonly subject: string; readonly level: string | null }[];
  readonly codeLang: CatalogCodeLang | null;
  /** Of the site's own list, by address. */
  readonly companies: readonly string[];
  /** The wizard's questions that the text answers, as `question: option`. */
  readonly answers: Readonly<Record<string, string>>;
}

/** The parts of a plan the page asks about when they were not said. */
export const PLAN_FIELDS = ["goal", "date", "minutes", "days", "subjects", "level", "language"] as const;
export type PlanField = (typeof PLAN_FIELDS)[number];

/** Something said that a plan cannot use, so the page says why its row shows a suggestion instead. */
export const PLAN_NOTES = ["past_date", "date_too_soon", "date_too_far", "no_such_date", "minutes_out_of_range"] as const;
export type PlanNote = (typeof PLAN_NOTES)[number];

export interface PlanUnderstanding {
  /** Who read the text: the site's own rules, or the AI tutor. */
  readonly readBy: "rules" | "ai";
  /** Credits the reading took: none by the rules. */
  readonly credits: number;
  /** The AI was asked and could not: the rules read it, and no credits were taken. */
  readonly aiMissed: boolean;
  /** Whole and ready for the planner: what was said, and a suggestion for each part in `missing`. */
  readonly draft: PlanDraft;
  readonly missing: readonly PlanField[];
  readonly notes: readonly PlanNote[];
  readonly companies: readonly { readonly slug: string; readonly name: string }[];
  /** False when nothing in the text or the chips said anything of a plan. */
  readonly understood: boolean;
}

export interface PlanPreview {
  readonly estimate: PlanEstimate;
  /** What it covers: each subject's sections that have work in the plan. */
  readonly subjects: readonly { readonly id: string; readonly name: string; readonly level: string; readonly minutes: number; readonly done: number; readonly sections: readonly { readonly title: string; readonly minutes: number; readonly tasks: number }[] }[];
}
