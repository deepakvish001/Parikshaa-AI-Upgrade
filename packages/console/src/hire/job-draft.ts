import type { JobDraft, Seniority } from "../api.ts";
import type { Job, JobFields, JobInput, RoundConfig, RoundInput, RoundKind, ScreeningQuestion } from "./hire-api.ts";
import { ROUND_LOOK } from "./hire-words.ts";

/** A job while it is being written: the server's fields, and rounds with a key of their own until they have an id. */

export interface DraftRound extends RoundInput {
  readonly key: string;
}
export type Draft = JobFields & { readonly rounds: readonly DraftRound[] };

let made = 0;
/** A key no other round or question here has. */
export const newKey = (): string => `n${Date.now().toString(36)}${(made++).toString(36)}`;

/** What each kind of round counts for unless a job says otherwise (api hire-overall.ts). */
export const WEIGHTS: Readonly<Record<RoundKind, number>> = { screen: 20, assessment: 40, ai_interview: 20, interview: 20, final_check: 0, review: 0, offer: 0 };
/** Rounds with marks: the ones a weight means something for. */
export const HAS_MARKS: readonly RoundKind[] = ["screen", "assessment", "ai_interview", "interview", "final_check"];
export const weightOf = (r: Pick<RoundInput, "kind" | "config">): number => (typeof r.config["weight"] === "number" ? r.config["weight"] : WEIGHTS[r.kind]);

const FRESH: Readonly<Record<RoundKind, RoundConfig>> = {
  screen: {},
  assessment: { daysToComplete: 3, aiRule: "limited" },
  ai_interview: { questions: 4, minutes: 30, passRating: 3, daysToComplete: 3, aiRule: "allowed" },
  interview: { minutes: 60, panel: [], passRating: 3, aiRule: "allowed" },
  final_check: { minutes: 15, panel: [], aiRule: "off" },
  review: {},
  offer: {},
};
export const newRound = (kind: RoundKind): DraftRound => ({ key: newKey(), kind, title: ROUND_LOOK[kind].name, config: FRESH[kind] });

export const emptyDraft = (contactEmail: string | null): Draft => ({
  title: "", roleId: null, department: "", location: "", workMode: "onsite", employment: "full_time", expMin: 0, expMax: null, ctcMinLpa: null, ctcMaxLpa: null, showCtc: true, openings: 1,
  skillsMust: [], skillsNice: [], description: "", questions: [], noteToCandidates: "", rejectionLine: "", contactEmail, applyBy: null, autoScreen: false, screenThreshold: 60, screenDailyMax: 200,
  maxApplicants: null, reapplyAfterDays: 90, reviewSlaDays: 2, listed: true, managers: [],
  rounds: (["screen", "assessment", "ai_interview", "interview", "final_check", "offer"] as const).map(newRound),
});
const FIELDS = Object.keys(emptyDraft(null)).filter((k) => k !== "rounds") as (keyof JobFields)[];
export const draftOf = (job: Job): Draft => ({
  ...(Object.fromEntries(FIELDS.map((k) => [k, job[k]])) as unknown as JobFields),
  rounds: job.rounds.map(({ id, kind, title, config }) => ({ key: id, id, kind, title, config })),
});
/** As the server takes it: a new round has no id, and an empty line is no skill. */
export const inputOf = (d: Draft): JobInput => ({ ...d, title: d.title.trim(), rounds: d.rounds.map(({ id, kind, title, config }) => ({ ...(id === undefined ? {} : { id }), kind, title: title.trim(), config })) });

const EXPERIENCE: Readonly<Record<Seniority, readonly [number, number | null]>> = { fresher: [0, 1], junior: [1, 3], mid: [3, 6], senior: [6, null] };
/** What the AI read in a description, over what was there: only the title and the skills it found, and how senior. */
export function withReading(d: Draft, read: Pick<JobDraft, "title" | "roleId" | "seniority" | "skills">): Draft {
  const [expMin, expMax] = EXPERIENCE[read.seniority];
  const skills = [...new Set(read.skills.map((s) => s.trim().slice(0, 40)).filter((s) => s !== ""))].slice(0, 30);
  // The reading is made for a test, and names it so.
  const title = read.title.replace(/\s+[\u2014-]\s+online test$/i, "");
  return { ...d, title: d.title.trim() === "" ? title : d.title, roleId: read.roleId, expMin, expMax, skillsMust: skills.length === 0 ? d.skillsMust : skills };
}

