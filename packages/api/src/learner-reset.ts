import { randomBytes } from "node:crypto";
import type { LearnConfig, OrgId } from "@parikshaa/core";
import { LearnAccountStore, LearnerResetStore, PracticeStore, type Learner, type OutboxItem, type PracticeSite, type SqlExecutor } from "@parikshaa/store";
import type { ItemHandler, Mailer } from "./delivery.js";
import { sessionId } from "./learn-account.js";
import { isPlainEmailAddress, withoutTrailingSlashes } from "./linear-text.js";
import { PracticeError, type LearnerSession, type PracticeService, type SignInFrom } from "./practice.js";
import { digest, hashPassword, WeakPassword } from "./staff-auth.js";

/**
 * A practice learner's forgotten password (audit row 146(1); migration 0113): ask with an address, get a link by mail,
 * set a new password. Staff have their own (staff-security.ts); no staff member can set or see a learner's.
 *
 * The rule under it is the one practice-identity.ts already has: an account belongs to whoever holds its address. Signing
 * in with Google says so (the account with the address Google vouches for opens, whichever way it was made); a
 * confirmation link confirms it only for whoever is signed in to it, and sends anyone else here. So the link goes only to the address stored with the account, and using it:
 *
 * - confirms the address, as a confirmation link does. An account whose address was never confirmed may be reset: if
 *   someone else signed up with it, its owner takes it over, and that person's password and sessions end;
 * - gives an account made with Google (no password: "!") its first password. Whoever reads that mailbox could already
 *   open it with Google, so nothing new is given to anyone, and a learner whose site turned Google off is not shut out.
 *   Google goes on working beside it; the mail says the account had no password, so a surprise is noticed;
 * - asks nothing about age: signing in does not either. The guardian's consent a contest needs is asked there.
 *
 * An erased account, or a closed site's, gets no mail. A learner account cannot be blocked by staff; were one, `request`
 * in learner-reset-store.ts is where it would be left out.
 *
 * Nobody learns which addresses have accounts: every address gets one answer, after the same time (`request`).
 * The token is made when the mail is sent and kept as a hash only; it is in the mail and the learner's browser, in the
 * address's fragment, which browsers send to no server and put in no Referer.
 */

export const LEARNER_RESET_MINUTES = 60;
const MINUTE_MS = 60_000;
/**
 * Links an account may be sent, however many servers and networks ask: this many in a day, then one in `SPACED_MS`, so
 * that nobody fills a learner's mailbox by asking all day, and nobody shuts the learner out by asking first. Unsaid: an
 * answer that said so would say that there is an account. The routes' own limit, for any address, says so.
 */
const RESETS_PER_DAY = 6;
const SPACED_MS = 3 * 60 * MINUTE_MS;
const DAY_MS = 24 * 60 * MINUTE_MS;
/** Every ask is answered this long after it came. */
const ANSWER_MS = 400;

/** The page a mailed link opens, below the site's address (web learn/LearnReset.tsx). */
export const RESET_PAGE = "reset-password";
export const FORGOT_PAGE = "forgot-password";

export class LearnerReset {
  readonly #store: LearnerResetStore;
  readonly #accounts: LearnAccountStore;
  readonly #learners: PracticeStore;
  readonly #practice: Pick<PracticeService, "siteFor" | "sessionFor">;
  readonly #settings: (orgId: OrgId) => Promise<Pick<LearnConfig, "supportEmail">>;
  readonly #publicUrl: string;
  readonly #mailer: Mailer | null;
  readonly #onVerified: (orgId: OrgId, learner: { readonly id: string; readonly email: string }) => Promise<unknown>;
  readonly #now: () => number;
  readonly #pause: (ms: number) => Promise<unknown>;
  readonly #warn: (line: string) => void;

