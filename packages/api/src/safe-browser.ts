import { createHmac } from "node:crypto";
import { orgId as toOrgId, examId as toExamId, type AttemptId, type OrgId } from "@parikshaa/core";
import { staffScope, type CandidateAccount, type CandidateStore, type LedgerStore, type SafeBrowserEntry, type SafeBrowserStore } from "@parikshaa/store";
import { type AttemptClaims, type AttemptTokens } from "./auth.js";
import type { Briefing, InvitationService } from "./invitation-service.js";
import { configKey, keyHash, sameHash, sebFile, sebSettings } from "./seb-config.js";
import { AttemptError, Forbidden, isContestExam, type ExamService } from "./service.js";
import { can, type Actor } from "./staff-auth.js";

/**
 * Tests that open only in Safe Exam Browser (row 108; docs/F1-GO-LIVE-PLAN.md
 * §6.4; docs/HIRE-V2.md §10 M6), for a company's test and an institution's
 * exam alike. SEB is a free program for Windows, macOS and iPad, made with
 * universities, that shows one site full screen and keeps other programs,
 * screenshots and virtual machines away while it runs.
 *
 * A candidate who opens the test in another browser is shown how to open it
 * in SEB. For that they are given a configuration of their own: a link that
 * opens SEB, or a file. It starts at a page of ours that carries their way in,
 * once, for a quarter of an hour. Because that address is in the
 * configuration, its Configuration Key is theirs alone. SEB hashes the key
 * with each address and says so by header or, where the system does not let it
 * add headers, to the page; the server works the same hash out and compares,
 * for the way in and for every request of the attempt after it, until the
 * attempt is over.
 *
 * It is a lock on the computer the test is on, checked by its settings. It
 * says nothing of another device or another person in the room, and no page of
 * ours says that it finds a hidden window (M6): what is said of it is in
 * `SafeBrowserGuide.tsx` and the console's `SafeBrowser.tsx`.
 */

export const ENTRY_MS = 15 * 60_000;
/** Openings are kept this long after they were made, for a question about one. */
export const KEEP_MS = 90 * 86_400_000;
const FRESH_MS = 10_000;

/** SEB's own header: a hash of the request's address and the key. */
export const SEB_HEADER = "x-safeexambrowser-configkeyhash";
/** What SEB told the page (its JavaScript API), sent on by the page: the hash, and the page's address it is of. */
export const PAGE_HASH_HEADER = "x-parikshaa-seb-hash";
export const PAGE_URL_HEADER = "x-parikshaa-seb-page";

export class SafeBrowserRequired extends Error {
  constructor() {
    super("This test opens in Safe Exam Browser");
    this.name = "SafeBrowserRequired";
  }
}

/** A way in that is wrong, late or used. */
export class EntryGone extends Error {
  constructor() {
    super("This way into the test was used or is too old: open the test again from where you started");
    this.name = "EntryGone";
  }
}

/** What a request says of the browser it comes from. */
export interface SebProof {
  /** The request's path and query, as this server has it (no `/api`). */
  readonly path: string;
  readonly header: string | undefined;
  readonly pageHash: string | undefined;
  readonly pageUrl: string | undefined;
}

export interface SafeBrowserSetting {
  readonly required: boolean;
  /** Why it cannot be turned on for this exam as it is; null: it can. */
  readonly problem: string | null;
}

export interface EntryView {
  /** Opens Safe Exam Browser, if it is installed. */
  readonly open: string;
  /** The same as a file, for a computer that does not know the link. */
  readonly file: string;
  readonly expiresAt: string;
}

