import { orgId as toOrgId, type OrgId } from "@parikshaa/core";
import {
  LIVE_ROUNDS,
  REJECTION_MAIL_DELAY_MS,
  type CandidateAccount,
  type HireInterviewStore,
  type HireStore,
  type IdentityStore,
  type Interview,
  type Interviewee,
  type InterviewStore,
  type Job,
  type LiveDetail,
  type OutboxDraft,
  type Seniority,
  type SlotOffer,
} from "@parikshaa/store";
import { redactResume, type AiInterviewListener, type AiInterviewService, type RoomView as AiRoomView } from "./ai-interview.js";
import { HireRefused } from "./hire.js";
import { MAX_BULK, MIN_REASON, type BulkOutcome } from "./hire-pipeline.js";
import { HAS_SCORED, LANGUAGES, LAST_ON_PANEL, NOT_ON_PANEL, type InterviewListener, type InterviewService, type RoomView } from "./interviews.js";
import { AttemptError, Forbidden } from "./service.js";
import { takesInterviewsOf } from "./interview-reach.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * A job's interview rounds (docs/HIRE-V2.md §5, §10 P10, F11–F13, M2,
 * B25–B28; H4b): the AI interview, the interview with people, and the final
 * check, in which a person says whether who came is who sat the test.
 *
 * None of them has a link (B25): the candidate is told by mail, signs in, and
 * opens it from their application. For an interview with people the company
 * books a time, or offers two to five of which the candidate takes one; a
 * time at which someone on the panel is busy is offered to nobody else.
 *
 * What comes of an interview reaches its round when the interview tells of it
 * ({@link HireInterviews.onAi}, {@link HireInterviews.onLive}); a round that
 * was not told is put right by {@link HireInterviews.tick}. Nothing here
 * moves or turns down anyone.
 */

const DAY = 86_400_000;
const HOUR = 3_600_000;
const MINUTE = 60_000;
/** An AI interview waits this long to be begun unless the round says otherwise. */
const DEFAULT_DAYS = 3;
const CLOSING = [24 * HOUR, 3 * HOUR] as const;
/** The candidate is reminded this long before an interview, and this long after times were offered (P10). */
const SOON = [24 * HOUR, HOUR] as const;
const OFFER_REMINDER = 48 * HOUR;
/** A time is offered at least this far ahead, and taken at least this far ahead. */
const OFFER_AHEAD = HOUR;
const TAKE_AHEAD = 30 * MINUTE;
const MAX_AHEAD = 90 * DAY;
/** The interview's room opens this long before it: a minute more than the page says, so that no clock is too early. */
const ROOM_OPENS_MS = 16 * MINUTE;
export const MAX_ASK = 300;
const MAX_JOB = 12_000;
const MAX_RESUME = 20_000;

export interface HireInterviewsOptions {
  readonly store: HireInterviewStore;
  readonly jobs: HireStore;
  readonly ai: AiInterviewService;
  readonly live: InterviewService;
  readonly calendar: Pick<InterviewStore, "busy" | "get">;
  readonly identity: IdentityStore;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  /** Told of each application whose interview is over or scored: its integrity is read again (H5a). */
  readonly settled?: (orgId: OrgId, applicationId: string) => Promise<void>;
  readonly now?: () => number;
}

/** How an interview is held, where it is not as the round says. */
export interface LiveInput {
  readonly minutes?: number | undefined;
  readonly panel?: readonly string[] | undefined;
  readonly meetingUrl?: string | null | undefined;
  readonly problem?: string | undefined;
  readonly language?: string | undefined;
}

/** The applicant's own interview with people, as their portal shows it. */
export interface MyInterview {
  readonly state: "choose" | "asked" | "scheduled";
  /** The times still open, to take one of. */
  readonly slots: readonly string[];
  readonly scheduledAt: string | null;
  readonly minutes: number;
  readonly interviewer: string | null;
  readonly meetingUrl: string | null;
}

const iso = (ms: number) => new Date(ms).toISOString();
const draft = (applicationId: string, roundId: string, purpose: string, stamp: string, when: number, subject: Record<string, unknown> = {}): OutboxDraft => ({
  kind: "hire",
  purpose,
  subject: { applicationId, roundId, ...subject },
  id: `hire:${applicationId}:${roundId}:${purpose}:${stamp}`,
  sendAfter: new Date(when),
});

function closing(applicationId: string, roundId: string, closesAt: number, now: number): OutboxDraft[] {
  return CLOSING.map((before) => closesAt - before)
    .filter((when) => when > now + HOUR)
    .map((when) => draft(applicationId, roundId, "mail_ai_interview_closing", `${closesAt}:${when}`, when, { closesAt: iso(closesAt) }));
}

