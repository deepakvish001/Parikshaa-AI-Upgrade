import type { OrgId } from "@parikshaa/core";
import {
  DECLINE_REASONS,
  type CandidateAccount,
  type DeclineReason,
  type HireOffer,
  type HireOfferStore,
  type HirePipelineStore,
  type HireStore,
  type IdentityStore,
  type Job,
  type OfferOf,
  type OfferTerms,
  type OutboxDraft,
} from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { offerAsksForMoney, HireRefused, type HireService } from "./hire.js";
import { offerLetter, unprintableIn, type LetterWords } from "./hire-letter.js";
import { MAX_BULK, MAX_TEXT } from "./hire-pipeline.js";
import { Forbidden } from "./service.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * Offers and joining (docs/HIRE-V2.md §5, §10 S13, S19, P13, P17, B30–B33;
 * H4c). A company Parikshaa has verified offers a job to someone in the
 * offer round; the candidate reads it signed in, and answers once, with a
 * fresh code from their mail. The answer reaches the hiring team at once.
 * Then the company marks them hired, and on the day, joined or not.
 *
 * An offer that has been sent cannot be changed: it is withdrawn, and
 * another made. While one is out or accepted the application is neither
 * moved nor rejected.
 */

const DAY = 86_400_000;
const INDIA = 5.5 * 3_600_000;
export const MAX_OFFER_DAYS = 60;
const MAX_JOINING_DAYS = 365;
const MAX_LPA = 100_000;

/** The day it is in India, as YYYY-MM-DD. */
export const dayInIndia = (ms: number): string => new Date(ms + INDIA).toISOString().slice(0, 10);
/** Nine in the morning in India on a day, `days` from it. */
const morningOf = (day: string, days = 0): number => Date.parse(`${day}T09:00:00+05:30`) + days * DAY;

export interface HireOffersOptions {
  readonly store: HireOfferStore;
  readonly jobs: HireStore;
  readonly hire: Pick<HireService, "close">;
  readonly pipeline: Pick<HirePipelineStore, "jobOf" | "reject">;
  readonly candidates: Pick<Candidates, "confirm">;
  readonly identity: IdentityStore;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  readonly now?: () => number;
}

export interface OfferInput {
  readonly title?: string | undefined;
  readonly ctcLpa: number;
  readonly fixedLpa?: number | null | undefined;
  readonly variableLpa?: number | null | undefined;
  readonly joiningDate?: string | null | undefined;
  readonly location?: string | undefined;
  readonly expiresOn: string;
  readonly note?: string | undefined;
}

/** An offer as the company sees it. */
export interface OfferView extends Omit<HireOffer, "applicationId"> {
  /** How many openings the job has, and how many are taken: full, it can be closed and the rest told. */
  readonly openings: number;
  readonly filled: number;
}

/** An offer as its candidate sees it. */
export type MyOffer = Omit<OfferTerms, "note"> & { readonly id: string; readonly note: string; readonly status: HireOffer["status"]; readonly company: string; readonly respondedAt: string | null };

const mail = (applicationId: string, offerId: string, purpose: string, when: number, subject: Record<string, unknown> = {}): OutboxDraft => ({
  kind: "hire",
  purpose,
  subject: { applicationId, offerId, ...subject },
  id: `hire:${applicationId}:offer:${offerId}:${purpose}`,
  sendAfter: new Date(when),
});

export class HireOffers {
  readonly #o: HireOffersOptions;
  readonly #now: () => number;

  constructor(o: HireOffersOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  /** The application's job, if this actor may do this there: a hiring manager only on the jobs they manage (F6). */
  async #job(actor: Actor, applicationId: string, permission: Permission): Promise<Job> {
    if (!can(actor, permission)) throw new Forbidden(permission);
    const jobId = await this.#o.pipeline.jobOf(actor.orgId, applicationId);
    const job = jobId === null ? null : await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such application");
    return job;
  }

  // --- the company -------------------------------------------------------------------------------

