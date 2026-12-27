import type { PlanDraft, PlanField, PlannerSetup, PlanNote, PlanPicks, PlanUnderstanding } from "@parikshaa/core/browser";
import { fullDay } from "./planner-parts.tsx";
import { daysWord, draftOfWeek, hours, spanWord, weekOfDraft, weekWord, type Days } from "./prep-time.tsx";

/**
 * A new prep's conversation without its page (planner-ask.tsx): what is chosen before the first message, how an answer
 * to a later one joins what is there, what to ask next, and the words that read it all back. The server understands the
 * text (`POST /planner/ask`); nothing here guesses at it.
 */

export const LANG_WORD = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" } as const;

/** The parts asked for one at a time, in this order, while nobody said them. */
export const ASKED = ["goal", "date", "minutes", "days", "language"] as const satisfies readonly PlanField[];
export type Asked = (typeof ASKED)[number];
export const QUESTION: Readonly<Record<Asked, string>> = {
  goal: "What are you preparing for?",
  date: "When do you want to be ready?",
  minutes: "How much time can you give in a day?",
  days: "Which days work for you?",
  language: "Which language will you code in?",
};
export const nextOf = (open: readonly PlanField[]): Asked | null => ASKED.find((f) => open.includes(f)) ?? null;

export const NOTE: Readonly<Record<PlanNote, string>> = {
  past_date: "The date you wrote has passed.",
  date_too_soon: "The date you wrote is less than a week away, and a prep needs at least a week.",
  date_too_far: "The date you wrote is more than three years away, and a prep ends within three.",
  no_such_date: "The date you wrote is not in the calendar.",
  minutes_out_of_range: "A day of a prep takes between 15 minutes and 12 hours.",
};

export const goalOf = (setup: PlannerSetup, draft: Pick<PlanDraft, "name" | "template">): string | null => draft.name ?? setup.templates.find((t) => t.id === draft.template)?.name ?? null;

/** A change of the draft, said to the server or set on the page: never what is still only a suggestion. */
export type Change = Partial<PlanDraft>;

/** The week as a change that takes the place of whatever said it before. */
export const weekChange = (days: Days): Change => ({ ...draftOfWeek(days) });
/** Other days off, with each other day's time as it is; a day that comes back has the usual time. */
export const daysChange = (draft: PlanDraft, off: readonly number[]): Change => weekChange(weekOfDraft(draft).map((m, d) => (off.includes(d) ? 0 : m === 0 ? (d === 0 || d === 6 ? (draft.weekendMinutes ?? draft.dailyMinutes) : draft.dailyMinutes) : m)));

/** Another goal: its own hours, days and subjects take the place of what is still a suggestion, never of what was said. */
export function goalChange(setup: PlannerSetup, open: readonly PlanField[], template: string, deadline: (days: number) => string): Change {
  const t = setup.templates.find((x) => x.id === template);
  if (t === undefined) return {};
  return {
    template,
    name: undefined,
    ...(open.includes("date") ? { deadline: deadline(t.days) } : {}),
    ...(open.includes("minutes") && open.includes("days") ? { dailyMinutes: t.dailyMinutes, weekendMinutes: t.weekendMinutes, offDays: t.offDays, dayMinutes: undefined } : {}),
    ...(open.includes("subjects") ? { subjects: t.subjects } : {}),
  };
}

const TAKES_OUT = /\b(?:without|remove|drop|skip|leave out|hata(?:o|do)?|mat)\b/i;
const ONLY = /\b(?:only|just|sirf|bas)\b/i;

const AIMS: readonly (readonly [question: string, option: string, name: string])[] = [
  ["companies", "product", "Product company interview"],
  ["companies", "startups", "Startup interview"],
  ["aim", "internship", "Internship"],
  ["aim", "first-job", "First job"],
];
/** What somebody prepares for when they said it and it is none of the site's own goals: a company, or an aim the wizard asks about. Null: it was not said. */
export function ownGoal(text: string, got: PlanUnderstanding): string | null {
  if (!got.missing.includes("goal")) return null;
  const one = got.companies[0];
  if (one !== undefined) return `${one.name} interview`;
  return AIMS.find(([question, option]) => got.draft.answers[question] === option)?.[2] ?? (/\binterviews?\b/i.test(text) ? "Interview" : null);
}

