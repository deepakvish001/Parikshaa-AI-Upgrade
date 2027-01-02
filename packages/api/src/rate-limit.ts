import { addressKey } from "./address-key.js";

/**
 * Token-bucket rate limits (ROADMAP §10).
 *
 * One bucket per key — an organisation for staff and API-key traffic, an
 * attempt for a candidate's — refilled at `perSecond` up to `burst`. One
 * organisation's integration looping on the API cannot starve another's sitting,
 * and one candidate's runaway tab cannot starve the rest of the room.
 *
 * Held in memory, so each API instance limits on its own: behind N instances an
 * organisation gets up to N times the rate. That is the right failure mode for
 * a limit whose job is fairness under load, not billing.
 *
 * A key that is an address counts as its network does (address-key.ts): an IPv6 one by its /64.
 */
export interface RateLimit {
  readonly perSecond: number;
  readonly burst: number;
}

/**
 * Sign-ins from one address, whoever they are for. The failed ones are counted for each account (`LoginThrottle`), which
 * says nothing of an address that tries a new account every time, and each try costs the server a password's hash. Wide,
 * as a whole college or office may sit behind one address.
 */
export const STAFF_SIGN_INS: RateLimit = { perSecond: 2, burst: 120 };
export const LEARNER_SIGN_INS: RateLimit = { perSecond: 5, burst: 300 };

/** Buckets held before the refilled ones are first looked for. */
const SWEEP_FROM = 50_000;

export class RateLimiter {
  readonly #limit: RateLimit;
  #sweepAt = SWEEP_FROM;
  readonly #now: () => number;
  readonly #buckets = new Map<string, { tokens: number; at: number }>();

  constructor(limit: RateLimit, now: () => number = () => Date.now()) {
    this.#limit = limit;
    this.#now = now;
  }

  /** Spend one token for `who`. When there is none, how many seconds until there will be. */
  take(who: string): { readonly ok: true } | { readonly ok: false; readonly retryAfterSeconds: number } {
    const key = addressKey(who);
    const now = this.#now();
    const { perSecond, burst } = this.#limit;
    const bucket = this.#buckets.get(key) ?? { tokens: burst, at: now };
    bucket.tokens = Math.min(burst, bucket.tokens + ((now - bucket.at) / 1000) * perSecond);
    bucket.at = now;
    if (bucket.tokens < 1) {
      this.#buckets.set(key, bucket);
      return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((1 - bucket.tokens) / perSecond)) };
    }
    bucket.tokens -= 1;
    this.#buckets.set(key, bucket);
    if (this.#buckets.size > this.#sweepAt) {
      this.#sweep(now);
      // Not looked through again until there are twice as many: a full map costs a request no more than an empty one.
      this.#sweepAt = Math.max(SWEEP_FROM, this.#buckets.size * 2);
    }
    return { ok: true };
  }

  /**
   * Give back a token `take` spent for `who`: the request turned out to cost nothing (a picture's 304, media-routes.ts),
   * so it is charged before its work and refunded after. Never above `burst`.
   */
  refund(who: string): void {
    const bucket = this.#buckets.get(addressKey(who));
    if (bucket !== undefined) bucket.tokens = Math.min(this.#limit.burst, bucket.tokens + 1);
  }

  /** Forget buckets that have refilled: they hold nothing a fresh one would not. */
  #sweep(now: number): void {
    const { perSecond, burst } = this.#limit;
    for (const [key, bucket] of this.#buckets) {
      if (bucket.tokens + ((now - bucket.at) / 1000) * perSecond >= burst) this.#buckets.delete(key);
    }
  }
}

/** Generous for people, tight enough to stop a loop. Candidates autosave about once a second while typing. */
export const DEFAULT_LIMITS = {
  organisation: { perSecond: 100, burst: 400 },
  attempt: { perSecond: 10, burst: 60 },
} as const satisfies Record<string, RateLimit>;