  #terms(job: Job, input: OfferInput): OfferTerms {
    const today = dayInIndia(this.#now());
    const problems: string[] = [];
    const title = (input.title ?? job.title).trim();
    const note = input.note?.trim() ?? "";
    const location = (input.location ?? job.location).trim();
    const fixedLpa = input.fixedLpa ?? null;
    const variableLpa = input.variableLpa ?? null;
    const joiningDate = input.joiningDate ?? null;
    const lpa = (v: number | null) => v === null || (Number.isFinite(v) && v >= 0 && v <= MAX_LPA);
    const day = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
    const until = (days: number) => dayInIndia(this.#now() + days * DAY);
    if (title === "" || title.length > 200) problems.push("title");
    if (!(input.ctcLpa > 0) || !lpa(input.ctcLpa) || !lpa(fixedLpa) || !lpa(variableLpa)) problems.push("ctc");
    else if ((fixedLpa ?? 0) + (variableLpa ?? 0) > input.ctcLpa + 1e-9) problems.push("ctc_parts");
    if (!day(input.expiresOn) || input.expiresOn <= today || input.expiresOn > until(MAX_OFFER_DAYS)) problems.push("expires_on");
    if (joiningDate !== null && (!day(joiningDate) || joiningDate <= today || joiningDate > until(MAX_JOINING_DAYS))) problems.push("joining_date");
    if (location.length > 200) problems.push("location");
    if (note.length > MAX_TEXT) problems.push("note");
    // A real employer never asks someone it hires for money (S18).
    if (offerAsksForMoney([title, location, note].join("\n"))) problems.push("asks_for_money");
    if (problems.length > 0) {
      const words: Record<string, string> = {
        title: "Say what the job is called",
        ctc: "Give the pay a year, in lakh",
        ctc_parts: "The fixed and variable parts are more than the whole",
        expires_on: `The last day to answer is between tomorrow and ${MAX_OFFER_DAYS} days from now`,
        joining_date: "The joining date is within a year from now",
        location: "The location is too long",
        note: `Keep the note under ${MAX_TEXT} characters`,
        asks_for_money: "An offer cannot ask the candidate for money",
      };
      throw new HireRefused("invalid", problems.map((p) => words[p]).join(". "), problems);
    }
    return { title, ctcLpa: input.ctcLpa, fixedLpa, variableLpa, joiningDate, location, expiresOn: input.expiresOn, note };
  }

  async send(actor: Actor, applicationId: string, input: OfferInput): Promise<OfferView> {
    const job = await this.#job(actor, applicationId, "hire:offer");
    // A false offer is how job seekers are robbed: only a company Parikshaa knows makes one (B30).
    if ((await this.#o.identity.getOrganisation(actor.orgId))?.verified == null) throw new HireRefused("limit", "Offers go out once Parikshaa verifies your company", ["unverified"]);
    const terms = this.#terms(job, input);
    // Before anything is sent: a letter that could not print someone's name would have to print "?" for it.
    const candidate = await this.#o.store.nameOf(actor.orgId, applicationId);
    if (candidate === null) throw new HireRefused("not_found", "There is no such application");
    await this.#printable({ company: (await this.#o.identity.getOrganisation(actor.orgId))!.name, candidate, ...terms });
    const now = this.#now();
    // The evening before the last day's eve: a day and a half to go.
    const reminder = morningOf(terms.expiresOn, -1);
    const out = await this.#o.store.send(actor.orgId, applicationId, terms, actor.id, new Date(now), (id) => [
      mail(applicationId, id, "mail_offer", now),
      ...(reminder > now + DAY / 2 ? [mail(applicationId, id, "mail_offer_closing", reminder)] : []),
    ]);
    const why: Record<Exclude<typeof out.outcome, "sent">, string> = {
      not_found: "There is no such application",
      not_active: "This application is not going any more",
      not_in_offer_round: "Move them to the offer round first",
      final_check_needed: "This job has a final check: hold it first, so that someone has said this is who sat the test",
      standing: "They have an offer already: withdraw it to make another",
    };
    if (out.outcome !== "sent") throw new HireRefused(out.outcome === "not_found" ? "not_found" : "conflict", why[out.outcome], [out.outcome]);
    // What is paid stays out of the audit log.
    await this.#o.recordAudit(actor, "hire.offer_sent", applicationId, { offerId: out.offerId, expiresOn: terms.expiresOn });
    return this.offer(actor, applicationId);
  }

  async #latest(actor: Actor, applicationId: string): Promise<{ readonly job: Job; readonly of: OfferOf }> {
    const job = await this.#job(actor, applicationId, "hire:decide");
    const of = await this.#o.store.latest(actor.orgId, applicationId);
    if (of === null) throw new HireRefused("not_found", "No offer has been made to them");
    return { job, of };
  }