export interface SafeBrowserOptions {
  readonly store: SafeBrowserStore;
  readonly exams: ExamService;
  readonly ledger: Pick<LedgerStore, "loadExam">;
  readonly invitations: () => InvitationService;
  readonly tokens: AttemptTokens;
  readonly accounts: Pick<CandidateStore, "account">;
  /** A job's test, opened as its applicant opens it: every check of Hire's again. */
  readonly hire: () => {
    invitationOf(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<string>;
    startSafely(account: CandidateAccount, orgId: OrgId, applicationId: string, page: OpenPage): Promise<{ readonly token: string; readonly attemptId: string; readonly resumed: boolean }>;
  };
  readonly secret: string;
  readonly publicUrl: string;
  readonly attemptTtlSeconds: number;
  readonly now?: () => number;
  readonly newId?: () => string;
}

export interface OpenPage {
  readonly consent?: { readonly noticeVersion: number } | undefined;
  readonly camera?: boolean | undefined;
  readonly ip: string;
  readonly userAgent: string;
}

export class SafeBrowserService {
  readonly #o: SafeBrowserOptions;
  readonly #key: Buffer;
  readonly #origin: string;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #required = new Map<string, { readonly at: number; readonly required: boolean }>();
  readonly #sittings = new Map<string, { readonly at: number; readonly entry: SafeBrowserEntry | null }>();

  constructor(o: SafeBrowserOptions) {
    this.#o = o;
    this.#key = createHmac("sha256", o.secret).update("parikshaa-safe-browser").digest();
    this.#origin = o.publicUrl.replace(/\/$/, "");
    this.#now = o.now ?? (() => Date.now());
    this.#newId = o.newId ?? (() => crypto.randomUUID());
  }

  // --- the setting -----------------------------------------------------------------------

  async #exam(orgId: OrgId, examId: string) {
    const exam = await this.#o.ledger.loadExam(staffScope(orgId), toExamId(examId));
    if (exam === null) throw new AttemptError("not_found", `No such exam: ${examId}`);
    return exam;
  }

  async #problem(actor: Actor, examId: string): Promise<string | null> {
    const exam = await this.#exam(actor.orgId, examId);
    if (isContestExam(exam)) return "A proctored contest opens in its own page, not in Safe Exam Browser";
    // SEB keeps the screen from being captured, by the page as by anyone.
    if (exam.policy.proctoring?.screenShare === true) return "Turn off sharing the whole screen in this test's proctoring first: Safe Exam Browser does not let the screen be shared";
    const sitting = (await this.#o.exams.listAttempts(actor, toExamId(examId))).some((a) => a.state === "in_progress");
    return sitting ? "Someone is sitting this test now: turn it on once they have finished" : null;
  }

  async setting(actor: Actor, examId: string): Promise<SafeBrowserSetting> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    const required = await this.#o.store.required(actor.orgId, examId);
    return { required, problem: required ? null : await this.#problem(actor, examId) };
  }

  async set(actor: Actor, examId: string, required: boolean): Promise<SafeBrowserSetting> {
    if (!can(actor, "exam:write")) throw new Forbidden("exam:write");
    const problem = required && !(await this.#o.store.required(actor.orgId, examId)) ? await this.#problem(actor, examId) : (await this.#exam(actor.orgId, examId), null);
    if (problem !== null) throw new AttemptError("invalid_state", problem);
    await this.#o.store.setRequired(actor.orgId, examId, required, actor.id, new Date(this.#now()));
    this.#required.delete(`${actor.orgId}/${examId}`);
    await this.#o.exams.recordAudit(actor, "exam.safe_browser_set", examId, { required });
    return this.setting(actor, examId);
  }

  /** Whether an exam opens only in SEB. Read again within ten seconds of a change. */
  async required(orgId: OrgId, examId: string): Promise<boolean> {
    const key = `${orgId}/${examId}`;
    const kept = this.#required.get(key);
    if (kept !== undefined && this.#now() - kept.at < FRESH_MS) return kept.required;
    const required = await this.#o.store.required(orgId, examId);
    if (this.#required.size > 5_000) this.#required.clear();
    this.#required.set(key, { at: this.#now(), required });
    return required;
  }

  // --- the proof ---------------------------------------------------------------------------

  #ticket(orgId: string, id: string): string {
    const body = `${orgId}.${id}`;
    return `${body}.${createHmac("sha256", this.#key).update(body).digest("base64url").slice(0, 32)}`;
  }

  #startUrl(orgId: string, id: string): string {
    return `${this.#origin}/seb?entry=${encodeURIComponent(this.#ticket(orgId, id))}`;
  }

  /** Whether the request comes from a browser that runs with this entry's settings, by either of SEB's two ways. */
  #proved(orgId: string, entry: SafeBrowserEntry, proof: SebProof): boolean {
    if (proof.header !== undefined && sameHash(proof.header, keyHash(`${this.#origin}/api${proof.path}`, entry.configKey))) return true;
    const start = this.#startUrl(orgId, entry.id);
    // The page is the one the entry starts at, and no other: a hash of any other address is no proof.
    return proof.pageHash !== undefined && proof.pageUrl?.split("#", 1)[0] === start && sameHash(proof.pageHash, keyHash(start, entry.configKey));
  }

