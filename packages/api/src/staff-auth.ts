import { createHash, randomBytes } from "node:crypto";
import { hash as argon2Hash, verify as argon2Verify } from "@node-rs/argon2";
import type { OrgId } from "@parikshaa/core";
import type { ApiKeyRole, IdentityStore, StaffRole, StaffUser } from "@parikshaa/store";
import { addressKey } from "./address-key.js";
import type { StaffSecrets } from "./staff-secrets.js";
import { matchTotp, normaliseRecoveryCode } from "./totp.js";

/**
 * Staff authentication and authorization.
 *
 * Replaces a single shared token that every member of every institution would
 * have held. That token could not say *who* did anything, which is why the
 * ledger refused to record who set an attempt aside. With individual accounts
 * it can.
 *
 * Secrets are handled the same way throughout: generated with 32 bytes of
 * randomness, shown to the holder once, and stored only as a SHA-256 digest.
 * Passwords are hashed with argon2id at the OWASP-recommended parameters
 * (19 MiB, two passes).
 */

export type Actor =
  | {
      readonly kind: "user";
      readonly id: string;
      readonly orgId: OrgId;
      readonly role: StaffRole;
      readonly name: string;
      readonly email: string;
      /**
       * The organisation requires owners to use a second factor and this one
       * has none yet: until they set it up, nothing but that is allowed.
       */
      readonly mustEnrol2fa?: boolean;
      /**
       * An owner who signed their institution up and has not opened the link
       * sent to their address yet: they may build, but not reach anyone else.
       */
      readonly emailUnverified?: boolean;
      /**
       * The account has a second factor (an authenticator app) set up. Only
       * what a refusal says depends on it: `twoStep` is what is checked.
       */
      readonly totpEnabled?: boolean;
      /**
       * This session was opened with both factors: a sign-in that gave the
       * password and a code, or the password and the first code when the
       * factor was turned on. Publishing, reviewing, deleting and exporting
       * Learn content need it (D32); absent reads as no. The account having
       * a factor is not enough: a session opened before it was set up, or
       * through the organisation's own provider, never showed one.
       */
      readonly twoStep?: boolean;
    }
  | {
      readonly kind: "api_key";
      readonly id: string;
      readonly orgId: OrgId;
      readonly role: ApiKeyRole;
      readonly name: string;
    };

/**
 * What an actor may do.
 *
 * `exam:read` lists exams; `exam:read_key` fetches one in full, answer key
 * included. They are split because an invigilator is in the room with the
 * candidates and has no use for the key. Likewise `attempt:read` lists attempts
 * and their state, while `attempt:review` opens the evidence — probe
 * rationales, replies and verdicts.
 */
export type Permission =
  | "exam:read"
  | "exam:read_key"
  | "exam:write"
  | "attempt:start"
  | "attempt:read"
  | "attempt:review"
  | "attempt:grade"
  | "attempt:assess"
  | "attempt:void"
  | "attempt:extend"
  | "usage:read"
  | "audit:read"
  | "staff:manage"
  | "apikey:manage"
  | "org:manage"
  // Hire (docs/HIRE-V2.md §1): jobs and their rounds; reading applicants; deciding on them; offers.
  | "hire:manage"
  | "hire:review"
  | "hire:decide"
  | "hire:offer"
  // Taking interviews of applicants to the jobs one manages, checked job by job (interview-reach.ts, B47).
  | "hire:interview"
  // Learn content (F4 §3.8): read it, keys and solutions included; upload and
  // edit drafts; review a version; publish, unpublish and place it; retire or
  // purge it; export the bank. Never on the exam write permission (VS6).
  | "content:read"
  | "content:edit"
  | "content:review"
  | "content:publish"
  | "content:delete"
  | "content:export"
  // Proctored contests (docs/learn/CONTEST.md §5.1): see them and their live wall; download the board, registrations
  // and other records; download the evidence (photos, events, addresses, code, reports); decide integrity cases and
  // similarity pairs. A contest's setup, schedule and results are the content permissions; its watching, warning and
  // voiding the attempt ones.
  | "contest:read"
  | "contest:export"
  | "contest:export_evidence"
  | "integrity:decide"
  // Learn's service desk (docs/learn/ADMIN-PANEL.md §1; docs/learn/launch/tp-all/SEAM.md): hide, show and warn on what
  // learners write; approve and send the rewards they claim; read and answer what they report, and write the help pages;
  // set what engagement gives (badges, milestones, streak rules) and correct one learner's (TP2: the owner's alone).
  | "community:moderate"
  | "rewards:fulfil"
  | "support:manage"
  | "engage:manage";