  /** The latest offer. What is paid is for those who decide on the application. */
  async offer(actor: Actor, applicationId: string): Promise<OfferView> {
    const { job, of } = await this.#latest(actor, applicationId);
    const names = new Map((await this.#o.identity.listUsers(actor.orgId)).map((u) => [u.id, u.name]));
    const { applicationId: _, ...offer } = of.offer;
    return { ...offer, status: this.#status(of.offer), createdBy: names.get(offer.createdBy) ?? "A former member of staff", openings: job.openings, filled: await this.#o.store.filled(actor.orgId, job.id) };
  }

  /** An offer past its last day reads as expired from that moment, whether or not the timer has come by. */
  #status(offer: HireOffer): HireOffer["status"] {
    return offer.status === "sent" && offer.expiresOn < dayInIndia(this.#now()) ? "expired" : offer.status;
  }

  async letter(actor: Actor, applicationId: string): Promise<Uint8Array> {
    const { of } = await this.#latest(actor, applicationId);
    return this.#letter(actor.orgId, of);
  }

  /** Refuse words the letter cannot print, saying where they are (the letter has English and India's scripts, hire-letter.ts). */
  async #printable(words: LetterWords): Promise<void> {
    const { company, candidate, title, location, note } = words;
    const found = await unprintableIn({ company, candidate, title, location, note });
    if (found.length === 0) return;
    const where: Record<keyof LetterWords, string> = { company: "your company's name", candidate: "their name", title: "the job's title", location: "the location", note: "the note" };
    throw new HireRefused(
      "invalid",
      `The offer letter prints English and Indian scripts, and has no letters for ${found.map((f) => `${f.characters} in ${where[f.part]}`).join(", ")}`,
      found.map((f) => `cannot_print_${f.part}`),
    );
  }

  async #letter(orgId: OrgId, of: OfferOf): Promise<Uint8Array> {
    const org = (await this.#o.identity.getOrganisation(orgId))!;
    // One sent before letters were checked, or a company renamed since.
    await this.#printable({ company: org.name, candidate: of.name, title: of.offer.title, location: of.offer.location, note: of.offer.note });
    return offerLetter({ company: org.name, candidate: of.name, ref: of.ref, offer: { ...of.offer, status: this.#status(of.offer) } });
  }

  async withdraw(actor: Actor, applicationId: string): Promise<OfferView> {
    await this.#job(actor, applicationId, "hire:offer");
    const now = this.#now();
    if (!(await this.#o.store.withdraw(actor.orgId, applicationId, actor.id, new Date(now), (id) => [mail(applicationId, id, "mail_offer_withdrawn", now)]))) {
      throw new HireRefused("conflict", "There is no offer waiting for an answer", ["nothing_out"]);
    }
    await this.#o.recordAudit(actor, "hire.offer_withdrawn", applicationId, {});
    return this.offer(actor, applicationId);
  }

  /** Hired, joined, or did not join (P17). The last frees the opening. */
  async mark(actor: Actor, applicationId: string, to: "hired" | "joined" | "did_not_join", reason = ""): Promise<OfferView> {
    await this.#job(actor, applicationId, "hire:offer");
    const text = reason.trim();
    if (text.length > MAX_TEXT) throw new HireRefused("invalid", `Keep the reason under ${MAX_TEXT} characters`, ["too_long"]);
    const out = await this.#o.store.mark(actor.orgId, applicationId, to, actor.id, new Date(this.#now()), text);
    switch (out) {
      case "not_found":
        throw new HireRefused("not_found", "There is no such application");
      case "not_accepted":
        throw new HireRefused("conflict", "Only someone who has accepted an offer, and is not hired yet, can be marked hired", ["not_accepted"]);
      case "not_hired":
        throw new HireRefused("conflict", "Mark them hired first", ["not_hired"]);
      case "too_early":
        throw new HireRefused("conflict", "Their joining date has not come yet", ["too_early"]);
      case "done":
        await this.#o.recordAudit(actor, `hire.${to}`, applicationId, {});
        return this.offer(actor, applicationId);
    }
  }

  /**
   * Close the job and turn down everyone still going, with the polite mail a
   * day later (P14). Those with an offer out or accepted are left: their
   * number is returned.
   */
  async closeAndTell(actor: Actor, jobId: string, tell: boolean): Promise<{ readonly rejected: number; readonly offered: number }> {
    for (const permission of ["hire:manage", "hire:decide"] as const) if (!can(actor, permission)) throw new Forbidden(permission);
    await this.#o.hire.close(actor, jobId);
    const { ids, offered } = await this.#o.store.rest(actor.orgId, jobId);
    let rejected = 0;
    for (let i = 0; i < ids.length; i += MAX_BULK) {
      const out = await this.#o.pipeline.reject(actor.orgId, jobId, ids.slice(i, i + MAX_BULK), "filled", actor.id, new Date(this.#now()), { mail: tell });
      rejected += out.filter((r) => r.outcome === "rejected").length;
    }
    if (rejected > 0) await this.#o.recordAudit(actor, "hire.rejected", jobId, { count: rejected, rejectReason: "filled", mail: tell });
    return { rejected, offered };
  }

  // --- the candidate (S13, S19) ----------------------------------------------------------------------

  async #mine(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<{ readonly of: OfferOf; readonly company: string; readonly paused: boolean }> {
    const [of, org] = await Promise.all([this.#o.store.latest(orgId, applicationId, account.id), this.#o.identity.getOrganisation(orgId)]);
    // One taken back is gone for them: a mistake in it is not theirs to read.
    if (of === null || org === null || of.offer.status === "withdrawn") throw new HireRefused("not_found", "There is no offer here");
    return { of, company: org.name, paused: org.suspended !== null };
  }

  #view(of: OfferOf, company: string): MyOffer {
    const { id, title, ctcLpa, fixedLpa, variableLpa, joiningDate, location, expiresOn, note, respondedAt } = of.offer;
    return { id, title, ctcLpa, fixedLpa, variableLpa, joiningDate, location, expiresOn, note, respondedAt, status: this.#status(of.offer), company };
  }

  async myOffer(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<MyOffer> {
    const { of, company } = await this.#mine(account, orgId, applicationId);
    return this.#view(of, company);
  }

  async myLetter(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<Uint8Array> {
    return this.#letter(orgId, (await this.#mine(account, orgId, applicationId)).of);
  }

  /** The candidate's answer, with a fresh code from their mail. Once given it stands. */
  async answer(
    account: CandidateAccount,
    orgId: OrgId,
    applicationId: string,
    input: { readonly offerId: string; readonly accept: boolean; readonly reason?: DeclineReason | undefined; readonly code: string },
  ): Promise<MyOffer> {
    const { of, paused } = await this.#mine(account, orgId, applicationId);
    if (paused) throw new HireRefused("conflict", "This company's account is paused: your offer waits", ["paused"]);
    if (of.offer.id !== input.offerId) throw new HireRefused("conflict", "This offer has changed: read it again", ["changed"]);
    const status = this.#status(of.offer);
    if (status === "expired") throw new HireRefused("conflict", "The last day to answer this offer is over: write to the company", ["expired"]);
    if (status !== "sent") throw new HireRefused("conflict", "You have answered this offer", ["answered"]);
    if (!input.accept && (input.reason === undefined || !DECLINE_REASONS.includes(input.reason))) throw new HireRefused("invalid", "Say why you are not taking it", ["reason"]);
    if (!(await this.#o.candidates.confirm(account, input.code))) throw new HireRefused("conflict", "That code is not right, or has expired. Ask for a new one", ["code"]);
    const now = this.#now();
    const { joiningDate, id } = of.offer;
    const outbox = [
      ...(await this.#tell(orgId, of, "staff_offer_answer", id, now, { accepted: input.accept })),
      ...(input.accept ? [mail(applicationId, id, "mail_offer_accepted", now)] : []),
      ...(input.accept && joiningDate !== null
        ? [
            ...(morningOf(joiningDate, -7) > now + DAY ? [mail(applicationId, id, "mail_joining_soon", morningOf(joiningDate, -7), { joiningDate })] : []),
            ...(await this.#tell(orgId, of, "staff_joining_due", id, morningOf(joiningDate, 1), { joiningDate })),
          ]
        : []),
    ];
    const out = await this.#o.store.answer(orgId, account.id, applicationId, id, input.accept ? { accept: true } : { accept: false, reason: input.reason! }, new Date(now), outbox);
    if (out !== "answered") throw new HireRefused("conflict", out === "expired" ? "The last day to answer this offer is over: write to the company" : "This offer is not open any more", [out === "expired" ? "expired" : "answered"]);
    return this.myOffer(account, orgId, applicationId);
  }

  /** Before they join: still coming, or something to talk about (P17). */
  async joining(account: CandidateAccount, orgId: OrgId, applicationId: string, coming: boolean, note: string): Promise<void> {
    const { of } = await this.#mine(account, orgId, applicationId);
    const text = note.trim();
    if (text.length > MAX_TEXT) throw new HireRefused("invalid", `Keep it under ${MAX_TEXT} characters`, ["too_long"]);
    const now = this.#now();
    // The team hears at once of a question; that all is well can wait for the timeline.
    const outbox = coming ? [] : await this.#tell(orgId, of, "staff_joining_question", `${of.offer.id}:${dayInIndia(now)}`, now);
    if (!(await this.#o.store.joining(orgId, account.id, applicationId, coming, text, new Date(now), outbox))) throw new HireRefused("conflict", "There is no accepted offer here", ["not_accepted"]);
  }

  // --- the team (P13) --------------------------------------------------------------------------------------

  /** A mail to whoever made the offer, the job's managers and whoever made the job; those who have left are dropped when it is sent. */
  async #tell(orgId: OrgId, of: OfferOf, purpose: string, stamp: string, when: number, subject: Record<string, unknown> = {}): Promise<OutboxDraft[]> {
    const job = await this.#o.jobs.job(orgId, of.jobId);
    const people = new Set([of.offer.createdBy, ...(job?.managers ?? []), ...(job?.createdBy == null ? [] : [job.createdBy])]);
    return [...people].map((to) => ({
      kind: "hire" as const,
      purpose,
      subject: { applicationId: of.offer.applicationId, offerId: of.offer.id, to, ...subject },
      id: `hire:${of.offer.applicationId}:${purpose}:${stamp}:${to}`,
      sendAfter: new Date(when),
    }));
  }

  /** Mark offers nobody answered in time. Run every few minutes. */
  async tick(): Promise<number> {
    let expired = 0;
    let failed: unknown;
    for (const id of await this.#o.identity.organisationIds()) {
      try {
        expired += await this.#o.store.expire(id as OrgId, new Date(this.#now()));
      } catch (error) {
        failed ??= error;
      }
    }
    if (failed !== undefined) throw failed;
    return expired;
  }
}
