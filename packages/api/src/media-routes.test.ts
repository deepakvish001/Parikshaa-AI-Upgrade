import { createHash } from "node:crypto";
import type { FastifyReply } from "fastify";
import { describe, expect, it, vi } from "vitest";
import { MemoryBlobs, type ContentMediaRecord, type MediaServed } from "@parikshaa/store";
import { LearnMedia, type MediaLibrary } from "./content-view.js";
import { MediaServer, mediaPurgeFromEnv, sendMedia, VercelMediaPurge, type MediaAnswer, type MediaRequest } from "./media-routes.js";
import { GUEST, MediaSigner, mediaKey } from "./media-url.js";

/**
 * The picture server's own rules (plan P23; F3-A4, A5, A6, A9), without a database: the rates (one reader 600 a minute,
 * 61 learners behind one address each 50 without a refusal, an address 3,000 a minute, a 304 not counted, no header
 * past them), bytes from the bucket checked against their hash before they are kept or sent, the lock asked on every
 * request though the bytes are kept, what the CDN may keep, and the CDN purge.
 */

const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const BYTES = Buffer.from("a picture's bytes");
const SHA = sha(BYTES);
const KEY = mediaKey("a server secret long enough for tests");

/** A library with one picture, open while `open` says so, its bytes in the bucket under `objectKey` or in its row. */
function library(options: { open?: () => boolean; inBucket?: boolean } = {}) {
  const calls = { open: 0, signed: 0 };
  const served = (): MediaServed => ({ sha256: SHA, mime: "image/webp", objectKey: options.inBucket === true ? `org-a/${SHA}.webp` : null, inline: options.inBucket === true ? null : BYTES });
  const store: MediaLibrary = {
    usesFor: async () => [],
    get: async () => null as ContentMediaRecord | null,
    open: async (s) => {
      calls.open++;
      return s === SHA && (options.open?.() ?? true) ? served() : null;
    },
    signed: async (s) => {
      calls.signed++;
      return s === SHA ? served() : null;
    },
  };
  return { store, calls };
}

const open = (ip = "10.0.0.1", extra: Partial<MediaRequest> = {}): MediaRequest => ({ name: `${SHA}.webp`, signed: false, query: null, ip, ...extra });
function signedRequest(signer: MediaSigner, reader: string, ip = "10.0.0.1", extra: Partial<MediaRequest> = {}): MediaRequest {
  const url = new URL(signer.sign(SHA, reader), "https://learn.test");
  return { name: `${SHA}.webp`, signed: true, query: Object.fromEntries(url.searchParams), ip, ...extra };
}

describe("the rates", () => {
  it("lets 61 learners behind one address fetch 50 signed pictures each, and stops one reader past 600 a minute", async () => {
    const signer = new MediaSigner(KEY);
    const server = new MediaServer(new LearnMedia({ store: library().store, signer }), { now: () => 0 });
    for (let learner = 0; learner < 61; learner++) {
      const request = signedRequest(signer, `learner-${learner}`, "203.0.113.7");
      for (let i = 0; i < 50; i++) expect((await server.answer(request)).kind, `learner ${learner}, picture ${i}`).toBe("bytes");
    }
    const busy = signedRequest(signer, "busy-learner", "198.51.100.1");
    for (let i = 0; i < 600; i++) expect((await server.answer(busy)).kind).toBe("bytes");
    expect(await server.answer(busy)).toMatchObject({ kind: "limited", retryAfterSeconds: 1 });
    // Another reader at the same address is not held up by that one.
    expect((await server.answer(signedRequest(signer, "another", "198.51.100.1"))).kind).toBe("bytes");
  });

  it("limits an address to 3,000 a minute on the open path and for a guest's signed requests, and never counts a 304", async () => {
    const signer = new MediaSigner(KEY);
    const { store, calls } = library();
    const server = new MediaServer(new LearnMedia({ store, signer }), { now: () => 0 });
    // The CDN asking whether its copy is still good: checked (the lock, every time), answered, not counted.
    for (let i = 0; i < 5_000; i++) expect((await server.answer(open("10.0.0.1", { ifNoneMatch: `"${SHA}"` }))).kind).toBe("unchanged");
    expect(calls.open).toBe(5_000);
    for (let i = 0; i < 3_000; i++) expect((await server.answer(open())).kind).toBe("bytes");
    expect((await server.answer(open())).kind).toBe("limited");
    // A refused request asks nothing of the database, an If-None-Match or not.
    const before = calls.open;
    expect((await server.answer(open())).kind).toBe("limited");
    expect((await server.answer(open("10.0.0.1", { ifNoneMatch: `"${SHA}"` }))).kind).toBe("limited");
    expect(calls.open).toBe(before);
    // A guest's signed requests share their address's bucket; a refused signature costs it too.
    expect((await server.answer(signedRequest(signer, GUEST))).kind).toBe("limited");
    const other = new MediaServer(new LearnMedia({ store, signer }), { now: () => 0 });
    const bad = { ...signedRequest(signer, "learner-1", "192.0.2.9"), query: { e: "1", u: "learner-1", s: "x".repeat(22) } };
    for (let i = 0; i < 3_000; i++) expect((await other.answer(bad)).kind).toBe("gone");
    expect((await other.answer(bad)).kind).toBe("limited");
  });

  it("counts a request whose If-None-Match names another copy, so no header gets round the rate or past it to the database", async () => {
    const { store, calls } = library();
    const server = new MediaServer(new LearnMedia({ store, signer: null }), { now: () => 0 });
    const kinds: Record<string, number> = {};
    // Unknown pictures, each asked with an ETag that is not theirs: misses, every one counted.
    for (let i = 0; i < 10_000; i++) {
      const name = `${sha(Buffer.from(`unknown ${i}`))}.webp`;
      const kind = (await server.answer(open("192.0.2.50", { name, ifNoneMatch: `"x"` }))).kind;
      kinds[kind] = (kinds[kind] ?? 0) + 1;
    }
    expect(kinds).toEqual({ gone: 3_000, limited: 7_000 });
    expect(calls.open).toBe(3_000);
    // A known one, with an ETag that is not its own: its bytes, counted; the address is spent, so a 304 waits too.
    const fresh = new MediaServer(new LearnMedia({ store, signer: null }), { now: () => 0 });
    for (let i = 0; i < 3_000; i++) expect((await fresh.answer(open("192.0.2.51", { ifNoneMatch: `"an older copy"` }))).kind).toBe("bytes");
    expect((await fresh.answer(open("192.0.2.51", { ifNoneMatch: `"${SHA}"` }))).kind).toBe("limited");
  });
});

