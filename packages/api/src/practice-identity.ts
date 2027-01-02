import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { canonicalEmail, type OrgId } from "@parikshaa/core";
import type { Learner, OutboxItem, PracticeSite, PracticeStore } from "@parikshaa/store";
import type { ItemHandler, Mailer } from "./delivery.js";
import { withoutTrailingSlashes } from "./linear-text.js";
import { OidcClient, OidcError, randomToken } from "./oidc.js";
import { assertMayContribute, PracticeError, type LearnerSession, type PracticeService, type SessionHow, type SignInFrom } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";
import type { SafeHttpOptions } from "./safe-http.js";
import type { StaffSecrets } from "./staff-secrets.js";

/**
 * Who a practice learner is (ROADMAP §15): their email address verified by a
 * link, and signing in with Google.
 *
 * A verification link is derived, not stored — an HMAC over the learner and
 * the address it was sent to — so it stops working if the address changes,
 * and a copy of the database verifies nobody. It confirms the account only
 * for whoever is signed in to it: the address and the account are then one
 * person's. Someone whose address another person gave sets a password of
 * their own instead (learner-reset.ts), which confirms it too. Google is an OpenID Connect
 * provider like any other (see `oidc.ts`); an address it vouches for is
 * verified, and signing in with it for the first time makes the account.
 */

export const GOOGLE_ISSUER = "https://accounts.google.com";
const STATE_TTL_MS = 10 * 60 * 1000;

export interface SignInSettingsView {
  readonly requireVerified: boolean;
  readonly adultsOnly: boolean;
  readonly google: { readonly enabled: boolean; readonly clientId: string | null; readonly secretSet: boolean };
  /** Register this with Google as an authorised redirect URI; null until the site has an address. */
  readonly redirectUri: string | null;
  /** This server sends mail. Without it no confirmation link goes out, and learners cannot reset a password (learner-reset.ts). */
  readonly mail: boolean;
}

export class PracticeIdentity {
  readonly #store: PracticeStore;
  readonly #practice: PracticeService;
  readonly #secrets: StaffSecrets;
  readonly #publicUrl: string;
  readonly #mailer: Mailer | null;
  readonly #oidc: OidcClient;
  readonly #issuer: string;
  readonly #now: () => number;
  readonly #key: Buffer;
  readonly #onVerified: (orgId: OrgId, learner: { readonly id: string; readonly email: string }) => Promise<unknown>;
  /** Three verification emails an hour for one mailbox, on whichever account or site: enough for a typo'd spam filter, and an account made again is no fresh start. */
  readonly #resends = new RateLimiter({ perSecond: 1 / 1200, burst: 3 });

  constructor(options: {
    readonly store: PracticeStore;
    readonly practice: PracticeService;
    readonly secrets: StaffSecrets;
    readonly secret: string;
    readonly publicUrl: string;
    readonly mailer?: Mailer | null;
    readonly http?: SafeHttpOptions;
    /** Google's, unless a test stands in for it. */
    readonly issuer?: string;
    readonly now?: () => number;
    /** Told when an address is proved a learner's: a campus cohort may be holding Plus for it. */
    readonly onVerified?: (orgId: OrgId, learner: { readonly id: string; readonly email: string }) => Promise<unknown>;
  }) {
    this.#store = options.store;
    this.#practice = options.practice;
    this.#secrets = options.secrets;
    this.#publicUrl = withoutTrailingSlashes(options.publicUrl);
    this.#mailer = options.mailer ?? null;
    this.#issuer = options.issuer ?? GOOGLE_ISSUER;
    this.#now = options.now ?? (() => Date.now());
    this.#onVerified = options.onVerified ?? (async () => undefined);
    this.#oidc = new OidcClient({ ...(options.http === undefined ? {} : { http: options.http }), now: this.#now });
    this.#key = createHmac("sha256", options.secret).update("parikshaa-learner-verification").digest();
  }

  /** Per site: each organisation registers its own Google client, with its own site's address. */
  redirectUri(slug: string): string {
    return `${this.#publicUrl}/api/practice/${slug}/auth/google/callback`;
  }

  // --- verifying an address ---------------------------------------------------------------

  #mac(learner: { readonly orgId: string; readonly id: string; readonly email: string }): string {
    return createHmac("sha256", this.#key).update(`${learner.orgId}\u0000${learner.id}\u0000${learner.email.toLowerCase()}`).digest("base64url").slice(0, 32);
  }

  verificationToken(learner: Learner): string {
    return `${learner.id}.${this.#mac(learner)}`;
  }

