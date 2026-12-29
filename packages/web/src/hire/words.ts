import type { AiRule, CareersJob, Employment, MyApplication, NotAccepting, Question, RoundKind, WorkMode } from "./client.ts";
import type { IconName } from "./icons.tsx";
import type { TagTone, Tone } from "./kit.tsx";
import type { RoomName } from "./routes.ts";

/** How Hire says things to a candidate: dates in India time, pay in lakh, each step, and what is theirs to do now. */

const INDIA = "Asia/Kolkata";
const dayParts = new Intl.DateTimeFormat("en-GB", { timeZone: INDIA, day: "numeric", month: "short" });
const yearOf = new Intl.DateTimeFormat("en-GB", { timeZone: INDIA, year: "numeric" });
const weekday = new Intl.DateTimeFormat("en-GB", { timeZone: INDIA, weekday: "short" });
const clock = new Intl.DateTimeFormat("en-US", { timeZone: INDIA, hour: "numeric", minute: "2-digit", hour12: true });

/** "16 Jan", with the year when it is not this one. Takes a moment, or a day as YYYY-MM-DD. */
export function day(at: string, now: number = Date.now()): string {
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(at) ? `${at}T12:00:00+05:30` : at);
  const year = yearOf.format(date);
  return year === yearOf.format(now) ? dayParts.format(date) : `${dayParts.format(date)} ${year}`;
}
/** "9 pm", "11:30 am". */
export const time = (at: string): string => clock.format(new Date(at)).replace(":00", "").toLowerCase();
/** "Fri, 1 Jan, 11 am India time". */
export const moment = (at: string, now?: number): string => `${weekday.format(new Date(at))}, ${day(at, now)}, ${time(at)} India time`;
const DAY = 86_400_000;
const indiaDay = (ms: number) => Math.floor((ms + 5.5 * 3_600_000) / DAY);
export function ago(at: string, now: number = Date.now()): string {
  const days = Math.max(0, indiaDay(now) - indiaDay(Date.parse(at)));
  return days === 0 ? "today" : days === 1 ? "yesterday" : days < 30 ? `${days} days ago` : `on ${day(at, now)}`;
}