const CONTENT_ALL: readonly Permission[] = ["content:read", "content:edit", "content:review", "content:publish", "content:delete", "content:export"];
const LEARN_DESK: readonly Permission[] = ["community:moderate", "rewards:fulfil", "support:manage", "engage:manage"];
const CONTEST_ALL: readonly Permission[] = ["contest:read", "contest:export", "contest:export_evidence", "integrity:decide"];

const EVERYTHING: readonly Permission[] = [
  "exam:read",
  "exam:read_key",
  "exam:write",
  "attempt:start",
  "attempt:read",
  "attempt:review",
  "attempt:grade",
  "attempt:assess",
  "attempt:void",
  "attempt:extend",
  "usage:read",
  "audit:read",
  "staff:manage",
  "apikey:manage",
  "org:manage",
  "hire:manage",
  "hire:review",
  "hire:decide",
  "hire:offer",
  "hire:interview",
  ...CONTENT_ALL,
  ...CONTEST_ALL,
  ...LEARN_DESK,
];

const HIRE_ALL: readonly Permission[] = ["hire:manage", "hire:review", "hire:decide", "hire:offer"];

const GRANTS: Record<StaffRole, ReadonlySet<Permission>> = {
  owner: new Set(EVERYTHING),
  author: new Set(["exam:read", "exam:read_key", "exam:write", "attempt:start", "attempt:read", ...HIRE_ALL, "content:read", "content:edit", "contest:read"]),
  // Watches a contest's wall, warns, pauses and answers; never voids or decides (CONTEST.md §2.3).
  invigilator: new Set(["exam:read", "attempt:start", "attempt:read", "attempt:extend", "contest:read"]),
  reviewer: new Set([
    "exam:read",
    "exam:read_key",
    "attempt:read",
    "attempt:review",
    "attempt:grade",
    "attempt:assess",
    "attempt:void",
    "hire:review",
    "hire:decide",
    // An exam marker reads Learn content as it read the exam keys; it publishes nothing (F4 §3.8).
    "content:read",
    // Decides a contest's integrity cases and similarity pairs, and downloads its evidence (CONTEST.md §2.4).
    ...CONTEST_ALL,
  ]),
  viewer: new Set(["exam:read", "attempt:read", "attempt:review", "hire:review", "contest:read"]),
  // Runs hiring end to end, the tests it sends included (P3).
  recruiter: new Set(["exam:read", "exam:write", "attempt:start", "attempt:read", "attempt:review", "attempt:extend", ...HIRE_ALL]),
  // Reviews, interviews and decides on the jobs they manage, which Hire checks job by job;
  // nothing of the organisation's exams, which no job could limit (F6).
  hiring_manager: new Set(["hire:review", "hire:decide", "hire:interview"]),
  // Learn's writers and its gatekeepers (F4 §3.8, ADMIN-PANEL §1 "Editor" and
  // "Reviewer"): nothing of exams or hiring.
  // A contest's setup is Learn content's (CONTEST.md §5.1): they see contests, and a content reviewer, who schedules
  // and publishes them, downloads their records; never the evidence, which their role does not see.
  content_editor: new Set(["content:read", "content:edit", "contest:read"]),
  content_reviewer: new Set(["content:read", "content:review", "content:publish", "content:delete", "content:export", "contest:read", "contest:export"]),
  // Learn's service desk (ADMIN-PANEL §1): each its own pages, nothing of exams, hiring or content.
  finance: new Set(["rewards:fulfil"]),
  moderator: new Set(["community:moderate"]),
  support: new Set(["support:manage"]),
};