  /** The way in a ticket names, asked for in SEB with its settings. */
  async #entry(ticket: string, proof: SebProof): Promise<{ readonly orgId: OrgId; readonly entry: SafeBrowserEntry }> {
    const found = await this.#find(ticket);
    if (!this.#proved(found.orgId, found.entry, proof)) throw new SafeBrowserRequired();
    return found;
  }

  async #find(ticket: string): Promise<{ readonly orgId: OrgId; readonly entry: SafeBrowserEntry }> {
    const [org, id, ...rest] = ticket.split(".");
    if (org === undefined || id === undefined || rest.length !== 1 || !sameHash(createHmac("sha256", this.#key).update(ticket).digest("hex"), createHmac("sha256", this.#key).update(this.#ticket(org, id)).digest("hex"))) throw new EntryGone();
    const orgId = toOrgId(org);
    const entry = await this.#o.store.entry(orgId, id);
    if (entry === null || entry.opened || Date.parse(entry.expiresAt) <= this.#now()) throw new EntryGone();
    return { orgId, entry };
  }

  // --- a way in ------------------------------------------------------------------------------

  async #make(orgId: OrgId, examId: string, to: Pick<SafeBrowserEntry, "invitationId" | "attemptId" | "applicationId" | "candidateId">): Promise<EntryView> {
    if (!(await this.#o.store.required(orgId, examId))) throw new AttemptError("invalid_state", "This test opens in any browser");
    const id = this.#newId();
    const now = this.#now();
    const expiresAt = new Date(now + ENTRY_MS).toISOString();
    await this.#o.store.add(orgId, { ...to, id, examId, configKey: configKey(sebSettings(this.#origin, this.#startUrl(orgId, id))), expiresAt }, new Date(now));
    const file = `${this.#origin}/api/safe-browser/config?entry=${encodeURIComponent(this.#ticket(orgId, id))}`;
    // seb: and sebs: are http: and https: to SEB, which fetches the file itself.
    return { open: file.replace(/^http/, "seb"), file, expiresAt };
  }

  /** For who holds an invitation's link. */
  async forInvitation(code: string): Promise<EntryView> {
    const { orgId, examId, invitationId } = await this.#o.invitations().named(code);
    return this.#make(orgId, examId, { invitationId, attemptId: null, applicationId: null, candidateId: null });
  }

  /** For an applicant, signed in, whose application it has been found to be. */
  async forApplicant(orgId: OrgId, account: CandidateAccount, applicationId: string): Promise<EntryView> {
    const invitationId = await this.#o.hire().invitationOf(account, orgId, applicationId);
    return this.#make(orgId, await this.#o.invitations().examOf(orgId, invitationId), { invitationId, attemptId: null, applicationId, candidateId: account.id });
  }

  /** For who holds an attempt's token and no invitation: one begun by staff, or from a college's own system. */
  forAttempt(claims: AttemptClaims): Promise<EntryView> {
    return this.#make(claims.orgId, claims.examId, { invitationId: null, attemptId: claims.attemptId, applicationId: null, candidateId: null });
  }

  /** The configuration SEB fetches. A server that has changed its settings since answers as for an old one. */
  async file(ticket: string): Promise<string> {
    const { orgId, entry } = await this.#find(ticket);
    const settings = sebSettings(this.#origin, this.#startUrl(orgId, entry.id));
    if (configKey(settings) !== entry.configKey) throw new EntryGone();
    return sebFile(settings);
  }

  // --- in SEB -----------------------------------------------------------------------------------

  /** What the way in opens: `null`, an attempt that has begun, with nothing to read before it. */
  async briefing(ticket: string, proof: SebProof): Promise<Briefing | null> {
    const { orgId, entry } = await this.#entry(ticket, proof);
    return entry.invitationId === null ? null : this.#o.invitations().briefing(this.#o.invitations().hireCode(orgId, entry.invitationId));
  }

  /** Open the test, once: its refusals (the notice, the camera, the window) are the invitation's own, and leave the way in as it was. */
  async open(ticket: string, proof: SebProof, page: OpenPage): Promise<{ readonly token: string; readonly attemptId: string; readonly resumed: boolean }> {
    const { orgId, entry } = await this.#entry(ticket, proof);
    const opened = await this.#openAs(orgId, entry, page);
    if (!(await this.#o.store.open(orgId, entry.id, opened.attemptId, new Date(this.#now())))) throw new EntryGone();
    this.#sittings.delete(`${orgId}/${opened.attemptId}`);
    return opened;
  }

  async #openAs(orgId: OrgId, entry: SafeBrowserEntry, page: OpenPage) {
    if (entry.applicationId !== null && entry.candidateId !== null) {
      const account = await this.#o.accounts.account(entry.candidateId);
      if (account === null) throw new EntryGone();
      return this.#o.hire().startSafely(account, orgId, entry.applicationId, page);
    }
    if (entry.invitationId !== null) {
      return this.#o.invitations().redeem(this.#o.invitations().hireCode(orgId, entry.invitationId), page.consent, page.camera, page.ip, page.userAgent, { viaSafeBrowser: true });
    }
    const attemptId = entry.attemptId as AttemptId;
    const candidateId = await this.#o.exams.candidateOf(orgId, attemptId);
    const token = await this.#o.tokens.issue({ orgId, attemptId, examId: toExamId(entry.examId), candidateId }, this.#o.attemptTtlSeconds);
    return { token, attemptId, resumed: true };
  }

  /** Whether opening an invitation must wait for SEB: not once its attempt is over, which may be read anywhere. */
  async holds(orgId: OrgId, examId: string, attemptId: string | null): Promise<boolean> {
    return (await this.required(orgId, examId)) && (attemptId === null || (await this.#o.exams.isOpen(orgId, attemptId as AttemptId)));
  }

  /**
   * Each request of an attempt: from the SEB it was opened in, by its
   * settings, while the attempt is open. Throws {@link SafeBrowserRequired}.
   */
  async check(claims: AttemptClaims, proof: SebProof): Promise<void> {
    if (!(await this.required(claims.orgId, claims.examId))) return;
    const key = `${claims.orgId}/${claims.attemptId}`;
    let sitting = this.#sittings.get(key);
    if (sitting === undefined || this.#now() - sitting.at >= FRESH_MS) {
      sitting = { at: this.#now(), entry: await this.#o.store.sitting(claims.orgId, claims.attemptId) };
      if (this.#sittings.size > 20_000) this.#sittings.clear();
      this.#sittings.set(key, sitting);
    }
    if (sitting.entry !== null && this.#proved(claims.orgId, sitting.entry, proof)) return;
    if (await this.#o.exams.isOpen(claims.orgId, claims.attemptId)) throw new SafeBrowserRequired();
  }

  /** Old openings, and those of erased applications (S3): with Hire's hourly sweep. */
  async sweep(orgId: OrgId): Promise<number> {
    return this.#o.store.sweep(orgId, new Date(this.#now() - KEEP_MS));
  }
}
