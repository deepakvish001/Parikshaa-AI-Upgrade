import { createHash } from "node:crypto";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { unzipSync } from "fflate";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { DataKeys, ExportJobStore, IdentityStore, LedgerStore, pgliteExecutor, ProctorStore, staffScope, type MediaKind, type SqlExecutor } from "@parikshaa/store";
import { ContestExports, EXPORT_LINK_MS, EXPORT_SWEEP_MS, exportJobSource } from "./contest-export.js";
import { MemoryStreamingBlobs } from "./storage.js";
import { addOrganisation, addStaff, bearer, DATA_KEY, enrolTotp, freshDatabase, PUBLIC_URL, signIn, TOKEN_SECRET, wire } from "./testing/harness.js";

/**
 * A contest's background exports through their routes (docs/learn/CONTEST.md §5.2 #48-#53, §9.5 #19; lane C5b): asked
 * for by a person with contest:export_evidence and a second factor, made from the photos as they are kept, fetched by a
 * link of fifteen minutes that asks again at every download, at most three times, and gone when deleted or erased.
 * Every request, link, download and deletion is in the audit log.
 */

const T0 = Date.parse("2026-12-21T10:00:00Z");
const keys = new DataKeys(DATA_KEY);
const sha = (data: Uint8Array) => createHash("sha256").update(data).digest("hex");
const jpeg = (label: string) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from(`JFIF-PARIKSHAA-TEST-${label}`), Buffer.alloc(3_000, 7), Buffer.from([0xff, 0xd9])]);

