import { aiRuleNamed, orgId as toOrgId, type AttemptId, type Exam, type OrgId } from "@parikshaa/core";
import {
  staffScope,
  type BillingStore,
  type CandidateAccount,
  type HireStore,
  type HireTestStore,
  type IdentityStore,
  type Invitation,
  type InvitationStore,
  type Job,
  type OpenTest,
  type OutboxDraft,
  type PrivacySettings,
  type Round,
  type TestCandidate,
  type TestSent,
  type MarkingStore,
} from "@parikshaa/store";
import { OutOfCredits } from "./billing.js";
import { ContestError } from "./contest-errors.js";
import type { SessionLock } from "./contest-lock.js";
import { aiRuleOf, HireRefused, levelOf } from "./hire.js";
import { NOTICES_WITH_PHOTOS } from "./hire-apply.js";
import { inSafeBrowser, levelPolicy, NOT_WITH_SAFE_BROWSER, testNoticeOf } from "./hire-proctoring.js";
import { MAX_BULK, MIN_REASON, type BulkOutcome } from "./hire-pipeline.js";
import type { Briefing, InvitationService, RedeemOptions, RoundAsks } from "./invitation-service.js";
import type { ResultsService } from "./results.js";
import { AttemptError, Forbidden, type ExamService } from "./service.js";
import { can, type Actor } from "./staff-auth.js";
import type { EventListener } from "./webhooks.js";

/**
 * A job's online test (docs/HIRE-V2.md §5, §10 P4–P6, P15, F9, F21, B23, B24;
 * H4a): sending it to applicants in a test round, opening it, and bringing
 * what came of it back to the round.
 *
 * The test has no link (B23). The candidate is told by mail that it is
 * ready, signs in with the address they applied with, and opens it from their
 * application: a mail forwarded to a friend opens nothing. Results come back
 * by the same events the webhooks use, so a page of applicants is a plain
 * read.
 */

const DAY = 86_400_000;
const HOUR = 3_600_000;
const DEFAULT_DAYS = 3;
/** A test handed in is marked by itself after this long: until then it can be given back, if it was handed in by mistake. */
const MARK_AFTER = 15 * 60_000;
/** Marked in one round for one company; the rest in the next. */
const MARK_AT_ONCE = 50;
/** How long before the test closes its applicant hears of it again, if they have not begun (P6). */
const CLOSING = [24 * HOUR, 3 * HOUR] as const;

export interface HireTestsOptions {
  readonly store: HireTestStore;
  readonly jobs: HireStore;
  readonly invitations: InvitationService;
  readonly invitationStore: InvitationStore;
  readonly results: ResultsService;
  readonly billing: Pick<BillingStore, "account">;
  readonly identity: IdentityStore;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  /** For the applicant's attempt once their application is erased (S3). */
  readonly eraseAttempt: (orgId: OrgId, attemptId: AttemptId) => Promise<"erased" | "open">;
  /** What a watched test's notice is written from (hire-proctoring.ts testPrivacy); null: there is nothing to write one from. */
  readonly noticeFrom: (orgId: OrgId) => Promise<PrivacySettings | null>;
  /** One device at a time for a stricter test: the contest's lock, once it is built. */
  readonly lock: () => Pick<SessionLock, "claim"> | null;
  /** Whether an exam opens only in Safe Exam Browser (safe-browser.ts). */
  readonly safeBrowser: (orgId: OrgId, examId: string) => Promise<boolean>;
  /** Marks a test whose answers need no reader (ExamService.gradeByKey). */
  readonly gradeByKey: (orgId: OrgId, attemptId: AttemptId) => Promise<"graded" | "needs_person">;
  /** For someone who asked for people instead of AI: how many answers no person has read yet ({@link unread}). Null: everyone else. */
  readonly toMark?: (orgId: OrgId, attemptId: AttemptId) => Promise<number | null>;
  /** Told of each application whose test is over, or marked: its integrity is read again (H5a). */
  readonly settled?: (orgId: OrgId, applicationId: string) => Promise<void>;
  readonly now?: () => number;
}