/**
 * A person's decision, never an integration's, whatever its role: setting an
 * attempt aside and granting time (the ledger records who), moving an
 * applicant on and making an offer (S7), and every Learn-content step that
 * reaches learners or carries the bank away (F4 §3.8, D31).
 */
const PERSON_ONLY: ReadonlySet<Permission> = new Set([
  "attempt:void",
  "attempt:extend",
  "hire:decide",
  "hire:offer",
  "hire:interview",
  "content:review",
  "content:publish",
  "content:delete",
  "content:export",
  // A contest's records and evidence leave with a person, and its cases are a person's to decide (CONTEST.md §5.1).
  "contest:export",
  "contest:export_evidence",
  "integrity:decide",
  // What a learner is told, sent or loses is a person's decision.
  ...LEARN_DESK,
]);

/**
 * What an API key may do with Learn content: a `content_editor` key uploads
 * bundles, reads its own uploads' reports and saves drafts, all under
 * `content:edit`; nothing else, so no key reads the bank (D31, VS16). Every
 * other key role, `author` included, has no Learn-content permission at all.
 */
const KEY_CONTENT: ReadonlySet<Permission> = new Set(["content:edit"]);

/**
 * What needs the person to sign in with a second factor (D32, VS8): the steps
 * that put content in front of learners, take it down, approve it, or carry
 * the bank away.
 */
export const NEEDS_TWO_FACTOR: ReadonlySet<Permission> = new Set([
  "content:review",
  "content:publish",
  "content:delete",
  "content:export",
  // Carrying a contest's records or evidence away, and deciding a case that may reach a public record (CONTEST.md §5.1).
  "contest:export",
  "contest:export_evidence",
  "integrity:decide",
  // Learners' addresses, their reports and what they wrote.
  ...LEARN_DESK,
]);

/** What the role allows, before the rules about people, addresses and second factors. */
const roleGrants = (actor: Actor, permission: Permission): boolean => {
  // A content_editor key uploads bundles and nothing else, contests included (D31).
  if (actor.kind === "api_key" && actor.role === "content_editor") return KEY_CONTENT.has(permission);
  if (actor.kind === "api_key" && permission.startsWith("content:")) return false;
  return GRANTS[actor.role].has(permission);
};

/**
 * Whether an actor may do something.
 *
 * One rule sits above the role table: setting an attempt aside is a person's
 * decision (SPEC §6.1), so an API key cannot do it whatever its role. An
 * integration can grade and fetch evidence; it cannot decide. Granting extra
 * time is held to the same rule, because the ledger records who granted it.
 */
export function can(actor: Actor, permission: Permission): boolean {
  return refusalOf(actor, permission) === null;
}

/** Why an actor may not do something, in the words a 403 carries; null when it may. */
export interface Refusal {
  readonly error: "forbidden" | "email_unverified" | "two_factor_required";
  readonly message: string;
}

export const TWO_FACTOR_MESSAGE = "Turn on two-step sign-in in Account settings to publish";
/** For an account with a second factor whose session did not use it (D32). */
export const SIGN_IN_AGAIN_MESSAGE = "Sign out and sign in again with a code from your authenticator app to publish";

/** The same two for a step that publishes nothing: Learn's service desk. */
export const TWO_FACTOR_DESK_MESSAGE = "Turn on two-step sign-in in Account settings to do this";
export const SIGN_IN_AGAIN_DESK_MESSAGE = "Sign out and sign in again with a code from your authenticator app to do this";

