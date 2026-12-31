import {
  AudioLines, Bot, CalendarCheck, Check, CircleX, CodeXml, Eye, FileSearch, FileSignature, Mail, MessageSquare, NotebookPen, Send, ShieldCheck, Undo2, UserPlus, Users, Video,
  type LucideIcon,
} from "lucide-react";
import type { ApplicationStatus, IntegrityLevel, JobStatus, PipelineRow, Recommendation, RejectReason, RoundKind, RoundStatus, Source, Verdict } from "./hire-api.ts";
import type { Tone, TagTone } from "./hire-kit.tsx";

/** Hiring's words, icons and colours, one place for each (the owner's mock, docs/hire/mock-v1). */

export const ROUND_LOOK: Readonly<Record<RoundKind, { readonly name: string; readonly icon: LucideIcon; readonly tone: Tone }>> = {
  screen: { name: "Resume screening", icon: FileSearch, tone: "navy" },
  assessment: { name: "Online test", icon: CodeXml, tone: "sky" },
  ai_interview: { name: "AI interview", icon: AudioLines, tone: "violet" },
  interview: { name: "Live interview", icon: Video, tone: "red" },
  final_check: { name: "Final check", icon: ShieldCheck, tone: "pink" },
  review: { name: "Team review", icon: Users, tone: "gold" },
  offer: { name: "Offer", icon: FileSignature, tone: "green" },
};

export const JOB_STATUS: Readonly<Record<JobStatus, readonly [string, TagTone]>> = {
  draft: ["Draft", "plain"],
  held: ["Being read by Parikshaa", "warn"],
  open: ["Open", "ok"],
  paused: ["Paused", "warn"],
  closed: ["Closed", "plain"],
};
export const WORK_MODE = { onsite: "On site", hybrid: "Hybrid", remote: "Remote" } as const;
export const EMPLOYMENT = { full_time: "Full time", internship: "Internship", contract: "Contract" } as const;

export const ROUND_STATUS: Readonly<Record<RoundStatus, string>> = {
  pending: "Not started",
  invited: "Sent",
  in_progress: "In progress",
  done: "Done",
  passed: "Moved on",
  failed: "Stopped here",
  skipped: "Skipped",
  expired: "Time ran out",
  abandoned: "Left unfinished",
};
export const REJECT_REASON: Readonly<Record<RejectReason, string>> = {
  skills: "Skills",
  experience: "Experience",
  ctc: "Pay",
  notice: "Notice period",
  location: "Location",
  integrity: "Integrity, checked by a person",
  no_show: "Did not come",
  candidate_declined: "They declined",
  filled: "Seats are full",
  other: "Something else",
};
export const RECOMMENDATION: Readonly<Record<Recommendation, readonly [string, TagTone]>> = {
  advance: ["Good match", "ok"],
  hold: ["Maybe", "warn"],
  low_match: ["Low match", "plain"],
};
export const SOURCE: Readonly<Record<Source, string>> = { link: "Shared link", careers: "Company page", referral: "Referral", manual: "Invited", import: "Invited from a list" };
/** The tags a job's link can carry (`?src=`), and how each is written. */
export const LINK_TAGS = [
  ["linkedin", "LinkedIn"],
  ["naukri", "Naukri"],
  ["whatsapp", "WhatsApp"],
  ["referral", "Referral"],
] as const;
export const sourceName = (source: Source, tag: string | null): string => LINK_TAGS.find(([id]) => id === tag)?.[1] ?? (tag !== null && tag !== "" ? tag : SOURCE[source]);

/** Whether someone is who they say, as a tag: a person's verdict before the level worked out. */
export function integrityTag(i: { readonly level: IntegrityLevel; readonly verdict: Verdict | null }): readonly [string, TagTone, LucideIcon | null] {
  if (i.verdict === "genuine") return ["Cleared", "ok", ShieldCheck];
  if (i.verdict === "not_genuine") return ["Not genuine", "bad", null];
  if (i.level === "clear") return ["Clear", "ok", ShieldCheck];
  return i.level === "not_checked" ? ["Not yet", "plain", null] : ["Look at it", i.level === "high" ? "bad" : "warn", Eye];
}

const ENDED: Readonly<Partial<Record<ApplicationStatus, readonly [string, TagTone]>>> = {
  invited: ["Asked to apply", "info"],
  not_claimed: ["Did not apply", "plain"],
  rejected: ["Not moving on", "plain"],
  withdrawn: ["Withdrew", "plain"],
  hired: ["Hired", "ok"],
  joined: ["Joined", "ok"],
  did_not_join: ["Did not join", "bad"],
};
/** The round's own work is over, or needs none of the candidate: the company decides next. */
export const waitsForTeam = (row: Pick<PipelineRow, "status" | "current">, kind: RoundKind | undefined): boolean =>
  row.status === "active" &&
  (kind === "screen" || kind === "review"
    ? true
    : kind === "offer"
      ? row.current?.status !== "invited"
      : row.current === null || !["invited", "in_progress"].includes(row.current.status));
/** In a round held with people, and no time is set for it, or they did not come. */
export const waitsToBeArranged = (row: Pick<PipelineRow, "status" | "current">, kind: RoundKind | undefined): boolean =>
  row.status === "active" && (kind === "interview" || kind === "final_check") && ["pending", "expired", "abandoned"].includes(row.current?.status ?? "pending");
