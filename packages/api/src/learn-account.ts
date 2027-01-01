import { createHmac } from "node:crypto";
import { verify as argon2Verify } from "@node-rs/argon2";
import { deviceFamily, normalizePreferences, DEFAULT_PREFERENCES, SIGN_IN_RETENTION_DAYS, type LearnerPreferences, type OrgId, type SignInEnd, type SignInMethod } from "@parikshaa/core";
import { EXPORT_NOT_IN_IT, exportLearner, LearnAccountStore, LearnerResetStore, type Learner, type PracticeSite, type PreferencesRow } from "@parikshaa/store";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import type { SignInFrom } from "./practice.js";
import { digest, hashPassword, WeakPassword } from "./staff-auth.js";

/**
 * The account area (TP5). Lane E's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-account-routes.ts, its rows in store learn-account-store.ts (migration 0104).
 *
 * Open sessions are listed and ended always. Which device each is, how it signed in, and the ones that ended are the
 * sign-in history: kept only while the site's `loginHistory` feature is on (off by default until the privacy review),
 * as a browser and system family and a hash of the address salted per learner, for 90 days. Turned off, the hourly
 * sweep forgets every one.
 *
 * With the site's `oneDevice` feature on (off by default), a sign-in ends the learner's older sessions.
 */

const DAY_MS = 86_400_000;

/** A session's name in an address and a page: from its token's hash, and worth nothing without the token. */
export const sessionId = (tokenHash: string): string => digest(`learn-session:${tokenHash}`).slice(0, 32);

export interface SessionView {
  readonly id: string;
  readonly current: boolean;
  readonly startedAt: string;
  readonly expiresAt: string;
  /** Null while the site keeps no sign-in history, and for a session from before it did. */
  readonly device: string | null;
  readonly method: SignInMethod | null;
}

export interface SignInView {
  readonly id: string;
  readonly current: boolean;
  readonly device: string;
  readonly method: SignInMethod;
  readonly at: string;
  readonly end: SignInEnd;
  /** On the network this device is on now; null when this session's own is not known. */
  readonly sameNetwork: boolean | null;
}

export interface AccountOverview {
  readonly name: string;
  readonly email: string;
  readonly emailVerified: boolean;
  readonly createdAt: string;
  readonly hasPassword: boolean;
}

export type PasswordChange = { readonly kind: "changed"; readonly ended: number } | { readonly kind: "wrong" } | { readonly kind: "weak" } | { readonly kind: "none" } | { readonly kind: "again" };

export class LearnAccount implements LaneService {
  readonly name = "account";
  readonly base: LaneBase;
  readonly store: LearnAccountStore;

  constructor(base: LaneBase) {
    this.base = base;
    this.store = new LearnAccountStore(base.sql);
    base.practice.useSignIns((learner, tokenHash, from) => this.#signedIn(learner, tokenHash, from));
  }

  async #historyOn(orgId: OrgId): Promise<boolean> {
    return (await this.base.settings(orgId)).features.loginHistory;
  }