/**
 * The older problem, lesson and quiz pages change what learners see at once,
 * so only people use them; a `content_editor` key uploads a bundle, which is
 * checked and kept as a draft (D31).
 */
export const KEYS_UPLOAD_INSTEAD: Refusal = { error: "forbidden", message: "An API key changes Learn content by uploading a bundle; this page is for people" };

/**
 * `can()`, with the reason. The role decides first, so someone whose role
 * could never publish is told that, not to set up a second factor.
 */
export function refusalOf(actor: Actor, permission: Permission): Refusal | null {
  if (PERSON_ONLY.has(permission) && actor.kind !== "user") return { error: "forbidden", message: `This account does not have ${permission}` };
  if (!roleGrants(actor, permission)) return { error: "forbidden", message: `This account does not have ${permission}` };
  if (UNTIL_VERIFIED.has(permission) && addressUnconfirmed(actor)) {
    return { error: "email_unverified", message: CONFIRM_ADDRESS };
  }
  if (actor.kind === "user" && NEEDS_TWO_FACTOR.has(permission) && actor.twoStep !== true) {
    const desk = LEARN_DESK.includes(permission);
    return { error: "two_factor_required", message: actor.totpEnabled === true ? (desk ? SIGN_IN_AGAIN_DESK_MESSAGE : SIGN_IN_AGAIN_MESSAGE) : desk ? TWO_FACTOR_DESK_MESSAGE : TWO_FACTOR_MESSAGE };
  }
  return null;
}

const CONFIRM_ADDRESS = "Confirm your email address first: open the link we sent to it";

export const addressUnconfirmed = (actor: Actor): boolean => actor.kind === "user" && actor.emailUnverified === true;

/** Raised for an act whose permission others need too, when it would reach other people or spend, and the address is not shown to be theirs yet. */
export class AddressUnconfirmed extends Error {
  constructor() {
    super(CONFIRM_ADDRESS);
    this.name = "AddressUnconfirmed";
  }
}

/** For such an act: mail to someone else, a key another system acts with, a paid call to a model. */
export const refuseUnconfirmed = (actor: Actor): void => {
  if (addressUnconfirmed(actor)) throw new AddressUnconfirmed();
};

/**
 * What waits for a new owner's address to be shown to be theirs: everything
 * that reaches other people or spends. Inviting candidates and starting
 * attempts are `attempt:start`; adding staff and issuing keys the others;
 * publishing a job and making an offer the Hire ones (S7); putting Learn
 * content in front of learners, taking it down and exporting the bank (F4 §3.8).
 */
export const UNTIL_VERIFIED: ReadonlySet<Permission> = new Set([
  "attempt:start",
  "staff:manage",
  "apikey:manage",
  "hire:manage",
  "hire:offer",
  "content:publish",
  "content:delete",
  "content:export",
  "contest:export",
  "contest:export_evidence",
  // Learners get what these send.
  ...LEARN_DESK,
]);

/** Everything an actor may do, for a client deciding what to show. */
export const permissionsOf = (actor: Actor): readonly Permission[] => EVERYTHING.filter((p) => can(actor, p));

/**
 * What the actor's role gives them but waits on a second factor, so a client
 * can say "Needs two-step sign-in" rather than naming another role.
 */
export const waitingOnTwoFactor = (actor: Actor): readonly Permission[] =>
  EVERYTHING.filter((p) => refusalOf(actor, p)?.error === "two_factor_required");

/**
 * What the actor's role gives them but waits on a confirmed address, so a
 * client can name that, not a role the owner already has. A step waiting on
 * both is listed here only: the address is asked first.
 */
export const waitingOnEmail = (actor: Actor): readonly Permission[] => EVERYTHING.filter((p) => refusalOf(actor, p)?.error === "email_unverified");

export const MIN_PASSWORD_LENGTH = 12;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