describe("what the CDN may keep", () => {
  /** A reply that records what `sendMedia` sets on it. */
  function recorded() {
    const headers: Record<string, string> = {};
    const out = { headers, status: 200 };
    const reply = {
      headers: (set: Record<string, string>) => (Object.assign(headers, set), reply),
      header: (name: string, value: string) => ((headers[name] = value), reply),
      code: (status: number) => ((out.status = status), reply),
      send: () => reply,
    };
    return { reply: reply as unknown as FastifyReply, out };
  }
  const sent = (answer: MediaAnswer) => {
    const { reply, out } = recorded();
    sendMedia(reply, answer);
    return out;
  };

  it("keeps an open picture a day, tagged for its purge, only when a takedown can empty it; else no copy at all", async () => {
    const signer = new MediaSigner(KEY);
    const purged = new MediaServer(new LearnMedia({ store: library().store, signer, purge: { purge: async () => undefined } }));
    const unpurged = new MediaServer(new LearnMedia({ store: library().store, signer }));
    for (const conditional of [false, true]) {
      const extra = conditional ? { ifNoneMatch: `"${SHA}"` } : {};
      const kept = await purged.answer(open("10.0.0.1", extra));
      expect(kept).toMatchObject({ kind: conditional ? "unchanged" : "bytes", cdn: true, privateSeconds: null });
      expect(sent(kept).headers).toMatchObject({ "cache-control": "public, max-age=3600", "vercel-cdn-cache-control": "max-age=86400, stale-while-revalidate=600", "vercel-cache-tag": `lm-${SHA}` });
      expect(sent(kept).headers["cdn-cache-control"]).toBeUndefined();
      const notKept = await unpurged.answer(open("10.0.0.1", extra));
      expect(notKept).toMatchObject({ cdn: false, privateSeconds: null });
      const headers = sent(notKept).headers;
      expect(headers).toMatchObject({ "cache-control": "public, max-age=3600", "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store", etag: `"${SHA}"` });
      expect(headers["vercel-cache-tag"]).toBeUndefined();
      // A signed picture is never the CDN's, purge or not.
      const signed = await purged.answer(signedRequest(signer, "learner-1", "10.0.0.1", extra));
      expect(signed).toMatchObject({ cdn: false });
      expect(sent(signed).headers).toMatchObject({ "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store" });
      expect(sent(signed).headers["vercel-cache-tag"]).toBeUndefined();
    }
  });
});

