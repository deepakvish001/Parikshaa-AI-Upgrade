import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { S3Bucket, signedHeaders } from "./s3-bucket.js";
import { SupabaseStorage } from "./storage.js";
import { testsKey } from "./test-sets.js";
import { copyPlaceFromEnv, copyTests, DailyTestsCopy, FolderPlace, isWhole, verifyTests, type CopyPlace } from "./tests-copy.js";

const set = (n: number, org = "org-a") => {
  const json = JSON.stringify([{ id: `t${n}`, hidden: true, weight: 1, input: "x".repeat(n), expected: String(n) }]);
  return { key: testsKey(orgId(org), createHash("sha256").update(json).digest("hex")), bytes: gzipSync(json) };
};

/** A place in memory; `refuse` makes one key's put fail. */
class Shelf implements CopyPlace {
  readonly held = new Map<string, Buffer>();
  refuse: string | null = null;
  puts = 0;
  async *list() {
    for (const [key, bytes] of this.held) yield { key, bytes: bytes.length };
  }
  async get(key: string) {
    return this.held.get(key) ?? null;
  }
  async put(key: string, bytes: Buffer) {
    if (key === this.refuse) throw new Error("no room");
    this.puts += 1;
    this.held.set(key, bytes);
  }
}

const shelfOf = (...sets: readonly { key: string; bytes: Buffer }[]) => {
  const shelf = new Shelf();
  for (const s of sets) shelf.held.set(s.key, s.bytes);
  return shelf;
};

let folder: string;
beforeEach(async () => void (folder = await mkdtemp(join(tmpdir(), "tests-copy-"))));
afterEach(() => rm(folder, { recursive: true, force: true }));

describe("copying", () => {
  it("adds what is missing, leaves what is there, and brings everything back to an empty bucket", async () => {
    const sets = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => set(n, n % 2 === 0 ? "org-a" : "org-b"));
    const bucket = shelfOf(...sets);
    const copy = new FolderPlace(folder);
    expect(await copyTests(bucket, copy, { dryRun: true })).toMatchObject({ sets: 8, copied: 8, there: 0, bad: [] });
    expect(await readdir(folder)).toEqual([]);

    expect(await copyTests(bucket, copy)).toMatchObject({ sets: 8, copied: 8, there: 0, bad: [] });
    bucket.held.set(set(9).key, set(9).bytes);
    expect(await copyTests(bucket, copy)).toMatchObject({ sets: 9, copied: 1, there: 8, bad: [] });
    expect(await verifyTests(copy)).toEqual({ sets: 9, bad: [] });

    const empty = new Shelf();
    expect(await copyTests(copy, empty)).toMatchObject({ copied: 9, bad: [] });
    expect([...empty.held].sort()).toEqual([...bucket.held].sort());
  });

  it("never deletes from the copy what the bucket no longer has", async () => {
    const copy = shelfOf(set(1), set(2));
    expect(await copyTests(shelfOf(set(1)), copy)).toMatchObject({ sets: 1, copied: 0, there: 1 });
    expect(copy.held.size).toBe(2);
  });

  it("does not copy a set that is not what its name says, and says which", async () => {
    const [good, damaged] = [set(1), set(2)];
    const bucket = shelfOf(good, { key: damaged.key, bytes: Buffer.concat([damaged.bytes.subarray(0, 20)]) });
    const copy = new Shelf();
    expect(await copyTests(bucket, copy)).toMatchObject({ copied: 1, bad: [damaged.key] });
    expect([...copy.held.keys()]).toEqual([good.key]);
    // One set under another's name is as wrong as a damaged one.
    expect(await isWhole(good.key, damaged.bytes)).toBe(false);
    expect(await verifyTests(shelfOf({ key: good.key, bytes: damaged.bytes }))).toEqual({ sets: 1, bad: [good.key] });
  });

  it("copies again one that was cut off on its way, by its size", async () => {
    const whole = set(400);
    const copy = shelfOf({ key: whole.key, bytes: whole.bytes.subarray(0, 10) });
    expect(await copyTests(shelfOf(whole), copy)).toMatchObject({ copied: 1, there: 0 });
    expect(await verifyTests(copy)).toEqual({ sets: 1, bad: [] });
  });

  it("touches nothing but test sets, whatever a listing says", async () => {
    const bytes = set(1).bytes;
    const odd = ["../../etc/passwd", `../tests/${"a".repeat(64)}.json.gz`, "org-a/photos/1", `org-a/tests/${"A".repeat(64)}.json.gz`, "ops/are-you-there"];
    const copy = new Shelf();
    expect(await copyTests(shelfOf(...odd.map((key) => ({ key, bytes }))), copy)).toMatchObject({ sets: 0, copied: 0, bad: [] });
    expect(copy.puts).toBe(0);
  });

  it("stops when the copy cannot be written, rather than say it is done", async () => {
    const sets = [1, 2, 3].map((n) => set(n));
    const copy = new Shelf();
    copy.refuse = sets[1]!.key;
    await expect(copyTests(shelfOf(...sets), copy)).rejects.toThrow("no room");
  });

  it("the server's own copy keeps what went wrong until a copy goes well", async () => {
    const bucket = shelfOf(set(1), { key: set(2).key, bytes: set(3).bytes });
    const copy = new Shelf();
    const daily = new DailyTestsCopy({ from: bucket, to: copy });
    expect(daily.wrong).toBeNull();
    copy.refuse = set(1).key;
    await daily.run();
    expect(daily.wrong).toBe("The last copy stopped: no room");
    copy.refuse = null;
    await daily.run();
    expect(daily.wrong).toContain("1 sets in the bucket are not what their name says");
    bucket.held.set(set(2).key, set(2).bytes);
    await Promise.all([daily.run(), daily.run()]);
    expect([daily.wrong, copy.puts]).toEqual([null, 2]);
  });

  it("a file half written in a folder is not a set", async () => {
    const copy = new FolderPlace(folder);
    await copyTests(shelfOf(set(1)), copy);
    await writeFile(join(folder, "org-a", "tests", `${"b".repeat(64)}.json.gz.partial`), "half");
    expect(await verifyTests(copy)).toEqual({ sets: 1, bad: [] });
  });
});