const SESSION_PREFIX = "pks_";
const API_KEY_PREFIX = "pkk_";

/** SHA-256 of a bearer secret, as stored. */
export const digest = (secret: string): string => createHash("sha256").update(secret, "utf8").digest("hex");

/** A fresh secret. The prefix says what it is, which helps anyone who finds one in a log. */
const newSecret = (prefix: string): string => `${prefix}${randomBytes(32).toString("base64url")}`;

export class WeakPassword extends Error {
  constructor() {
    super(`Passwords must be at least ${MIN_PASSWORD_LENGTH} characters`);
    this.name = "WeakPassword";
  }
}

export function hashPassword(password: string): Promise<string> {
  if (password.length < MIN_PASSWORD_LENGTH) throw new WeakPassword();
  return argon2Hash(password);
}

/**
 * A hash to verify against when the email is unknown, so that a wrong address
 * and a wrong password take the same time. Otherwise the response time alone
 * would tell an attacker which addresses have accounts.
 */
let decoy: Promise<string> | null = null;
const decoyHash = () => (decoy ??= argon2Hash(randomBytes(24).toString("base64url")));

/**
 * Whether a password is the one behind `hash`. Null, or the "!" of an account without a password, is refused after the
 * same work as a wrong password, so the time an answer takes says nothing of the account.
 */
export async function passwordMatches(hash: string | null, password: string): Promise<boolean> {
  const real = hash !== null && hash.startsWith("$");
  const ok = await argon2Verify(real ? hash : await decoyHash(), password).catch(() => false);
  return real && ok;
}

export interface LoginResult {
  readonly token: string;
  readonly expiresAt: string;
  readonly user: StaffUser;
}

/**
 * How a sign-in went. The refusals after `invalid` are said only once the
 * password was right, so they reveal nothing to someone guessing.
 */
export type LoginOutcome =
  | ({ readonly ok: true } & LoginResult)
  | { readonly ok: false; readonly reason: "invalid" | "wrong_code" | "too_many_codes" | "second_factor_required" | "sso_required" | "suspended" };

export class StaffAuth {
  readonly #identity: IdentityStore;
  readonly #now: () => number;
  readonly #secrets: StaffSecrets | null;

  constructor(identity: IdentityStore, options: { readonly now?: () => number; readonly secrets?: StaffSecrets } = {}) {
    this.#identity = identity;
    this.#now = options.now ?? (() => Date.now());
    this.#secrets = options.secrets ?? null;
  }