/** That it is booked, or at another time, and the two reminders of it. */
function booked(applicationId: string, roundId: string, first: "mail_interview_scheduled" | "mail_interview_moved", interview: Pick<Interview, "id" | "scheduledAt" | "sequence">, now: number): OutboxDraft[] {
  const at = Date.parse(interview.scheduledAt);
  const subject = { interviewId: interview.id, at: interview.scheduledAt };
  const stamp = `${interview.id}:${interview.sequence}`;
  return [
    draft(applicationId, roundId, first, stamp, now, subject),
    ...SOON.map((before) => at - before)
      .filter((when) => when > now + HOUR)
      .map((when) => draft(applicationId, roundId, "mail_interview_soon", `${stamp}:${when}`, when, subject)),
  ];
}

const seniorityOf = (config: Readonly<Record<string, unknown>>, expMin: number): Seniority =>
  (["fresher", "junior", "mid", "senior"] as const).find((s) => s === config["seniority"]) ?? (expMin < 1 ? "fresher" : expMin < 3 ? "junior" : expMin < 6 ? "mid" : "senior");
const number = (value: unknown, otherwise: number) => (typeof value === "number" ? value : otherwise);
const strings = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : []);
const mean = (scores: readonly number[]): number | null => (scores.length === 0 ? null : scores.reduce((a, b) => a + b, 0) / scores.length);
const round2 = (n: number) => Math.round(n * 100) / 100;

export class HireInterviews {
  readonly #o: HireInterviewsOptions;
  readonly #now: () => number;

  constructor(o: HireInterviewsOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  async #job(actor: Actor, jobId: string, needs: readonly Permission[]): Promise<Job> {
    for (const permission of needs) if (!can(actor, permission)) throw new Forbidden(permission);
    const job = await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such job");
    if (job.status === "held") throw new HireRefused("conflict", "This job is waiting for Parikshaa to read it");
    return job;
  }