/** What a later message changes: the parts it says, and only those. Subjects it names join the others, leave with "without", or stand alone with "only". */
export function changeOf(text: string, got: PlanUnderstanding, now: PlanDraft): { readonly change: Change; readonly fields: readonly PlanField[] } {
  const said = (field: PlanField) => !got.missing.includes(field);
  const d = got.draft;
  let change: Change = {};
  const fields: PlanField[] = [];
  const take = (part: Change, ...names: PlanField[]) => {
    change = { ...change, ...part };
    fields.push(...names);
  };
  if (said("goal")) take({ template: d.template, name: undefined }, "goal");
  if (said("date")) take({ deadline: d.deadline }, "date");
  // New hours are for the days there are, and the weekend's own only when it was said.
  if (said("minutes")) take({ dailyMinutes: d.dailyMinutes, weekendMinutes: d.weekendMinutes, offDays: now.offDays, dayMinutes: undefined }, "minutes");
  if (said("days")) take(daysChange({ ...now, ...change }, d.offDays), "days");
  if (said("subjects")) {
    const named = d.subjects.map((s) => s.subject);
    const had = new Map(now.subjects.map((s) => [s.subject, s.level]));
    const own = d.subjects.map((s) => (said("level") || !had.has(s.subject) ? s : { ...s, level: had.get(s.subject)! }));
    const rest = now.subjects.filter((s) => !named.includes(s.subject));
    const next = TAKES_OUT.test(text) ? rest : ONLY.test(text) ? own : [...now.subjects.map((s) => own.find((o) => o.subject === s.subject) ?? s), ...own.filter((s) => !had.has(s.subject))];
    if (next.length > 0) take({ subjects: next }, "subjects", "level");
  }
  if (said("language")) take({ codeLang: d.codeLang }, "language");
  return { change, fields };
}

/** What was understood, read back in a few short sentences. */
export function tell(setup: PlannerSetup, draft: PlanDraft, fields: readonly PlanField[], extra: { readonly spans?: boolean; readonly notes?: readonly PlanNote[] } = {}): string {
  const has = (field: PlanField) => fields.includes(field);
  const out: string[] = [];
  const goal = goalOf(setup, draft);
  if (has("goal") && goal !== null) out.push(`${goal}.`);
  if (has("date") && draft.deadline !== null) out.push(`Your date is ${fullDay(draft.deadline)}.`);
  const week = weekOfDraft(draft);
  if (has("minutes")) out.push(has("days") || draft.offDays.length === 0 ? `${upper(weekWord(week))}.` : `${upper(hours(draft.dailyMinutes))} on a day of practice.`);
  else if (has("days")) out.push(`${daysWord(draft.offDays)}.`);
  if (has("subjects")) out.push(`${listOf(draft.subjects.map((p) => setup.subjects.find((s) => s.id === p.subject)?.name ?? p.subject))}.`);
  if (has("language") && draft.codeLang !== null) out.push(`In ${LANG_WORD[draft.codeLang]}.`);
  if (extra.spans === true && draft.spans !== undefined && draft.spans.length > 0) out.push(`I plan around ${listOf(draft.spans.map(spanWord))}.`);
  for (const note of extra.notes ?? []) out.push(NOTE[note]);
  return out.join(" ");
}
const upper = (text: string) => text.replace(/^./, (c) => c.toUpperCase());
const listOf = (names: readonly string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)!}`);

/** The chips' choices before the first message, as words of the learner's own first line. */
export function saidByPicks(setup: PlannerSetup, picks: PlanPicks): string {
  const parts = [
    picks.name ?? setup.templates.find((t) => t.id === picks.template)?.name,
    picks.deadline === undefined ? undefined : `ready by ${fullDay(picks.deadline)}`,
    picks.dayMinutes !== undefined ? weekWord(picks.dayMinutes) : picks.dailyMinutes === undefined ? undefined : `${hours(picks.dailyMinutes)} a day`,
    picks.dayMinutes !== undefined || picks.offDays === undefined ? undefined : daysWord(picks.offDays).toLowerCase(),
    picks.subjects === undefined ? undefined : listOf(picks.subjects.map((p) => setup.subjects.find((s) => s.id === p.subject)?.name ?? p.subject)),
    picks.codeLang === undefined ? undefined : `in ${LANG_WORD[picks.codeLang]}`,
    picks.spans === undefined || picks.spans.length === 0 ? undefined : `off ${listOf(picks.spans.map(spanWord))}`,
  ].filter((x) => x !== undefined);
  return upper(parts.join(", "));
}

const SAY = 300;
/** What the home page's form sent (`plan/ask?say=`): words to put in the box, never more than words. */
export function sayFrom(search: string): string {
  const said = new URLSearchParams(search).get("say") ?? "";
  return said.replace(/[\s\u0000-\u001f\u007f]+/g, " ").trim().slice(0, SAY).trim();
}
