import { type OrgId, orgId as toOrgId } from "@parikshaa/core";
import { invitedBefore, staffScope, type CandidateAccount, type CandidateStore, type ErasedReason, type HireCompany, type HirePrivacyStore, type IdentityStore, type PrivacyStore } from "@parikshaa/store";
import { inspectPicture } from "./content-media-inspect.js";
import { HireRefused } from "./hire.js";
import { withoutHidden } from "./picture-clean.js";
import { Forbidden } from "./service.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * Erasing and keeping applications (docs/HIRE-V2.md §10 S3, S8, S9, F4, B18–B20;
 * H2d): one way to erase, used when a candidate deletes their account, when an
 * application's time is up, and by Parikshaa's operator (H7).
 */

/** Kept this long after the decision when the company has said nothing (F4). */
export const DEFAULT_KEEP_DAYS = 180;
/** A withdrawn application, and an invitation nobody took up, go within this many days (S8). */
export const SHORT_KEEP_DAYS = 30;
/** A job this far past its last day to apply closes itself (S9). */
export const STALE_JOB_DAYS = 90;
export const KEEP_DAYS = { min: 30, max: 3650 } as const;

/** Erasures of one organisation in one sweep; the rest wait for the next hour. */
const BATCH = 200;

/** How long a company keeps applications: its own period for hiring, else its privacy setting's, else 180 days (F4). */
export async function hireKeepDays(orgId: OrgId, retention: Pick<HirePrivacyStore, "keepDays">, privacy: Pick<PrivacyStore, "get">): Promise<number> {
  const own = await retention.keepDays(orgId);
  return keepDaysOf(own, own === null ? await privacy.get(staffScope(orgId)) : null);
}

/** The same, from what was read already: the company's own period for hiring, and its privacy settings. */
export const keepDaysOf = (own: number | null, privacy: { readonly retentionDays: number | null } | null): number => own ?? privacy?.retentionDays ?? DEFAULT_KEEP_DAYS;

export interface HireSettings {
  /** What applies now, and what a notice says. */
  readonly keepDays: number;
  /** The company's own choice, or null while it follows its privacy setting. */
  readonly ownKeepDays: number | null;
  readonly company: HireCompany;
}

/** What a company says once for all its jobs. */
export interface CompanyInput {
  readonly line: string;
  readonly replyTo: string | null;
  readonly rejectionLine: string;
  readonly videoDays: number | null;
}
export const COMPANY_LIMITS = { line: 200, rejectionLine: 500, logoBytes: 100 * 1024, logoSide: 256, logoMostSide: 2048 } as const;

export interface HirePrivacyOptions {
  readonly store: HirePrivacyStore;
  readonly accounts: CandidateStore;
  readonly identity: IdentityStore;
  readonly privacy: PrivacyStore;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  /** Erase the tests and interviews of applications erased before (S3): every one of an organisation's still left. */
  readonly eraseHeld?: (orgId: OrgId) => Promise<unknown>;
  /** A step that failed, for the operator: its kind only, never its message, which can quote a row. */
  readonly warn?: (message: string) => void;
  readonly now?: () => number;
}

const kindOf = (error: unknown) => (error instanceof Error ? error.name : typeof error);

export class HirePrivacy {
  readonly #o: HirePrivacyOptions;
  readonly #now: () => number;

  constructor(o: HirePrivacyOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  #require(actor: Actor, permission: Permission): void {
    if (!can(actor, permission)) throw new Forbidden(permission);
  }

  // --- the company's setting ----------------------------------------------------------

