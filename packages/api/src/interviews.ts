import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { orgId as toOrgId, type OrgId } from "@parikshaa/core";
import { PanelBusy, type Interview, type InterviewStore, type OutboxDraft, type OutboxItem, type PanelScore, type Recommendation, type SamePerson, type Scorecard } from "@parikshaa/store";
import type { Mailer } from "./delivery.js";
import { managesNone, reached, type Managed } from "./interview-reach.js";
import { AttemptError, Forbidden, type ExamService } from "./service.js";
import { can, refuseUnconfirmed, type Actor } from "./staff-auth.js";

/**
 * The interview room (docs/PREP-TRACKER.md, V2-12: CO26, CO27, CO28). Staff
 * schedule an interview; the candidate joins by a link, opens the video call
 * (any provider's link, or a Jitsi room made for it) and writes code in the
 * room, which the interviewer watches as it is typed. The interviewer keeps
 * notes and fills a scorecard — criteria on 1–5 and a recommendation — that
 * the hiring team reads. The video itself is the provider's: nothing of it
 * passes through here.
 *
 * A panel (CO41): up to eight staff, each with a scorecard of their own; the
 * interview's scorecard is the panel's average, and it closes once every
 * member has scored. A calendar invite (CO27) goes by email to the panel and
 * the candidate, and a second one if the interview is moved or cancelled.
 *
 * An interview of a Hire round (docs/HIRE-V2.md §10 P10, F12, B25; H4b) is
 * tied to its application: its room opens only for that applicant, signed in,
 * never by the link, and Hire writes the candidate's mails.
 */

export interface PanelMember {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly disabled: boolean;
}

const LEANING: Record<Recommendation, number> = { strong_yes: 2, yes: 1, no: -1, strong_no: -2 };

/** The panel's scorecards as one: each criterion's average, and the recommendation the panel leans to. */
export function combine(scores: readonly PanelScore[]): Scorecard | null {
  if (scores.length === 0) return null;
  if (scores.length === 1) return scores[0]!.scorecard;
  const names: string[] = [];
  const totals = new Map<string, { sum: number; n: number }>();
  for (const s of scores)
    for (const c of s.scorecard.criteria) {
      const t = totals.get(c.name) ?? (names.push(c.name), { sum: 0, n: 0 });
      totals.set(c.name, { sum: t.sum + c.score, n: t.n + 1 });
    }
  const lean = scores.reduce((sum, s) => sum + LEANING[s.scorecard.recommendation], 0) / scores.length;
  const recommendation: Recommendation = lean >= 1.5 ? "strong_yes" : lean > 0 ? "yes" : lean <= -1.5 ? "strong_no" : "no";
  // One "no" is enough for a person to look, and one doubt.
  const said = scores.map((s) => s.scorecard.samePerson).filter((p): p is SamePerson => p !== undefined);
  const samePerson = said.length === 0 ? undefined : (["no", "unsure", "yes"] as const).find((p) => said.includes(p));
  return {
    criteria: names.map((name) => ({ name, score: Math.round((totals.get(name)!.sum / totals.get(name)!.n) * 10) / 10 })),
    recommendation,
    ...(samePerson === undefined ? {} : { samePerson }),
    summary: scores
      .filter((s) => s.scorecard.summary.trim() !== "")
      .map((s) => `${s.name}: ${s.scorecard.summary.trim()}`)
      .join("\n\n")
      .slice(0, 5000),
  };
}

const icsText = (text: string) => text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const icsTime = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
/** Lines longer than 75 characters are folded, as RFC 5545 asks. */
const fold = (line: string) => line.match(/.{1,73}/gu)?.join("\r\n ") ?? "";

