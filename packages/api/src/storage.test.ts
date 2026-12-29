import { createServer, type IncomingMessage, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { MemoryBlobs } from "@parikshaa/store";
import { MemoryStreamingBlobs, StorageTooLarge, streamingOf, streams, SupabaseStorage, storageFromEnv, testsStorageFromEnv, UPLOAD_CHUNK_BYTES } from "./storage.js";
import { TestSets } from "./test-sets.js";

/**
 * Supabase Storage for proctoring photos (docs/F1-GO-LIVE-PLAN.md §8.2),
 * against a small stand-in that answers the way Storage's REST API does,
 * "not found" as a 400 included.
 */

const SECRET = "sb_secret_test_key_000000000000_abcdefgh";

interface Seen {
  readonly method: string;
  readonly url: string;
  readonly apikey: string | undefined;
  readonly authorization: string | undefined;
}

let server: Server;
let base: string;
let seen: Seen[];
let buckets: Map<string, { public: boolean }>;
let objects: Map<string, Buffer>;
/** Resumable uploads under way (TUS): where each goes, how long it is, what has come. */
let uploads: Map<string, { object: string; length: number; parts: Buffer[]; offset: number }>;
/** The next PATCH answers 500: before keeping its bytes ("before"), or after ("after", the answer lost on the way). */
let failPatch: "before" | "after" | null;
/** The project's upload limit, as Supabase's (50 MB unless raised): larger objects are refused, as Storage refuses them. */
let uploadLimit: number;

const body = async (req: IncomingMessage) => {
  const parts: Buffer[] = [];
  for await (const part of req) parts.push(part as Buffer);
  return Buffer.concat(parts);
};

beforeEach(async () => {
  seen = [];
  buckets = new Map();
  objects = new Map();
  uploads = new Map();
  failPatch = null;
  uploadLimit = Number.POSITIVE_INFINITY;
  server = createServer(async (req, res) => {
    const url = req.url ?? "";
    seen.push({ method: req.method ?? "", url, apikey: req.headers["apikey"] as string | undefined, authorization: req.headers.authorization });
    const send = (status: number, json: unknown) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(json));
    const notFound = () => send(400, { statusCode: "404", error: "not_found", message: "Object not found" });
    if (req.headers["apikey"] !== SECRET) return send(401, { message: "Invalid API key" });
    const data = await body(req);
    let m: RegExpExecArray | null;
    if (req.method === "GET" && (m = /^\/storage\/v1\/bucket\/([^/]+)$/.exec(url))) {
      const b = buckets.get(decodeURIComponent(m[1]!));
      return b === undefined ? send(400, { statusCode: "404", error: "Bucket not found" }) : send(200, { id: m[1], public: b.public });
    }
    if (req.method === "POST" && url === "/storage/v1/bucket") {
      const made = JSON.parse(data.toString()) as { id: string; public: boolean };
      buckets.set(made.id, { public: made.public });
      return send(200, { name: made.id });
    }
    if (req.method === "POST" && (m = /^\/storage\/v1\/object\/(.+)$/.exec(url))) {
      objects.set(decodeURIComponent(m[1]!), data);
      return send(200, { Key: m[1] });
    }
    if (req.method === "HEAD" && (m = /^\/storage\/v1\/object\/authenticated\/(.+)$/.exec(url))) return void res.writeHead(objects.has(decodeURIComponent(m[1]!)) ? 200 : 400).end();
    if (req.method === "GET" && (m = /^\/storage\/v1\/object\/authenticated\/(.+)$/.exec(url))) {
      const o = objects.get(decodeURIComponent(m[1]!));
      return o === undefined ? notFound() : res.writeHead(200, { "content-type": "application/octet-stream" }).end(o);
    }
    if (req.method === "POST" && url === "/storage/v1/upload/resumable") {
      if (req.headers["tus-resumable"] !== "1.0.0") return send(412, { message: "Tus-Resumable" });
      const meta = Object.fromEntries(
        String(req.headers["upload-metadata"])
          .split(",")
          .map((pair) => {
            const [name, value] = pair.split(" ") as [string, string];
            return [name, Buffer.from(value, "base64").toString("utf8")];
          }),
      );
      // tus answers 413 when the whole upload would pass the limit.
      if (Number(req.headers["upload-length"]) > uploadLimit) return send(413, { message: "Maximum size exceeded" });
      const id = `up-${uploads.size + 1}`;
      uploads.set(id, { object: `${meta["bucketName"]}/${meta["objectName"]}`, length: Number(req.headers["upload-length"]), parts: [], offset: 0 });
      return res.writeHead(201, { location: `/storage/v1/upload/resumable/${id}`, "tus-resumable": "1.0.0" }).end();
    }
    if ((m = /^\/storage\/v1\/upload\/resumable\/([^/]+)$/.exec(url))) {
      const upload = uploads.get(m[1]!);
      if (upload === undefined) return send(404, { message: "no upload" });
      if (req.method === "HEAD") return res.writeHead(200, { "upload-offset": String(upload.offset), "upload-length": String(upload.length) }).end();
      if (req.method !== "PATCH") return send(405, {});
      if (req.headers["content-type"] !== "application/offset+octet-stream") return send(415, {});
      if (Number(req.headers["upload-offset"]) !== upload.offset) return send(409, { message: "offset" });
      const last = upload.offset + data.length === upload.length;
      // Storage's resumable uploads take 6 MB pieces, only the last one shorter.
      if (data.length !== UPLOAD_CHUNK_BYTES && !last) return send(400, { message: `piece of ${data.length}` });
      if (failPatch === "before") {
        failPatch = null;
        return send(500, { message: "busy" });
      }
      upload.parts.push(data);
      upload.offset += data.length;
      if (upload.offset === upload.length) objects.set(upload.object, Buffer.concat(upload.parts));
      if (failPatch === "after") {
        failPatch = null;
        return send(500, { message: "lost" });
      }
      return res.writeHead(204, { "upload-offset": String(upload.offset), "tus-resumable": "1.0.0" }).end();
    }
    if (req.method === "DELETE" && (m = /^\/storage\/v1\/object\/([^/]+)$/.exec(url))) {
      const { prefixes } = JSON.parse(data.toString()) as { prefixes: string[] };
      for (const p of prefixes) objects.delete(`${m[1]}/${p}`);
      return send(200, []);
    }
    return send(500, { message: `unexpected ${req.method} ${url}` });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterEach(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

describe("Supabase Storage", () => {
  it("makes a private bucket, keeps, fetches and deletes objects, with the secret key in apikey alone", async () => {
    const storage = new SupabaseStorage({ url: `${base}/`, secretKey: SECRET, bucket: "proctor-media" });
    await storage.ensureBucket();
    expect(buckets.get("proctor-media")).toEqual({ public: false });
    await storage.ensureBucket();
    expect(seen.filter((s) => s.method === "POST" && s.url === "/storage/v1/bucket")).toHaveLength(1);

    const bytes = Buffer.from([0, 1, 2, 255]);
    await storage.put("org-a/attempt-1/photo-1", bytes);
    expect(objects.get("proctor-media/org-a/attempt-1/photo-1")?.equals(bytes)).toBe(true);
    expect((await storage.get("org-a/attempt-1/photo-1"))?.equals(bytes)).toBe(true);
    expect(await storage.get("org-a/attempt-1/nothing")).toBeNull();

    await storage.remove(["org-a/attempt-1/photo-1", "org-a/attempt-1/nothing"]);
    expect(objects.size).toBe(0);
    expect(seen.every((s) => s.apikey === SECRET && s.authorization === undefined)).toBe(true);
  });

  it("says whether an object is there without fetching it; a set it cannot ask for is not known to be there", async () => {
    const storage = new SupabaseStorage({ url: base, secretKey: SECRET, bucket: "learn-tests" });
    await storage.put("org/tests/a.json.gz", Buffer.from("x"));
    seen = [];
    expect([await storage.has("org/tests/a.json.gz"), await storage.has("org/tests/b.json.gz")]).toEqual([true, false]);
    expect(seen.map((s) => s.method)).toEqual(["HEAD", "HEAD"]);
    const ref = { sha256: "a".repeat(64), count: 1, hidden: 1, bytes: 1, samples: [] };
    expect(await new TestSets({ blobs: new SupabaseStorage({ url: "http://127.0.0.1:1", secretKey: SECRET, bucket: "learn-tests" }) }).there(orgId("org-a"), ref)).toBe(false);
    expect(await new TestSets({ blobs: null }).there(orgId("org-a"), ref)).toBe(false);
  });

  it("sends a legacy service_role JWT as the bearer too", async () => {
    const jwt = "eyJhbGciOiJIUzI1NiJ9.e30.sig";
    const calls: RequestInit[] = [];
    const storage = new SupabaseStorage({
      url: base,
      secretKey: jwt,
      bucket: "b",
      fetch: async (_url, init) => {
        calls.push(init ?? {});
        return new Response("{}", { status: 200 });
      },
    });
    await storage.put("k", Buffer.from("x"));
    expect(calls[0]!.headers).toMatchObject({ apikey: jwt, authorization: `Bearer ${jwt}` });
  });

  it("refuses a public bucket, and says plainly when storage refuses the key", async () => {
    buckets.set("open", { public: true });
    await expect(new SupabaseStorage({ url: base, secretKey: SECRET, bucket: "open" }).ensureBucket()).rejects.toThrow(/is public/);
    await expect(new SupabaseStorage({ url: base, secretKey: "sb_secret_wrong", bucket: "b" }).put("k", Buffer.from("x"))).rejects.toThrow(/answered 401/);
    await expect(new SupabaseStorage({ url: "http://127.0.0.1:1", secretKey: SECRET, bucket: "b" }).get("k")).rejects.toThrow(/could not be reached/);
  });

  it("takes a large object as a stream in 6 MB pieces through a resumable upload, and gives it back as a stream (lane C5b)", async () => {
    const storage = new SupabaseStorage({ url: base, secretKey: SECRET, bucket: "proctor-media" });
    const big = Buffer.alloc(2 * UPLOAD_CHUNK_BYTES + 12_345);
    for (let i = 0; i < big.length; i += 4096) big[i] = (i / 4096) % 251;
    // The source gives odd pieces, which the upload cuts into 6 MB ones.
    async function* source(bytes: Buffer) {
      for (let at = 0; at < bytes.length; at += 777_777) yield bytes.subarray(at, Math.min(bytes.length, at + 777_777));
    }
    await storage.putStream("exports/org-a/ct-1/j-1-c1-part1.bin", source(big), big.length);
    expect(objects.get("proctor-media/exports/org-a/ct-1/j-1-c1-part1.bin")?.equals(big)).toBe(true);
    expect(seen.filter((s) => s.method === "PATCH")).toHaveLength(3);

    const chunks: Buffer[] = [];
    for await (const chunk of (await storage.getStream("exports/org-a/ct-1/j-1-c1-part1.bin"))!) chunks.push(Buffer.from(chunk));
    expect(Buffer.concat(chunks).equals(big)).toBe(true);
    expect(await storage.getStream("exports/org-a/nothing")).toBeNull();

    // A small one goes whole, as put does.
    await storage.putStream("small", source(Buffer.from("hello")), 5);
    expect(objects.get("proctor-media/small")?.toString()).toBe("hello");
    // A stream that gives other than it said is refused.
    await expect(storage.putStream("short", source(Buffer.from("hel")), 5)).rejects.toThrow(/gave 3 bytes/);
    await expect(storage.putStream("long", source(big), big.length - 1)).rejects.toThrow(/more than/);
  });

  it("says plainly when Storage refuses an object as larger than its upload limit, whole or resumable", async () => {
    const storage = new SupabaseStorage({ url: base, secretKey: SECRET, bucket: "b" });
    uploadLimit = UPLOAD_CHUNK_BYTES;
    const big = Buffer.alloc(UPLOAD_CHUNK_BYTES + 10, 7);
    async function* once() {
      yield big;
    }
    const refused = await storage.putStream("big", once(), big.length).catch((error: unknown) => error);
    expect(refused).toBeInstanceOf(StorageTooLarge);
    expect(refused).toMatchObject({ bytes: big.length });
    expect(seen.filter((s) => s.method === "PATCH")).toHaveLength(0);
    // The standard upload says it as a 400 whose body carries 413.
    const whole = new SupabaseStorage({
      url: base,
      secretKey: SECRET,
      bucket: "b",
      fetch: async () => new Response(JSON.stringify({ statusCode: "413", error: "Payload too large", message: "The object exceeded the maximum allowed size" }), { status: 400 }),
    });
    await expect(whole.put("k", Buffer.alloc(10))).rejects.toBeInstanceOf(StorageTooLarge);
  });

  it("goes on with a resumable upload from where Storage got to when a piece fails", async () => {
    const storage = new SupabaseStorage({ url: base, secretKey: SECRET, bucket: "b" });
    const big = Buffer.alloc(UPLOAD_CHUNK_BYTES + 10, 7);
    async function* once() {
      yield big;
    }
    failPatch = "before";
    await storage.putStream("one", once(), big.length);
    expect(objects.get("b/one")?.equals(big)).toBe(true);
    // Kept, but the answer lost: Storage says where it got to, and the piece is not sent twice.
    failPatch = "after";
    await storage.putStream("two", once(), big.length);
    expect(objects.get("b/two")?.equals(big)).toBe(true);
    expect(seen.filter((s) => s.method === "PATCH")).toHaveLength(5);
  });

  it("streams a memory bucket too, in pieces that cut across a reader's frames, and wraps one that does not stream", async () => {
    const memory = new MemoryStreamingBlobs();
    expect(streams(memory)).toBe(true);
    const bytes = Buffer.alloc(250_000, 3);
    async function* once() {
      yield bytes;
    }
    await memory.putStream("k", once(), bytes.length);
    const sizes: number[] = [];
    for await (const chunk of (await memory.getStream("k"))!) sizes.push(chunk.length);
    expect(sizes).toEqual([100_003, 100_003, 49_994]);
    const plain = new MemoryBlobs();
    expect(streams(plain)).toBe(false);
    const wrapped = streamingOf(plain);
    await wrapped.putStream("k", once(), bytes.length);
    expect(plain.objects.get("k")?.equals(bytes)).toBe(true);
    expect(await wrapped.getStream("missing")).toBeNull();
    await expect(wrapped.putStream("k", once(), 10)).rejects.toThrow(/more than/);
  });

  it("is configured from the environment, both values or neither", () => {
    expect(storageFromEnv({})).toBeNull();
    expect(storageFromEnv({ SUPABASE_URL: base, SUPABASE_SECRET_KEY: SECRET })).toBeInstanceOf(SupabaseStorage);
    expect(() => storageFromEnv({ SUPABASE_URL: base })).toThrow(/both/);
  });

  it("keeps large test sets in a private bucket of their own, never the photos' (2 Dec 2026)", async () => {
    expect(testsStorageFromEnv({})).toBeNull();
    expect(() => testsStorageFromEnv({ SUPABASE_SECRET_KEY: SECRET })).toThrow(/both/);
    expect(() => testsStorageFromEnv({ SUPABASE_URL: base, SUPABASE_SECRET_KEY: SECRET, LEARN_TESTS_BUCKET: "proctor-media" })).toThrow(/photos' bucket/);
    expect(() => testsStorageFromEnv({ SUPABASE_URL: base, SUPABASE_SECRET_KEY: SECRET, MEDIA_BUCKET: "media", LEARN_TESTS_BUCKET: "media" })).toThrow(/photos' bucket/);
    const storage = testsStorageFromEnv({ SUPABASE_URL: base, SUPABASE_SECRET_KEY: SECRET })!;
    await storage.ensureBucket();
    expect(buckets.get("learn-tests")).toEqual({ public: false });

    // Kept and loaded back through the REST API, gzipped under the organisation and the SHA-256.
    const sets = new TestSets({ blobs: storage });
    const tests = Array.from({ length: 10 }, (_, i) => ({ id: `t-${i}`, input: `${i}\n`.repeat(4000), expected: `${i}\n`, hidden: i > 0, weight: 1 }));
    const kept = await sets.keep(orgId("org-a"), tests);
    if (!("storedTests" in kept)) throw new Error("expected the set in storage");
    const object = objects.get(`learn-tests/org-a/tests/${kept.storedTests.sha256}.json.gz`)!;
    expect(object.subarray(0, 2).toString("hex")).toBe("1f8b");
    expect(await new TestSets({ blobs: storage }).load(orgId("org-a"), kept.storedTests)).toEqual(tests);
  });
});