  async settings(actor: Actor): Promise<HireSettings> {
    this.#require(actor, "hire:review");
    return { keepDays: await hireKeepDays(actor.orgId, this.#o.store, this.#o.privacy), ownKeepDays: await this.#o.store.keepDays(actor.orgId), company: await this.#o.store.company(actor.orgId) };
  }

  async saveCompany(actor: Actor, input: CompanyInput): Promise<HireSettings> {
    this.#require(actor, "hire:manage");
    const line = input.line.replace(/\s+/g, " ").trim();
    const rejectionLine = input.rejectionLine.trim();
    const problems: string[] = [];
    if (line.length > COMPANY_LIMITS.line) problems.push(`Keep the line for candidates under ${COMPANY_LIMITS.line} characters.`);
    if (rejectionLine.length > COMPANY_LIMITS.rejectionLine) problems.push(`Keep the line for rejection mails under ${COMPANY_LIMITS.rejectionLine} characters.`);
    if (input.videoDays !== null && (!Number.isInteger(input.videoDays) || input.videoDays < 1 || input.videoDays > 180)) problems.push("Keep recorded interviews between 1 and 180 days.");
    if (problems.length > 0) throw new HireRefused("invalid", "The settings cannot be saved as they are", problems);
    await this.#o.store.saveCompany(actor.orgId, { line, replyTo: input.replyTo, rejectionLine, videoDays: input.videoDays }, new Date(this.#now()));
    await this.#o.recordAudit(actor, "hire.company_saved", actor.orgId, { videoDays: input.videoDays });
    return this.settings(actor);
  }

  /** A square picture, read from its bytes and not its name, kept without what is hidden in it: anyone may open it. Null takes the logo away. */
  async setLogo(actor: Actor, bytes: Uint8Array | null): Promise<HireSettings> {
    this.#require(actor, "hire:manage");
    if (bytes === null) await this.#o.store.setLogo(actor.orgId, null, new Date(this.#now()));
    else {
      const wrong = (says: string) => new HireRefused("invalid", says, ["logo"]);
      if (bytes.length > COMPANY_LIMITS.logoBytes) throw wrong(`Choose a logo under ${COMPANY_LIMITS.logoBytes / 1024} KB`);
      const read = inspectPicture(bytes);
      if (!read.ok) throw wrong(`The logo ${read.message}`);
      const { width, height, mime } = read.header;
      if (mime !== "image/png" && mime !== "image/jpeg" && mime !== "image/webp") throw wrong("Choose a PNG, JPEG or WebP picture");
      if (Math.min(width, height) < COMPANY_LIMITS.logoSide || Math.abs(width - height) > 0.02 * Math.max(width, height)) throw wrong(`Choose a square logo, at least ${COMPANY_LIMITS.logoSide} px a side: this is ${width} × ${height}`);
      // A small file can still open into a very large picture, on every candidate's phone.
      if (Math.max(width, height) > COMPANY_LIMITS.logoMostSide) throw wrong(`Choose a logo of at most ${COMPANY_LIMITS.logoMostSide} px a side: this is ${width} × ${height}`);
      await this.#o.store.setLogo(actor.orgId, { mime, bytes: withoutHidden(bytes) }, new Date(this.#now()));
    }
    await this.#o.recordAudit(actor, "hire.logo_saved", actor.orgId, { removed: bytes === null });
    return this.settings(actor);
  }

  /** Changes the period for new applications, and for old ones only if it is shorter than they were told (B19). */
  async saveSettings(actor: Actor, input: { readonly keepDays: number | null }): Promise<HireSettings> {
    this.#require(actor, "hire:manage");
    const days = input.keepDays;
    if (days !== null && (!Number.isInteger(days) || days < KEEP_DAYS.min || days > KEEP_DAYS.max)) {
      throw new HireRefused("invalid", `Keep applications between ${KEEP_DAYS.min} and ${KEEP_DAYS.max} days`, ["keep_days"]);
    }
    await this.#o.store.setKeepDays(actor.orgId, days);
    await this.#o.recordAudit(actor, "hire.settings_saved", actor.orgId, { keepDays: days });
    return this.settings(actor);
  }

  // --- erasing (S3) -------------------------------------------------------------------

  async eraseApplication(orgId: OrgId, applicationId: string, reason: ErasedReason): Promise<boolean> {
    const erased = await this.#o.store.erase(orgId, applicationId, reason, new Date(this.#now()));
    // Their tests and interviews go with it; one still being written goes at a later sweep.
    if (erased) await this.#o.eraseHeld?.(orgId);
    return erased;
  }

  /**
   * Every application a candidate made, at every company, before their account
   * goes. Each organisation's is a change of its own; if one fails, the error
   * stops the account's deletion, and asking again goes on from there.
   */
  async eraseCandidate(account: Pick<CandidateAccount, "id">): Promise<number> {
    let erased = 0;
    for (const link of await this.#o.accounts.links(account.id)) {
      if (await this.eraseApplication(toOrgId(link.orgId), link.applicationId, "account_deleted")) erased++;
    }
    return erased;
  }

  // --- the hourly sweep (S9, F4) --------------------------------------------------------

  /** Close stale jobs, end invitations nobody took up, and erase what has been kept long enough. */
  async sweep(): Promise<{ readonly erased: number; readonly lapsed: number; readonly closed: number }> {
    const now = new Date(this.#now());
    const total = { erased: 0, lapsed: 0, closed: 0 };
    for (const id of await this.#o.identity.organisationIds()) {
      const org = toOrgId(id);
      try {
        total.closed += await this.#o.store.closeStale(org, now, STALE_JOB_DAYS);
        total.lapsed += await this.#o.store.lapse(org, invitedBefore(now), now);
        await this.#o.eraseHeld?.(org);
        const keepDays = await hireKeepDays(org, this.#o.store, this.#o.privacy);
        for (const applicationId of await this.#o.store.due(org, { now, keepDays, shortDays: SHORT_KEEP_DAYS }, BATCH)) {
          try {
            if (await this.eraseApplication(org, applicationId, "retention")) total.erased++;
          } catch (error) {
            this.#o.warn?.(`hire sweep: application ${applicationId} of ${org} could not be erased (${kindOf(error)})`);
          }
        }
      } catch (error) {
        this.#o.warn?.(`hire sweep: organisation ${org} failed (${kindOf(error)})`);
      }
    }
    return total;
  }
}
