/**
 * Work with AI (docs/learn/mock-v7, `#with-ai`; tracker row 175): what the API answers and Learn draws, and the plain
 * rules both keep. The words, code and tests are the API's (api `content/ai-work.ts`). Pure, and
 * an entry of its own for the web (`@parikshaa/core/ai-work`), so only its pages load it.
 *
 * Nothing here is a score: each number is a count of things the learner did, and the learner's own page is the only
 * place that shows it.
 */

/** How far a learner is with a drill: find the line, prove it wrong, fix it, done. */
export type AiDrillStep = "find" | "prove" | "fix" | "done";

export interface AiDrillCard {
  readonly id: string;
  readonly ask: string;
  readonly code: string;
  readonly done: boolean;
}

export interface AiDrillView extends AiDrillCard {
  /** Under `code` once it is mended: the learner's line in place. */
  readonly step: AiDrillStep;
  readonly args: readonly { readonly name: string; readonly value: string; readonly note: string }[];
  /** Lines pressed that are fine. */
  readonly misses: number;
  /** The last line pressed that is fine, while the wrong one is not found. */
  readonly fine: number | null;
  /** A nudge, after two of anything that did not work. */
  readonly hint: string | null;
  /** The wrong line, once found. */
  readonly line: number | null;
  /** The input the learner proved it with, what the AI's code gives for it and what is right. */
  readonly proof: { readonly input: string; readonly got: string; readonly want: string } | null;
  /** How many tests a fix is run on, the learner's own among them. */
  readonly testCount: number;
  /** The kind of mistake and the line to remember, once it is done. */
  readonly learnt: { readonly kind: string; readonly keep: string } | null;
}

/** What the last press of a drill's button came to, when it did not move the drill on. */
export type AiDrillSaid =
  /** The input cannot be read, or breaks what the question promised. */
  | { readonly kind: "input"; readonly message: string }
  /** Both programs give this. */
  | { readonly kind: "same"; readonly output: string }
  /** The learner's line still gives a wrong answer. */
  | { readonly kind: "wrong"; readonly input: string; readonly got: string; readonly want: string }
  /** It did not run: what the runner said. */
  | { readonly kind: "error"; readonly message: string }
  /** A line that works, asked for. */
  | { readonly kind: "line"; readonly line: string };

export interface AiLessonCard {
  readonly id: string;
  readonly title: string;
  readonly minutes: number;
  readonly done: boolean;
}
export interface AiUnit {
  readonly title: string;
  readonly lessons: readonly AiLessonCard[];
}
export interface AiLesson extends AiLessonCard {
  readonly unit: string;
  readonly body: string;
  /** What to do next with it: a page of this part, or another screen of Learn. */
  readonly then: { readonly to: string; readonly label: string };
}

export type AiLabStep = "tickets" | "plan" | "fix" | "explain" | "result";
export const AI_LAB_STEPS: readonly AiLabStep[] = ["tickets", "plan", "fix", "explain", "result"];

export interface AiTicket {
  readonly id: string;
  readonly title: string;
  readonly from: string;
  readonly now: string;
  readonly want: string;
  /** What is wrong in the code, said on the plan. */
  readonly cause: string;
  readonly file: string;
  /** A request for the helper that names what a request needs, to edit and send. */
  readonly request: string;
}
export interface AiLabCard {
  readonly id: string;
  readonly title: string;
  readonly line: string;
  readonly stack: string;
  readonly tickets: readonly { readonly id: string; readonly title: string; readonly fixed: boolean }[];
  readonly state: "new" | "open" | "done";
}
export interface AiLabTest {
  readonly ticket: string;
  readonly title: string;
  /** Null until the tests ran. */
  readonly ok: boolean | null;
  /** What it gave, or why it did not run; null when it passed. */
  readonly said: string | null;
}
/** What a request to the helper had: see `requestMarks`. */
export interface AiRequestMarks {
  readonly file: boolean;
  readonly ticket: boolean;
  readonly result: boolean;
  readonly check: boolean;
}
export type AiLabMessage =
  | { readonly who: "learner"; readonly text: string; readonly marks: AiRequestMarks }
  | { readonly who: "helper"; readonly text: string; readonly change: AiLabChange | null };
export interface AiLabChange {
  readonly file: string;
  readonly before: string;
  readonly after: string;
  /** Null while it waits for the learner's yes or no. */
  readonly answer: { readonly yes: boolean; readonly why: string } | null;
}
export interface AiLabView extends Omit<AiLabCard, "tickets"> {
  /** The furthest step that is open to the learner now. */
  readonly reach: AiLabStep;
  readonly tickets: readonly AiTicket[];
  readonly plan: { readonly checks: Readonly<Record<string, string>>; readonly not: string; readonly risk: string };
  readonly files: readonly { readonly name: string; readonly source: string; readonly changed: boolean }[];
  readonly messages: readonly AiLabMessage[];
  readonly results: readonly AiLabTest[];
  /** The code changed since the tests ran. */
  readonly stale: boolean;
  readonly questions: readonly { readonly ticket: string; readonly question: string; readonly answer: string; /** A good answer, once the learner has written one. */ readonly good: string | null; readonly mark: AiExplainMark | null }[];
  readonly seconds: number;
  readonly startedAt: string;
  readonly result: AiLabResult | null;
}
/** Whether what a good answer says was in the learner's own: the learner's word. */
export type AiExplainMark = "yes" | "partly" | "no";
export interface AiLabResult {
  readonly finishedAt: string;
  readonly runs: number;
  readonly requests: number;
  /** Requests with at least three of the four things a request needs. */
  readonly clear: number;
  readonly yes: number;
  readonly no: number;
  /** Changes taken that did not fix their ticket. */
  readonly hasty: number;
  readonly explained: { readonly yes: number; readonly partly: number; readonly of: number };
  readonly habit: { readonly title: string; readonly text: string; readonly lesson: string };
}