describe("S3's signature", () => {
  // The worked examples of AWS's own guide, "Authenticating Requests: Using the Authorization Header (AWS Signature Version 4)".
  const keys = { region: "us-east-1", accessKey: "AKIAIOSFODNN7EXAMPLE", secret: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY" };
  const at = new Date("2013-05-24T00:00:00Z");
  const signature = (headers: Record<string, string>) => /Signature=([0-9a-f]{64})$/.exec(headers["authorization"]!)![1];

  it("is AWS's own for a get, a put and a listing", () => {
    expect(signature(signedHeaders(keys, { method: "GET", url: new URL("https://examplebucket.s3.amazonaws.com/test.txt"), at, headers: { range: "bytes=0-9" } }))).toBe(
      "f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41",
    );
    expect(
      signature(
        signedHeaders(keys, {
          method: "PUT",
          url: new URL("https://examplebucket.s3.amazonaws.com/test%24file.text"),
          at,
          body: Buffer.from("Welcome to Amazon S3."),
          headers: { date: "Fri, 24 May 2013 00:00:00 GMT", "x-amz-storage-class": "REDUCED_REDUNDANCY" },
        }),
      ),
    ).toBe("98ad721746da40c64f1a55b78f14c238d841ea1380cd77a1b5971af0ece108bd");
    expect(signature(signedHeaders(keys, { method: "GET", url: new URL("https://examplebucket.s3.amazonaws.com/?max-keys=2&prefix=J"), at }))).toBe(
      "34b48302e7b5fa45bde8084f4b7868a86f0a534bc59db6670ed5711ef69dc6f7",
    );
  });
});

describe("over the wire", () => {
  let server: Server;
  let base: string;
  const objects = new Map<string, Buffer>();
  const asked: string[] = [];

  /** Both sides at once: Supabase's Storage under /storage/v1, and S3 at /copies, three objects to a page. */
  beforeEach(async () => {
    objects.clear();
    asked.length = 0;
    server = createServer(async (req, res) => {
      const parts: Buffer[] = [];
      for await (const part of req) parts.push(part as Buffer);
      const data = Buffer.concat(parts);
      const url = new URL(req.url!, "http://x");
      asked.push(`${req.method} ${url.pathname}`);
      const own = (prefix: string) => [...objects.keys()].filter((k) => k.startsWith(prefix)).map((k) => k.slice(prefix.length)).sort();
      if (url.pathname === "/storage/v1/object/list/learn-tests") {
        const { prefix, limit, offset } = JSON.parse(data.toString()) as { prefix: string; limit: number; offset: number };
        const under = own(`supabase/${prefix === "" ? "" : `${prefix}/`}`);
        const names = [...new Set(under.map((k) => k.split("/")[0]!))].sort();
        const entries = names.map((name) => {
          const file = objects.get(`supabase/${prefix === "" ? "" : `${prefix}/`}${name}`);
          return file === undefined ? { name, id: null, metadata: null } : { name, id: "1", metadata: { size: file.length } };
        });
        return res.writeHead(200).end(JSON.stringify(entries.slice(offset, offset + limit)));
      }
      const supabase = /^\/storage\/v1\/object\/authenticated\/learn-tests\/(.+)$/.exec(url.pathname)?.[1];
      if (supabase !== undefined) {
        const held = objects.get(`supabase/${decodeURIComponent(supabase)}`);
        return held === undefined ? res.writeHead(404).end("{}") : res.writeHead(200).end(held);
      }
      if (!url.pathname.startsWith("/copies")) return res.writeHead(500).end();
      if (!/^AWS4-HMAC-SHA256 Credential=key\//.test(req.headers.authorization ?? "")) return res.writeHead(403).end("<Error><Code>SignatureDoesNotMatch</Code><Key>secret-name</Key></Error>");
      if (url.searchParams.get("list-type") === "2") {
        const all = own("copies/");
        const from = Number(url.searchParams.get("continuation-token") ?? 0);
        const page = all.slice(from, from + 3);
        const more = from + 3 < all.length;
        return res.writeHead(200).end(
          `<?xml version="1.0"?><ListBucketResult><IsTruncated>${more}</IsTruncated>${more ? `<NextContinuationToken>${from + 3}</NextContinuationToken>` : ""}${page.map((k) => `<Contents><Key>${k.replace(/&/g, "&amp;")}</Key><Size>${objects.get(`copies/${k}`)!.length}</Size></Contents>`).join("")}</ListBucketResult>`,
        );
      }
      const key = decodeURIComponent(url.pathname.slice(1));
      if (req.method === "PUT") {
        objects.set(key, data);
        return res.writeHead(200).end();
      }
      const held = objects.get(key);
      return held === undefined ? res.writeHead(404).end("<Error><Code>NoSuchKey</Code></Error>") : res.writeHead(200).end(held);
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterEach(() => new Promise<void>((resolve) => void server.close(() => resolve())));

  const copy = (accessKey = "key") => new S3Bucket({ endpoint: base, region: "auto", bucket: "copies", accessKey, secret: "s" });

  it("from Supabase's folders to an S3 bucket, page after page, and checked there", async () => {
    const sets = [1, 2, 3, 4, 5, 6, 7].map((n) => set(n, n < 4 ? "org a&b" : "org-b"));
    for (const s of sets) objects.set(`supabase/${s.key}`, s.bytes);
    const bucket = new SupabaseStorage({ url: base, secretKey: "sb_secret_x", bucket: "learn-tests" });
    expect(await copyTests(bucket, copy())).toMatchObject({ sets: 7, copied: 7, bad: [] });
    expect(await copyTests(bucket, copy())).toMatchObject({ sets: 7, copied: 0, there: 7 });
    expect(await verifyTests(copy())).toEqual({ sets: 7, bad: [] });
    expect(await copy().get("org-b/tests/none")).toBeNull();
  });

  it("a refusal says the code and nothing else of the answer", async () => {
    await expect(verifyTests(copy("wrong"))).rejects.toThrow(/^The copy's storage answered 403 \(SignatureDoesNotMatch\) when listing the bucket$/);
  });

  it("the command copies to a folder, checks it, and fails when a set there is damaged", async () => {
    const [a, b] = [set(1), set(2)];
    for (const s of [a, b]) objects.set(`supabase/${s.key}`, s.bytes);
    const run = (...args: string[]) =>
      new Promise<{ code: number; out: string }>((resolve) => {
        const env = { PATH: process.env["PATH"], SUPABASE_URL: base, SUPABASE_SECRET_KEY: "sb_secret_x" };
        execFile(process.execPath, [fileURLToPath(new URL("../dist/tests-copy-cli.js", import.meta.url)), ...args], { env }, (error, stdout, stderr) =>
          resolve({ code: error === null ? 0 : Number(error.code), out: stdout + stderr }),
        );
      });
    expect(await run()).toMatchObject({ code: 1, out: expect.stringContaining("Nowhere to copy to") });
    expect(await run("--everything")).toMatchObject({ code: 2 });
    expect(await run("--folder", folder)).toMatchObject({ code: 0, out: expect.stringContaining("copied 2") });
    expect(await run("--verify", "--folder", folder)).toMatchObject({ code: 0, out: expect.stringContaining("2 sets; 2 are whole") });
    await writeFile(join(folder, ...a.key.split("/")), b.bytes);
    expect(await run("--verify", "--folder", folder)).toMatchObject({ code: 1, out: expect.stringContaining(a.key) });
  });
});

describe("where it goes", () => {
  const all = { TESTS_COPY_S3_ENDPOINT: "https://a.r2.cloudflarestorage.com", TESTS_COPY_S3_REGION: "auto", TESTS_COPY_S3_BUCKET: "b", TESTS_COPY_S3_ACCESS_KEY: "k", TESTS_COPY_S3_SECRET: "s" };
  it("nowhere until it is set, and never by half", () => {
    expect(copyPlaceFromEnv({})).toBeNull();
    expect(copyPlaceFromEnv(all)).toBeInstanceOf(S3Bucket);
    expect(copyPlaceFromEnv({}, "/x")).toBeInstanceOf(FolderPlace);
    expect(() => copyPlaceFromEnv({ ...all, TESTS_COPY_S3_SECRET: "" })).toThrow("TESTS_COPY_S3_SECRET");
    expect(() => copyPlaceFromEnv({ ...all, TESTS_COPY_S3_ENDPOINT: "http://a.example" })).toThrow("https://");
  });
});