  /** An address as this learner's sign-ins alone can be compared by it: another learner on the same network gets another hash. */
  #network(learner: Learner, address: string): string {
    return createHmac("sha256", createHmac("sha256", this.base.secret).update("parikshaa-learn-sign-ins").digest()).update(`${learner.orgId}:${learner.id}:${address}`).digest("base64url").slice(0, 22);
  }

  async #signedIn(learner: Learner, tokenHash: string, from: SignInFrom): Promise<void> {
    const { loginHistory, oneDevice } = (await this.base.settings(learner.orgId)).features;
    if (oneDevice) {
      const ended = await this.store.endOlderSessions(learner.id, tokenHash);
      await this.store.endSignIns(learner.orgId, learner.id, ended.map(sessionId), "new_sign_in");
    }
    if (!loginHistory) return;
    await this.store.recordSignIn(learner.orgId, learner.id, { id: sessionId(tokenHash), method: from.method, device: deviceFamily(from.userAgent), networkHash: this.#network(learner, from.address), at: new Date(this.base.now()) });
  }

  async overview(learner: Learner): Promise<AccountOverview> {
    const row = await this.store.passwordHash(learner.orgId, learner.id);
    return { name: learner.name, email: learner.email, emailVerified: learner.emailVerified, createdAt: row?.createdAt ?? new Date(this.base.now()).toISOString(), hasPassword: row !== null && row.hash !== "!" };
  }

  /* ---------------- preferences ---------------- */

  async preferences(learner: Learner): Promise<{ readonly preferences: LearnerPreferences; readonly updatedAt: string | null }> {
    return (await this.store.preferences(learner.orgId, learner.id)) ?? { preferences: DEFAULT_PREFERENCES, updatedAt: null };
  }

  savePreferences(learner: Learner, preferences: unknown): Promise<PreferencesRow> {
    return this.store.savePreferences(learner.orgId, learner.id, normalizePreferences(preferences), new Date(this.base.now()));
  }

  /* ---------------- sessions ---------------- */

  async sessions(learner: Learner, bearer: string, address: string): Promise<{ readonly sessions: readonly SessionView[]; readonly history: readonly SignInView[] | null }> {
    const now = new Date(this.base.now());
    const since = new Date(now.getTime() - SIGN_IN_RETENTION_DAYS * DAY_MS);
    const mine = digest(bearer);
    const on = await this.#historyOn(learner.orgId);
    const [rows, signIns] = await Promise.all([this.store.sessions(learner.orgId, learner.id, since, now), on ? this.store.signIns(learner.orgId, learner.id, since) : []]);
    const known = new Map(signIns.map((s) => [s.id, s]));
    const byId = new Map(rows.map((r) => [sessionId(r.tokenHash), r]));
    const open = rows.filter((r) => r.revokedAt === null && Date.parse(r.expiresAt) > now.getTime());
    const sessions = open.map((r): SessionView => {
      const id = sessionId(r.tokenHash);
      return { id, current: r.tokenHash === mine, startedAt: r.createdAt, expiresAt: r.expiresAt, device: known.get(id)?.device ?? null, method: known.get(id)?.method ?? null };
    });
    if (!on) return { sessions, history: null };
    const here = known.has(sessionId(mine)) ? this.#network(learner, address) : null;
    const history = signIns.map((s): SignInView => {
      const row = byId.get(s.id);
      const end: SignInEnd = row === undefined ? "expired" : row.revokedAt !== null ? (s.endedReason ?? "signed_out") : Date.parse(row.expiresAt) <= now.getTime() ? "expired" : "active";
      return { id: s.id, current: s.id === sessionId(mine), device: s.device, method: s.method, at: s.createdAt, end, sameNetwork: here === null ? null : s.networkHash === here };
    });
    return { sessions, history };
  }

  /** End one session of the learner's; false when there is no such open one. */
  async endSession(learner: Learner, id: string): Promise<boolean> {
    const now = new Date(this.base.now());
    const found = (await this.store.sessions(learner.orgId, learner.id, now, now)).filter((r) => sessionId(r.tokenHash) === id).map((r) => r.tokenHash);
    const ended = await this.store.endSessions(learner.id, found);
    await this.store.endSignIns(learner.orgId, learner.id, ended.map(sessionId), "removed");
    return ended.length > 0;
  }

  /** End every session but the one asking; how many. */
  async endOtherSessions(learner: Learner, bearer: string): Promise<number> {
    const ended = await this.store.endOtherSessions(learner.id, digest(bearer));
    await this.store.endSignIns(learner.orgId, learner.id, ended.map(sessionId), "removed");
    return ended.length;
  }

  /* ---------------- password ---------------- */

  /** A new password over the current one; every other session ends. "none": the account signs in with Google and has none. */
  async changePassword(learner: Learner, bearer: string, current: string, next: string): Promise<PasswordChange> {
    const row = await this.store.passwordHash(learner.orgId, learner.id);
    if (row === null || row.hash === "!") return { kind: "none" };
    if (!(await argon2Verify(row.hash, current).catch(() => false))) return { kind: "wrong" };
    let hash: string;
    try {
      hash = await hashPassword(next);
    } catch (error) {
      if (error instanceof WeakPassword) return { kind: "weak" };
      throw error;
    }
    const ended = await this.store.changePassword(learner.orgId, learner.id, row.hash, hash, digest(bearer));
    if (ended === null) return { kind: "again" };
    await this.store.endSignIns(learner.orgId, learner.id, ended.map(sessionId), "password_changed");
    return { kind: "changed", ended: ended.length };
  }

  /* ---------------- the download ---------------- */

  /** What the site keeps of the learner that is theirs to read, as one JSON document that says what is not in it. */
  async export(site: PracticeSite, learner: Learner) {
    const [account, data] = await Promise.all([this.overview(learner), exportLearner(this.base.sql, learner.orgId, learner.id)]);
    return {
      about: "What this site keeps about you. What is not in this file is named under leftOut, with why. Times are in UTC.",
      site: site.title,
      exportedAt: new Date(this.base.now()).toISOString(),
      account: { name: account.name, email: account.email, emailVerified: account.emailVerified, saidAdult: learner.adult === true, createdAt: account.createdAt },
      records: data.records,
      more: data.parts,
      // Named only when a list was cut: the newest rows are in it.
      ...(data.cut.length === 0 ? {} : { newestOnly: data.cut }),
      leftOut: EXPORT_NOT_IN_IT,
    };
  }

  /* ---------------- hourly ---------------- */

  /** Forget sign-ins past their days, and all of them on a site that no longer keeps any; and password links asked for over a day ago. */
  async sweep(): Promise<void> {
    const before = new Date(this.base.now() - SIGN_IN_RETENTION_DAYS * DAY_MS);
    const resets = new LearnerResetStore(this.base.sql);
    for (const orgId of await this.store.siteOrgs()) {
      await this.store.forgetSignIns(orgId, (await this.#historyOn(orgId)) ? before : null);
      await resets.forget(orgId, new Date(this.base.now() - DAY_MS));
    }
  }
}