  /** Send the link, unless the address is verified already or too many were sent lately. */
  async sendVerification(learner: Learner): Promise<boolean> {
    if (learner.emailVerified) return false;
    if (!this.#resends.take(canonicalEmail(learner.email)).ok) return false;
    await this.#store.queueVerification(learner.orgId, learner.id, new Date(this.#now()));
    return true;
  }

  /**
   * Follow a link, as `who` is signed in. A link that is not valid reads the same whatever is wrong with it; a valid one
   * confirms nothing until its own account is signed in to.
   */
  async verify(site: PracticeSite, token: string, who: Learner | null): Promise<void> {
    const dot = token.lastIndexOf(".");
    const learner = dot <= 0 ? null : await this.#store.learnerById(site.orgId, token.slice(0, dot));
    const given = Buffer.from(token.slice(dot + 1));
    const expected = learner === null ? null : Buffer.from(this.#mac(learner));
    if (learner === null || expected === null || given.length !== expected.length || !timingSafeEqual(given, expected)) {
      throw new PracticeError("invalid", "This link is not valid. Ask for a new one from your account.");
    }
    if (who === null) throw new PracticeError("sign_in_to_confirm", "Sign in to confirm your address");
    if (who.id !== learner.id) throw new PracticeError("other_account", "This link confirms another account's address. Sign out, then sign in to that one");
    await this.#store.markVerified(site.orgId, learner.id, learner.email);
    await this.#onVerified(site.orgId, learner);
  }

  /** Refuse what a site keeps for learners who confirmed their address, or said they are adults, to one who has not. */
  async assertMayContribute(site: PracticeSite, learner: Learner): Promise<void> {
    await assertMayContribute(this.#store, site.orgId, learner);
  }

  /** Sends the verification email the outbox names. */
  readonly verificationMail: ItemHandler = async (item: OutboxItem) => {
    const learner = await this.#store.learnerById(item.orgId as OrgId, String(item.subject["learnerId"] ?? ""));
    if (learner === null) return { skip: "The account is gone" };
    if (learner.emailVerified) return { skip: "Already verified" };
    if (this.#mailer === null) return { skip: "Email is not configured" };
    const site = await this.#practice.siteFor(learner.orgId);
    if (site === null) return { skip: "The site is gone" };
    const link = `${this.#publicUrl}/practice/${site.slug}?verify=${encodeURIComponent(this.verificationToken(learner))}`;
    // No name: nobody has shown yet that whoever typed it is the one this goes to.
    const hello = "Hello,";
    await this.#mailer.send({
      to: learner.email,
      subject: `Confirm your email for ${site.title}`,
      text: [hello, "", `Confirm this is your address for ${site.title}:`, link, "", "If you did not sign up, ignore this email."].join("\n"),
      html: `<p>${hello}</p><p>Confirm this is your address for ${escape(site.title)}:</p><p><a href="${escape(link)}">Confirm my email</a></p><p>If you did not sign up, ignore this email.</p>`,
    });
    return "sent";
  };

  // --- settings (staff) --------------------------------------------------------------------

  async settings(orgId: OrgId): Promise<SignInSettingsView> {
    const [s, site] = await Promise.all([this.#store.signInSettings(orgId), this.#practice.siteFor(orgId)]);
    return {
      requireVerified: s.requireVerified,
      adultsOnly: s.adultsOnly,
      google: { enabled: s.googleEnabled, clientId: s.googleClientId, secretSet: s.googleClientSecret !== null },
      redirectUri: site === null ? null : this.redirectUri(site.slug),
      mail: this.#mailer !== null,
    };
  }

  async saveSettings(
    orgId: OrgId,
    input: { readonly requireVerified: boolean; readonly adultsOnly?: boolean | undefined; readonly google: { readonly enabled: boolean; readonly clientId: string | null; readonly clientSecret?: string | undefined } },
  ): Promise<SignInSettingsView> {
    const existing = await this.#store.signInSettings(orgId);
    const secret =
      input.google.clientSecret === undefined || input.google.clientSecret === ""
        ? existing.googleClientSecret
        : this.#secrets.seal("practice-google", orgId, input.google.clientSecret);
    const clientId = input.google.clientId?.trim() || null;
    if (input.google.enabled && (clientId === null || secret === null)) {
      throw new PracticeError("invalid", "Google sign-in needs its client ID and secret");
    }
    await this.#store.saveSignInSettings(orgId, {
      requireVerified: input.requireVerified,
      // Not said by a console from before it could be: as it was.
      adultsOnly: input.adultsOnly ?? existing.adultsOnly,
      googleEnabled: input.google.enabled,
      googleClientId: clientId,
      googleClientSecret: secret,
    });
    return this.settings(orgId);
  }

  /** What a visitor's sign-in page offers. */
  async options(site: PracticeSite): Promise<{ google: boolean; requireVerified: boolean; adultsOnly: boolean }> {
    const s = await this.#store.signInSettings(site.orgId);
    return { google: s.googleEnabled && s.googleClientId !== null, requireVerified: s.requireVerified, adultsOnly: s.adultsOnly };
  }

  // --- signing in with Google ----------------------------------------------------------------

  /** Whether the site is on https, and its cookies kept to it. */
  get secure(): boolean {
    return this.#publicUrl.startsWith("https:");
  }

  /** Where to send the browser, and a value for it to keep: the way back is taken only from the browser that set out, or a link could sign someone in to another person's account. */
  async googleStart(site: PracticeSite): Promise<{ readonly url: string; readonly browser: string }> {
    const s = await this.#store.signInSettings(site.orgId);
    if (!s.googleEnabled || s.googleClientId === null) throw new PracticeError("not_found", "This site does not offer Google sign-in");
    const discovery = await this.#discover();
    const nonce = randomToken();
    const verifier = randomToken();
    const browser = randomToken();
    const state = this.#secrets.seal("practice-state", "state", JSON.stringify({ s: site.slug, n: nonce, v: verifier, b: digest(browser), e: this.#now() + STATE_TTL_MS }));
    return { url: this.#oidc.authorizationUrl(discovery, { clientId: s.googleClientId, redirectUri: this.redirectUri(site.slug), state, nonce, verifier }), browser };
  }

  async #discover() {
    try {
      return await this.#oidc.discover(this.#issuer);
    } catch (error) {
      if (error instanceof OidcError) throw new PracticeError("sign_in_failed", "Google could not be reached. Try again.");
      throw error;
    }
  }

  /** Google sent the browser back: sign the learner in, making their account the first time. */
  async googleCallback(site: PracticeSite, code: string, stateParam: string, browser: string | null, from?: Omit<SignInFrom, "method">): Promise<LearnerSession> {
    const opened = this.#secrets.open("practice-state", "state", stateParam);
    if (opened === null) throw new PracticeError("sign_in_failed", "This sign-in did not start here");
    const state = JSON.parse(opened) as { s: string; n: string; v: string; b: string; e: number };
    const fail = (message: string) => new PracticeError("sign_in_failed", message);
    if (state.s !== site.slug) throw fail("This sign-in started on another site");
    if (state.e <= this.#now()) throw fail("The sign-in took too long; try again");
    if (browser === null || digest(browser) !== state.b) throw fail("This sign-in started in another browser");

    const s = await this.#store.signInSettings(site.orgId);
    const secret = s.googleClientSecret === null ? null : this.#secrets.open("practice-google", site.orgId, s.googleClientSecret);
    if (!s.googleEnabled || s.googleClientId === null || secret === null) throw fail("This site does not offer Google sign-in");

    let claims;
    try {
      claims = await this.#oidc.exchange(await this.#discover(), {
        clientId: s.googleClientId,
        clientSecret: secret,
        redirectUri: this.redirectUri(site.slug),
        code,
        verifier: state.v,
        nonce: state.n,
      });
    } catch (error) {
      if (error instanceof OidcError) throw fail("Google did not complete the sign-in");
      throw error;
    }
    if (claims.subject === "" || claims.email === null || claims.emailVerified !== true) throw fail("Google did not confirm an email address");

    const { created: _, ...session } = await this.signInProven(site, { email: claims.email, name: claims.name ?? null, google: claims.subject }, from === undefined ? undefined : { ...from, method: "google" });
    return session;
  }

  /**
   * Sign in someone who has shown that an address is theirs, by Google's word or a code mailed to it for Jobs
   * (hire-learn.ts), making the account the first time. An account in that address that nobody had confirmed is taken from
   * whoever opened it: their password and their sessions end.
   *
   * A Google account is known by Google's number for it (0173), its address only the first time: an address may pass to
   * somebody else, who is then another Google account, and is not let in to what the first one made.
   */
  async signInProven(
    site: PracticeSite,
    who: { readonly email: string; readonly name: string | null; readonly google?: string },
    from?: SignInFrom,
    how: Pick<SessionHow, "root" | "until" | "proved"> = {},
  ): Promise<LearnerSession & { readonly created: boolean }> {
    const theirs = who.google === undefined ? null : await this.#store.learnerByGoogle(site.orgId, who.google);
    const existing = theirs ?? (await this.#store.learnerByEmail(site.orgId, who.email));
    let learner: Learner;
    if (existing === null) {
      const name = (who.name ?? who.email.split("@")[0] ?? "Learner").slice(0, 80);
      // No password: this account signs in with Google, or from Jobs. "!" is no argon2 hash, so no password matches it.
      learner = await this.#store.createLearner({ orgId: site.orgId, email: who.email, name, passwordHash: "!", verified: true });
      if (who.google !== undefined) await this.#store.tieGoogle(site.orgId, learner.id, who.google);
    } else if (theirs !== null) {
      const { passwordHash: _, ...rest } = theirs;
      learner = rest;
    } else {
      // The database's lower case may take another address for theirs: only the same one, letter for letter, is.
      if (!same(existing.email, who.email)) throw new PracticeError("sign_in_failed", "There is another account here with an address like yours. Write to the site's team");
      if (who.google !== undefined && !(await this.#store.tieGoogle(site.orgId, existing.id, who.google))) {
        throw new PracticeError("sign_in_failed", "This address has an account that another Google account opens. Sign in with its password, or reset it");
      }
      await this.#store.claimAddress(site.orgId, existing.id, existing.email);
      const { passwordHash: _, ...rest } = existing;
      learner = { ...rest, emailVerified: true };
    }
    await this.#onVerified(site.orgId, learner);
    return { ...(await this.#practice.sessionFor(learner, from, { proved: same(learner.email, who.email), ...how })), created: existing === null };
  }
}

const same = (one: string, other: string): boolean => one.trim().toLowerCase() === other.trim().toLowerCase();
const digest = (value: string): string => createHash("sha256").update(value).digest("base64url");

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