/** Where a round may go: a screening is first, the offer last, and the rest between them. */
export const isFixed = (r: Pick<RoundInput, "kind">): boolean => r.kind === "screen" || r.kind === "offer";
export function moveRound(rounds: readonly DraftRound[], from: number, by: -1 | 1): readonly DraftRound[] {
  const to = from + by;
  if (rounds[from] === undefined || rounds[to] === undefined || isFixed(rounds[from]) || isFixed(rounds[to])) return rounds;
  const next = [...rounds];
  [next[from], next[to]] = [next[to]!, next[from]!];
  return next;
}
export function addRound(rounds: readonly DraftRound[], round: DraftRound): readonly DraftRound[] {
  if (round.kind === "screen") return [round, ...rounds];
  const end = rounds.findIndex((r) => r.kind === "offer");
  return end === -1 ? [...rounds, round] : [...rounds.slice(0, end), round, ...rounds.slice(end)];
}

/**
 * How a test is watched (`config.proctoring` of its round; lane L5, core test-levels.ts). None named: as the test itself says.
 * The words are those of the notice each candidate agrees to.
 */
export const WATCHING = [
  ["", "As the test says", "Whatever the test itself is set to, under Exams"],
  ["secure", "Secure", "A photo and the ID first, a camera photo every minute, the whole screen shared with no picture of it kept, and how loud the room is"],
  ["strict", "Strict", "Adds full screen, no pasting from outside, the face checked on their own computer, pictures of the screen, and one device at a time"],
  ["maximum", "Maximum", "Adds their phone as a second camera, camera photos twice as often, and one screen only. Leaving full screen five times hands the test in"],
] as const;
export const watchingOf = (r: Pick<RoundInput, "config">): (typeof WATCHING)[number] => WATCHING.find(([level]) => level === r.config["proctoring"]) ?? WATCHING[0];

/** What a round is, in a line: under its name, and in the summary. */
export function roundLine(r: Pick<RoundInput, "kind" | "config">, testName?: string): string {
  const n = (key: string) => (typeof r.config[key] === "number" ? (r.config[key] as number) : null);
  const minutes = n("minutes");
  switch (r.kind) {
    case "screen":
      return "A person decides. AI can add a summary with quotes";
    case "assessment":
      return `${testName ?? (r.config["examId"] === undefined ? "No test chosen yet" : "Test chosen")}, ${n("daysToComplete") ?? 3} days to take it`;
    case "ai_interview":
      return `${minutes ?? 20} min, ${n("questions") ?? 4} questions`;
    case "interview":
    case "final_check": {
      const people = Array.isArray(r.config["panel"]) ? r.config["panel"].length : 0;
      return `${minutes ?? (r.kind === "interview" ? 45 : 15)} min, ${people === 0 ? "you choose who when you book it" : `${people} ${people === 1 ? "person" : "people"}`}`;
    }
    case "review":
      return "Your team decides on everything so far";
    case "offer":
      return "Letter and answer";
  }
}

export const newQuestion = (kind: ScreeningQuestion["kind"] = "yes_no"): ScreeningQuestion => ({ id: newKey(), text: "", kind, required: true, ...(kind === "choice" ? { options: ["", ""] } : {}) });
/** A question of another kind keeps its words, not a rule or choices that no longer fit. */
export const asKind = (q: ScreeningQuestion, kind: ScreeningQuestion["kind"]): ScreeningQuestion => ({ id: q.id, text: q.text, required: q.required, kind, ...(kind === "choice" ? { options: ["", ""] } : {}) });
/** What happens to an application by its answer, said as the candidate is told. */
export function ruleLine(q: ScreeningQuestion): string {
  const k = q.knockout;
  if (k === undefined) return q.kind === "yes_no" ? "Shown to you with the application. No answer ends it" : "Shown to you with the application";
  if (k.equals !== undefined) return `Must be ${k.equals === "yes" ? "Yes" : "No"}, or the application ends`;
  if (k.oneOf !== undefined) return `Must be ${k.oneOf.join(" or ")}, or the application ends`;
  const parts = [k.min === undefined ? null : `at least ${k.min}`, k.max === undefined ? null : `at most ${k.max}`].filter((x) => x !== null);
  return `Must be ${parts.join(" and ")}, or the application ends`;
}

/** What stands between a draft and publishing it, in words. The server has the last word; this only says it sooner. */
export function missing(d: Draft): readonly string[] {
  return [
    d.title.trim() === "" ? "Give the job a title." : null,
    d.description.trim() === "" ? "Say what the work is." : null,
    ...d.rounds.filter((r) => r.kind === "assessment" && (typeof r.config["examId"] !== "string" || r.config["examId"] === "")).map((r) => `Choose the test for "${r.title}", or remove that round.`),
    ...d.rounds.filter((r) => r.title.trim() === "").map(() => "Give every round a name."),
    d.questions.some((q) => q.text.trim() === "") ? "A question has no words yet." : null,
    d.questions.some((q) => q.kind === "choice" && (q.options ?? []).filter((o) => o.trim() !== "").length < 2) ? "A question with choices needs at least two." : null,
  ].filter((x) => x !== null);
}
