import { describe, expect, it } from "vitest";
import { RateLimiter } from "./rate-limit.js";
import { LoginThrottle, passwordMatches, hashPassword } from "./staff-auth.js";

describe("the count of wrong tries", () => {
  it("is one for a whole IPv6 network, and apart for two IPv4 addresses", () => {
    const throttle = new LoginThrottle({ limit: 3 });
    for (let n = 1; n <= 3; n++) expect(throttle.take(`2001:db8:1:2::${n}`, "asha@example.com"), `try ${n}`).toBe(true);
    expect(throttle.take("2001:db8:1:2:ffff::9", "asha@example.com")).toBe(false);
    expect(throttle.take("2001:db8:1:3::1", "asha@example.com")).toBe(true);
    for (let n = 1; n <= 3; n++) throttle.failed("203.0.113.7", "asha@example.com");
    expect(throttle.blocked("203.0.113.7", "asha@example.com")).toBe(true);
    expect(throttle.blocked("203.0.113.8", "asha@example.com")).toBe(false);
  });

  it("gives back what was not a wrong try, never below none, and ends with its window", () => {
    let now = 0;
    const throttle = new LoginThrottle({ limit: 2, windowMs: 1000, now: () => now });
    for (let n = 0; n < 5; n++) {
      expect(throttle.take("10.0.0.1", "a")).toBe(true);
      throttle.giveBack("10.0.0.1", "a");
    }
    throttle.giveBack("10.0.0.1", "a");
    expect([throttle.take("10.0.0.1", "a"), throttle.take("10.0.0.1", "a"), throttle.take("10.0.0.1", "a")]).toEqual([true, true, false]);
    now = 1000;
    expect(throttle.blocked("10.0.0.1", "a")).toBe(false);
  });

  it("costs the same when there are many: a hundred thousand more failures are counted at once, and the newest are kept", () => {
    const throttle = new LoginThrottle({ limit: 1 });
    const started = performance.now();
    for (let n = 0; n < 120_000; n++) throttle.failed("10.0.0.1", `key ${n}`);
    // Each once walked all the others: minutes, not moments.
    expect(performance.now() - started).toBeLessThan(15_000);
    expect(throttle.blocked("10.0.0.1", "key 119999")).toBe(true);
    expect(throttle.blocked("10.0.0.1", "key 0")).toBe(false);
  }, 60_000);
});

describe("a rate for an address", () => {
  it("is one for a whole IPv6 network", () => {
    const limiter = new RateLimiter({ perSecond: 1, burst: 2 }, () => 0);
    expect([limiter.take("2001:db8:1:2::1").ok, limiter.take("2001:db8:1:2::2").ok, limiter.take("2001:db8:1:2::3").ok, limiter.take("2001:db8:1:3::3").ok]).toEqual([true, true, false, true]);
    limiter.refund("2001:db8:1:2::4");
    expect(limiter.take("2001:db8:1:2::5").ok).toBe(true);
  });

  it("costs the same when many addresses are held", () => {
    const limiter = new RateLimiter({ perSecond: 1 / 1e6, burst: 2 }, () => 0);
    const started = performance.now();
    for (let n = 0; n < 120_000; n++) limiter.take(`key ${n}`);
    expect(performance.now() - started).toBeLessThan(15_000);
  }, 60_000);
});

describe("a password", () => {
  it("is never right for an account without one, after the same work as a wrong one", async () => {
    const hash = await hashPassword("a long enough password");
    expect([await passwordMatches(hash, "a long enough password"), await passwordMatches(hash, "!"), await passwordMatches("!", "!"), await passwordMatches(null, "")]).toEqual([true, false, false, false]);
    const time = async (stored: string | null) => {
      const took: number[] = [];
      for (let n = 0; n < 5; n++) {
        const started = performance.now();
        await passwordMatches(stored, "another password");
        took.push(performance.now() - started);
      }
      return Math.min(...took);
    };
    // A refusal without the work takes a hundredth of it.
    expect(await time("!")).toBeGreaterThan((await time(hash)) / 4);
  }, 30_000);
});