/** The interview as a calendar file (RFC 5545): the same UID each time, so a new time or a cancellation replaces the invite. */
export function calendar(interview: Interview, options: { readonly now: number; readonly join: string; readonly forCandidate: boolean; readonly portal?: boolean }): string {
  const end = new Date(Date.parse(interview.scheduledAt) + interview.minutes * 60_000).toISOString();
  const cancelled = interview.status === "cancelled";
  const description = (options.portal === true ? [`Your interview with ${interview.interviewer}. Sign in at ${options.join} to open the video call and the interview room.`] : [
    options.forCandidate ? `Your interview with ${interview.interviewer}.` : `Interview with ${interview.candidateName}.`,
    `Video call: ${interview.meetingUrl}`,
    options.forCandidate ? `Interview room (code editor): ${options.join}` : `Candidate's room: ${options.join}`,
  ]).join("\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Parikshaa//Interviews//EN",
    "CALSCALE:GREGORIAN",
    `METHOD:${cancelled ? "CANCEL" : "PUBLISH"}`,
    "BEGIN:VEVENT",
    `UID:interview-${interview.id}@parikshaa`,
    `SEQUENCE:${interview.sequence + (cancelled ? 1 : 0)}`,
    `DTSTAMP:${icsTime(new Date(options.now).toISOString())}`,
    `DTSTART:${icsTime(interview.scheduledAt)}`,
    `DTEND:${icsTime(end)}`,
    `SUMMARY:${icsText(cancelled ? `Cancelled: ${interview.title}` : interview.title)}`,
    `DESCRIPTION:${icsText(description)}`,
    `LOCATION:${icsText(options.portal === true ? options.join : interview.meetingUrl)}`,
    `URL:${options.forCandidate ? options.join : interview.meetingUrl}`,
    `STATUS:${cancelled ? "CANCELLED" : "CONFIRMED"}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsText(interview.title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n")
    .concat("\r\n");
}

const escape = (text: string) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const when = (iso: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" }).format(new Date(iso));

export const LANGUAGES = ["python", "javascript", "java", "cpp", "c", "sql", "text"] as const;

export class InterviewGone extends Error {
  constructor() {
    super("This interview link is not valid, or the interview was cancelled");
    this.name = "InterviewGone";
  }
}

export const NOT_ON_PANEL = "They are not on this interview's panel";
export const LAST_ON_PANEL = "Someone has to hold it: call it off, or book it with others";
export const HAS_SCORED = "They have scored it already, so they stay";

/** Told when an interview has been scored, moved, cancelled, or not come to. */
export type InterviewListener = (orgId: OrgId, interviewId: string, by: string) => Promise<void>;

export interface ScheduleRequest {
  readonly title: string;
  readonly candidateName: string;
  readonly candidateRef: string;
  readonly candidateEmail: string | null;
  readonly scheduledAt: string;
  readonly minutes: number;
  readonly meetingUrl: string | null;
  readonly problem: string;
  readonly language: string;
  readonly driveId: string | null;
  /** Other staff on the panel, by id. */
  readonly panel?: readonly string[] | undefined;
  /** Whether the one who books it is on the panel too (default), or books it for others (F12). */
  readonly includeScheduler?: boolean | undefined;
  readonly criteria?: readonly string[] | undefined;
  readonly checkPerson?: boolean | undefined;
  /** The Hire application it is for (B25). */
  readonly hireApplication?: string | undefined;
  /** Refuse a time at which someone on the panel has another interview. */
  readonly unlessBusy?: boolean | undefined;
}

const HTTPS = /^https:\/\/[^\s]+$/;

export interface RoomView {
  readonly title: string;
  readonly candidateName: string;
  readonly interviewer: string;
  readonly scheduledAt: string;
  readonly minutes: number;
  readonly meetingUrl: string;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly status: Interview["status"];
}

export class InterviewService {
  readonly #store: InterviewStore;
  readonly #exams: ExamService;
  readonly #key: Buffer;
  readonly #publicUrl: string;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #staff: (orgId: OrgId) => Promise<readonly PanelMember[]>;
  readonly #mailer: Mailer | null;
  readonly #enqueue: ((orgId: OrgId, drafts: readonly OutboxDraft[]) => Promise<readonly string[]>) | null;
  readonly #listeners: readonly InterviewListener[];
  readonly #managed: Managed;

  constructor(options: {
    readonly store: InterviewStore;
    readonly exams: ExamService;
    readonly secret: string;
    readonly publicUrl: string;
    readonly now?: () => number;
    readonly newId?: () => string;
    /** The organisation's staff, to name a panel and send its invites. */
    readonly staff?: (orgId: OrgId) => Promise<readonly PanelMember[]>;
    readonly mailer?: Mailer | null;
    readonly enqueue?: (orgId: OrgId, drafts: readonly OutboxDraft[]) => Promise<readonly string[]>;
    /** Read when an interview changes, so one may be added after this is made. A failure is theirs to repair: the change stands. */
    readonly listeners?: readonly InterviewListener[];
    /** The applications of the jobs a hiring manager manages (B47); without it they reach no interview. */
    readonly managed?: Managed;
  }) {
    this.#managed = options.managed ?? managesNone;
    this.#listeners = options.listeners ?? [];
    this.#staff = options.staff ?? (async () => []);
    this.#mailer = options.mailer ?? null;
    this.#enqueue = options.enqueue ?? null;
    this.#store = options.store;
    this.#exams = options.exams;
    this.#key = createHmac("sha256", options.secret).update("parikshaa-interviews").digest();
    this.#publicUrl = options.publicUrl.replace(/\/$/, "");
    this.#now = options.now ?? (() => Date.now());
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #mac(orgId: string, id: string) {
    return createHmac("sha256", this.#key).update(`${orgId}.${id}`).digest("base64url").slice(0, 22);
  }

  /** The candidate's way in: their link, or for a Hire interview the portal, where they sign in (B25). */
  link(orgId: string, id: string, hire = false): string {
    return hire ? `${this.#publicUrl}/my` : `${this.#publicUrl}/?interview=${encodeURIComponent(this.hireCode(orgId, id))}`;
  }

  /** The room's code: for Hire to open it for the signed-in applicant; never given out. */
  hireCode(orgId: string, id: string): string {
    return `${orgId}.${id}.${this.#mac(orgId, id)}`;
  }

  /** An interview this person reaches; to anyone else there is none. */
  async #reach(actor: Actor, id: string): Promise<Interview> {
    const interview = await this.#store.get(actor.orgId, id);
    const [found] = await reached(actor, interview === null ? [] : [interview], this.#managed);
    if (found === undefined) throw new AttemptError("not_found", "No such interview");
    return found;
  }

  /** One they may change: an applicant's only for who decides on them, as on the application's own page, or who sits on its panel. */
  async #change(actor: Actor, id: string): Promise<Interview> {
    const interview = await this.#reach(actor, id);
    if (interview.hireApplication !== null && !can(actor, "hire:decide") && !interview.panel.includes(actor.id)) throw new Forbidden("hire:decide");
    return interview;
  }

  /** `by`: a staff member's id, or "candidate" or "system". */
  async #changed(orgId: OrgId, id: string, by: string): Promise<void> {
    for (const listener of this.#listeners) await listener(orgId, id, by).catch(() => undefined);
  }

  /** One that is no job's: only for who reaches them all. A job's is arranged from its application. */
  async schedule(actor: Actor, request: ScheduleRequest) {
    if (!can(actor, "attempt:review")) throw new Forbidden("attempt:review");
    refuseUnconfirmed(actor);
    const interview = await this.arrange(actor.orgId, { id: actor.kind === "user" ? actor.id : null, name: actor.name }, request);
    await this.#exams.recordAudit(actor, "interview.scheduled", interview.id, { candidate: interview.candidateRef || interview.candidateName, at: interview.scheduledAt, panel: interview.panel.length });
    return (await this.#view(actor.orgId, [interview]))[0]!;
  }

  /** Book it for `by`, whose right to has been checked: at once, or when the candidate chose one of the times they offered (P10). */
  async arrange(orgId: OrgId, by: { readonly id: string | null; readonly name: string }, request: ScheduleRequest): Promise<Interview> {
    const at = Date.parse(request.scheduledAt);
    if (Number.isNaN(at)) throw new AttemptError("invalid_state", "Not a date and time");
    const meeting = request.meetingUrl?.trim() ?? "";
    if (meeting !== "" && !HTTPS.test(meeting)) throw new AttemptError("invalid_state", "The video call link must start with https://");
    const others = [...new Set(request.panel ?? [])].filter((p) => p !== by.id);
    const self = by.id !== null && (request.includeScheduler !== false || (request.panel ?? []).includes(by.id));
    if (others.length + (self ? 1 : 0) > 8) throw new AttemptError("invalid_state", "A panel has at most eight people");
    // The candidate is told who they will meet: whoever books it, unless they book it for others.
    let interviewer = by.name;
    if (others.length > 0) {
      const active = new Map((await this.#staff(orgId)).filter((u) => !u.disabled).map((u) => [u.id, u.name]));
      if (others.some((p) => !active.has(p))) throw new AttemptError("invalid_state", "Someone on the panel is not on your staff");
      if (!self) interviewer = active.get(others[0]!)!;
    }
    const id = this.#newId();
    let interview: Interview;
    try {
      interview = await this.#store.create(
        orgId,
        {
          panel: [...(self ? [by.id!] : []), ...others],
          id,
          title: request.title.trim(),
          candidateRef: request.candidateRef.trim(),
          candidateName: request.candidateName.trim(),
          candidateEmail: request.candidateEmail?.trim().toLowerCase() || null,
          interviewer,
          scheduledAt: new Date(at).toISOString(),
          minutes: request.minutes,
          // Without a link of their own, a Jitsi room no one can guess.
          meetingUrl: meeting === "" ? `https://meet.jit.si/parikshaa-${randomBytes(9).toString("base64url")}` : meeting,
          problem: request.problem,
          language: request.language,
          driveId: request.driveId,
          createdAt: new Date(this.#now()).toISOString(),
          criteria: request.criteria,
          checkPerson: request.checkPerson,
          hireApplication: request.hireApplication,
        },
        { unlessBusy: request.unlessBusy },
      );
    } catch (error) {
      if (error instanceof PanelBusy) throw new AttemptError("invalid_state", error.message);
      throw error;
    }
    await this.#queueInvites(orgId, interview, "invite");
    return interview;
  }

  /** Hold it at another time (P10): the invite is replaced in every calendar it is in. */
  async reschedule(actor: Actor, id: string, to: { readonly scheduledAt: string; readonly minutes?: number | undefined; readonly unlessBusy?: boolean | undefined }) {
    await this.#change(actor, id);
    refuseUnconfirmed(actor);
    const interview = await this.move(actor.orgId, id, to, actor.id);
    await this.#exams.recordAudit(actor, "interview.rescheduled", id, { at: interview.scheduledAt });
    return (await this.#view(actor.orgId, [interview]))[0]!;
  }

  async move(orgId: OrgId, id: string, to: { readonly scheduledAt: string; readonly minutes?: number | undefined; readonly unlessBusy?: boolean | undefined }, by: string): Promise<Interview> {
    const at = Date.parse(to.scheduledAt);
    if (Number.isNaN(at)) throw new AttemptError("invalid_state", "Not a date and time");
    const now = await this.#store.get(orgId, id);
    if (now === null) throw new AttemptError("not_found", "No such interview");
    let moved: Interview | null;
    try {
      moved = await this.#store.reschedule(orgId, id, { scheduledAt: new Date(at).toISOString(), minutes: to.minutes ?? now.minutes }, { unlessBusy: to.unlessBusy });
    } catch (error) {
      if (error instanceof PanelBusy) throw new AttemptError("invalid_state", error.message);
      throw error;
    }
    if (moved === null) throw new AttemptError("invalid_state", "Only an interview still to be held can be moved");
    await this.#queueInvites(orgId, moved, "invite");
    await this.#changed(orgId, id, by);
    return moved;
  }

  /** The candidate did not come (P10). Said once its time has begun. */
  async noShow(actor: Actor, id: string) {
    const interview = await this.#change(actor, id);
    if (Date.parse(interview.scheduledAt) > this.#now()) throw new AttemptError("invalid_state", "The interview's time has not come yet");
    const ended = await this.#store.end(actor.orgId, id, "no_show");
    if (ended === null) throw new AttemptError("invalid_state", "This interview is over already");
    await this.#exams.recordAudit(actor, "interview.no_show", id);
    await this.#changed(actor.orgId, id, actor.id);
    return (await this.#view(actor.orgId, [ended]))[0]!;
  }

  /**
   * Take someone off the panel, for whoever arranges the interview: they are ill, or no longer take the job's interviews.
   * Whoever has scored stays. With everyone left scored, it closes.
   */
  async takeOffPanel(actor: Actor, id: string, userId: string): Promise<void> {
    const interview = await this.#reach(actor, id);
    const refuse = (message: string) => new AttemptError("invalid_state", message);
    if (!interview.panel.includes(userId)) throw refuse(NOT_ON_PANEL);
    if (interview.panel.length === 1) throw refuse(LAST_ON_PANEL);
    const scores = (await this.#store.scores(actor.orgId, [id])).get(id) ?? [];
    if (scores.some((s) => s.userId === userId)) throw refuse(HAS_SCORED);
    const left = interview.panel.filter((p) => p !== userId);
    const meets = (await this.#staff(actor.orgId)).find((u) => u.id === left[0])?.name ?? interview.interviewer;
    const now = await this.#store.leavePanel(actor.orgId, id, userId, meets);
    if (now === null) throw refuse("This interview is over already");
    await this.#exams.recordAudit(actor, "interview.panel_left", id, { left: now.panel.length });
    if (this.#enqueue !== null && this.#mailer !== null) {
      await this.#enqueue(actor.orgId, [{ kind: "interview", purpose: "cancel", id: `interview:${id}:${userId}:off:${now.sequence}`, subject: { interviewId: id, to: userId, offPanel: true }, sendAfter: new Date(this.#now()) }]);
    }
    const cards = scores.filter((s) => now.panel.includes(s.userId)).sort((a, b) => now.panel.indexOf(a.userId) - now.panel.indexOf(b.userId));
    if (now.panel.every((p) => cards.some((c) => c.userId === p))) {
      await this.#store.update(actor.orgId, id, { scorecard: combine(cards)!, status: "done" });
      await this.#changed(actor.orgId, id, actor.id);
    }
  }

  /** Call one off with no staff member behind it: the application it was for has ended. */
  async callOff(orgId: OrgId, id: string): Promise<boolean> {
    const ended = await this.#store.end(orgId, id, "cancelled");
    if (ended === null) return false;
    await this.#queueInvites(orgId, ended, "cancel");
    await this.#changed(orgId, id, "system");
    return true;
  }

  /** The interviews of applications erased since: gone, and the panels told of those still ahead (S3). */
  async eraseHire(orgId: OrgId): Promise<void> {
    for (const interview of await this.#store.eraseHire(orgId, new Date(this.#now()))) await this.#queueInvites(orgId, interview, "cancel");
  }

  /** An interview as Hire's mail to the candidate tells it, with its calendar file: the way in is the portal, never the call's link. Null once it is gone. */
  async forCandidate(orgId: OrgId, id: string, title: string): Promise<{ readonly interview: Interview; readonly calendar: string } | null> {
    const interview = await this.#store.get(orgId, id);
    return interview === null ? null : { interview, calendar: calendar({ ...interview, title }, { now: this.#now(), join: this.link(orgId, id, true), forCandidate: true, portal: true }) };
  }

  /** A calendar invite to each person on the panel and the candidate, if this server sends email. */
  async #queueInvites(orgId: OrgId, interview: Interview, purpose: "invite" | "cancel") {
    if (this.#enqueue === null || this.#mailer === null) return;
    const to = [...interview.panel, ...(interview.candidateEmail === null ? [] : ["candidate"])];
    if (to.length === 0) return;
    await this.#enqueue(
      orgId,
      to.map((who) => ({ kind: "interview" as const, purpose, id: `interview:${interview.id}:${who}:${purpose}${interview.sequence === 0 ? "" : `:${interview.sequence}`}`, subject: { interviewId: interview.id, to: who, ...(interview.sequence === 0 ? {} : { sequence: interview.sequence }) }, sendAfter: new Date(this.#now()) })),
    );
  }

  /** With the candidate's link, and the panel by name with who has scored. */
  async #view(orgId: OrgId, interviews: readonly Interview[]) {
    const [scores, staff] = await Promise.all([this.#store.scores(orgId, interviews.map((i) => i.id)), interviews.some((i) => i.panel.length > 0) ? this.#staff(orgId) : Promise.resolve([])]);
    const names = new Map(staff.map((u) => [u.id, u.name]));
    return interviews.map((i) => {
      const cards = [...(scores.get(i.id) ?? [])].sort((a, b) => i.panel.indexOf(a.userId) - i.panel.indexOf(b.userId));
      return {
        ...i,
        link: this.link(orgId, i.id, i.hireApplication !== null),
        panel: i.panel.map((userId) => ({ userId, name: names.get(userId) ?? cards.find((c) => c.userId === userId)?.name ?? "Former staff", scored: cards.some((c) => c.userId === userId) })),
        scores: cards,
      };
    });
  }

  /** Latest first; for a hiring manager, of the jobs they manage alone. */
  async list(actor: Actor) {
    if (can(actor, "attempt:review")) return this.#view(actor.orgId, await this.#store.list(actor.orgId));
    if (!can(actor, "hire:interview")) throw new Forbidden("attempt:review");
    // Asked for by name: the list is cut at its latest, and theirs must not fall behind everyone else's.
    return this.#view(actor.orgId, await this.#store.list(actor.orgId, [...(await this.#managed(actor.orgId, actor.id, null))]));
  }

  async get(actor: Actor, id: string) {
    const i = await this.#reach(actor, id);
    return (await this.#view(actor.orgId, [i]))[0]!;
  }

  /** The calendar file for staff to add it themselves. */
  async calendarFile(actor: Actor, id: string): Promise<string> {
    const i = await this.#reach(actor, id);
    return calendar(i, { now: this.#now(), join: this.link(actor.orgId, id, i.hireApplication !== null), forCandidate: false });
  }

  /** The outbox handler for `interview` items: the invite or its cancellation, written when it is sent. */
  async deliver(item: OutboxItem): Promise<"sent" | { readonly skip: string }> {
    const orgId = toOrgId(item.orgId);
    const interview = await this.#store.get(orgId, String(item.subject["interviewId"] ?? ""));
    if (interview === null) return { skip: "The interview was removed" };
    if (item.purpose === "invite" && interview.status === "cancelled") return { skip: "The interview was cancelled" };
    if (item.purpose === "invite" && Number(item.subject["sequence"] ?? 0) !== interview.sequence) return { skip: "The interview was moved since" };
    if (item.purpose === "invite" && Date.parse(interview.scheduledAt) < this.#now()) return { skip: "The interview has passed" };
    if (this.#mailer === null) return { skip: "This server does not send email" };
    const who = String(item.subject["to"] ?? "");
    const forCandidate = who === "candidate";
    const member = forCandidate ? null : ((await this.#staff(orgId)).find((u) => u.id === who) ?? null);
    const email = forCandidate ? interview.candidateEmail : member !== null && !member.disabled ? member.email : null;
    if (email === null) return { skip: "No email for this person" };
    const join = this.link(orgId, interview.id, interview.hireApplication !== null);
    const moved = item.purpose === "invite" && interview.sequence > 0;
    const cancelled = item.purpose === "cancel";
    const off = item.subject["offPanel"] === true;
    const name = forCandidate ? interview.candidateName : (member?.name ?? "");
    const lines = off
      ? [`Hello ${name},`, "", `You are no longer on the panel for ${interview.title} with ${interview.candidateName}, on ${when(interview.scheduledAt)}. The interview goes on without you.`]
      : cancelled
      ? [`Hello ${name},`, "", `${interview.title} on ${when(interview.scheduledAt)} has been cancelled.`]
      : [
          `Hello ${name},`,
          "",
          ...(moved ? ["This interview has a new time.", ""] : []),
          forCandidate ? `Your interview, ${interview.title}, is on ${when(interview.scheduledAt)} (${interview.minutes} minutes).` : `You are on the panel for ${interview.title} with ${interview.candidateName}, on ${when(interview.scheduledAt)} (${interview.minutes} minutes).`,
          "",
          `Video call: ${interview.meetingUrl}`,
          forCandidate ? `Interview room, where you will write code: ${join}` : "Score it in the console under Interviews when it is done.",
          "",
          "The calendar file attached adds it to your calendar.",
        ];
    await this.#mailer.send({
      to: email,
      subject: off ? `You are off the panel: ${interview.title}` : cancelled ? `Cancelled: ${interview.title}` : `${moved ? "New time" : "Interview"}: ${interview.title} — ${when(interview.scheduledAt)}`,
      text: lines.join("\n"),
      html: lines.map((l) => (l === "" ? "" : `<p>${escape(l)}</p>`)).join(""),
      attachments: [{ filename: "interview.ics", content: new TextEncoder().encode(calendar({ ...interview, status: cancelled ? "cancelled" : interview.status }, { now: this.#now(), join, forCandidate })), contentType: `text/calendar; charset=utf-8; method=${cancelled ? "CANCEL" : "PUBLISH"}` }],
    });
    return "sent";
  }

  /** The interviewer changes the problem the candidate sees, or their own notes. */
  async edit(actor: Actor, id: string, patch: { readonly problem?: string | undefined; readonly notes?: string | undefined; readonly cancel?: boolean | undefined }) {
    await this.#change(actor, id);
    const updated = await this.#store.update(actor.orgId, id, {
      ...(patch.problem === undefined ? {} : { problem: patch.problem }),
      ...(patch.notes === undefined ? {} : { notes: patch.notes }),
      ...(patch.cancel === true ? { status: "cancelled" as const } : {}),
    });
    if (updated === null) throw new AttemptError("not_found", "No such interview");
    if (patch.cancel === true) {
      await this.#exams.recordAudit(actor, "interview.cancelled", id);
      await this.#queueInvites(actor.orgId, updated, "cancel");
      await this.#changed(actor.orgId, id, actor.id);
    }
    return (await this.#view(actor.orgId, [updated]))[0]!;
  }

  /**
   * A scorecard, each criterion 1 to 5. On a panel, each member scores for
   * themselves (a second card replaces their first); the interview's card is
   * the average, and it closes once everyone on the panel has scored.
   */
  async score(actor: Actor, id: string, card: Scorecard) {
    const interview = await this.#change(actor, id);
    if (card.criteria.length === 0) throw new AttemptError("invalid_state", "Score at least one criterion");
    if (card.criteria.some((c) => !Number.isInteger(c.score) || c.score < 1 || c.score > 5 || c.name.trim() === "")) throw new AttemptError("invalid_state", "Each criterion has a name and a score from 1 to 5");
    if (interview.status === "cancelled") throw new AttemptError("invalid_state", "This interview was cancelled");
    if (interview.status === "no_show") throw new AttemptError("invalid_state", "The candidate did not come to this interview");
    if (interview.criteria.length > 0 && (card.criteria.length !== interview.criteria.length || interview.criteria.some((name) => !card.criteria.some((c) => c.name === name)))) {
      throw new AttemptError("invalid_state", `Score each of: ${interview.criteria.join(", ")}`);
    }
    if (interview.checkPerson && card.samePerson === undefined) throw new AttemptError("invalid_state", "Say whether this is the person in the test's photos");
    if (interview.panel.length > 0 && !interview.panel.includes(actor.id)) throw new AttemptError("invalid_state", "Only the interview's panel scores it");
    const mine = { ...card, summary: card.summary.trim().slice(0, 5000) };
    await this.#store.putScore(actor.orgId, id, { userId: actor.id, name: actor.name, scorecard: mine, scoredAt: new Date(this.#now()).toISOString() });
    const order = (userId: string) => interview.panel.indexOf(userId);
    const cards = [...((await this.#store.scores(actor.orgId, [id])).get(id) ?? [])].sort((a, b) => order(a.userId) - order(b.userId));
    const everyone = interview.panel.every((p) => cards.some((c) => c.userId === p));
    const combined = interview.panel.length === 0 ? mine : combine(cards)!;
    const updated = await this.#store.update(actor.orgId, id, { scorecard: combined, ...(everyone ? { status: "done" as const } : {}) });
    await this.#exams.recordAudit(actor, "interview.scored", id, { recommendation: card.recommendation, ...(interview.panel.length > 1 ? { panel: `${cards.length} of ${interview.panel.length}` } : {}) });
    if (everyone) await this.#changed(actor.orgId, id, actor.id);
    return (await this.#view(actor.orgId, [updated!]))[0]!;
  }

  async #open(code: string, viaHire = false): Promise<{ orgId: ReturnType<typeof toOrgId>; interview: Interview }> {
    const [org, id, mac, ...rest] = code.trim().split(".");
    if (org === undefined || id === undefined || mac === undefined || rest.length > 0) throw new InterviewGone();
    const expected = Buffer.from(this.#mac(org, id));
    const given = Buffer.from(mac);
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) throw new InterviewGone();
    const orgId = toOrgId(org);
    const interview = await this.#store.get(orgId, id);
    if (interview === null || interview.status === "cancelled") throw new InterviewGone();
    if (interview.hireApplication !== null && !viaHire) throw new AttemptError("use_hire_portal", "This interview opens from your applications: sign in with the address you applied with");
    return { orgId, interview };
  }

  /** The room, as the candidate's link shows it: never the notes or the scorecard. */
  async room(code: string, options: { readonly viaHire?: boolean } = {}): Promise<RoomView> {
    const { interview: i } = await this.#open(code, options.viaHire);
    return { title: i.title, candidateName: i.candidateName, interviewer: i.interviewer, scheduledAt: i.scheduledAt, minutes: i.minutes, meetingUrl: i.meetingUrl, problem: i.problem, language: i.language, code: i.code, status: i.status };
  }

  /** The candidate's code, saved as they type; closed once the interview is scored. */
  async writeCode(code: string, source: string, language: string, options: { readonly viaHire?: boolean } = {}): Promise<{ readonly savedAt: string }> {
    const { orgId, interview } = await this.#open(code, options.viaHire);
    if (interview.status !== "scheduled") throw new AttemptError("invalid_state", "This interview has finished");
    const at = new Date(this.#now());
    await this.#store.update(orgId, interview.id, { code: source, language, codeAt: at });
    return { savedAt: at.toISOString() };
  }
}