/** Where an application stands, in the mock's words. */
export function standing(row: Pick<PipelineRow, "status" | "current">, kind: RoundKind | undefined): readonly [string, TagTone] {
  const ended = ENDED[row.status];
  if (ended !== undefined) return ended;
  if (row.current?.status === "expired") return ["Time ran out", "bad"];
  if (kind === "offer" && row.current?.status === "invited") return ["Offer sent", "info"];
  return waitsForTeam(row, kind) ? ["Waiting for you", "warn"] : ["With candidate", "info"];
}

/** Why one of a chosen few was left as it was. The server gives a word; a word not here is shown as it came. */
const REFUSED: Readonly<Record<string, string>> = {
  not_found: "is not there any more",
  not_active: "is not in progress any more",
  stale: "has moved since you opened this page",
  same_round: "is in that round already",
  last_round: "is in the last round",
  override_needs_reason: "has a sign to look at first",
  offer_standing: "has an offer waiting",
  not_in_test_round: "is not in a test round",
  already_sent: "has it already",
  has_this_test: "has this test from another job",
  took_this_test: "took this test for another job",
  not_waiting: "is not waiting to begin, or was reminded within the hour",
  not_in_ai_round: "is not in an AI interview round",
  ai_opt_out: "asked for a person instead of AI",
  in_progress: "is doing it now",
  had_it: "has had it",
  waiting: "is being read now",
};
export const refusedWord = (reason: string): string => REFUSED[reason] ?? reason.replace(/_/g, " ");

/** A round's title inside a sentence: "online test", and still "AI interview". */
export const within = (title: string): string => (/^\p{Lu}\p{Ll}/u.test(title) ? title.charAt(0).toLowerCase() + title.slice(1) : title);
/** The timeline's words for each kind of step (every kind `hire_events` may hold, 0130); `{round}` is the round's title. */
const EVENTS: Readonly<Record<string, readonly [string, LucideIcon]>> = {
  applied: ["Applied", Send],
  invited: ["Asked to apply", UserPlus],
  claimed: ["Took up the invitation and applied", Send],
  screened: ["The AI read the application", Bot],
  moved: ["Moved to {round}", Check],
  rejected: ["Stopped at {round}", CircleX],
  withdrawn: ["Withdrew the application", CircleX],
  restored: ["Brought back to {round}", Undo2],
  test_sent: ["Test sent", CodeXml],
  test_done: ["Finished the test", CodeXml],
  test_blocked: ["Could not begin: no tests left to use", CircleX],
  ai_interview_sent: ["AI interview sent", AudioLines],
  ai_interview_done: ["Finished the AI interview", AudioLines],
  interview_slots: ["Offered times for the interview", CalendarCheck],
  interview_scheduled: ["Interview booked", CalendarCheck],
  interview_moved: ["Interview moved to another time", CalendarCheck],
  interview_cancelled: ["Interview called off", CircleX],
  interview_asked: ["Asked for another time", CalendarCheck],
  interview_done: ["Interview held", Video],
  interview_no_show: ["Did not come to the interview", CircleX],
  integrity_reviewed: ["Signs looked at by a person", ShieldCheck],
  question_asked: ["Asked them a question", MessageSquare],
  question_answered: ["Answered the question", MessageSquare],
  override: ["Moved on before the signs were looked at", Eye],
  note: ["Note for the team", NotebookPen],
  message: ["Message to the candidate", MessageSquare],
  candidate_message: ["Wrote to you", MessageSquare],
  mail_sent: ["Mail sent", Mail],
  offer_sent: ["Offer sent", FileSignature],
  offer_accepted: ["Accepted the offer", FileSignature],
  offer_declined: ["Declined the offer", CircleX],
  offer_withdrawn: ["Offer withdrawn", CircleX],
  offer_expired: ["The offer's last day passed", CircleX],
  hired: ["Hired", Check],
  joined: ["Joined", Check],
  did_not_join: ["Did not join", CircleX],
  joining_confirmed: ["Said they are joining", Check],
  joining_question: ["Asked a question before joining", MessageSquare],
};
export function eventWords(kind: string, round: string | undefined): readonly [string, LucideIcon] {
  const [words, icon] = EVENTS[kind] ?? [kind.charAt(0).toUpperCase() + kind.slice(1).replace(/_/g, " "), Check];
  return [words.replace("{round}", round === undefined ? "another round" : within(round)), icon];
}

/** The checks of whether someone is who they say (`coverage`, api hire-integrity.ts), each said as it is when it passed. */
export const CHECKS: Readonly<Record<string, string>> = {
  identity: "Photo and ID taken",
  face: "Photo and ID match",
  same_photo: "Photo is theirs alone",
  met: "Same person at the interview",
  browser: "Stayed on the test's page",
  typing: "Code was typed, not pasted",
  similar_code: "Code is their own",
  viva: "Could explain their own work",
  network: "Device is theirs alone",
  ai_room: "Typed their own answers to the AI",
  duplicates: "One person, one address",
  resume: "Resume written for people, not for an AI",
};
export const CHECK_STATE = { passed: "Checked", flagged: "Look", not_run: "Not run" } as const;
export const SKILL_LEVEL: Readonly<Record<"strong" | "some" | "none", readonly [string, TagTone]>> = { strong: ["Strong", "ok"], some: ["Some", "warn"], none: ["Not shown", "plain"] };
/** Why the AI has no reading of an application. */
export const NOT_READ: Readonly<Record<string, string>> = {
  no_resume: "There was no resume to read.",
  spend_cap: "This month's AI limit was reached before it was read.",
  refused: "The AI would not read this resume. A person can.",
  model_error: "The AI could not be reached.",
};