export interface AiReadView {
  readonly title: string;
  readonly line: string;
  readonly language: string;
  readonly code: string;
  readonly questions: readonly {
    readonly kind: "pick" | "line" | "write";
    readonly question: string;
    readonly options: readonly string[];
    readonly done: boolean;
    /** What was tried and is not it: an option's or a line's number. */
    readonly tried: readonly number[];
    /** Once done: the option or line that is right (null for one to write), and why. */
    readonly answer: number | null;
    readonly why: string | null;
  }[];
  readonly done: boolean;
}

/** One thing the learner does with AI, counted over the last `days`. */
export interface AiReportRow {
  readonly id: "named" | "check" | "caught" | "ran" | "drills";
  readonly done: number;
  readonly of: number;
  /** The latest one, the one to learn from: one that went wrong when there is one. */
  readonly example: { readonly text: string; readonly good: boolean; readonly where: string; readonly at: string } | null;
}
export interface AiReport {
  readonly days: number;
  readonly rows: readonly AiReportRow[];
}

export interface AiWorkHome {
  /** Today's three (fewer when the learner has done nearly all): those not done yet, and those done today. `of`: all there are. */
  readonly drills: { readonly today: readonly AiDrillCard[]; readonly done: number; readonly of: number };
  readonly units: readonly AiUnit[];
  readonly labs: readonly AiLabCard[];
  readonly read: { readonly title: string; readonly lines: number; readonly questions: number; readonly done: boolean };
  /** What the learner has done alone and with AI, all of it; null for a visitor. */
  readonly mine: {
    readonly alone: { readonly problems: number; readonly stageTests: number; readonly quiz: number };
    readonly withAi: { readonly labs: number; readonly drills: number; readonly lessons: number };
  } | null;
}

export const AI_WORK_LIMITS = { source: 4_000, request: 600, why: 300, line: 200, answer: 1_500, argument: 400, messages: 60 } as const;

/** Why a ticket's "fixed when" is not yet something a test can prove; null when it is. Rules, not a model. */
export function checkProblem(text: string): string | null {
  const words = text.trim().split(/\s+/).filter((w) => w !== "").length;
  if (words === 0) return "Not written yet";
  if (!/\d/.test(text)) return "No example yet. Give one input and its exact result.";
  if (words < 4) return "Say a little more";
  return null;
}
export const planReady = (plan: AiLabView["plan"], tickets: readonly { readonly id: string }[]): boolean => plan.not.trim() !== "" && tickets.every((t) => checkProblem(plan.checks[t.id] ?? "") === null);

/** What a request to an AI has of the four things a good one has. Words only: it cannot tell whether they are right. */
export function requestMarks(text: string, files: readonly string[], tickets: readonly string[]): AiRequestMarks {
  const low = text.toLowerCase();
  return {
    file: files.some((f) => low.includes(f.toLowerCase())),
    ticket: tickets.some((t) => low.includes(t.toLowerCase())),
    result: /\b(must|should|want|only|once|so that|return|returns|show|shows|round)\b/.test(low),
    check: /\d+[.:]\d+|₹\s?\d|\btwice\b|\btests?\b|→|->/.test(low),
  };
}
export const marksOf = (marks: AiRequestMarks): number => Object.values(marks).filter(Boolean).length;

export interface DiffLine {
  readonly kind: " " | "+" | "-";
  readonly text: string;
}
/** The lines that differ between two short texts, with one line round each change. */
export function lineDiff(before: string, after: string): readonly DiffLine[] {
  const a = before.trimEnd().split("\n");
  const b = after.trimEnd().split("\n");
  const same = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) same[i]![j] = a[i] === b[j] ? same[i + 1]![j + 1]! + 1 : Math.max(same[i + 1]![j]!, same[i]![j + 1]!);
  const all: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      all.push({ kind: " ", text: a[i]! });
      i++;
      j++;
    } else if (i < a.length && (j >= b.length || same[i + 1]![j]! >= same[i]![j + 1]!)) all.push({ kind: "-", text: a[i++]! });
    else all.push({ kind: "+", text: b[j++]! });
  }
  const changed = (n: number) => all[n] !== undefined && all[n].kind !== " ";
  return all.filter((_, n) => changed(n) || changed(n - 1) || changed(n + 1));
}