  constructor(options: {
    readonly sql: SqlExecutor;
    readonly practice: Pick<PracticeService, "siteFor" | "sessionFor">;
    readonly settings: (orgId: OrgId) => Promise<Pick<LearnConfig, "supportEmail">>;
    readonly publicUrl: string;
    readonly mailer?: Mailer | null;
    /** Told when using a link confirmed an address, as following a confirmation link is. */
    readonly onVerified?: (orgId: OrgId, learner: { readonly id: string; readonly email: string }) => Promise<unknown>;
    readonly now?: () => number;
    /** How an ask's time is waited out; a test's own. */
    readonly pause?: (ms: number) => Promise<unknown>;
    /** A line in the server's log. Never a name, an address or a token. */
    readonly warn?: (line: string) => void;
  }) {
    this.#store = new LearnerResetStore(options.sql);
    this.#accounts = new LearnAccountStore(options.sql);
    this.#learners = new PracticeStore(options.sql);
    this.#practice = options.practice;
    this.#settings = options.settings;
    this.#publicUrl = withoutTrailingSlashes(options.publicUrl);
    this.#mailer = options.mailer ?? null;
    this.#onVerified = options.onVerified ?? (async () => undefined);
    this.#now = options.now ?? (() => Date.now());
    this.#pause = options.pause ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
    this.#warn = options.warn ?? (() => undefined);
  }

  /** Whether this server sends mail: without it there is no reset, and no page offers one. */
  get on(): boolean {
    return this.#mailer !== null;
  }

  /** What the sign-in page is told: that a password can be reset, and the site's help address for when it cannot. */
  async options(site: PracticeSite): Promise<{ readonly passwordReset: boolean; readonly helpEmail: string | null }> {
    return { passwordReset: this.on, helpEmail: (await this.#settings(site.orgId)).supportEmail };
  }

  /**
   * Ask for a link. Says nothing, by its answer or its time, of whether the address has an account: an account takes
   * more writes, so the answer waits for the clock and not for them. On a slow database they end after it.
   */
  async request(site: PracticeSite, email: string): Promise<void> {
    if (!isPlainEmailAddress(email.trim()) || email.includes("\0")) throw new PracticeError("invalid", "That is not an email address");
    const now = this.#now();
    let failed: { readonly error: unknown } | null = null;
    let answered = false;
    void this.#store.request(site.orgId, email, new Date(now), new Date(now - DAY_MS), RESETS_PER_DAY, new Date(now - SPACED_MS)).catch((error: unknown) => {
      failed = { error };
      if (answered) this.#missed("a link asked for", error);
    });
    await this.#pause(ANSWER_MS);
    answered = true;
    // Known in time (the database is down): said, so that nobody waits for a mail that is not coming.
    if (failed !== null) throw (failed as { readonly error: unknown }).error;
  }

