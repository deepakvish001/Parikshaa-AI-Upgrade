import { orgId as toOrgId } from "@parikshaa/core";
import type { BlindIndex, CandidateAccount, DataKeys, HirePrivacyStore, HireStore, IdentityStore, InviteOutcome, Job } from "@parikshaa/store";
import { parseCsv } from "./bank-import.js";
import { indianMobile } from "./candidate-import.js";
import { HireRefused, UNVERIFIED_LIMITS } from "./hire.js";
import { applyByEnds, canonicalEmail, hireRef, phoneKey } from "./hire-apply.js";
import { isPlainEmailAddress } from "./linear-text.js";
import { Forbidden } from "./service.js";
import { can, type Actor } from "./staff-auth.js";

/**
 * People a company invites to a job (docs/HIRE-V2.md §10 S2, S17, S18, P11,
 * B18; H2d): one at a time, or a sheet of names and addresses with a dry run.
 *
 * An invitation is not an application: the person signs in with that address,
 * reads the notice, adds their resume and applies like anyone else, and the
 * invitation becomes theirs (HireApplications.apply). The company learns
 * nothing of whether an address has an account here.
 */

/** Rows in one sheet. */
export const MAX_INVITES = 1000;
const MAX_EMAIL = 200;

export interface InviteInput {
  readonly name: string;
  readonly email: string;
  readonly phone?: string | null | undefined;
}

export interface InviteProblem {
  /** The row of the sheet, its header being 1. */
  readonly row: number;
  readonly message: string;
}

export interface InviteReport {
  readonly dryRun: boolean;
  /** People in the sheet who can be invited; and how many were, unless it was a dry run. */
  readonly ready: number;
  readonly invited: number;
  readonly alreadyInvited: number;
  readonly alreadyApplied: number;
  /** Rows to mend. While there are any, nobody is invited. */
  readonly problems: readonly InviteProblem[];
}

/** An invitation as the candidate's portal shows it. */
export interface MyInvitation {
  readonly id: string;
  readonly company: { readonly name: string; readonly publicId: string; readonly verified: boolean };
  readonly job: { readonly title: string; readonly code: string };
  readonly invitedAt: string;
}

export interface HireInvitationsOptions {
  readonly jobs: HireStore;
  readonly store: HirePrivacyStore;
  readonly identity: IdentityStore;
  readonly keys: DataKeys;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  readonly now?: () => number;
  readonly newId?: () => string;
}

interface Person {
  readonly name: string;
  readonly email: string;
  readonly phone: string | null;
}

/** One person as given, or what is wrong. */
function person(input: InviteInput): Person | string {
  const name = input.name.replace(/\s+/g, " ").trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone?.trim() ?? "";
  if (name === "") return "Every person needs a name.";
  if (name.length > 200) return "The name is too long.";
  if (email === "") return "Every person needs an email address.";
  if (email.length > MAX_EMAIL || !isPlainEmailAddress(email)) return `"${email.slice(0, 60)}" is not an email address.`;
  if (phone !== "" && indianMobile(phone) === null) return `"${phone.slice(0, 30)}" is not an Indian mobile number.`;
  return { name, email, phone: phone === "" ? null : `+${indianMobile(phone)!}` };
}

export class HireInvitations {
  readonly #o: HireInvitationsOptions;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #hashes: BlindIndex;
  readonly #refs: BlindIndex;
  readonly #claims: BlindIndex;

  constructor(o: HireInvitationsOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
    this.#newId = o.newId ?? (() => crypto.randomUUID());
    this.#hashes = o.keys.blind("hire");
    this.#refs = o.keys.blind("hire-ref");
    this.#claims = o.keys.blind("hire-claim");
  }

