import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { GUEST, MEDIA_PATH, MediaSigner, mediaKey, openMediaUrl, parseMediaFile, SIGNED_WINDOW_SECONDS } from "./media-url.js";

/**
 * The picture addresses (plan P23; F3 §3.6 with F3-A5 and F3-A9): the open one names the file alone; a signed one
 * holds for its picture and reader until it expires, 6 to 12 hours after it was minted, and for nothing else.
 */

const SHA = "a".repeat(64);
const OTHER = "b".repeat(64);
const KEY = mediaKey("a server secret long enough for tests");
/** 3 Dec 2026, 10:00 UTC. */
const T0 = Date.UTC(2026, 11, 3, 10, 0, 0);

const parts = (url: string) => {
  const u = new URL(url, "https://learn.test");
  return { path: u.pathname, e: u.searchParams.get("e")!, u: u.searchParams.get("u")!, s: u.searchParams.get("s")!, keys: [...u.searchParams.keys()] };
};

describe("the open address", () => {
  it("is the file's name under /api/learn-media, with no query string", () => {
    expect(openMediaUrl(SHA)).toBe(`${MEDIA_PATH}/${SHA}.webp`);
    expect(openMediaUrl(SHA, true)).toBe(`/api/learn-media/${SHA}-800.webp`);
    expect(() => openMediaUrl("A".repeat(64))).toThrow();
    expect(() => openMediaUrl("../etc/passwd")).toThrow();
  });

  it("parses only a file's name", () => {
    expect(parseMediaFile(`${SHA}.webp`)).toEqual({ sha256: SHA, small: false });
    expect(parseMediaFile(`${SHA}-800.webp`)).toEqual({ sha256: SHA, small: true });
    for (const bad of [`${SHA}.png`, `${SHA}-1600.webp`, `${SHA.toUpperCase()}.webp`, `${SHA}.webp.webp`, `x${SHA}.webp`, `${SHA.slice(1)}.webp`, ""]) expect(parseMediaFile(bad), bad).toBeNull();
  });
});