  /**
   * Set a new password with a link and sign the learner in. "dead": the link was used, replaced or ran out (or never
   * was). Every session they had has ended.
   */
  async complete(site: PracticeSite, token: string, password: string, from: Omit<SignInFrom, "method">): Promise<LearnerSession | "dead" | "weak"> {
    const tokenHash = digest(token);
    // Before the slow hash, so that guesses cost this server little.
    if (!(await this.#store.usable(site.orgId, tokenHash, new Date(this.#now())))) return "dead";
    let hash: string;
    try {
      hash = await hashPassword(password);
    } catch (error) {
      if (error instanceof WeakPassword) return "weak";
      throw error;
    }
    const done = await this.#store.complete(site.orgId, tokenHash, hash, new Date(this.#now()));
    if (done === null) return "dead";
    // The password is changed: nothing below may tell the learner that it is not.
    await this.#accounts.endSignIns(site.orgId, done.learner.id, done.ended.map(sessionId), "password_changed").catch((error: unknown) => this.#missed("the sign-in history", error));
    if (done.newlyVerified) await this.#onVerified(site.orgId, done.learner).catch((error: unknown) => this.#missed("what a confirmed address is owed", error));
    return this.#practice.sessionFor(done.learner, { ...from, method: "password" }, { proved: true });
  }

  #missed(what: string, error: unknown): void {
    this.#warn(`Learner password reset: ${what} was not written (${error instanceof Error ? error.name : typeof error})`);
  }

  /* ---------------- the mails (the outbox's learner_email) ---------------- */

  /** Whether an outbox item is one of this file's. */
  static owns(item: Pick<OutboxItem, "purpose">): boolean {
    return item.purpose === "password_reset" || item.purpose === "password_changed";
  }

  readonly mail: ItemHandler = (item: OutboxItem) => (item.purpose === "password_reset" ? this.#resetMail(item) : this.#changedMail(item));

  readonly #resetMail: ItemHandler = async (item) => {
    const orgId = item.orgId as OrgId;
    if (this.#mailer === null) return { skip: "Email is not configured" };
    const id = String(item.subject["resetId"] ?? "");
    const asked = await this.#store.pending(orgId, id);
    if (asked === null) return { skip: "The link was replaced, or is not needed any more" };
    if (Date.parse(asked.requestedAt) + LEARNER_RESET_MINUTES * MINUTE_MS <= this.#now()) return { skip: "Asked for too long ago" };
    const found = await this.#to(orgId, asked.learnerId);
    if ("skip" in found) return found;
    const { site, learner } = found;
    const password = await this.#accounts.passwordHash(orgId, learner.id);
    // Made here, so that nothing before this mail holds it; the mail tried again carries a new one and this one dies.
    // Hex: a mail program that finds the link in plain text cannot leave a last "-" or "_" out of it.
    const token = randomBytes(32).toString("hex");
    if (!(await this.#store.issue(orgId, id, digest(token), new Date(this.#now() + LEARNER_RESET_MINUTES * MINUTE_MS)))) return { skip: "The link was replaced, or is not needed any more" };
    const link = `${this.#publicUrl}/practice/${site.slug}/${RESET_PAGE}#token=${token}`;
    const first = password?.hash === "!";
    // An address nobody confirmed may be a stranger's, and the name typed by someone else.
    const greeting = hello(learner.emailVerified ? learner.name : "");
    const lead = first
      ? `Someone asked to set a password for your account at ${site.title}. You signed up with Google, so this account has no password yet.`
      : `Someone asked to reset the password for your account at ${site.title}.`;
    const after = `The link works once, for ${LEARNER_RESET_MINUTES} minutes, and signs you out everywhere else.`;
    const ignore = first ? "If it was not you, ignore this email: nothing has changed." : "If it was not you, ignore this email: your password has not changed.";
    await this.#mailer.send({
      to: learner.email,
      subject: `${first ? "Set a password" : "Reset your password"} for ${site.title}`,
      text: [greeting, "", lead, "If it was you, choose a new password here:", link, "", after, ignore].join("\n"),
      html: `<p>${escape(greeting)}</p><p>${escape(lead)}</p><p>If it was you, <a href="${escape(link)}">choose a new password</a>.</p><p>${escape(after)}</p><p>${escape(ignore)}</p>`,
    });
    return "sent";
  };

  readonly #changedMail: ItemHandler = async (item) => {
    const orgId = item.orgId as OrgId;
    if (this.#mailer === null) return { skip: "Email is not configured" };
    const found = await this.#to(orgId, String(item.subject["learnerId"] ?? ""));
    if ("skip" in found) return found;
    const { site, learner } = found;
    const help = (await this.#settings(orgId)).supportEmail;
    const again = `${this.#publicUrl}/practice/${site.slug}/${FORGOT_PAGE}`;
    const lead = `The password for your account at ${site.title} was changed with a link sent to this address. Every other device was signed out.`;
    const write = help === null ? "" : `, and write to ${help}`;
    await this.#mailer.send({
      to: learner.email,
      subject: `Your password for ${site.title} was changed`,
      text: [hello(learner.name), "", lead, "", "If it was you, there is nothing to do.", `If it was not, someone can read your email: secure your mailbox first, then set a new password${write}:`, again].join("\n"),
      html: `<p>${escape(hello(learner.name))}</p><p>${escape(lead)}</p><p>If it was you, there is nothing to do.</p><p>If it was not, someone can read your email: secure your mailbox first, then <a href="${escape(again)}">set a new password</a>${escape(write)}.</p>`,
    });
    return "sent";
  };

  /** Who a mail goes to and from which site, or why it goes to nobody. */
  async #to(orgId: OrgId, learnerId: string): Promise<{ readonly learner: Learner; readonly site: PracticeSite } | { readonly skip: string }> {
    const [learner, site] = await Promise.all([this.#learners.learnerById(orgId, learnerId), this.#practice.siteFor(orgId)]);
    if (learner === null) return { skip: "The account is gone" };
    if (site === null || !site.open) return { skip: "The site is closed" };
    return { learner, site };
  }
}

const hello = (name: string) => (name.trim() === "" ? "Hello," : `Hello ${name.trim()},`);
const escape = (text: string) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
