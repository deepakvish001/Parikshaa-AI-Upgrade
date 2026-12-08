import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * The addresses of Learn's pictures (plan P23; docs/learn/launch/F3-media.md §3.6 with F3-A5 and F3-A9).
 *
 * A picture is named by the SHA-256 of its 1600 px WebP; `-800` asks for its phone-sized copy (F3-A15), and a picture
 * without one answers with its only one. Two paths, so a CDN can keep one and never the other:
 *
 * - **open**, `/api/learn-media/<sha>[-800].webp`: a picture on a page anyone may read (the statement of a published,
 *   public problem; migration 0082's `content_media_open`). No query string, so the CDN keeps one copy for everyone.
 * - **signed**, `/api/learn-media/s/<sha>[-800].webp?e&u&s`: every other picture (a lesson's, an editorial's, a
 *   contest-only problem's), minted only after the lock that guards its text has said yes. `s` is an HMAC of
 *   `learn-media|<sha>|<e>|<u>`: `e` the expiry in Unix seconds, `u` the reader it was minted for (a learner's id, or
 *   `guest`), which the route also rate-limits by (VF30: a college lab is one address).
 *
 * The key is the server's own secret put through an HMAC with this purpose's name, so the owner keeps no new key, and
 * no other signature the server makes can stand in for one of these. Rotating the secret ends every signed URL; a
 * client reads the page again and gets new ones.
 *
 * Pure (no database, no clock but the one given), so its tests need neither.
 */

/** What the key is derived for: nothing else the server signs uses this name. */
export const MEDIA_URL_PURPOSE = "parikshaa-learn-media";

/** Where the API serves pictures, as the browser asks for them (the API takes `/api` off, server.ts). */
export const MEDIA_PATH = "/api/learn-media";

/** A picture's name: the SHA-256 of its large rendition, lowercase hex. */
export const MEDIA_SHA = /^[0-9a-f]{64}$/;

/** A served file's name: the picture's hash, `-800` for the small rendition, `.webp`. */
export const MEDIA_FILE = /^([0-9a-f]{64})(-800)?\.webp$/;

/** The reader a URL is minted for when nobody is signed in: rate-limited by address instead (media-routes.ts). */
export const GUEST = "guest";

/** A reader as a URL carries it: a learner's id (a UUID) or GUEST. Anything else signs nothing. */
const READER = /^[A-Za-z0-9_-]{1,80}$/;

/** The reader to mint for: the signed-in learner's id, else GUEST (an id that could not ride in a URL counts as a guest). */
export const readerOf = (learnerId: string | null | undefined): string => (learnerId !== null && learnerId !== undefined && learnerId !== GUEST && READER.test(learnerId) ? learnerId : GUEST);

/** URLs minted in one 6-hour window share their expiry, so a browser keeps one copy for the session (F3 §3.6). */
export const SIGNED_WINDOW_SECONDS = 6 * 3600;

/** A signature is good for at most 12 hours: two windows. */
export const SIGNED_MAX_SECONDS = 2 * SIGNED_WINDOW_SECONDS;

/** Characters of the base64url HMAC kept: 22, 132 bits. */
const SIGNATURE_LENGTH = 22;

/** The signing key, from the server's secret (`AssembleOptions.secret`), for pictures alone. */
export const mediaKey = (serverSecret: string): Buffer => createHmac("sha256", serverSecret).update(MEDIA_URL_PURPOSE).digest();

/** A served file's name. */
export const mediaFile = (sha256: string, small = false): string => `${sha256}${small ? "-800" : ""}.webp`;

/** The open address of a picture: for one anyone who can read its page may see. */
export function openMediaUrl(sha256: string, small = false): string {
  if (!MEDIA_SHA.test(sha256)) throw new Error("A picture is named by its SHA-256, 64 lowercase hex characters");
  return `${MEDIA_PATH}/${mediaFile(sha256, small)}`;
}

/** A served file's name taken apart; null when it is not one. */
export function parseMediaFile(name: string): { readonly sha256: string; readonly small: boolean } | null {
  const m = MEDIA_FILE.exec(name);
  return m === null ? null : { sha256: m[1]!, small: m[2] !== undefined };
}

/** What a signed address carries beside the file's name. */
export interface MediaSignature {
  readonly e: string;
  readonly u: string;
  readonly s: string;
}

/**
 * Mints and checks signed picture addresses. The clock is read once per call, in seconds; a test passes its own.
 */
export class MediaSigner {
  readonly #key: Buffer;
  readonly #now: () => number;

  constructor(key: Buffer, now: () => number = () => Date.now()) {
    if (key.length < 32) throw new Error("A picture-signing key is at least 32 bytes");
    this.#key = Buffer.from(key);
    this.#now = now;
  }

  /** The expiry of a URL minted now, in Unix seconds: the end of the next 6-hour window, so 6 to 12 hours ahead. */
  expiry(): number {
    const now = Math.floor(this.#now() / 1000);
    return (Math.floor(now / SIGNED_WINDOW_SECONDS) + 2) * SIGNED_WINDOW_SECONDS;
  }

  #mac(sha256: string, e: string, u: string): string {
    return createHmac("sha256", this.#key).update(`learn-media|${sha256}|${e}|${u}`).digest("base64url").slice(0, SIGNATURE_LENGTH);
  }

  /** A signed address of a picture for one reader (a learner's id, or GUEST). */
  sign(sha256: string, reader: string, small = false): string {
    if (!MEDIA_SHA.test(sha256)) throw new Error("A picture is named by its SHA-256, 64 lowercase hex characters");
    if (!READER.test(reader)) throw new Error("A reader is a learner's id or guest");
    const e = String(this.expiry());
    return `${MEDIA_PATH}/s/${mediaFile(sha256, small)}?e=${e}&u=${encodeURIComponent(reader)}&s=${this.#mac(sha256, e, reader)}`;
  }

  /**
   * Whether `signature` was minted here for this picture, and still holds: `e` a whole number of seconds in the future
   * and at most 12 hours ahead, `u` a reader, `s` its HMAC (compared in constant time).
   */
  verify(sha256: string, signature: Partial<Record<keyof MediaSignature, unknown>>): signature is MediaSignature {
    const { e, u, s } = signature;
    if (!MEDIA_SHA.test(sha256) || typeof e !== "string" || typeof u !== "string" || typeof s !== "string") return false;
    if (!/^[1-9][0-9]{0,11}$/.test(e) || !READER.test(u) || s.length !== SIGNATURE_LENGTH) return false;
    const now = Math.floor(this.#now() / 1000);
    const expires = Number(e);
    if (expires <= now || expires > now + SIGNED_MAX_SECONDS) return false;
    const want = Buffer.from(this.#mac(sha256, e, u));
    const got = Buffer.from(s);
    return got.length === want.length && timingSafeEqual(got, want);
  }

  /** Seconds a signed answer may be kept privately: until its URL expires. */
  secondsLeft(signature: MediaSignature): number {
    return Math.max(0, Number(signature.e) - Math.floor(this.#now() / 1000));
  }
}