describe("a contest's background exports, through their routes", () => {
  let db: PGlite;
  let sql: SqlExecutor;
  let app: FastifyInstance;
  let identity: IdentityStore;
  let exports: ContestExports;
  let blobs: MemoryStreamingBlobs;
  let org: OrgId;
  let now = T0;
  let tmp = "";
  let address = 0;
  const tokens: Record<string, string> = {};
  const users: Record<string, string> = {};
  const images = new Map<string, Buffer>();

  /** A staff request, a moment after the one before (so the audit log's times keep their order on the test's clock). */
  const call = (method: "GET" | "POST" | "DELETE", url: string, token: string | null, payload?: object) => {
    vi.setSystemTime(Date.now() + 10);
    return app.inject({ method, url, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }), remoteAddress: `198.51.100.${(address += 1) % 250}` });
  };
  /**
   * A download by its link, from an address of its own each time, a second after the one before (a link that is one is
   * opened once a second; the clock is the test's).
   */
  const fetchLink = (url: string) => {
    expect(url.startsWith(`${PUBLIC_URL}/api/exports/`)).toBe(true);
    vi.setSystemTime(Date.now() + 1_100);
    return app.inject({ method: "GET", url: url.slice(`${PUBLIC_URL}/api`.length), remoteAddress: `203.0.113.${(address += 1) % 250}` });
  };
  const audit = () =>
    sql.transaction((tx) => tx.query<{ action: string; actor_id: string | null; target: string | null; detail: Record<string, unknown> }>(`SELECT action, actor_id, target, detail FROM audit_log WHERE action LIKE 'contest.export%' ORDER BY at, id`), {
      "parikshaa.org_id": "org-a",
      "parikshaa.actor": "staff",
    });

  beforeAll(async () => {
    db = await freshDatabase();
    sql = pgliteExecutor(db);
    blobs = new MemoryStreamingBlobs();
    tmp = await mkdtemp(join(tmpdir(), "parikshaa-export-routes-"));
    const jobs = new ExportJobStore(sql);
    const proctor = new ProctorStore(sql, keys, { blobs });
    const ledger = new LedgerStore(sql, { keys });
    exports = new ContestExports({
      jobs,
      source: exportJobSource(jobs, proctor),
      identity: new IdentityStore(sql),
      audit: (orgId, entry) => ledger.appendAudit(staffScope(orgId), entry),
      keys,
      blobs,
      secret: TOKEN_SECRET,
      publicUrl: PUBLIC_URL,
      now: () => now,
      tmpDir: tmp,
      runInBackground: false,
    });
    ({ app, identity } = await wire(sql, { client: {} as unknown as Anthropic, server: { contests: { exports } } }));
    org = await addOrganisation(identity, "org-a", "NIT Trichy");
    for (const role of ["owner", "reviewer", "content_reviewer", "invigilator"] as const) users[role] = await addStaff(identity, org, `${role}@nit.test`, role);
    users["reviewer2"] = await addStaff(identity, org, "reviewer2@nit.test", "reviewer");
    users["owner2"] = await addStaff(identity, org, "owner2@nit.test", "owner");
    await sql.exec(`
      INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'December Cup', '{}'), ('org-a', 'exam-2', 'January Cup', '{}');
      INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by) VALUES
        ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u'),
        ('org-a', 'ct-2', 'exam-2', 'january-cup', 'January Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u');
      INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-1', 'org-a', 'one@college.edu.in', 'One', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two', 'x');
      INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'att-1', 'exam-1', 'learner:l-1'), ('org-a', 'att-2', 'exam-1', 'learner:l-2');
      INSERT INTO attempt_keys (org_id, attempt_id, wrapped_key) VALUES ('org-a', 'att-1', '${keys.newWrapped("org-a", "att-1")}'), ('org-a', 'att-2', '${keys.newWrapped("org-a", "att-2")}');
      INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id) VALUES
        ('org-a', 'r-1', 'ct-1', 'l-1', 'Asha K', true, '${"a".repeat(64)}', 'open', 'inv-1', 'att-1'),
        ('org-a', 'r-2', 'ct-1', 'l-2', 'CON', true, '${"a".repeat(64)}', 'open', 'inv-2', 'att-2');
    `);
    await db.exec(`SET ROLE parikshaa_app`);
    // The photos as the proctoring keeps them: sealed under each attempt's key, in the bucket.
    for (const attempt of ["att-1", "att-2"]) {
      for (const [kind, at] of [
        ["selfie", "2026-12-20T09:40:00Z"],
        ["id", "2026-12-20T09:41:00Z"],
        ["snapshot", "2026-12-20T10:00:00Z"],
        ["screen", "2026-12-20T10:01:00Z"],
      ] as const) {
        const image = jpeg(`${attempt}-${kind}`);
        const record = await proctor.addMedia(staffScope(org), attempt, kind as MediaKind, image, new Date(at));
        images.set(`${attempt}/${kind}`, image);
        expect(record.sha256).toBe(sha(image));
      }
    }
    for (const role of ["owner", "reviewer", "reviewer2", "content_reviewer", "invigilator", "owner2"] as const) tokens[role] = await signIn(app, `${role}@nit.test`);
    for (const role of ["owner", "reviewer", "reviewer2", "content_reviewer"] as const) await enrolTotp(app, tokens[role]!);
    // The limits' clock, moved on by the tests (fetchLink).
    vi.useFakeTimers({ toFake: ["Date"] });
  });

  afterAll(async () => {
    vi.useRealTimers();
    await app.close();
    await db.close();
    await rm(tmp, { recursive: true, force: true });
  });

  it("makes a media export from the photos as kept, and gives it through a link: the ZIP whole, its hash in a header, every step audited", async () => {
    const asked = await call("POST", "/contests/ct-1/exports", tokens["owner"]!, { kind: "media" });
    expect(asked.statusCode, asked.payload).toBe(202);
    const job = asked.json() as { id: string; state: string };
    expect(job.state).toBe("queued");
    expect(asked.json()).not.toHaveProperty("wrappedKey");
    expect(asked.json()).not.toHaveProperty("objectKey");
    // Not ready yet: no link.
    expect((await call("POST", `/contests/ct-1/exports/${job.id}/link`, tokens["owner"]!)).statusCode).toBe(409);

    expect(await exports.work()).toBe(1);
    const listed = await call("GET", "/contests/ct-1/exports", tokens["owner"]!);
    expect(listed.statusCode).toBe(200);
    const ready = (listed.json() as { jobs: { id: string; state: string; bytes: number; sha256: string; downloads: number }[] }).jobs[0]!;
    expect(ready).toMatchObject({ id: job.id, state: "ready", downloads: 0 });
    expect((await call("GET", `/contests/ct-1/exports/${job.id}`, tokens["owner"]!)).json()).toMatchObject({ state: "ready", part: 1, parts: 1, maxDownloads: 3 });

    const link = await call("POST", `/contests/ct-1/exports/${job.id}/link`, tokens["owner"]!);
    expect(link.statusCode, link.payload).toBe(200);
    const { url, expiresAt } = link.json() as { url: string; expiresAt: string };
    expect(Date.parse(expiresAt)).toBe(now + EXPORT_LINK_MS);
    const got = await fetchLink(url);
    expect(got.statusCode, got.payload.slice(0, 200)).toBe(200);
    expect(got.headers["content-type"]).toBe("application/zip");
    expect(got.headers["content-disposition"]).toBe('attachment; filename="contest-december-cup-media-part1.zip"');
    expect(got.headers["cache-control"]).toBe("no-store");
    expect(got.headers["referrer-policy"]).toBe("no-referrer");
    expect(Number(got.headers["content-length"])).toBe(ready.bytes);
    expect(got.rawPayload.length).toBe(ready.bytes);
    expect(sha(got.rawPayload)).toBe(ready.sha256);
    expect(got.headers["x-content-sha256"]).toBe(ready.sha256);

    const files = unzipSync(got.rawPayload);
    // A candidate who chose "CON" is in a folder named from their attempt; the ID cards were not asked for.
    expect(Object.keys(files).sort()).toEqual([
      "README.txt",
      "candidates/att-1__asha-k/identity/selfie.jpg",
      "candidates/att-1__asha-k/screen/20261220-153100.jpg",
      "candidates/att-1__asha-k/webcam/20261220-153000.jpg",
      "candidates/att-2__con/identity/selfie.jpg",
      "candidates/att-2__con/screen/20261220-153100.jpg",
      "candidates/att-2__con/webcam/20261220-153000.jpg",
      "manifest.json",
    ]);
    expect(Buffer.from(files["candidates/att-1__asha-k/identity/selfie.jpg"]!).equals(images.get("att-1/selfie")!)).toBe(true);
    const manifest = JSON.parse(Buffer.from(files["manifest.json"]!).toString()) as { files: { path: string; sha256: string }[]; candidates: { displayName: string }[] };
    for (const entry of manifest.files) expect(sha(files[entry.path]!)).toBe(entry.sha256);
    expect(manifest.candidates.map((c) => c.displayName)).toEqual(["Asha K", "CON"]);

    // At rest, in the bucket: nothing of a photo or the ZIP readable.
    const stored = [...blobs.objects.entries()].filter(([k]) => k.startsWith("exports/"));
    expect(stored).toHaveLength(1);
    expect(stored[0]![1].includes(Buffer.from("JFIF-PARIKSHAA-TEST"))).toBe(false);

    expect((await audit()).map((a) => [a.action, a.actor_id, a.target])).toEqual([
      ["contest.export_requested", users["owner"], job.id],
      ["contest.export_link", users["owner"], job.id],
      ["contest.export_downloaded", users["owner"], job.id],
    ]);
  });

  it("asks the link's person again at every download, gives three, and lets the link die after fifteen minutes", async () => {
    const job = (await call("GET", "/contests/ct-1/exports", tokens["owner"]!)).json() as { jobs: { id: string }[] };
    const id = job.jobs[0]!.id;
    const { url } = (await call("POST", `/contests/ct-1/exports/${id}/link`, tokens["reviewer"]!)).json() as { url: string };

    // The reviewer's role taken away: refused, though the link is theirs and within its time.
    await identity.setRole(org, users["reviewer"]!, "invigilator");
    expect((await fetchLink(url)).statusCode).toBe(403);
    await identity.setRole(org, users["reviewer"]!, "reviewer");
    // Their second factor turned off: refused too.
    const totp = await identity.totpState(users["reviewer"]!);
    await identity.disableTotp(users["reviewer"]!);
    const noFactor = await fetchLink(url);
    expect(noFactor.statusCode).toBe(403);
    expect(noFactor.json()).toMatchObject({ error: "two_factor_required" });
    await identity.setPendingTotp(users["reviewer"]!, totp.secret!);
    await identity.enableTotp(users["reviewer"]!, 1, []);

    // One download was taken in the test before: two more, and the fourth is refused.
    expect((await fetchLink(url)).statusCode).toBe(200);
    expect((await fetchLink(url)).statusCode).toBe(200);
    const fourth = await fetchLink(url);
    expect(fourth.statusCode).toBe(410);
    expect(fourth.json()).toMatchObject({ error: "downloads_spent" });

    now += EXPORT_LINK_MS;
    const late = await fetchLink(url);
    expect(late.statusCode).toBe(401);
    expect(late.json()).toMatchObject({ error: "link_expired" });
    // A link that is not one is refused alike.
    expect((await fetchLink(`${url.slice(0, -3)}abc`)).statusCode).toBe(401);
    const downloads = (await audit()).filter((a) => a.action === "contest.export_downloaded");
    expect(downloads.map((a) => a.actor_id)).toEqual([users["owner"], users["reviewer"], users["reviewer"]]);
  });

  it("puts ID card photos in only with the tick and a reason, and deleting an export takes its file and stops its links", async () => {
    const without = await call("POST", "/contests/ct-2/exports", tokens["reviewer"]!, { kind: "media", includeIdPhotos: true });
    expect(without.statusCode).toBe(400);
    const short = await call("POST", "/contests/ct-2/exports", tokens["owner"]!, { kind: "media", includeIdPhotos: true, idPhotosReason: "audit" });
    expect(short.statusCode).toBe(400);

    // ct-1's candidates, with their ID cards (ct-2 has none). One a minute per person and contest.
    const asked = await call("POST", "/contests/ct-1/exports", tokens["reviewer"]!, { kind: "media", includeIdPhotos: true, idPhotosReason: "The university asked for the record" });
    expect(asked.statusCode, asked.payload).toBe(202);
    expect(asked.json()).toMatchObject({ includeIdPhotos: true });
    const again = await call("POST", "/contests/ct-1/exports", tokens["reviewer"]!, { kind: "media" });
    expect(again.statusCode).toBe(429);
    const id = (asked.json() as { id: string }).id;
    await exports.work();
    const { url } = (await call("POST", `/contests/ct-1/exports/${id}/link`, tokens["owner"]!)).json() as { url: string };
    const files = unzipSync((await fetchLink(url)).rawPayload);
    expect(Buffer.from(files["candidates/att-1__asha-k/identity/id.jpg"]!).equals(images.get("att-1/id")!)).toBe(true);
    expect(Buffer.from(files["README.txt"]!).toString()).toContain("The university asked for the record");

    const before = [...blobs.objects.keys()].filter((k) => k.startsWith("exports/")).length;
    const deleted = await call("DELETE", `/contests/ct-1/exports/${id}`, tokens["owner"]!);
    expect(deleted.statusCode).toBe(204);
    expect([...blobs.objects.keys()].filter((k) => k.startsWith("exports/")).length).toBe(before - 1);
    expect((await fetchLink(url)).statusCode).toBe(410);
    expect((await call("GET", `/contests/ct-1/exports/${id}`, tokens["owner"]!)).json()).toMatchObject({ state: "revoked" });
    expect((await call("DELETE", `/contests/ct-2/exports/${id}`, tokens["owner"]!)).statusCode).toBe(404);
    expect((await audit()).at(-1)).toMatchObject({ action: "contest.export_revoked", target: id });
  });

  it("revokes a contest's exports when an attempt of it is erased, files and all", async () => {
    const asked = await call("POST", "/contests/ct-1/exports", tokens["reviewer2"]!, { kind: "media" });
    expect(asked.statusCode, asked.payload).toBe(202);
    await exports.work();
    expect(await exports.revokeForContest(org, "ct-1", "erasure")).toBeGreaterThan(0);
    expect([...blobs.objects.keys()].filter((k) => k.startsWith("exports/"))).toEqual([]);
    const jobs = (await call("GET", "/contests/ct-1/exports", tokens["owner"]!)).json() as { jobs: { state: string }[] };
    expect(jobs.jobs.every((j) => j.state !== "ready")).toBe(true);
  });

  it("is a person's with contest:export_evidence and a second factor, and makes only what this server can", async () => {
    const reviewer = await call("GET", "/contests/ct-1/exports", tokens["content_reviewer"]!);
    expect(reviewer.statusCode).toBe(403);
    const oneStep = await call("GET", "/contests/ct-1/exports", tokens["owner2"]!);
    expect(oneStep.statusCode).toBe(403);
    expect(oneStep.json()).toMatchObject({ error: "two_factor_required" });
    expect((await call("GET", "/contests/ct-9/exports", tokens["owner"]!)).statusCode).toBe(404);
    // The tables and reports are lane C5a's: until a server has them, it says so.
    const code = await call("POST", "/contests/ct-2/exports", tokens["owner"]!, { kind: "code" });
    expect(code.statusCode).toBe(409);
    expect(code.json()).toMatchObject({ error: "export_kind_unavailable" });
  });

  it("answers a HEAD on a link without spending a download, gives back the minute of a refused request, and says which kinds it makes", async () => {
    expect((await call("GET", "/contests/ct-2/exports", tokens["owner"]!)).json()).toMatchObject({ jobs: [], kinds: ["media"] });
    // A kind this server cannot make is refused, and the person may pick another at once.
    const refused = await call("POST", "/contests/ct-2/exports", tokens["owner"]!, { kind: "everything" });
    expect(refused.statusCode).toBe(409);
    const asked = await call("POST", "/contests/ct-2/exports", tokens["owner"]!, { kind: "media" });
    expect(asked.statusCode, asked.payload).toBe(202);
    const id = (asked.json() as { id: string }).id;
    // A request taken does count: the next within the minute is refused.
    expect((await call("POST", "/contests/ct-2/exports", tokens["owner"]!, { kind: "media" })).statusCode).toBe(429);
    await exports.work();
    const linkOf = async (role: string) => ((await call("POST", `/contests/ct-2/exports/${id}/link`, tokens[role]!)).json() as { url: string }).url.slice(`${PUBLIC_URL}/api`.length);
    const mine = await linkOf("owner");
    const theirs = await linkOf("reviewer");
    const before = (await audit()).length;
    // A link checker, a chat's preview, a download manager's first look: nothing spent, nothing written.
    for (const _ of [1, 2, 3, 4]) {
      const head = await app.inject({ method: "HEAD", url: mine, remoteAddress: "192.0.2.50" });
      expect(head.statusCode).toBe(405);
      expect(head.headers["allow"]).toBe("GET");
    }
    expect((await call("GET", `/contests/ct-2/exports/${id}`, tokens["owner"]!)).json()).toMatchObject({ downloads: 0 });
    expect((await audit()).length).toBe(before);
    // Two people's links, one after the other from one college address: both go; the same link at once again waits.
    expect((await app.inject({ method: "GET", url: mine, remoteAddress: "192.0.2.50" })).statusCode).toBe(200);
    expect((await app.inject({ method: "GET", url: theirs, remoteAddress: "192.0.2.50" })).statusCode).toBe(200);
    expect((await app.inject({ method: "GET", url: mine, remoteAddress: "192.0.2.51" })).statusCode).toBe(429);
    // Guesses from that address are counted apart.
    expect((await app.inject({ method: "GET", url: `${mine.slice(0, -3)}abc`, remoteAddress: "192.0.2.50" })).statusCode).toBe(401);
    expect((await app.inject({ method: "GET", url: `${mine.slice(0, -3)}abd`, remoteAddress: "192.0.2.50" })).statusCode).toBe(429);
    expect((await call("GET", `/contests/ct-2/exports/${id}`, tokens["owner"]!)).json()).toMatchObject({ downloads: 2 });
  });
});

describe("a server with a bucket", () => {
  it("sweeps its exports on a timer of their own (expiry, parts left behind, jobs a restart left waiting); without one, it makes none", async () => {
    const spy = vi.spyOn(ContestExports.prototype, "sweepEvery");
    const db = await freshDatabase();
    const sql = pgliteExecutor(db);
    const apps: FastifyInstance[] = [];
    try {
      apps.push((await wire(sql, { client: {} as unknown as Anthropic })).app);
      expect(spy).not.toHaveBeenCalled();
      apps.push((await wire(sql, { client: {} as unknown as Anthropic, blobs: new MemoryStreamingBlobs() })).app);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy).toHaveBeenCalledWith(EXPORT_SWEEP_MS);
    } finally {
      for (const result of spy.mock.results) if (result.type === "return") (result.value as () => void)();
      spy.mockRestore();
      for (const app of apps) await app.close();
      await db.close();
    }
  });
});
