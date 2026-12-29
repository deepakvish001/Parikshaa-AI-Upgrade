import type { OrgId } from "@parikshaa/core";
import type { BlindIndex, CandidateStore, HireFacts, HireOperatorStore, HirePlaceStore, HireStore, HireWeek, IdentityStore, JobFacts, JobReportReason, JobReports, Organisation, Verification } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { newPublicCode } from "./hire.js";
import { readAddress } from "./hire-place.js";
import { isHttpsLink } from "./linear-text.js";
import { OperatorRefused, type OperatorService } from "./operator.js";
import type { ExamService } from "./service.js";
import type { Actor } from "./staff-auth.js";

/**
 * Hire, for Parikshaa's operators (docs/HIRE-V2.md §8, §10 F1, S11, S18,
 * B40–B42; H7): saying that a company is real, reading jobs held for their
 * wording and reports about jobs, finding one candidate who asks for help,
 * and the figures over every company.
 *
 * An operator is who G1 says ({@link OperatorService.check}). They see no
 * applicant of any company: a candidate is found only by the whole address
 * and for a reason, which the audit keeps, and what is shown is counts.
 */

const DAY = 86_400_000;
/** Decided reports are kept this long. */
const REPORT_DAYS = 365;
const WEEKS = 12;
export const MIN_WHY = 10;
const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const CIN = /^[LUF]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;

export interface HireCompany extends HireFacts {
  readonly publicId: string;
  readonly name: string;
  readonly verified: Organisation["verified"];
  readonly suspended: Organisation["suspended"];
}

export interface OperatorJob extends JobFacts {
  readonly company: { readonly publicId: string; readonly name: string; readonly verified: boolean };
}

export interface ReportedJob extends Omit<JobReports, "orgId" | "jobId"> {
  readonly job: OperatorJob;
}

/** One candidate, as an operator sees them: that they are here, and how much of what. */
export interface FoundCandidate {
  readonly id: string;
  readonly since: string;
  readonly lastSeenAt: string;
  readonly sessions: number;
  readonly applications: number;
  readonly companies: number;
}

export interface HireOperatorOptions {
  readonly store: HireOperatorStore;
  readonly operator: OperatorService;
  readonly identity: IdentityStore;
  readonly places: Pick<HirePlaceStore, "move" | "free">;
  readonly jobs: HireStore;
  readonly accounts: CandidateStore;
  readonly candidates: Pick<Candidates, "signOutEverywhere" | "eraseFor">;
  readonly exams: Pick<ExamService, "recordAudit">;
  /** Who a report came from, so that one person counts once: never who. */
  readonly reporters: BlindIndex;
  readonly now?: () => number;
}

export class HireOperator {
  readonly #o: HireOperatorOptions;
  readonly #now: () => number;

  constructor(o: HireOperatorOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  // --- anyone: report a job --------------------------------------------------------------------

  /**
   * A report from a job's page. The same answer whether it was new, a second
   * one, or about a job that is gone: the page learns nothing from it.
   */
  async file(publicId: string, code: string, reason: JobReportReason, note: string, from: { readonly candidateId: string | null; readonly ip: string }): Promise<void> {
    const org = await this.#o.identity.organisationByPublicId(publicId);
    const job = org === null || org.suspended !== null ? null : await this.#o.jobs.publishedJob(org.id, code.trim().toUpperCase());
    if (org === null || job === null) return;
    const reporter = this.#o.reporters.of(`${org.id}/${job.id}`, from.candidateId === null ? `network:${from.ip}` : `candidate:${from.candidateId}`);
    await this.#o.store.file(org.id, job.id, { reason, note: note.trim(), reporter }, new Date(this.#now()));
  }

  // --- the operators ----------------------------------------------------------------------------

  /** In the organisation touched, as Parikshaa, and in the operator's own, as every operator's act is (G1). */
  async #audit(actor: Actor, org: Organisation | null, [here, mine]: readonly [string, string], target: string, detail: Record<string, unknown>): Promise<void> {
    if (actor.kind !== "user") return;
    if (org !== null) await this.#o.exams.recordAudit({ ...actor, orgId: org.id, role: "owner" }, here, target, { ...detail, by: `${actor.name} (Parikshaa)` });
    await this.#o.exams.recordAudit(actor, mine, target, { ...detail, ...(org === null ? {} : { organisation: org.name }) });
  }