export const plural = (n: number, one: string, many = `${one}s`): string => `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;

export const WORK_MODE: Readonly<Record<WorkMode, string>> = { onsite: "On site", hybrid: "Hybrid", remote: "Remote" };
export const EMPLOYMENT: Readonly<Record<Employment, string>> = { full_time: "Full time", internship: "Internship", contract: "Contract" };
export function experience({ expMin, expMax }: Pick<CareersJob, "expMin" | "expMax">): string {
  if (expMax === null) return expMin === 0 ? "Any experience" : `${plural(expMin, "year")} or more`;
  if (expMax === 0) return "No experience needed";
  return expMin === expMax ? plural(expMin, "year") : `${expMin} to ${expMax} years`;
}
/** "14 to 20 lakh", or null when neither end is said. */
export function pay(ctc: { readonly minLpa: number | null; readonly maxLpa: number | null } | null): string | null {
  if (ctc === null || (ctc.minLpa === null && ctc.maxLpa === null)) return null;
  if (ctc.minLpa === null) return `Up to ${ctc.maxLpa} lakh a year`;
  if (ctc.maxLpa === null) return `From ${ctc.minLpa} lakh a year`;
  return ctc.minLpa === ctc.maxLpa ? `${ctc.minLpa} lakh a year` : `${ctc.minLpa} to ${ctc.maxLpa} lakh a year`;
}

/** Why a job takes no applications: the server's own words for it (hire-apply.ts). */
export const NOT_ACCEPTING: Readonly<Record<NotAccepting, string>> = {
  paused: "This job is not taking applications for now",
  closed: "This job is closed",
  past_apply_by: "The last day to apply has passed",
  full: "This job has all the applications it can take",
};

export interface StepLook {
  readonly icon: IconName;
  readonly tone: Tone;
  /** What happens in it, on the job's page. */
  readonly says: string;
}
export const STEP: Readonly<Record<RoundKind, StepLook>> = {
  screen: { icon: "file-search", tone: 6, says: "A person reads your resume and answers, and may have an AI summary beside them" },
  assessment: { icon: "code-xml", tone: 2, says: "You sit it online, in one go, on a computer" },
  ai_interview: { icon: "audio-lines", tone: 1, says: "An AI interviewer asks and follows up. A person reads the result" },
  interview: { icon: "video", tone: 4, says: "You talk with people from the team" },
  final_check: { icon: "safe", tone: 5, says: "A short call: same person, same work" },
  review: { icon: "users", tone: 3, says: "The team reads everything together and decides" },
  offer: { icon: "file-signature", tone: 8, says: "Letter, date and answer, all on your page here" },
};

/** The AI rule of a step, as a tag (M3); a step where the company has not said, and one with nothing to sit, has none. */
export function aiTag(kind: RoundKind, rule: AiRule): { readonly words: string; readonly tone: TagTone } | null {
  if (kind === "screen" || kind === "review") return { words: "By a person", tone: "good" };
  if (rule === null || kind === "offer") return null;
  return { off: { words: "AI off", tone: "bad" }, limited: { words: "AI limited", tone: "wait" }, allowed: { words: "AI allowed", tone: "blue" } }[rule] as { words: string; tone: TagTone };
}

/** What a question's answer must be for the application to go on (S23), or null. */
export function mustBe(q: Question): string | null {
  const k = q.knockout;
  if (k === undefined) return null;
  if (k.equals !== undefined) return `The job needs a ${k.equals} here.`;
  if (k.oneOf !== undefined && k.oneOf.length > 0) return `The job needs ${k.oneOf.length === 1 ? "this" : "one of these"}: ${k.oneOf.join(", ")}.`;
  if (k.min !== undefined && k.max !== undefined) return `The job needs ${k.min} to ${k.max} here.`;
  if (k.min !== undefined) return `The job needs ${k.min} or more here.`;
  if (k.max !== undefined) return `The job needs ${k.max} or less here.`;
  return null;
}

// --- where an application stands ----------------------------------------------------------------

export interface Standing {
  /** In a few words: a tag in the list, the h1 of its page. */
  readonly title: string;
  readonly tone: TagTone;
  /** The page's colour. */
  readonly tint: Tone;
  readonly says: string;
  /** What is theirs to do now: the room that does it. Null when it is the company's turn, or over. */
  readonly next: { readonly label: string; readonly room: RoomName; readonly icon?: IconName } | null;
  /** It waits for them (the count in the side bar). */
  readonly waiting: boolean;
}

export function standingOf(a: MyApplication, now: number = Date.now()): Standing {
  const s = stepStanding(a, now);
  const asked = a.questions.find((q) => q.open);
  // A test or a room that waits comes first; the question stands on the application's page beside it.
  if (asked === undefined || s.waiting) return s;
  return { title: "A question for you", tone: "wait", tint: 3, says: `${a.company.name} has asked you something. Answer by ${moment(asked.answerBy, now)}.`, next: null, waiting: true };
}
/** By its steps alone, whatever the company has asked beside them. */
export function stepStanding(a: MyApplication, now: number = Date.now()): Standing {
  const quiet = { next: null, waiting: false } as const;
  const step = a.steps.find((s) => s.current);
  const name = step?.title ?? "";
  if (a.status === "withdrawn") return { title: "Withdrawn", tone: "plain", tint: 6, says: "You withdrew this application. The company erases it within 30 days.", ...quiet };
  if (a.status === "not_moving_forward") return { title: "Not moving forward", tone: "plain", tint: 6, says: "This application is not going any further.", ...quiet };
  if (a.status === "joined") return { title: "You joined", tone: "good", tint: 8, says: `You work at ${a.company.name} now. Congratulations.`, ...quiet };
  if (a.status === "did_not_join") return { title: "You did not join", tone: "plain", tint: 6, says: `${a.company.name} has noted that you did not join.`, ...quiet };
  if (a.company.paused)
    return { title: "On hold", tone: "wait", tint: 3, says: `Parikshaa has paused ${a.company.name}'s account. Nothing moves until it is resumed, and you lose no time by it. You can still withdraw.`, ...quiet };
  if (a.offer?.state === "accepted" || a.status === "hired") {
    const joining = a.offer?.joiningDate ?? null;
    return {
      title: "Offer accepted",
      tone: "good",
      tint: 8,
      says: joining === null ? "The team will write to you about joining." : `You join on ${day(joining, now)}. The team will write to you before that.`,
      next: a.offer === null ? null : { label: "Offer and joining", room: "joining", icon: "file-signature" },
      waiting: false,
    };
  }
  if (a.offer !== null) return { title: "You have an offer", tone: "good", tint: 8, says: `Answer by ${day(a.offer.expiresOn, now)}.`, next: { label: "Read the offer", room: "offer", icon: "file-signature" }, waiting: true };
  if (a.test !== null) {
    const { opensAt, closesAt, started, minutes } = a.test;
    const until = `${day(closesAt, now)}, ${time(closesAt)} India time`;
    if (started) return { title: `${name}: in progress`, tone: "wait", tint: 3, says: "Your time is running. Go back to it now.", next: { label: "Go on with the test", room: "test", icon: "play" }, waiting: true };
    if (Date.parse(opensAt) > now) return { title: `${name} opens soon`, tone: "blue", tint: 0, says: `It opens on ${moment(opensAt, now)}, and closes on ${until}. It takes ${plural(minutes, "minute")}.`, next: null, waiting: false };
    return { title: `Your turn: ${lower(name)}`, tone: "wait", tint: 3, says: `Open until ${until}. Start whenever you are ready.`, next: { label: "Take the test", room: "test", icon: "play" }, waiting: true };
  }
  if (a.aiInterview !== null) {
    const until = `${day(a.aiInterview.closesAt, now)}, ${time(a.aiInterview.closesAt)} India time`;
    if (a.aiInterview.started) return { title: `${name}: in progress`, tone: "wait", tint: 3, says: "Your time is running. Go back to it now.", next: { label: "Go on with the interview", room: "ai-interview", icon: "audio-lines" }, waiting: true };
    return { title: `Your turn: ${lower(name)}`, tone: "wait", tint: 3, says: `Open until ${until}. Start whenever you are ready.`, next: { label: "Start the interview", room: "ai-interview", icon: "audio-lines" }, waiting: true };
  }
  if (a.interview !== null) {
    if (a.interview.state === "choose") return { title: `Choose a time: ${lower(name)}`, tone: "wait", tint: 3, says: `${a.company.name} has offered you times. The first to take one gets it.`, next: { label: "Choose a time", room: "time", icon: "calendar-clock" }, waiting: true };
    if (a.interview.state === "asked") return { title: "New time asked for", tone: "blue", tint: 0, says: `${a.company.name} will answer with a new time. You hear by email and here.`, ...quiet };
    if (a.interview.scheduledAt !== null)
      return { title: `Your turn: ${lower(name)}`, tone: "wait", tint: 3, says: `${moment(a.interview.scheduledAt, now)}. ${plural(a.interview.minutes, "minute")}.`, next: { label: step?.kind === "final_check" ? "Join the final check" : "Join the interview", room: "interview", icon: step?.kind === "final_check" ? "safe" : "video" }, waiting: true };
  }
  if (step === undefined) return { title: "With the team", tone: "blue", tint: 0, says: "You hear by email and here.", ...quiet };
  if (step.kind === "screen") return { title: "Resume with the team", tone: "blue", tint: 0, says: "They are reading it. You hear by email and here.", ...quiet };
  if (step.kind === "offer") return { title: "With the team", tone: "blue", tint: 0, says: "You are through every step before the offer. You hear by email and here.", ...quiet };
  return { title: `${name}: with the team`, tone: "blue", tint: 0, says: "Nothing for you to do now. You hear by email and here.", ...quiet };
}

/** Whether an application stands in the way of another to the same job (B9). */
export const isLive = (a: MyApplication): boolean => a.status === "in_progress" || a.status === "hired" || a.status === "joined";

/** A step's name inside a sentence: "Online test" → "online test", but "AI interview" and "SQL round" stay. */
export const lower = (name: string): string => (/^[A-Z][a-z]/.test(name) ? name[0]!.toLowerCase() + name.slice(1) : name);