  static #ids(ids: readonly string[]): string[] {
    const unique = [...new Set(ids)];
    if (unique.length === 0 || unique.length > MAX_BULK) throw new HireRefused("invalid", `Choose between 1 and ${MAX_BULK} applications`, ["applications"]);
    return unique;
  }

  // --- the AI interview, for the company -----------------------------------------------------

  /**
   * Send the round's AI interview to applicants standing in it. One whose
   * time to begin ran out is sent it afresh; one who has had it, only for a
   * reason (`again`), which the audit keeps. Nobody who asked that no AI read
   * their application is sent one (S8).
   */
  async sendAi(actor: Actor, jobId: string, ids: readonly string[], again: string | null = null): Promise<BulkOutcome> {
    const job = await this.#job(actor, jobId, ["hire:decide", "exam:write"]);
    const why = again?.trim() ?? "";
    if (again !== null && why.length < MIN_REASON) throw new HireRefused("invalid", `Say why they have it again, in at least ${MIN_REASON} characters`, ["reason_needed"]);
    // As with the AI's reading of resumes: its cost is Parikshaa's to bear only for a company it knows.
    if ((await this.#o.identity.getOrganisation(actor.orgId))?.verified == null) throw new HireRefused("limit", "AI interviews start once Parikshaa verifies your company", ["unverified"]);
    const asked = HireInterviews.#ids(ids);
    const found = await this.#o.store.interviewees(actor.orgId, { jobId }, asked);
    const done: string[] = [];
    const refused: { id: string; reason: string }[] = [];
    for (const id of asked) {
      const a = found.get(id);
      const had = a?.result?.status;
      const reason =
        a === undefined
          ? "not_found"
          : a.status !== "active"
            ? "not_active"
            : a.round?.kind !== "ai_interview"
              ? "not_in_ai_round"
              : a.aiOptOut
                ? "ai_opt_out"
                : had === "invited"
                  ? "already_sent"
                  : had === "in_progress"
                    ? "in_progress"
                    : had !== undefined && had !== "pending" && had !== "expired" && again === null
                      ? "had_it"
                      : null;
      if (reason !== null) refused.push({ id, reason });
      else if (await this.#sendAi(actor, job, a!)) done.push(id);
      else refused.push({ id, reason: "stale" });
    }
    if (done.length > 0) await this.#o.recordAudit(actor, "hire.ai_interview_sent", jobId, { count: done.length, applications: done, ...(again === null ? {} : { again: why.slice(0, 500) }) });
    return { done, refused };
  }

  async #sendAi(actor: Actor, job: Job, a: Interviewee): Promise<boolean> {
    const round = a.round!;
    const now = this.#now();
    const questions = number(round.config["questions"], 4);
    const minutes = number(round.config["minutes"], 20);
    const closesAt = now + number(round.config["daysToComplete"], DEFAULT_DAYS) * DAY;
    const about = [
      job.title,
      ...(job.skillsMust.length === 0 ? [] : [`Must have: ${job.skillsMust.join(", ")}`]),
      ...(job.skillsNice.length === 0 ? [] : [`Good to have: ${job.skillsNice.join(", ")}`]),
      "",
      job.description,
    ].join("\n");
    const resume = redactResume(a.resumeText ?? "", { name: a.name, email: a.email });
    const interview = await this.#o.ai.create(actor, {
      title: `${job.title}: ${round.title}`.slice(0, 200),
      job: about.slice(0, MAX_JOB),
      seniority: seniorityOf(round.config, job.expMin),
      questions,
      minutes,
      candidateName: a.name,
      candidateRef: a.ref,
      // The address stays in the application; the resume goes without it, or their name, links and phone (F11, F13).
      candidateEmail: null,
      resume: resume.trim() === "" ? null : resume.slice(0, MAX_RESUME),
      hireApplication: a.id,
    });
    const stood = await this.#o.store.stand(
      actor.orgId,
      {
        applicationId: a.id,
        roundId: round.id,
        status: "invited",
        aiInterviewId: interview.id,
        detail: { closesAt: iso(closesAt), minutes, questions },
        event: "ai_interview_sent",
        by: actor.id,
        outbox: [draft(a.id, round.id, "mail_ai_interview", interview.id, now, { closesAt: iso(closesAt) }), ...closing(a.id, round.id, closesAt, now)],
      },
      new Date(now),
    );
    if (!stood) await this.#o.ai.callOff(actor.orgId, interview.id);
    return stood;
  }

  /** More days for those who have not begun theirs. */
  async extendAi(actor: Actor, jobId: string, ids: readonly string[], days: number): Promise<BulkOutcome> {
    await this.#job(actor, jobId, ["hire:decide"]);
    if (!Number.isInteger(days) || days < 1 || days > 14) throw new HireRefused("invalid", "Give between 1 and 14 days", ["days"]);
    const asked = HireInterviews.#ids(ids);
    const found = await this.#o.store.interviewees(actor.orgId, { jobId }, asked);
    const now = this.#now();
    const closesAt = now + days * DAY;
    const done: string[] = [];
    const ready = [...found.values()].filter((a) => a.status === "active" && a.round?.kind === "ai_interview");
    for (const roundId of new Set(ready.map((a) => a.round!.id))) {
      const here = ready.filter((a) => a.round!.id === roundId).map((a) => a.id);
      done.push(
        ...(await this.#o.store.extendAi(actor.orgId, roundId, here, new Date(closesAt), new Date(now), (id) => [
          draft(id, roundId, "mail_ai_interview_extended", String(closesAt), now, { closesAt: iso(closesAt) }),
          ...closing(id, roundId, closesAt, now),
        ])),
      );
    }
    if (done.length > 0) await this.#o.recordAudit(actor, "hire.ai_interview_extended", jobId, { count: done.length, days });
    return { done, refused: asked.filter((id) => !done.includes(id)).map((id) => ({ id, reason: found.has(id) ? "not_waiting" : "not_found" })) };
  }

  // --- interviews with people, for the company ------------------------------------------------

  /** The application, standing in a round held with people, and how the interview is to be held. */
  async #arranging(actor: Actor, jobId: string, applicationId: string, input: LiveInput) {
    const job = await this.#job(actor, jobId, ["hire:decide"]);
    if (!takesInterviewsOf(actor, job.managers)) throw new Forbidden("attempt:review");
    const a = (await this.#o.store.interviewees(actor.orgId, { jobId }, [applicationId])).get(applicationId);
    if (a === undefined) throw new HireRefused("not_found", "There is no such application");
    if (a.status !== "active") throw new HireRefused("conflict", "This application is not going any more", ["not_active"]);
    if (a.round === null || !LIVE_ROUNDS.includes(a.round.kind)) throw new HireRefused("conflict", "This application is not in an interview round", ["not_in_interview_round"]);
    if (a.result !== null && ["passed", "failed", "skipped"].includes(a.result.status)) throw new HireRefused("conflict", "This round has been decided", ["decided"]);
    if (a.result?.status === "done") throw new HireRefused("conflict", "This interview has been held: add a round for another", ["held_already"]);
    const config = a.round.config;
    const minutes = input.minutes ?? number(config["minutes"], a.round.kind === "final_check" ? 15 : 45);
    if (!Number.isInteger(minutes) || minutes < 10 || minutes > 240) throw new HireRefused("invalid", "An interview is between 10 and 240 minutes", ["minutes"]);
    const meetingUrl = input.meetingUrl?.trim() || null;
    if (meetingUrl !== null && !/^https:\/\/[^\s]+$/.test(meetingUrl)) throw new HireRefused("invalid", "The video call link must start with https://", ["meeting_url"]);
    const language = input.language ?? "python";
    if (!(LANGUAGES as readonly string[]).includes(language)) throw new HireRefused("invalid", "There is no such language", ["language"]);
    // Whom the round names, else whoever arranges it (F12). Each must be able to score, or it would never close.
    const named = input.panel ?? strings(config["panel"]);
    const panel = [...new Set(named.length === 0 ? [actor.id] : named)];
    const staff = new Map((await this.#o.identity.listUsers(actor.orgId)).map((u) => [u.id, u]));
    if (panel.length > 8) throw new HireRefused("invalid", "A panel has at most eight people", ["panel"]);
    for (const id of panel) {
      const user = staff.get(id);
      if (user === undefined || user.disabled) throw new HireRefused("invalid", "Someone on the panel is not on your staff", ["panel"]);
      if (!takesInterviewsOf({ kind: "user", id: user.id, name: user.name, orgId: actor.orgId, role: user.role } as Actor, job.managers)) {
        throw new HireRefused("invalid", user.role === "hiring_manager" ? `${user.name} takes interviews only for the jobs they manage: name them a manager of this one, or leave them off the panel` : `${user.name} cannot score interviews: give them a role that can, or leave them off the panel`, ["panel_cannot_score"]);
      }
    }
    const standing = a.result?.status === "invited" && a.result.interviewId !== null ? await this.#o.calendar.get(actor.orgId, a.result.interviewId) : null;
    return { job, a, round: a.round, minutes, meetingUrl, language, panel, problem: input.problem ?? "", standing: standing?.status === "scheduled" ? standing : null };
  }

  #time(value: string, ahead: number): string {
    const at = Date.parse(value);
    if (Number.isNaN(at)) throw new HireRefused("invalid", "Not a date and time", ["time"]);
    if (at < this.#now() + ahead) throw new HireRefused("invalid", "Choose a time that is still ahead", ["time_past"]);
    if (at > this.#now() + MAX_AHEAD) throw new HireRefused("invalid", "Choose a time within the next 90 days", ["time_far"]);
    return iso(at);
  }

  static #overlaps(at: string, minutes: number, busy: readonly { readonly at: string; readonly minutes: number }[]): boolean {
    const from = Date.parse(at);
    return busy.some((b) => Date.parse(b.at) < from + minutes * MINUTE && Date.parse(b.at) + b.minutes * MINUTE > from);
  }

  /** The interview's own refusals, in Hire's words. */
  static async #booking<T>(fn: () => Promise<T>): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (error instanceof AttemptError && error.message.startsWith("Someone on the panel has another")) throw new HireRefused("conflict", error.message, ["panel_busy"]);
      if (error instanceof AttemptError && error.code === "invalid_state") throw new HireRefused("conflict", error.message, ["not_scheduled"]);
      throw error;
    }
  }

  #request(job: Job, a: Interviewee, how: { readonly scheduledAt: string } & Pick<SlotOffer, "minutes" | "panel" | "meetingUrl" | "problem" | "language">, unlessBusy: boolean) {
    const round = a.round!;
    return {
      title: `${job.title}: ${round.title}`.slice(0, 200),
      candidateName: a.name,
      candidateRef: a.ref,
      // Hire writes the candidate's mails, from the application's address (F23).
      candidateEmail: null,
      scheduledAt: how.scheduledAt,
      minutes: how.minutes,
      meetingUrl: how.meetingUrl,
      problem: how.problem,
      language: how.language,
      driveId: null,
      panel: how.panel,
      includeScheduler: false,
      criteria: strings(round.config["criteria"]),
      checkPerson: round.kind === "final_check",
      hireApplication: a.id,
      unlessBusy,
    };
  }

  async #stand(orgId: OrgId, a: Interviewee, interview: Interview, by: string): Promise<void> {
    const now = this.#now();
    const stood = await this.#o.store.stand(
      orgId,
      {
        applicationId: a.id,
        roundId: a.round!.id,
        status: "invited",
        interviewId: interview.id,
        detail: { scheduledAt: interview.scheduledAt, minutes: interview.minutes },
        event: "interview_scheduled",
        by,
        outbox: booked(a.id, a.round!.id, "mail_interview_scheduled", interview, now),
      },
      new Date(now),
    );
    if (stood) return;
    await this.#o.live.callOff(orgId, interview.id);
    throw new HireRefused("conflict", "The application has moved on since", ["stale"]);
  }

  /** Book an interview, or move the one booked. `evenIfBusy`: someone on the panel has another then, and it is meant. */
  async schedule(actor: Actor, jobId: string, applicationId: string, input: LiveInput & { readonly scheduledAt: string; readonly evenIfBusy?: boolean | undefined }): Promise<Interview> {
    const to = await this.#arranging(actor, jobId, applicationId, input);
    const scheduledAt = this.#time(input.scheduledAt, 0);
    const unlessBusy = input.evenIfBusy !== true;
    if (to.standing !== null) {
      // The round hears of the new time from the interview itself, and tells the candidate.
      await HireInterviews.#booking(() => this.#o.live.reschedule(actor, to.standing!.id, { scheduledAt, minutes: input.minutes, unlessBusy }));
      return (await this.#o.calendar.get(actor.orgId, to.standing.id))!;
    }
    const by = { id: actor.kind === "user" ? actor.id : null, name: actor.name };
    const interview = await HireInterviews.#booking(() => this.#o.live.arrange(actor.orgId, by, this.#request(to.job, to.a, { ...to, scheduledAt }, unlessBusy)));
    await this.#stand(actor.orgId, to.a, interview, actor.id);
    await this.#o.recordAudit(actor, "hire.interview_scheduled", applicationId, { interviewId: interview.id, at: scheduledAt, panel: to.panel.length });
    return interview;
  }

  /** Offer two to five times, of which the candidate takes one (P10). A booked interview stays as it is until they do. */
  async offer(actor: Actor, jobId: string, applicationId: string, input: LiveInput & { readonly slots: readonly string[] }): Promise<void> {
    const to = await this.#arranging(actor, jobId, applicationId, input);
    const now = this.#now();
    const slots = [...new Set(input.slots.map((s) => this.#time(s, OFFER_AHEAD)))].sort();
    if (slots.length < 2 || slots.length > 5) throw new HireRefused("invalid", "Offer between two and five times", ["slots"]);
    const panel = to.standing?.panel ?? to.panel;
    const minutes = input.minutes ?? to.standing?.minutes ?? to.minutes;
    const busy = await this.#o.calendar.busy(actor.orgId, panel, new Date(now), to.standing?.id ?? null);
    if (slots.some((s) => HireInterviews.#overlaps(s, minutes, busy))) throw new HireRefused("conflict", "Someone on the panel has another interview at one of these times", ["panel_busy"]);
    const offer: SlotOffer = { slots, minutes, panel, meetingUrl: to.meetingUrl, problem: to.problem, language: to.language, by: { id: actor.id, name: actor.name }, at: iso(now) };
    const detail: LiveDetail = { offer, ...(to.standing === null ? {} : { scheduledAt: to.standing.scheduledAt, minutes: to.standing.minutes }) };
    const subject = { offeredAt: offer.at };
    const stood = await this.#o.store.stand(
      actor.orgId,
      {
        applicationId,
        roundId: to.round.id,
        status: "invited",
        interviewId: to.standing?.id ?? null,
        detail: { ...detail },
        event: "interview_slots",
        by: actor.id,
        outbox: [
          draft(applicationId, to.round.id, "mail_interview_slots", String(now), now, subject),
          draft(applicationId, to.round.id, "mail_interview_slots_reminder", String(now), now + OFFER_REMINDER, subject),
        ],
      },
      new Date(now),
    );
    if (!stood) throw new HireRefused("conflict", "The application has moved on since", ["stale"]);
    await this.#o.recordAudit(actor, "hire.interview_offered", applicationId, { times: slots.length });
  }

  /** The candidate did not come (P10). The round is over for them unless it is booked again. */
  async noShow(actor: Actor, jobId: string, applicationId: string): Promise<void> {
    const { standing } = await this.#arranging(actor, jobId, applicationId, {});
    if (standing === null) throw new HireRefused("conflict", "There is no interview booked", ["not_scheduled"]);
    await HireInterviews.#booking(() => this.#o.live.noShow(actor, standing.id));
  }

  /** Someone on the panel cannot hold it after all: it goes on with the others. */
  async takeOffPanel(actor: Actor, jobId: string, applicationId: string, userId: string): Promise<void> {
    const { standing } = await this.#arranging(actor, jobId, applicationId, {});
    if (standing === null) throw new HireRefused("conflict", "There is no interview booked", ["not_scheduled"]);
    const said: Readonly<Record<string, string>> = { [NOT_ON_PANEL]: "not_on_panel", [LAST_ON_PANEL]: "last_on_panel", [HAS_SCORED]: "scored" };
    try {
      await this.#o.live.takeOffPanel(actor, standing.id, userId);
    } catch (error) {
      if (error instanceof AttemptError && error.code === "invalid_state") throw new HireRefused("conflict", error.message, [said[error.message] ?? "not_scheduled"]);
      throw error;
    }
  }

  /** Call off the interview booked, or take back the times offered. */
  async cancel(actor: Actor, jobId: string, applicationId: string): Promise<void> {
    const { standing, a, round } = await this.#arranging(actor, jobId, applicationId, {});
    if (standing !== null) {
      await HireInterviews.#booking(() => this.#o.live.edit(actor, standing.id, { cancel: true }));
      return;
    }
    if (a.result?.status !== "invited") throw new HireRefused("conflict", "There is no interview booked", ["not_scheduled"]);
    await this.#o.store.stand(actor.orgId, { applicationId, roundId: round.id, status: "pending", detail: {}, event: "interview_cancelled", by: actor.id, outbox: [] }, new Date(this.#now()));
    await this.#o.recordAudit(actor, "hire.interview_offer_withdrawn", applicationId, {});
  }

  // --- the applicant (B25) ------------------------------------------------------------------------

  async #mine(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<Interviewee> {
    const org = await this.#o.identity.getOrganisation(orgId);
    if (org === null || org.suspended !== null) throw new HireRefused("conflict", "This company's account is paused: your interview waits", ["paused"]);
    const a = (await this.#o.store.interviewees(orgId, { candidateId: account.id }, [applicationId])).get(applicationId);
    if (a === undefined) throw new HireRefused("not_found", "There is no such application");
    return a;
  }

  /** The code of the AI interview that is theirs now. `reading`: one that has ended may still be read. */
  async #aiCode(account: CandidateAccount, orgId: OrgId, applicationId: string, reading: boolean): Promise<string> {
    const a = await this.#mine(account, orgId, applicationId);
    const r = a.result;
    if (a.status !== "active" || a.round?.kind !== "ai_interview" || r?.aiInterviewId == null || !(r.status === "invited" || r.status === "in_progress" || (reading && r.status === "done"))) {
      throw new HireRefused("conflict", "There is no AI interview waiting for you here", ["no_interview"]);
    }
    if (r.status === "invited" && Date.parse(String(r.detail["closesAt"])) <= this.#now()) throw new HireRefused("conflict", "The time to begin this interview is over: ask the company for more", ["closed"]);
    return this.#o.ai.hireCode(orgId, r.aiInterviewId);
  }

  async aiRoom(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<AiRoomView> {
    return this.#o.ai.room(await this.#aiCode(account, orgId, applicationId, true), { viaHire: true });
  }

  async startAi(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<AiRoomView> {
    return this.#o.ai.start(await this.#aiCode(account, orgId, applicationId, false), { viaHire: true });
  }

  async answerAi(account: CandidateAccount, orgId: OrgId, applicationId: string, reply: Parameters<AiInterviewService["answer"]>[1]): Promise<AiRoomView> {
    return this.#o.ai.answer(await this.#aiCode(account, orgId, applicationId, false), reply, { viaHire: true });
  }

  /** They end it before its time. Asked again, or late, it answers with the interview as it ended. */
  async finishAi(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<AiRoomView> {
    return this.#o.ai.finish(await this.#aiCode(account, orgId, applicationId, true), { viaHire: true });
  }

  /** Their round with people, still to be held, and the interview booked for it. */
  async #myLive(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<{ readonly a: Interviewee; readonly detail: LiveDetail; readonly interview: Interview | null }> {
    const a = await this.#mine(account, orgId, applicationId);
    if (a.status !== "active" || a.round === null || !LIVE_ROUNDS.includes(a.round.kind) || a.result?.status !== "invited") throw new HireRefused("conflict", "There is no interview waiting for you here", ["no_interview"]);
    const interview = a.result.interviewId === null ? null : await this.#o.calendar.get(orgId, a.result.interviewId);
    return { a, detail: a.result.detail as LiveDetail, interview: interview?.status === "scheduled" ? interview : null };
  }

  async mine(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<MyInterview> {
    const { detail, interview } = await this.#myLive(account, orgId, applicationId);
    const { offer } = detail;
    const now = this.#now();
    const busy = offer === undefined ? [] : await this.#o.calendar.busy(orgId, offer.panel, new Date(now), interview?.id ?? null);
    return {
      state: detail.askedAt !== undefined ? "asked" : offer !== undefined ? "choose" : "scheduled",
      slots: offer === undefined ? [] : offer.slots.filter((s) => Date.parse(s) >= now + TAKE_AHEAD && !HireInterviews.#overlaps(s, offer.minutes, busy)),
      scheduledAt: interview?.scheduledAt ?? null,
      minutes: offer?.minutes ?? interview?.minutes ?? 45,
      interviewer: interview?.interviewer ?? offer?.by.name ?? null,
      meetingUrl: interview?.meetingUrl ?? null,
    };
  }

  /** Take one of the times offered: it is booked, or if someone took it a moment before, the rest stand. */
  async choose(account: CandidateAccount, orgId: OrgId, applicationId: string, slot: string): Promise<MyInterview> {
    const { a, interview } = await this.#myLive(account, orgId, applicationId);
    const at = Date.parse(slot);
    if (Number.isNaN(at) || at < this.#now() + TAKE_AHEAD) throw new HireRefused("conflict", "That time has passed: choose another", ["slot_gone"]);
    const taken = await this.#o.store.takeOffer(orgId, account.id, applicationId, iso(at));
    if (taken === null) throw new HireRefused("conflict", "That time is not open any more: choose another", ["slot_gone"]);
    const { offer } = taken;
    try {
      if (interview !== null) {
        await this.#o.live.move(orgId, interview.id, { scheduledAt: iso(at), minutes: offer.minutes, unlessBusy: true }, "candidate");
      } else {
        const job = (await this.#o.jobs.job(orgId, a.jobId))!;
        await this.#stand(orgId, a, await this.#o.live.arrange(orgId, offer.by, this.#request(job, a, { ...offer, scheduledAt: iso(at) }, true)), "candidate");
      }
    } catch (error) {
      await this.#o.store.returnOffer(orgId, applicationId, taken.roundId, offer);
      if (error instanceof AttemptError && error.code === "invalid_state") throw new HireRefused("conflict", "That time is not open any more: choose another", ["slot_gone"]);
      throw error;
    }
    return this.mine(account, orgId, applicationId);
  }

  /** None of the times suits them, or the one booked no longer does. The company sees it, with what they wrote. */
  async askAnotherTime(account: CandidateAccount, orgId: OrgId, applicationId: string, note: string): Promise<MyInterview> {
    await this.#myLive(account, orgId, applicationId);
    const text = note.trim();
    if (text.length > MAX_ASK) throw new HireRefused("invalid", `Keep it under ${MAX_ASK} characters`, ["too_long"]);
    if ((await this.#o.store.ask(orgId, account.id, applicationId, text, new Date(this.#now()))) === "already_asked") throw new HireRefused("conflict", "You have asked already: the company will answer", ["already_asked"]);
    return this.mine(account, orgId, applicationId);
  }

  /** The interview booked for them and still to be held: for its call in our own room (live-video.ts), too. */
  async booked(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<Interview> {
    const { interview } = await this.#myLive(account, orgId, applicationId);
    if (interview === null) throw new HireRefused("conflict", "Your interview has no time yet", ["not_scheduled"]);
    return interview;
  }

  async #liveCode(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<string> {
    return this.#o.live.hireCode(orgId, (await this.booked(account, orgId, applicationId)).id);
  }

  /** The interview's room. Its question is held back until the room opens. */
  async room(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<RoomView> {
    const room = await this.#o.live.room(await this.#liveCode(account, orgId, applicationId), { viaHire: true });
    const early = room.status === "scheduled" && Date.parse(room.scheduledAt) - this.#now() > ROOM_OPENS_MS;
    return early ? { ...room, problem: "" } : room;
  }

  async writeCode(account: CandidateAccount, orgId: OrgId, applicationId: string, source: string, language: string): Promise<{ readonly savedAt: string }> {
    return this.#o.live.writeCode(await this.#liveCode(account, orgId, applicationId), source, language, { viaHire: true });
  }

  // --- what came of it (P15) ------------------------------------------------------------------------

  /** Told of every AI interview; reads it as it stands, so being told twice or late does no harm. Only a person's scorecard counts. */
  readonly onAi: AiInterviewListener = async (orgId, id, by) => {
    const found = await this.#o.ai.outcome(orgId, id);
    if (found === null || found.interview.hireApplication === null) return;
    const { interview: i, answers, answered } = found;
    const now = new Date(this.#now());
    if (i.status === "invited") return;
    if (i.status === "in_progress") {
      await this.#o.store.settle(orgId, { aiInterviewId: id }, { status: "in_progress", score: null, detail: { startedAt: i.startedAt }, event: null, by }, now);
      return;
    }
    if (i.status === "cancelled") {
      const outbox = by === "system" ? undefined : (a: string, r: string) => [draft(a, r, "mail_ai_interview_cancelled", id, now.getTime())];
      await this.#o.store.settle(orgId, { aiInterviewId: id }, { status: "pending", score: null, detail: {}, event: "interview_cancelled", by, outbox }, now);
      return;
    }
    const card = i.scorecard ?? i.assessment;
    // 0 is a criterion the interview gave no evidence on.
    const rating = card === null || card === undefined ? null : mean(card.criteria.map((c) => c.score).filter((s) => s > 0));
    const application = await this.#o.store.settle(
      orgId,
      { aiInterviewId: id },
      {
        status: answers === 0 ? "abandoned" : "done",
        // The AI's marks are shown as its own; they count once a person agrees or gives theirs (B49).
        score: i.scorecard === null || rating === null || answers === 0 ? null : round2(rating * 20),
        detail: { rating: rating === null ? null : round2(rating), ratedBy: i.scorecard !== null ? "person" : i.assessment !== null ? "ai" : null, recommendation: i.scorecard?.recommendation ?? null, endedAt: i.endedAt, endedBy: i.endedBy, answered, questions: i.questions },
        event: "ai_interview_done",
        by: "candidate",
      },
      now,
    );
    if (application !== null) await this.#o.settled?.(orgId, application);
  };

  /** Told of every interview with people. */
  readonly onLive: InterviewListener = async (orgId, id, by) => {
    const i = await this.#o.calendar.get(orgId, id);
    if (i === null || i.hireApplication === null) return;
    const now = new Date(this.#now());
    const on = { interviewId: id };
    if (i.status === "scheduled") {
      await this.#o.store.moved(orgId, id, { scheduledAt: i.scheduledAt, minutes: i.minutes }, by, (a, r) => booked(a, r, "mail_interview_moved", i, now.getTime()), now);
    } else if (i.status === "cancelled") {
      await this.#o.store.settle(
        orgId,
        on,
        { status: "pending", score: null, detail: {}, event: "interview_cancelled", by, outbox: (a, r) => [draft(a, r, "mail_interview_cancelled", id, now.getTime(), { interviewId: id })] },
        now,
      );
    } else if (i.status === "no_show") {
      await this.#o.store.settle(orgId, on, { status: "abandoned", score: null, detail: { noShow: true }, event: "interview_no_show", by }, now);
    } else {
      const rating = mean(i.scorecard?.criteria.map((c) => c.score) ?? []);
      const samePerson = i.scorecard?.samePerson ?? null;
      const application = await this.#o.store.settle(
        orgId,
        on,
        {
          status: "done",
          score: rating === null ? null : round2(rating * 20),
          detail: { rating: rating === null ? null : round2(rating), ratedBy: "person", recommendation: i.scorecard?.recommendation ?? null, ...(samePerson === null ? {} : { samePerson }) },
          event: "interview_done",
          by,
          notSamePerson: samePerson === "no",
        },
        now,
      );
      if (application !== null) await this.#o.settled?.(orgId, application);
    }
  };

  /**
   * Every few minutes: end AI interviews nobody began or came back to, call
   * off interviews whose application no longer waits for them, and tell the
   * rounds that did not hear.
   */
  async tick(): Promise<void> {
    let failed: unknown;
    for (const id of await this.#o.identity.organisationIds()) {
      // One organisation's trouble is not the others'; it is still told, once they are done.
      await this.#tick(toOrgId(id)).catch((error: unknown) => (failed ??= error));
    }
    if (failed !== undefined) throw failed;
  }

  async #tick(orgId: OrgId): Promise<void> {
    const now = new Date(this.#now());
    for (const interview of await this.#o.store.expireAi(orgId, now)) await this.#o.ai.callOff(orgId, interview);
    await this.#o.ai.closeLate(orgId);
    const stray = await this.#o.store.stray(orgId, now, REJECTION_MAIL_DELAY_MS);
    for (const interview of stray.ai) await this.#o.ai.callOff(orgId, interview);
    for (const interview of stray.live) await this.#o.live.callOff(orgId, interview);
    const unheard = await this.#o.store.unheard(orgId);
    for (const interview of unheard.ai) await this.onAi(orgId, interview, "system");
    for (const interview of unheard.live) await this.onLive(orgId, interview, "system");
  }

  /** The interviews of applications erased since, with their transcripts, code, notes and scorecards (S3). */
  async eraseLeft(orgId: OrgId): Promise<void> {
    await this.#o.ai.eraseHire(orgId);
    await this.#o.live.eraseHire(orgId);
  }
}