  async #find(publicId: string): Promise<Organisation> {
    const org = await this.#o.identity.organisationByPublicId(publicId);
    if (org === null) throw new OperatorRefused("not_found", "No organisation has that ID");
    return org;
  }

  static #why(reason: string): string {
    const why = reason.trim();
    if (why.length < MIN_WHY || why.length > 500) throw new OperatorRefused("invalid", `Say why, in ${MIN_WHY} to 500 characters`);
    return why;
  }

  async #company(org: Organisation): Promise<HireCompany> {
    return { publicId: org.publicId, name: org.name, verified: org.verified, suspended: org.suspended, ...(await this.#o.store.facts(org.id, new Date(this.#now()))) };
  }

  /** Every company, those waiting to be looked at first. */
  async companies(actor: Actor): Promise<readonly HireCompany[]> {
    await this.#o.operator.check(actor);
    const all = [];
    for (const org of await this.#o.identity.listOrganisations()) {
      const seen = await this.#company(org);
      // A college that hires is one too, once it has begun to, or has a careers address.
      if (org.kind === "company" || seen.jobs > 0 || seen.place.address !== null) all.push(seen);
    }
    return all.sort((a, b) => Number(a.verified !== null) - Number(b.verified !== null) || b.applications30d - a.applications30d || a.name.localeCompare(b.name));
  }

  /**
   * Say that a company is real, with what was looked at (S18): a registration
   * number, and either an address on its own website's domain or a talk with
   * its owner. It then hires without the limits on companies nobody knows.
   */
  async verify(actor: Actor, publicId: string, seen: Verification): Promise<HireCompany> {
    await this.#o.operator.check(actor);
    const org = await this.#find(publicId);
    const registration = seen.registration.trim().toUpperCase().replace(/\s+/g, "");
    if (!GSTIN.test(registration) && !CIN.test(registration)) throw new OperatorRefused("invalid", "Give the company's GSTIN or CIN, as it is registered");
    if (!seen.workEmailMatches && !seen.spokeToOwner) throw new OperatorRefused("invalid", "Match the owner's address to the website, or speak to them, before you say the company is real");
    for (const link of [seen.website, ...(seen.linkedin === null ? [] : [seen.linkedin])]) if (!isHttpsLink(link)) throw new OperatorRefused("invalid", "Give links that start with https://");
    await this.#o.store.verify(org.id, actor.id, { ...seen, registration, note: seen.note.trim().slice(0, 1000) }, new Date(this.#now()));
    await this.#audit(actor, org, ["org.verified", "operator.company_verified"], org.publicId, { workEmailMatches: seen.workEmailMatches, spokeToOwner: seen.spokeToOwner });
    return this.#company((await this.#o.identity.getOrganisation(org.id))!);
  }

  async unverify(actor: Actor, publicId: string, reason: string): Promise<HireCompany> {
    await this.#o.operator.check(actor);
    const why = HireOperator.#why(reason);
    const org = await this.#find(publicId);
    await this.#o.store.verify(org.id, actor.id, null, new Date(this.#now()));
    await this.#audit(actor, org, ["org.unverified", "operator.company_unverified"], org.publicId, { reason: why });
    return this.#company((await this.#o.identity.getOrganisation(org.id))!);
  }

  /** Give a company another careers address, which it asked for. The one before still opens its page. */
  async readdress(actor: Actor, publicId: string, typed: string, reason: string): Promise<{ readonly address: string }> {
    await this.#o.operator.check(actor);
    const why = HireOperator.#why(reason);
    const org = await this.#find(publicId);
    // The rule the company itself is held to (hire-place.ts): a name that looks official is for one we have looked at.
    if (org.verified === null) throw new OperatorRefused("invalid", "Say that the company is real first: only then may it have an address");
    const read = readAddress(typed);
    if ("problem" in read) throw new OperatorRefused("invalid", read.problem);
    if (!(await this.#o.places.move(org.id, read.address, new Date(this.#now())))) throw new OperatorRefused("invalid", "Another company has this address, or a name too like it");
    await this.#audit(actor, org, ["hire.address_changed", "operator.address_changed"], org.publicId, { address: read.address, reason: why });
    return read;
  }

  /**
   * Free an address of a company's, so that it can go to the one whose name it is: it opens nothing any more. Not the
   * present one of a company in good standing, whose page is found by it: that company is given another first.
   */
  async freeAddress(actor: Actor, publicId: string, address: string, reason: string): Promise<{ readonly address: string }> {
    await this.#o.operator.check(actor);
    const why = HireOperator.#why(reason);
    const org = await this.#find(publicId);
    const freed = address.trim().toLowerCase();
    const out = await this.#o.places.free(org.id, freed);
    if (out === "not_theirs") throw new OperatorRefused("not_found", "This company has no such address");
    if (out === "in_use") throw new OperatorRefused("invalid", "This is where their careers page is now. Change it first, then free the old one");
    await this.#audit(actor, org, ["hire.address_freed", "operator.address_freed"], org.publicId, { address: freed, reason: why });
    return { address: freed };
  }

  #job(org: Organisation, job: JobFacts): OperatorJob {
    return { ...job, company: { publicId: org.publicId, name: org.name, verified: org.verified !== null } };
  }

  /** Jobs held because their wording asks for money (S18). */
  async held(actor: Actor): Promise<readonly OperatorJob[]> {
    await this.#o.operator.check(actor);
    const out: OperatorJob[] = [];
    for (const org of await this.#o.identity.listOrganisations()) out.push(...(await this.#o.store.held(org.id)).map((j) => this.#job(org, j)));
    return out;
  }

  /** A held job, read: let it open, or send it back to its company as a draft, saying what to change. */
  async decideHeld(actor: Actor, publicId: string, jobId: string, open: boolean, reason: string): Promise<OperatorJob> {
    await this.#o.operator.check(actor);
    const org = await this.#find(publicId);
    const why = open ? "" : HireOperator.#why(reason);
    const job = await this.#o.store.job(org.id, jobId);
    if (job === null || job.status !== "held") throw new OperatorRefused("not_found", "That job is not held");
    const now = new Date(this.#now());
    await this.#o.jobs.setStatus(org.id, jobId, open ? { status: "open", now, publicCode: newPublicCode() } : { status: "draft", now, heldReason: why });
    await this.#audit(actor, org, open ? ["hire.job_released", "operator.job_released"] : ["hire.job_sent_back", "operator.job_sent_back"], jobId, open ? {} : { reason: why });
    return this.#job(org, (await this.#o.store.job(org.id, jobId))!);
  }

  /** Jobs people have reported, the longest waiting first. A company is never told that anyone did. */
  async reports(actor: Actor): Promise<readonly ReportedJob[]> {
    await this.#o.operator.check(actor);
    const out: ReportedJob[] = [];
    for (const { orgId, jobId, ...rest } of await this.#o.store.waiting()) {
      const [org, job] = [await this.#o.identity.getOrganisation(orgId), await this.#o.store.job(orgId, jobId)];
      if (org !== null && job !== null) out.push({ ...rest, job: this.#job(org, job) });
    }
    return out;
  }

  /** Decide the reports about a job. Taken down, it closes for good, and those who applied are told. */
  async decideReports(actor: Actor, publicId: string, jobId: string, outcome: "kept" | "taken_down", reason: string): Promise<{ readonly reports: number }> {
    await this.#o.operator.check(actor);
    const org = await this.#find(publicId);
    const why = outcome === "taken_down" ? HireOperator.#why(reason) : reason.trim().slice(0, 500);
    if ((await this.#o.store.job(org.id, jobId)) === null) throw new OperatorRefused("not_found", "There is no such job");
    const now = new Date(this.#now());
    if (outcome === "taken_down") await this.#o.store.takeDown(org.id, jobId, why, now);
    const reports = await this.#o.store.resolve(org.id, jobId, outcome, actor.id, now);
    // A job kept is said only in the operator's own log: its company does not hear that it was reported.
    await this.#audit(actor, outcome === "taken_down" ? org : null, ["hire.job_taken_down", outcome === "taken_down" ? "operator.job_taken_down" : "operator.job_kept"], jobId, { ...(why === "" ? {} : { reason: why }), reports });
    return { reports };
  }

  // --- one candidate -------------------------------------------------------------------------------

  async #candidate(actor: Actor, email: string, reason: string, action: string) {
    await this.#o.operator.check(actor);
    const why = HireOperator.#why(reason);
    const account = await this.#o.accounts.accountByEmail(email.trim().toLowerCase());
    // Written down whether they are here or not, and before anything is said. Never the address itself.
    await this.#audit(actor, null, ["", action], account?.id ?? "nobody", { reason: why });
    if (account === null) throw new OperatorRefused("nobody", "Nobody has an account with that address");
    return account;
  }

  /** Find a candidate who has asked for help, by their whole address (S11). */
  async lookUp(actor: Actor, email: string, reason: string): Promise<FoundCandidate> {
    const account = await this.#candidate(actor, email, reason, "operator.candidate_viewed");
    const [links, sessions] = await Promise.all([this.#o.accounts.links(account.id), this.#o.accounts.sessions(account.id, new Date(this.#now()))]);
    return { id: account.id, since: account.createdAt, lastSeenAt: account.lastSeenAt, sessions: sessions.length, applications: links.length, companies: new Set(links.map((l) => l.orgId)).size };
  }

  async signOut(actor: Actor, email: string, reason: string): Promise<{ readonly sessions: number }> {
    const account = await this.#candidate(actor, email, reason, "operator.candidate_signed_out");
    return { sessions: await this.#o.candidates.signOutEverywhere(account) };
  }

  /** Erase a candidate who asked for it and cannot do it themselves: the same erasing as their own button's. */
  async erase(actor: Actor, email: string, reason: string): Promise<void> {
    await this.#o.candidates.eraseFor(await this.#candidate(actor, email, reason, "operator.candidate_erased"));
  }

  // --- the figures ------------------------------------------------------------------------------------

  /** Twelve weeks over every company: counts alone. */
  async weeks(actor: Actor): Promise<readonly HireWeek[]> {
    await this.#o.operator.check(actor);
    const india = new Date(this.#now() + 5.5 * 3_600_000);
    const monday = Date.UTC(india.getUTCFullYear(), india.getUTCMonth(), india.getUTCDate()) - ((india.getUTCDay() + 6) % 7) * DAY;
    const first = monday - (WEEKS - 1) * 7 * DAY;
    const since = new Date(first - 5.5 * 3_600_000);
    const weeks = new Map<string, { -readonly [K in keyof HireWeek]: HireWeek[K] }>(
      Array.from({ length: WEEKS }, (_, i) => {
        const week = new Date(first + i * 7 * DAY).toISOString().slice(0, 10);
        return [week, { week, companies: 0, candidates: 0, jobs: 0, applications: 0, tests: 0, offers: 0, hires: 0 }];
      }),
    );
    const add = (rows: readonly { readonly week: string; readonly what: Exclude<keyof HireWeek, "week">; readonly n: number }[]) => {
      for (const r of rows) {
        const w = weeks.get(r.week);
        if (w !== undefined) w[r.what] += r.n;
      }
    };
    add(await this.#o.store.joined(since));
    for (const id of await this.#o.identity.organisationIds()) add(await this.#o.store.weeks(id as OrgId, since));
    return [...weeks.values()];
  }

  /** Reports decided long ago go. Run with the hourly sweep. */
  sweep(): Promise<number> {
    return this.#o.store.sweep(new Date(this.#now() - REPORT_DAYS * DAY));
  }
}