/** How many answers of someone who asked for people instead of AI nobody has read yet. */
export const unread =
  (exams: Pick<ExamService, "forPeople">, marking: Pick<MarkingStore, "reviewed">) =>
  async (orgId: OrgId, attemptId: AttemptId): Promise<number | null> => {
    const theirs = await exams.forPeople(orgId, attemptId);
    if (theirs === null) return null;
    const read = await marking.reviewed(orgId, theirs.examId);
    return theirs.questionIds.filter((q) => !read.has(`${attemptId}:${q}`)).length;
  };

/** A test an applicant had before, which one application may take as its own (P5). */
export interface TestBefore {
  readonly id: string;
  readonly reason: "has_this_test" | "took_this_test";
  /** The job it was sent for; null when it was not Hire's. */
  readonly jobTitle: string | null;
}

export interface SendOutcome extends BulkOutcome {
  /** Among those refused: who has this very test already, from another job. Take its result, or have them sit it again. */
  readonly before: readonly TestBefore[];
}

/** The messages about a test, from now until it closes. `round`: the ids are one a round and a closing time, so an extension's are new. */
function messages(applicationId: string, roundId: string, first: string, closesAt: number, now: number): OutboxDraft[] {
  const subject = { applicationId, roundId };
  const at = (purpose: string, when: number): OutboxDraft => ({ kind: "hire", purpose, subject: { ...subject, closesAt: new Date(closesAt).toISOString() }, id: `hire:${applicationId}:${roundId}:${purpose}:${closesAt}:${when}`, sendAfter: new Date(when) });
  return [at(first, now), ...CLOSING.map((before) => closesAt - before).filter((when) => when > now + HOUR).map((when) => at("mail_test_closing", when))];
}

export class HireTests {
  readonly #o: HireTestsOptions;
  readonly #now: () => number;
  #ticking: Promise<{ readonly expired: number; readonly marked: number }> | null = null;

  constructor(o: HireTestsOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  async #job(actor: Actor, jobId: string): Promise<Job> {
    // Sending a test spends the company's credits: both rights are needed (P3).
    for (const permission of ["hire:decide", "attempt:start"] as const) if (!can(actor, permission)) throw new Forbidden(permission);
    const job = await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such job");
    return job;
  }