  /**
   * Sign in with a password, and a second factor when the account has one:
   * a code from the authenticator app, or one of its recovery codes.
   * `mayTryCode` is asked once the password was right and before a code is
   * looked at, and counts the try; false refuses it as `too_many_codes`.
   */
  async login(email: string, password: string, code?: string, mayTryCode: () => boolean = () => true): Promise<LoginOutcome> {
    const user = await this.#identity.findUserByEmail(email);
    if (user === null) {
      await passwordMatches(null, password);
      return { ok: false, reason: "invalid" };
    }

    const ok = await passwordMatches(user.passwordHash, password);
    if (!ok || user.disabled) return { ok: false, reason: "invalid" };

    // Paused by Parikshaa's operator (G1): said only once the password was right.
    if ((await this.#identity.getOrganisation(user.orgId))?.suspended != null) return { ok: false, reason: "suspended" };

    // An organisation that signs its staff in through its own provider keeps
    // passwords for owners only, so a broken provider cannot lock everyone out.
    if (user.role !== "owner") {
      const sso = await this.#identity.ssoConfig(user.orgId);
      if (sso !== null && sso.enabled && sso.enforced) return { ok: false, reason: "sso_required" };
    }

    const totp = await this.#identity.totpState(user.id);
    if (totp.secret !== null) {
      if (code === undefined || code.trim() === "") return { ok: false, reason: "second_factor_required" };
      if (!mayTryCode()) return { ok: false, reason: "too_many_codes" };
      if (!(await this.#secondFactor(user.id, totp.secret, code))) return { ok: false, reason: "wrong_code" };
    }

    const { passwordHash: _, ...safe } = user;
    // Both factors were shown when the account has a second one: this session may publish (D32).
    return { ok: true, ...(await this.startSession(safe, { twoStep: totp.secret !== null })) };
  }

  /** Whether `code` is a current authenticator code or an unused recovery code; spends either. */
  async #secondFactor(userId: string, sealed: string, code: string): Promise<boolean> {
    const secret = this.#secrets?.open("totp", userId, sealed) ?? null;
    if (secret === null) return false;
    const step = matchTotp(secret, code, this.#now());
    if (step !== null) return this.#identity.claimTotpStep(userId, step);
    const recovery = normaliseRecoveryCode(code);
    if (recovery.length !== 10) return false;
    return this.#identity.useRecoveryCode(userId, digest(recovery));
  }

  /** Check a code for a signed-in account, as turning the factor off asks for one. */
  async verifySecondFactor(userId: string, code: string): Promise<boolean> {
    const totp = await this.#identity.totpState(userId);
    return totp.secret !== null && this.#secondFactor(userId, totp.secret, code);
  }

  /**
   * A fresh session for someone already proven to be `user`: by password, or
   * by their organisation's provider. `twoStep` only when a code from the
   * account's second factor was checked too; a provider's sign-in shows none
   * of ours, so it is one step, whatever the provider asked (D32).
   */
  async startSession(user: StaffUser, options: { readonly twoStep?: boolean } = {}): Promise<LoginResult> {
    const token = newSecret(SESSION_PREFIX);
    const expiresAt = new Date(this.#now() + SESSION_TTL_MS);
    await this.#identity.createSession(user.id, digest(token), expiresAt, options.twoStep === true);
    return { token, expiresAt: expiresAt.toISOString(), user };
  }

  /**
   * Count a live session as two-step from now on. Only for one that has just
   * shown the account's password and a code from its second factor, as a
   * sign-in would (turning the factor on with both).
   */
  async markTwoStep(token: string): Promise<void> {
    if (token.startsWith(SESSION_PREFIX)) await this.#identity.markSessionTwoStep(digest(token));
  }

  async logout(token: string): Promise<void> {
    await this.#identity.revokeSession(digest(token));
  }

  /** The actor behind a bearer value — a session or an API key — or null. */
  async resolve(bearer: string): Promise<Actor | null> {
    if (bearer.startsWith(SESSION_PREFIX)) {
      const user = await this.#identity.userForSession(digest(bearer), new Date(this.#now()));
      if (user === null) return null;
      return {
        kind: "user",
        id: user.id,
        orgId: user.orgId,
        role: user.role,
        name: user.name,
        email: user.email,
        ...(user.mustEnrol2fa ? { mustEnrol2fa: true } : {}),
        ...(user.emailUnverified ? { emailUnverified: true } : {}),
        ...(user.totpEnabled ? { totpEnabled: true } : {}),
        ...(user.twoStep ? { twoStep: true } : {}),
      };
    }
    if (bearer.startsWith(API_KEY_PREFIX)) {
      const key = await this.#identity.useApiKey(digest(bearer));
      if (key === null) return null;
      return { kind: "api_key", id: key.id, orgId: key.orgId, role: key.role, name: key.name };
    }
    return null;
  }

  /** Changing a password ends every other session, so a stolen one stops working. */
  async changePassword(actor: Actor & { kind: "user" }, current: string, next: string): Promise<boolean> {
    const user = await this.#identity.findUser(actor.orgId, actor.id);
    if (user === null) return false;
    const ok = await passwordMatches(user.passwordHash, current);
    if (!ok) return false;
    await this.#identity.setPassword(actor.orgId, actor.id, await hashPassword(next));
    await this.#identity.revokeUserSessions(actor.id);
    return true;
  }

  /** Issue an API key. The returned secret is the only time it exists in the clear. */
  async issueApiKey(
    orgId: OrgId,
    name: string,
    role: ApiKeyRole,
    createdBy: string | null,
  ): Promise<{ readonly id: string; readonly secret: string }> {
    const secret = newSecret(API_KEY_PREFIX);
    const record = await this.#identity.createApiKey({ orgId, name, role, keyHash: digest(secret), createdBy });
    return { id: record.id, secret };
  }
}

/** What a signed-in account's wrong current passwords and codes are counted under, on every route that asks for one. */
export const accountChecks = (userId: string): string => `account-check:${userId}`;

/** Counts a throttle keeps at once; past it, the oldest go. */
const THROTTLE_KEEPS = 100_000;

/**
 * Slows password guessing against one account from one address.
 *
 * After `limit` failures within the window, further attempts for that pair are
 * refused until the window ends — without checking the password, so a correct
 * guess during the lockout is not rewarded. Keying on address *and* email means
 * an attacker cannot lock a real user out from elsewhere. An IPv6 address
 * counts as its /64 (address-key.ts).
 *
 * In memory, so per process. That is enough to turn an online guessing attack
 * from thousands of attempts a minute into a handful; a shared limiter belongs
 * with horizontal scaling (ROADMAP §10).
 */
export class LoginThrottle {
  /** In the order their windows end, since every window is as long: a count started again goes to the back. */
  readonly #failures = new Map<string, { count: number; resetAt: number }>();
  readonly #limit: number;
  readonly #windowMs: number;
  readonly #now: () => number;

  constructor(options: { readonly limit?: number; readonly windowMs?: number; readonly now?: () => number } = {}) {
    this.#limit = options.limit ?? 10;
    this.#windowMs = options.windowMs ?? 15 * 60 * 1000;
    this.#now = options.now ?? (() => Date.now());
  }

  /** A digest: what was typed as an address may be a megabyte, and is kept here for a quarter of an hour. */
  #key = (address: string, email: string): string => createHash("sha256").update(`${addressKey(address)}|${email.trim().toLowerCase()}`).digest("base64url");

  /** The running count under a key; null when there is none, or its window is over. */
  #running(key: string): { count: number; resetAt: number } | null {
    const entry = this.#failures.get(key);
    if (entry === undefined) return null;
    if (entry.resetAt > this.#now()) return entry;
    this.#failures.delete(key);
    return null;
  }

  blocked(address: string, email: string): boolean {
    return (this.#running(this.#key(address, email))?.count ?? 0) >= this.#limit;
  }

  failed(address: string, email: string): void {
    const now = this.#now();
    // From the front alone, where the oldest are: a full map costs a failure no more than an empty one.
    for (const [key, entry] of this.#failures) {
      if (entry.resetAt > now && this.#failures.size < THROTTLE_KEEPS) break;
      this.#failures.delete(key);
    }
    const key = this.#key(address, email);
    const entry = this.#running(key);
    if (entry === null) this.#failures.set(key, { count: 1, resetAt: now + this.#windowMs });
    else entry.count += 1;
  }

  /**
   * Counts a try before it is checked, and false when there have been too many: tries sent together would otherwise all
   * be let in before the first of them had failed. {@link giveBack} when it turned out not to be a wrong one. Only where
   * the key is one account's: under a key that a whole network shares, right tries made together would fill the count.
   */
  take(address: string, email: string): boolean {
    if (this.blocked(address, email)) return false;
    this.failed(address, email);
    return true;
  }

  giveBack(address: string, email: string): void {
    const entry = this.#running(this.#key(address, email));
    if (entry !== null && entry.count > 0) entry.count -= 1;
  }

  succeeded(address: string, email: string): void {
    this.#failures.delete(this.#key(address, email));
  }
}