  /** The job, if this person may invite to it, and it can be applied to. */
  async #job(actor: Actor, jobId: string): Promise<{ readonly job: Job; readonly verified: boolean }> {
    if (!can(actor, "hire:decide")) throw new Forbidden("hire:decide");
    const job = await this.#o.jobs.job(actor.orgId, jobId);
    const manager = actor.kind === "user" && actor.role === "hiring_manager";
    if (job === null || (manager && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such job");
    if (job.status !== "open") throw new HireRefused("conflict", "Publish the job first: the people you invite apply on its page", ["not_open"]);
    if (job.applyBy !== null && this.#now() > applyByEnds(job.applyBy)) throw new HireRefused("conflict", "The last day to apply has passed. Change it first", ["past_apply_by"]);
    return { job, verified: (await this.#o.identity.getOrganisation(actor.orgId))?.verified != null };
  }

  async #invite(actor: Actor, job: Job, p: Person, source: "manual" | "import"): Promise<InviteOutcome> {
    const of = (kind: string, value: string) => this.#hashes.of(actor.orgId, `${kind}:${value}`);
    const canonical = canonicalEmail(p.email);
    const emailCanonical = of("email~", canonical);
    const id = this.#newId();
    const now = new Date(this.#now());
    return this.#o.store.invite(
      actor.orgId,
      job.id,
      {
        id,
        ref: hireRef(this.#refs, actor.orgId, emailCanonical),
        name: p.name,
        email: p.email,
        phone: p.phone,
        hashes: { email: of("email", p.email), emailCanonical, phone: p.phone === null ? null : of("phone", phoneKey(p.phone)) },
        claimHash: this.#claims.of("", canonical),
        outbox: [{ kind: "hire", subject: { applicationId: id }, purpose: "mail_invited", sendAfter: now }],
      },
      source,
      actor.id,
      now,
    );
  }

  /** Until Parikshaa verifies the company, a job holds a hundred people, invited or applied (S18). */
  async #room(actor: Actor, job: Job, verified: boolean, wanted: number): Promise<void> {
    if (verified) return;
    const held = await this.#o.store.held(actor.orgId, job.id);
    if (held + wanted > UNVERIFIED_LIMITS.applicants) {
      throw new HireRefused("limit", `Until Parikshaa verifies your company, a job can hold ${UNVERIFIED_LIMITS.applicants} people. This one has ${held}`, ["unverified"]);
    }
  }

  async add(actor: Actor, jobId: string, input: InviteInput): Promise<{ readonly outcome: InviteOutcome }> {
    const { job, verified } = await this.#job(actor, jobId);
    const p = person(input);
    if (typeof p === "string") throw new HireRefused("invalid", p, ["person"]);
    await this.#room(actor, job, verified, 1);
    const outcome = await this.#invite(actor, job, p, "manual");
    if (outcome === "invited") await this.#o.recordAudit(actor, "hire.invited", jobId, { count: 1 });
    return { outcome };
  }

  /** A sheet with `name`, `email` and, if known, `phone`. A dry run checks it and invites nobody. */
  async import(actor: Actor, jobId: string, csv: string, dryRun: boolean): Promise<InviteReport> {
    const { job, verified } = await this.#job(actor, jobId);
    const { people, problems } = readSheet(csv);
    const report = { dryRun, ready: people.length, invited: 0, alreadyInvited: 0, alreadyApplied: 0, problems };
    if (problems.length > 0) return { ...report, ready: 0 };
    await this.#room(actor, job, verified, people.length);
    if (dryRun) return report;
    const count: Record<InviteOutcome, number> = { invited: 0, already_invited: 0, already_applied: 0 };
    try {
      for (const p of people) count[await this.#invite(actor, job, p, "import")]++;
    } finally {
      // Also when it stops half way: who was invited stays invited, and sending the sheet again goes on from there.
      if (count.invited > 0) await this.#o.recordAudit(actor, "hire.invited", jobId, { count: count.invited });
    }
    return { ...report, invited: count.invited, alreadyInvited: count.already_invited, alreadyApplied: count.already_applied };
  }

  /** The invitations waiting for a signed-in candidate, whose company still takes applications for the job. */
  async mine(account: CandidateAccount): Promise<readonly MyInvitation[]> {
    const out: MyInvitation[] = [];
    for (const w of await this.#o.store.waiting(account.id, this.#claims.of("", canonicalEmail(account.email)))) {
      const org = await this.#o.identity.getOrganisation(toOrgId(w.orgId));
      if (org === null || org.suspended !== null || w.jobStatus !== "open" || w.jobCode === null) continue;
      out.push({
        id: w.applicationId,
        company: { name: org.name, publicId: org.publicId, verified: org.verified !== null },
        job: { title: w.jobTitle, code: w.jobCode },
        invitedAt: w.invitedAt,
      });
    }
    return out;
  }
}

function readSheet(csv: string): { readonly people: readonly Person[]; readonly problems: readonly InviteProblem[] } {
  const [header, ...body] = parseCsv(csv);
  const one = (message: string) => ({ people: [], problems: [{ row: 1, message }] });
  if (header === undefined || body.length === 0) return one("The sheet has no people in it.");
  if (body.length > MAX_INVITES) return one(`At most ${MAX_INVITES} people in one sheet.`);
  const columns = header.map((h) => h.trim().toLowerCase());
  const at = { name: columns.indexOf("name"), email: columns.indexOf("email"), phone: columns.findIndex((c) => c === "phone" || c === "mobile") };
  if (at.name === -1 || at.email === -1) return one('The first row needs the columns "name" and "email" ("phone" if you have it).');
  const people: Person[] = [];
  const problems: InviteProblem[] = [];
  const seen = new Map<string, number>();
  body.forEach((cells, i) => {
    const row = i + 2;
    const p = person({ name: cells[at.name] ?? "", email: cells[at.email] ?? "", phone: at.phone === -1 ? null : cells[at.phone] });
    if (typeof p === "string") return problems.push({ row, message: p });
    const key = canonicalEmail(p.email);
    const before = seen.get(key);
    if (before !== undefined) return problems.push({ row, message: `"${p.email}" is also on row ${before}.` });
    seen.set(key, row);
    return people.push(p);
  });
  return { people, problems };
}