describe("a signed address", () => {
  it("names the file under /s/, and carries an expiry, the reader and a 22-character signature", () => {
    const signer = new MediaSigner(KEY, () => T0);
    const url = parts(signer.sign(SHA, "learner-1"));
    expect(url.path).toBe(`/api/learn-media/s/${SHA}.webp`);
    expect(url.keys).toEqual(["e", "u", "s"]);
    expect(url.u).toBe("learner-1");
    expect(url.s).toMatch(/^[A-Za-z0-9_-]{22}$/);
    expect(parts(signer.sign(SHA, GUEST, true)).path).toBe(`/api/learn-media/s/${SHA}-800.webp`);
  });

  it("is the HMAC of learn-media|<sha>|<e>|<u> under a key made from the server's secret for this purpose", () => {
    const signer = new MediaSigner(KEY, () => T0);
    const url = parts(signer.sign(SHA, "learner-1"));
    const purpose = createHmac("sha256", "a server secret long enough for tests").update("parikshaa-learn-media").digest();
    expect(purpose.equals(KEY)).toBe(true);
    expect(url.s).toBe(createHmac("sha256", purpose).update(`learn-media|${SHA}|${url.e}|learner-1`).digest("base64url").slice(0, 22));
  });

  it("expires at the end of the next 6-hour window: the same address all window long, good for 6 to 12 hours", () => {
    const at = (ms: number) => new MediaSigner(KEY, () => ms);
    const start = Math.floor(T0 / 1000 / SIGNED_WINDOW_SECONDS) * SIGNED_WINDOW_SECONDS * 1000;
    const first = at(start).sign(SHA, "learner-1");
    expect(at(start + 5 * 3600_000).sign(SHA, "learner-1")).toBe(first);
    expect(Number(parts(first).e) * 1000 - start).toBe(12 * 3600_000);
    expect(at(start + 6 * 3600_000).sign(SHA, "learner-1")).not.toBe(first);
    for (const offset of [0, 1, 3 * 3600_000, 6 * 3600_000 - 1]) {
      const ahead = Number(parts(at(start + offset).sign(SHA, "x")).e) * 1000 - (start + offset);
      expect(ahead).toBeGreaterThan(6 * 3600_000 - 1000);
      expect(ahead).toBeLessThanOrEqual(12 * 3600_000);
    }
  });

  it("holds for its picture and reader until it expires", () => {
    let now = T0;
    const signer = new MediaSigner(KEY, () => now);
    const url = parts(signer.sign(SHA, "learner-1"));
    expect(signer.verify(SHA, url)).toBe(true);
    expect(signer.secondsLeft(url)).toBe(Number(url.e) - T0 / 1000);
    now = Number(url.e) * 1000 - 1000;
    expect(signer.verify(SHA, url)).toBe(true);
    now = Number(url.e) * 1000;
    expect(signer.verify(SHA, url)).toBe(false);
  });

  it("holds for nothing else: another picture, reader, expiry, key, or a signature changed by one character", () => {
    const signer = new MediaSigner(KEY, () => T0);
    const url = parts(signer.sign(SHA, "learner-1"));
    expect(signer.verify(OTHER, url)).toBe(false);
    expect(signer.verify(SHA, { ...url, u: "learner-2" })).toBe(false);
    expect(signer.verify(SHA, { ...url, u: GUEST })).toBe(false);
    expect(signer.verify(SHA, { ...url, e: String(Number(url.e) + SIGNED_WINDOW_SECONDS) })).toBe(false);
    expect(signer.verify(SHA, { ...url, e: String(Number(url.e) - 1) })).toBe(false);
    expect(new MediaSigner(mediaKey("another secret, as after a rotation"), () => T0).verify(SHA, url)).toBe(false);
    const flipped = (url.s[0] === "A" ? "B" : "A") + url.s.slice(1);
    expect(signer.verify(SHA, { ...url, s: flipped })).toBe(false);
    expect(signer.verify(SHA, { ...url, s: url.s.slice(0, 21) })).toBe(false);
    expect(signer.verify(SHA, { ...url, s: `${url.s}A` })).toBe(false);
  });

  it("refuses an expiry too far ahead, even one it signed itself, and anything not shaped as one", () => {
    const later = new MediaSigner(KEY, () => T0 + 7 * 3600_000);
    const url = parts(later.sign(SHA, "learner-1"));
    // Minted 7 hours on: from T0 it is more than 12 hours ahead.
    expect(new MediaSigner(KEY, () => T0).verify(SHA, url)).toBe(false);
    expect(later.verify(SHA, url)).toBe(true);
    const signer = new MediaSigner(KEY, () => T0);
    const good = parts(signer.sign(SHA, "learner-1"));
    for (const e of ["", "0", "-5", "1e10", " 1", `${good.e}.0`, `0${good.e}`]) expect(signer.verify(SHA, { ...good, e }), e).toBe(false);
    for (const u of ["", "a b", "a/b", "x".repeat(81), "ü"]) expect(signer.verify(SHA, { ...good, u }), u).toBe(false);
    expect(signer.verify(SHA, { e: good.e, u: good.u })).toBe(false);
    expect(signer.verify(SHA, { e: [good.e], u: good.u, s: good.s })).toBe(false);
    expect(signer.verify("not-a-sha", good)).toBe(false);
  });

  it("mints only for a picture's hash and a reader that can ride in a URL, with a key of 32 bytes or more", () => {
    const signer = new MediaSigner(KEY, () => T0);
    expect(() => signer.sign("../x", "learner-1")).toThrow();
    expect(() => signer.sign(SHA, "a&s=b")).toThrow();
    expect(() => new MediaSigner(Buffer.alloc(16))).toThrow();
  });
});