describe("the bytes", () => {
  it("reads them from the bucket once, checked against their hash, and asks the lock on every request", async () => {
    let isOpen = true;
    const blobs = new MemoryBlobs();
    await blobs.put(`org-a/${SHA}.webp`, BYTES);
    const get = vi.spyOn(blobs, "get");
    const server = new MediaServer(new LearnMedia({ store: library({ open: () => isOpen, inBucket: true }).store, signer: null, blobs }));
    const first = await server.answer(open());
    expect(first).toMatchObject({ kind: "bytes", sha256: SHA });
    expect(first.kind === "bytes" && first.bytes.equals(BYTES)).toBe(true);
    expect((await server.answer(open())).kind).toBe("bytes");
    expect(get).toHaveBeenCalledTimes(1);
    expect(server.kept).toEqual({ pictures: 1, bytes: BYTES.length });
    // Hidden since: gone, though its bytes are kept.
    isOpen = false;
    expect((await server.answer(open())).kind).toBe("gone");
    expect(server.kept.pictures).toBe(1);
  });

  it("never serves bytes that are not what their name says, nor a missing object, and says so in the log", async () => {
    const blobs = new MemoryBlobs();
    await blobs.put(`org-a/${SHA}.webp`, Buffer.from("something written behind our back"));
    const error = vi.fn();
    const server = new MediaServer(new LearnMedia({ store: library({ inBucket: true }).store, signer: null, blobs }), { log: { error } });
    expect((await server.answer(open())).kind).toBe("gone");
    expect(error).toHaveBeenCalledWith(expect.objectContaining({ alert: "learn_media_sha_mismatch", sha256: SHA }), expect.any(String));
    expect(server.kept.pictures).toBe(0);
    await blobs.remove([`org-a/${SHA}.webp`]);
    expect((await server.answer(open())).kind).toBe("gone");
    // A picture in the bucket, and a server with none.
    const bucketless = new MediaServer(new LearnMedia({ store: library({ inBucket: true }).store, signer: null }), { log: { error } });
    expect((await bucketless.answer(open())).kind).toBe("gone");
    expect(error).toHaveBeenCalledTimes(3);
  });

  it("keeps at most the bytes it is given room for, the least recently used going first", async () => {
    const server = new MediaServer(new LearnMedia({ store: library().store, signer: null }), { maxBytes: BYTES.length - 1 });
    expect((await server.answer(open())).kind).toBe("bytes");
    expect(server.kept).toEqual({ pictures: 0, bytes: 0 });
  });

  it("refuses a signed address when the server signs nothing, and an open name it cannot read", async () => {
    const signer = new MediaSigner(KEY);
    const unsigned = new MediaServer(new LearnMedia({ store: library().store, signer: null }));
    expect((await unsigned.answer(signedRequest(signer, "learner-1"))).kind).toBe("gone");
    const server = new MediaServer(new LearnMedia({ store: library().store, signer }));
    for (const name of [`${SHA}.jpg`, `${SHA}-400.webp`, "x.webp"]) expect((await server.answer(open("10.0.0.1", { name }))).kind, name).toBe("gone");
    expect((await server.answer(open("10.0.0.1", { query: {} }))).kind).toBe("gone");
  });
});

describe("emptying the CDN's copies", () => {
  it("deletes each picture's tag through Vercel's API, in batches, and throws when Vercel refuses", async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    const fake = (async (url: URL | string, init?: RequestInit) => {
      calls.push({ url: String(url), init: init! });
      return new Response("{}", { status: calls.length === 3 ? 500 : 200 });
    }) as typeof fetch;
    const purge = new VercelMediaPurge({ token: "vercel-token", project: "prj_learn", team: "team_1", fetch: fake });
    const shas = Array.from({ length: 60 }, (_, i) => sha(Buffer.from(String(i))));
    await purge.purge([...shas, shas[0]!, "not-a-sha"]);
    expect(calls).toHaveLength(2);
    expect(calls[0]!.url).toBe("https://api.vercel.com/v1/edge-cache/dangerously-delete-by-tags?projectIdOrName=prj_learn&teamId=team_1");
    expect(calls[0]!.init).toMatchObject({ method: "POST", headers: { authorization: "Bearer vercel-token", "content-type": "application/json" } });
    expect(JSON.parse(String(calls[0]!.init.body)).tags).toEqual(shas.slice(0, 50).map((s) => `lm-${s}`));
    expect(JSON.parse(String(calls[1]!.init.body)).tags).toHaveLength(10);
    await expect(purge.purge([SHA])).rejects.toThrow(/500/);
  });

  it("is set up from the environment only with a token and a project", () => {
    expect(mediaPurgeFromEnv({})).toBeNull();
    expect(mediaPurgeFromEnv({ VERCEL_PURGE_TOKEN: "t" })).toBeNull();
    expect(mediaPurgeFromEnv({ VERCEL_PURGE_TOKEN: " ", VERCEL_PROJECT_ID: "prj" })).toBeNull();
    expect(mediaPurgeFromEnv({ VERCEL_PURGE_TOKEN: "t", VERCEL_PROJECT_ID: "prj" })).toBeInstanceOf(VercelMediaPurge);
  });

  it("warns when a takedown cannot empty the CDN's copies; with no purge set up the CDN has none to empty", async () => {
    const warn = vi.fn();
    const none = new LearnMedia({ store: library().store, signer: null, warn });
    expect(none.cdnPurged).toBe(false);
    expect(await none.takenDown([])).toBe(true);
    expect(await none.takenDown([SHA])).toBe(true);
    expect(warn).not.toHaveBeenCalled();
    const failing = new LearnMedia({ store: library().store, signer: null, warn, purge: { purge: async () => Promise.reject(new Error("down")) } });
    expect(await failing.takenDown([SHA])).toBe(false);
    expect(warn).toHaveBeenLastCalledWith(expect.stringMatching(/purge failed .*down/));
    const purged: string[][] = [];
    const working = new LearnMedia({ store: library().store, signer: null, warn, purge: { purge: async (s) => void purged.push([...s]) } });
    expect(working.cdnPurged).toBe(true);
    expect(await working.takenDown([SHA])).toBe(true);
    expect(purged).toEqual([[SHA]]);
  });
});