  static #ids(ids: readonly string[]): string[] {
    const unique = [...new Set(ids)];
    if (unique.length === 0 || unique.length > MAX_BULK) throw new HireRefused("invalid", `Choose between 1 and ${MAX_BULK} applications`, ["applications"]);
    return unique;
  }

  /** The applications of the job that stand in a test round, and why each other one does not. */
  async #inTestRound(orgId: OrgId, jobId: string, ids: readonly string[]): Promise<{ readonly ready: readonly TestCandidate[]; readonly refused: { id: string; reason: string }[] }> {
    const found = await this.#o.store.candidates(orgId, jobId, ids);
    const refused: { id: string; reason: string }[] = [];
    const ready: TestCandidate[] = [];
    for (const id of ids) {
      const c = found.get(id);
      const reason = c === undefined ? "not_found" : c.status !== "active" ? "not_active" : c.round?.kind !== "assessment" ? "not_in_test_round" : null;
      if (reason === null) ready.push(c!);
      else refused.push({ id, reason });
    }
    return { ready, refused };
  }

  #round(job: Job, id: string): Round {
    return job.rounds.find((r) => r.id === id)!;
  }

  static #exam(round: Round): string {
    const id = round.config["examId"];
    if (typeof id !== "string" || id === "") throw new HireRefused("invalid", `Choose the test for "${round.title}" first`, ["no_test"]);
    return id;
  }

  /** Credits enough for these, beside the tests already out and not yet opened (P4). */
  async #credits(orgId: OrgId, wanted: number): Promise<void> {
    const account = await this.#o.billing.account(staffScope(orgId));
    if (account === null || account.mode === "invoiced") return;
    const out = await this.#o.store.unopened(orgId, new Date(this.#now()));
    const left = Math.max(account.credits - out, 0);
    if (wanted > left) {
      throw new HireRefused("limit", `This needs ${wanted} tests, and you have ${left}: ${account.credits} bought, ${out} sent and not opened yet`, ["out_of_credits"]);
    }
  }

  // --- sending ---------------------------------------------------------------------------------

  /** Send the round's test to applicants standing in it. Anyone who has it already is left as they are. */
  async send(actor: Actor, jobId: string, ids: readonly string[]): Promise<SendOutcome> {
    const job = await this.#job(actor, jobId);
    if (job.status === "held") throw new HireRefused("conflict", "This job is waiting for Parikshaa to read it");
    const { ready, refused } = await this.#inTestRound(actor.orgId, jobId, HireTests.#ids(ids));
    const waiting = ready.filter((c) => {
      const has = c.result !== null && c.result.invitationId !== null && c.result.status !== "pending";
      if (has) refused.push({ id: c.id, reason: "already_sent" });
      return !has;
    });
    const before: TestBefore[] = [];
    const done: string[] = [];
    if (waiting.length > 0) await this.#credits(actor.orgId, waiting.length);
    for (const roundId of new Set(waiting.map((c) => c.round!.id))) {
      const round = this.#round(job, roundId);
      const people = waiting.filter((c) => c.round!.id === roundId);
      const window = this.#window(round);
      const asks = await this.#asks(actor.orgId, round);
      const out = await this.#o.invitations.inviteApplicants(
        actor,
        HireTests.#exam(round),
        people.map((c) => ({ applicationId: c.id, ref: c.ref, name: c.name, email: c.email, phone: c.phone })),
        window,
        asks,
      );
      const tests: TestSent[] = [];
      for (const c of people) {
        // Made for this application a moment ago, by a send that stopped before it was written down: it is this one's.
        const earlier = out.before.get(c.ref);
        const own = out.invited.get(c.ref) ?? (earlier !== undefined && earlier.source?.["hire"] === c.id && earlier.attemptId === null && !earlier.revoked ? earlier : undefined);
        if (own !== undefined) tests.push(this.#sent(c.id, round, out.exam, own, "test_sent"));
        else {
          const reason = earlier === undefined || earlier.attemptId === null ? "has_this_test" : "took_this_test";
          refused.push({ id: c.id, reason });
          before.push({ id: c.id, reason, jobTitle: earlier === undefined ? null : ((await this.#o.store.heldBy(actor.orgId, earlier.id))?.jobTitle ?? null) });
        }
      }
      done.push(...(await this.#o.store.sent(actor.orgId, tests, actor.id, new Date(this.#now()))));
    }
    if (done.length > 0) await this.#o.recordAudit(actor, "hire.test_sent", jobId, { count: done.length, applications: done });
    return { done, refused, before };
  }

  #window(round: Round): { readonly opensAt: string; readonly closesAt: string } {
    const days = typeof round.config["daysToComplete"] === "number" ? round.config["daysToComplete"] : DEFAULT_DAYS;
    return { opensAt: new Date(this.#now()).toISOString(), closesAt: new Date(this.#now() + days * DAY).toISOString() };
  }

  /** What the round asks of its test, as it is sent. A watched one needs a notice to be written from, or nobody could begin it. */
  async #asks(orgId: OrgId, round: Round): Promise<RoundAsks> {
    const level = levelOf(round);
    if (level !== null && (await this.#o.noticeFrom(orgId)) === null) throw new HireRefused("unavailable", "Set your privacy notice first: a watched test tells each candidate who answers for their photos", ["privacy_notice_missing"]);
    const asked = levelPolicy(level);
    if (asked !== null && inSafeBrowser(asked) === null && (await this.#o.safeBrowser(orgId, HireTests.#exam(round)))) {
      throw new HireRefused("conflict", `"${round.title}" cannot be sent as it is. ${NOT_WITH_SAFE_BROWSER}. Set how the round is watched to Secure, or let the test open in any browser.`, ["level_and_safe_browser"]);
    }
    return { level, aiRule: aiRuleOf(round.config) };
  }

  #sent(applicationId: string, round: Round, exam: Exam, invitation: Invitation, event: TestSent["event"]): TestSent {
    return {
      applicationId,
      roundId: round.id,
      examId: exam.id,
      invitationId: invitation.id,
      attemptId: event === "test_done" ? invitation.attemptId : null,
      opensAt: invitation.opensAt,
      closesAt: invitation.closesAt,
      minutes: Math.round(exam.policy.durationMs / 60_000),
      level: typeof invitation.source?.["level"] === "string" ? invitation.source["level"] : null,
      event,
      outbox: event === "test_done" ? [] : messages(applicationId, round.id, "mail_test", Date.parse(invitation.closesAt), this.#now()),
    };
  }

  /**
   * Someone who has this test already (P5): `reuse` takes the result they
   * have; `retake` has them sit it again, for a reason the audit keeps.
   */
  async again(actor: Actor, jobId: string, applicationId: string, how: "reuse" | "retake", reason: string | null): Promise<void> {
    const job = await this.#job(actor, jobId);
    const { ready, refused } = await this.#inTestRound(actor.orgId, jobId, [applicationId]);
    const c = ready[0];
    if (c === undefined) {
      if (refused[0]!.reason === "not_found") throw new HireRefused("not_found", "There is no such application");
      throw new HireRefused("conflict", "This application is not in a test round", [refused[0]!.reason]);
    }
    const why = reason?.trim() ?? "";
    if (how === "retake" && why.length < MIN_REASON) throw new HireRefused("invalid", `Say why they sit it again, in at least ${MIN_REASON} characters`, ["reason_needed"]);
    const round = this.#round(job, c.round!.id);
    const examId = HireTests.#exam(round);
    const scope = staffScope(actor.orgId);
    const now = new Date(this.#now());

    if (how === "reuse") {
      const [had] = await this.#o.invitationStore.byRefs(scope, examId, [c.ref]);
      if (had === undefined || had.revoked) throw new HireRefused("conflict", "They have not had this test before", ["not_taken"]);
      if (c.result?.invitationId === had.id) throw new HireRefused("conflict", "This is the test they have now", ["already_sent"]);
      const result = had.attemptId === null ? null : await this.#o.results.attemptResult(actor.orgId, had.attemptId as AttemptId);
      if (result === null || result.state === "in_progress" || result.state === "void") throw new HireRefused("conflict", "They have not finished this test yet", ["not_taken"]);
      const { exam } = await this.#o.invitations.inviteApplicants(actor, examId, [], this.#window(round));
      await this.#o.store.sent(actor.orgId, [this.#sent(c.id, round, exam, had, "test_done")], actor.id, now);
      await this.#settle(actor.orgId, had, had.attemptId as AttemptId);
      await this.#o.recordAudit(actor, "hire.test_reused", applicationId, { attemptId: had.attemptId });
      return;
    }

    if (c.result?.status === "invited") throw new HireRefused("conflict", "They have not opened the test they have", ["already_sent"]);
    if (c.result?.status === "in_progress") throw new HireRefused("conflict", "They are taking the test now", ["in_progress"]);
    await this.#credits(actor.orgId, 1);
    const asks = await this.#asks(actor.orgId, round);
    // One invitation a person a test: another sitting is the same person under a marked reference.
    for (let n = 2; n <= 20; n++) {
      const ref = `${c.ref}~${n}`;
      const out = await this.#o.invitations.inviteApplicants(actor, examId, [{ applicationId: c.id, ref, name: c.name, email: c.email, phone: c.phone }], this.#window(round), asks);
      const made = out.invited.get(ref);
      if (made === undefined) continue;
      await this.#o.store.sent(actor.orgId, [this.#sent(c.id, round, out.exam, made, "test_sent")], actor.id, now);
      await this.#o.recordAudit(actor, "hire.retake", applicationId, { reason: why.slice(0, 500), sitting: n });
      return;
    }
    throw new HireRefused("limit", "They have sat this test too many times", ["too_many"]);
  }

  /** More days for those who have not opened theirs, and for those whose time ran out (P6). */
  async extend(actor: Actor, jobId: string, ids: readonly string[], days: number): Promise<BulkOutcome> {
    await this.#job(actor, jobId);
    if (!Number.isInteger(days) || days < 1 || days > 14) throw new HireRefused("invalid", "Give between 1 and 14 days", ["days"]);
    const { ready, refused } = await this.#inTestRound(actor.orgId, jobId, HireTests.#ids(ids));
    const closesAt = new Date(this.#now() + days * DAY);
    const done: string[] = [];
    for (const roundId of new Set(ready.map((c) => c.round!.id))) {
      const here = ready.filter((c) => c.round!.id === roundId).map((c) => c.id);
      done.push(...(await this.#o.store.extend(actor.orgId, roundId, here, closesAt, (id) => messages(id, roundId, "mail_test_extended", closesAt.getTime(), this.#now()))));
    }
    if (done.length > 0) await this.#o.recordAudit(actor, "hire.test_extended", jobId, { count: done.length, days });
    return { done, refused: [...refused, ...ready.filter((c) => !done.includes(c.id)).map((c) => ({ id: c.id, reason: "not_waiting" }))] };
  }

  /** Remind those who have not opened theirs, at most once an hour each. */
  async nudge(actor: Actor, jobId: string, ids: readonly string[]): Promise<BulkOutcome> {
    await this.#job(actor, jobId);
    const { ready, refused } = await this.#inTestRound(actor.orgId, jobId, HireTests.#ids(ids));
    const now = new Date(this.#now());
    const done: string[] = [];
    for (const roundId of new Set(ready.map((c) => c.round!.id))) {
      const here = ready.filter((c) => c.round!.id === roundId).map((c) => c.id);
      const hour = Math.floor(now.getTime() / HOUR);
      done.push(
        ...(await this.#o.store.nudge(actor.orgId, roundId, here, now, (id) => ({ kind: "hire", purpose: "mail_test_nudge", subject: { applicationId: id, roundId }, id: `hire:${id}:${roundId}:nudge:${hour}`, sendAfter: now }))),
      );
    }
    if (done.length > 0) await this.#o.recordAudit(actor, "hire.test_nudged", jobId, { count: done.length });
    return { done, refused: [...refused, ...ready.filter((c) => !done.includes(c.id)).map((c) => ({ id: c.id, reason: "not_waiting" }))] };
  }

  // --- the applicant (B23) ----------------------------------------------------------------------

  async #open(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<OpenTest> {
    const org = await this.#o.identity.getOrganisation(orgId);
    if (org === null || org.suspended !== null) throw new HireRefused("conflict", "This company's account is paused: your test waits", ["paused"]);
    const test = await this.#o.store.open(orgId, account.id, applicationId);
    if (test === null) throw new HireRefused("conflict", "There is no test waiting for you here", ["no_test"]);
    return test;
  }

  /**
   * What the round asks of this test, and the notice that says all of it (L5 D3). Photos may go to an AI only where the
   * notice they applied under said so and they did not ask for people instead (B37); this notice then says it again.
   */
  async #terms(orgId: OrgId, test: OpenTest): Promise<Pick<RedeemOptions, "rules" | "notice">> {
    let asked = levelPolicy(test.level);
    const aiRule = aiRuleNamed(test.aiRule);
    if (asked === null) return aiRule === null ? {} : { rules: { level: null, aiRule, aiPhotos: false } };
    // Neither is sent, nor turned on, beside the other: this is for the two at the same moment.
    if (await this.#o.safeBrowser(orgId, await this.#o.invitations.examOf(orgId, test.invitationId))) asked = inSafeBrowser(asked);
    if (asked === null) throw new HireRefused("conflict", "This test cannot open as the company has set it up. Write to them: they can put it right in a minute, and give you more time.", ["level_and_safe_browser"]);
    const settings = await this.#o.noticeFrom(orgId);
    if (settings === null) throw new HireRefused("unavailable", "This company has no privacy notice yet: your test waits for it", ["privacy_notice_missing"]);
    const aiPhotos = asked.policy.identity && !test.aiOptOut && test.noticeVersion !== null && NOTICES_WITH_PHOTOS.has(test.noticeVersion);
    return { rules: { ...asked, aiRule, aiPhotos }, notice: testNoticeOf(settings, asked.policy, aiPhotos) };
  }

  /** What they should know before they begin. Starts nothing. */
  async briefing(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<Briefing> {
    const test = await this.#open(account, orgId, applicationId);
    return this.#o.invitations.briefing(this.#o.invitations.hireCode(orgId, test.invitationId), await this.#terms(orgId, test));
  }

  /** Open the test: begin it, or go on with it. Refusals (notice, camera, window) are the invitation's own. */
  async start(
    account: CandidateAccount,
    orgId: OrgId,
    applicationId: string,
    page: { readonly consent?: { readonly noticeVersion: number; readonly noticeHash?: string | undefined } | undefined; readonly camera?: boolean | undefined; readonly deviceId?: string | undefined; readonly takeover?: boolean | undefined; readonly ip: string; readonly userAgent: string },
    viaSafeBrowser = false,
  ): Promise<{ readonly token: string; readonly attemptId: string; readonly resumed: boolean }> {
    const test = await this.#open(account, orgId, applicationId);
    const terms = await this.#terms(orgId, test);
    // Asked before anything starts: a test that runs on one device needs to know which.
    if (terms.rules?.policy?.singleDevice === true && page.deviceId === undefined) throw new HireRefused("invalid", "Open this test from its own page", ["device_needed"]);
    const { noticeHash, noticeVersion } = page.consent ?? {};
    const consent = noticeVersion === undefined ? undefined : { noticeVersion, ...(noticeHash === undefined ? {} : { noticeHash }) };
    try {
      const { strict, ...opened } = await this.#o.invitations.redeem(this.#o.invitations.hireCode(orgId, test.invitationId), consent, page.camera, page.ip, page.userAgent, { viaHire: true, viaSafeBrowser, ...terms });
      if (strict !== true) return opened;
      const other = await this.#o.lock()?.claim(orgId, opened.attemptId, { deviceId: page.deviceId!, ip: page.ip, userAgent: page.userAgent }, page.takeover === true);
      if (other != null) throw new ContestError(409, "device_in_use", "This test is open on another device", { ...other });
      return opened;
    } catch (error) {
      // The company sees who was turned away, so that it buys more; the candidate is told it is not their doing.
      if (error instanceof OutOfCredits) await this.#o.store.blocked(orgId, applicationId, test.roundId, new Date(this.#now()));
      throw error;
    }
  }

  /** From Safe Exam Browser, its settings checked (safe-browser.ts). */
  startSafely(account: CandidateAccount, orgId: OrgId, applicationId: string, page: Parameters<HireTests["start"]>[3]) {
    return this.start(account, orgId, applicationId, page, true);
  }

  /** Which invitation their test is, for a way into it in Safe Exam Browser. */
  async invitationOf(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<string> {
    return (await this.#open(account, orgId, applicationId)).invitationId;
  }

  // --- what came of it (P15, F21) ------------------------------------------------------------------

  /** Told of every attempt's events with the webhooks; safe to be told twice. */
  readonly listener: EventListener = async (orgId, event, attemptId) => {
    if (!event.startsWith("attempt.")) return;
    const invitation = await this.#o.invitationStore.byAttempt(staffScope(toOrgId(orgId)), attemptId);
    if (invitation === null) return;
    await this.#settle(toOrgId(orgId), invitation, attemptId as AttemptId);
  };

  /** An answer of an attempt was read by a person: its result may have waited for that. */
  async marked(orgId: OrgId, attemptId: string): Promise<void> {
    const invitation = await this.#o.invitationStore.byAttempt(staffScope(orgId), attemptId);
    if (invitation !== null) await this.#settle(orgId, invitation, attemptId as AttemptId);
  }

  /** From the attempt as it stands now, whatever the event was: they can arrive late or out of order. */
  async #settle(orgId: OrgId, invitation: Invitation, attemptId: AttemptId): Promise<void> {
    const now = new Date(this.#now());
    const r = await this.#o.results.attemptResult(orgId, attemptId);
    if (r === null) return;
    if (r.state === "in_progress") {
      await this.#o.store.settle(orgId, invitation.id, attemptId, { status: "in_progress", score: null, detail: { startedAt: new Date(r.startedAt).toISOString() } }, now);
      return;
    }
    // An answer that waits for a person's reading has no mark yet: until all are read there is no result, good or bad.
    const toMark = r.state === "graded" ? ((await this.#o.toMark?.(orgId, attemptId)) ?? null) : null;
    const graded = r.state === "graded" && r.percent !== null && (toMark ?? 0) === 0;
    const applications = await this.#o.store.settle(
      orgId,
      invitation.id,
      attemptId,
      {
        status: "done",
        score: graded ? Math.round(Math.min(Math.max(r.percent!, 0), 100) * 100) / 100 : null,
        detail: {
          graded,
          voided: r.state === "void",
          qualified: r.outcome === null || (toMark ?? 0) > 0 ? null : r.outcome === "qualified",
          durationMs: r.durationMs,
          sections: r.sections.map((s) => ({ title: s.title, percent: (toMark ?? 0) > 0 ? null : s.percent })),
          ...(toMark === null ? {} : { toMark }),
        },
      },
      now,
    );
    for (const id of applications) await this.#o.settled?.(orgId, id);
  }

  /** Tests nobody opened in time are over, and those handed in are marked where no one need read them. Run every few minutes. */
  tick(): Promise<{ readonly expired: number; readonly marked: number }> {
    // Marking code can take longer than the time between two rounds.
    return (this.#ticking ??= this.#tick().finally(() => (this.#ticking = null)));
  }

  async #tick(): Promise<{ readonly expired: number; readonly marked: number }> {
    let expired = 0;
    let marked = 0;
    let failed: unknown = null;
    for (const id of await this.#o.identity.organisationIds()) {
      const orgId = toOrgId(id);
      expired += await this.#o.store.expire(orgId, new Date(this.#now()));
      for (const t of await this.#o.store.unmarked(orgId, new Date(this.#now() - MARK_AFTER), MARK_AT_ONCE)) {
        try {
          if ((await this.#o.gradeByKey(orgId, t.attemptId as AttemptId)) === "graded") marked++;
          else await this.#o.store.marksWait(orgId, t.applicationId, t.roundId);
        } catch (error) {
          // Marked by someone meanwhile, or nothing left to mark. Anything else, as a runner that is away, is tried again in the next round.
          if (error instanceof AttemptError) await this.#o.store.marksWait(orgId, t.applicationId, t.roundId);
          else failed ??= error;
        }
      }
    }
    if (failed !== null) throw failed;
    return { expired, marked };
  }

  /** The invitations and attempts of applications erased since (S3). One still being written is tried again later. */
  async eraseLeft(orgId: OrgId): Promise<number> {
    let erased = 0;
    for (const { invitationId, attemptId } of await this.#o.store.forgetInvitations(orgId)) {
      if ((await this.#o.eraseAttempt(orgId, attemptId as AttemptId)) === "open") continue;
      await this.#o.store.forgotten(orgId, invitationId);
      erased++;
    }
    return erased;
  }
}
