import { PGlite } from "@electric-sql/pglite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { exportIdOf, ExportJobStore, partJobId, PHOTO_GUESS_BYTES, type ExportClaim, type ExportJobDraft, type ExportResult } from "./export-job-store.js";
import { staffScope, withScope } from "./ledger-store.js";
import { migrate } from "./migrate.js";
import { pgliteExecutor, type SqlExecutor } from "./sql.js";

/**
 * A contest's background exports (docs/learn/CONTEST.md §5.12; 0095; lane C5b): queued, taken by one worker under a
 * claim, finished in parts, downloaded at most three times while unexpired, expired and revoked, and what a worker
 * reads to write one (the contest, its candidates with their photos' sizes, each attempt's photos).
 */

let db: PGlite;
let sql: SqlExecutor;
let jobs: ExportJobStore;

const A = staffScope(orgId("org-a"));
const B = staffScope(orgId("org-b"));
const HASH = "a".repeat(64);
const T0 = new Date("2026-12-21T10:00:00Z");
const at = (minutes: number) => new Date(T0.getTime() + minutes * 60_000);

beforeEach(async () => {
  db = new PGlite();
  sql = pgliteExecutor(db);
  await migrate(sql);
  await sql.exec(`
    INSERT INTO organisations (id, name) VALUES ('org-a', 'A'), ('org-b', 'B');
    INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'Contest exam', '{}'), ('org-b', 'exam-1', 'Theirs', '{}');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES
      ('org-a', 'att-1', 'exam-1', 'learner:l-1'), ('org-a', 'att-2', 'exam-1', 'learner:l-2'), ('org-b', 'att-9', 'exam-1', 'learner:l-9');
    INSERT INTO learners (id, org_id, email, name, password_hash) VALUES
      ('l-1', 'org-a', 'one@college.edu.in', 'One', 'x'), ('l-2', 'org-a', 'two@college.edu.in', 'Two', 'x'), ('l-3', 'org-a', 'three@college.edu.in', 'Three', 'x');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by) VALUES
      ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u-owner'),
      ('org-b', 'ct-b', 'exam-1', 'b-cup', 'B Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'standard', 'u');
    INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id) VALUES
      ('org-a', 'r-1', 'ct-1', 'l-1', 'Coder One', true, '${HASH}', 'open', 'inv-1', 'att-1'),
      ('org-a', 'r-2', 'ct-1', 'l-2', 'Coder Two', true, '${HASH}', 'open', 'inv-2', 'att-2'),
      ('org-a', 'r-3', 'ct-1', 'l-3', 'No Show', true, '${HASH}', 'open', NULL, NULL);
    INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, bytes) VALUES
      ('org-a', 'att-1', 'm-1', 'selfie', '2026-12-20T09:40:00Z', '${HASH}', '\\x00', 20000),
      ('org-a', 'att-1', 'm-2', 'id', '2026-12-20T09:41:00Z', '${HASH}', '\\x00', 30000),
      ('org-a', 'att-1', 'm-3', 'snapshot', '2026-12-20T10:01:00Z', '${HASH}', '\\x00', 40000),
      ('org-a', 'att-1', 'm-4', 'screen', '2026-12-20T10:01:00Z', '${HASH}', '\\x00', NULL),
      ('org-a', 'att-1', 'm-0', 'snapshot', '2026-12-20T10:00:00Z', '${HASH}', '\\x00', 1000);
    -- att-2's phone: one link confirmed on the laptop, one only claimed (its photos are no evidence yet).
    INSERT INTO contest_eye_links (org_id, id, attempt_id, code_hash, created_at, expires_at, claimed_at, confirmed_at, state) VALUES
      ('org-a', 'eye-1', 'att-2', '${"c".repeat(64)}', '2026-12-20T09:30:00Z', '2026-12-20T09:35:00Z', '2026-12-20T09:31:00Z', '2026-12-20T09:32:00Z', 'paired'),
      ('org-a', 'eye-2', 'att-2', '${"d".repeat(64)}', '2026-12-20T10:30:00Z', '2026-12-20T10:35:00Z', '2026-12-20T10:31:00Z', NULL, 'expired');
    INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, bytes, eye_link_id) VALUES
      ('org-a', 'att-2', 'p-1', 'phone', '2026-12-20T10:00:00Z', '${HASH}', '\\x00', 5000, 'eye-1'),
      ('org-a', 'att-2', 'p-2', 'room', '2026-12-20T09:33:00Z', '${HASH}', '\\x00', 7000, 'eye-1'),
      ('org-a', 'att-2', 'p-3', 'phone', '2026-12-20T10:32:00Z', '${HASH}', '\\x00', 9000, 'eye-2');
  `);
  await sql.exec(`SET ROLE parikshaa_app`);
  jobs = new ExportJobStore(sql);
  // Every migration on a fresh database: slow on a busy machine, so more than the default ten seconds.
}, 60_000);

afterEach(async () => {
  await db.close();
});

const draft = (id: string, fields: Partial<ExportJobDraft> = {}): ExportJobDraft => ({
  id,
  contestId: "ct-1",
  kind: "media",
  attemptId: null,
  includeIdPhotos: false,
  idPhotosReason: null,
  requestedBy: "u-owner",
  at: T0,
  ...fields,
});

const result = (key: string, fields: Partial<ExportResult> = {}): ExportResult => ({
  objectKey: key,
  bytes: 1234,
  sha256: "b".repeat(64),
  wrappedKey: "wrapped",
  parts: 1,
  expiresAt: at(7 * 24 * 60),
  ...fields,
});

/** What media_trash holds for org-a: the objects the retention sweep deletes. */
const trashed = async () =>
  (await withScope(sql, A, (tx) => tx.query<{ object_key: string }>(`SELECT object_key FROM media_trash WHERE org_id = $1 ORDER BY object_key`, [A.orgId]))).map(
    (r) => r.object_key,
  );

/** Queue a job and take it as a worker would. */
async function running(id: string, fields: Partial<ExportJobDraft> = {}): Promise<ExportClaim> {
  await jobs.queue(A, draft(id, fields));
  const claim = await jobs.next(at(1), 120_000);
  expect(claim).toEqual({ orgId: "org-a", id, claim: 1 });
  return claim!;
}

describe("ExportJobStore", () => {
  it("queues a job, counts what waits in the organisation, and keeps an ID photo reason only with ID photos", async () => {
    const job = await jobs.queue(A, draft("j-1", { includeIdPhotos: true, idPhotosReason: "University asked for the record" }));
    expect(job).toMatchObject({ id: "j-1", contestId: "ct-1", kind: "media", state: "queued", part: 1, parts: null, downloads: 0, maxDownloads: 3, claim: 0, idPhotosReason: "University asked for the record" });
    const plain = await jobs.queue(A, draft("j-2", { idPhotosReason: "University asked for the record" }));
    expect(plain.idPhotosReason).toBeNull();
    await expect(jobs.queue(A, draft("j-3", { kind: "candidate" }))).rejects.toThrow(/check/);
    await jobs.queue(A, draft("j-4", { kind: "candidate", attemptId: "att-1" }));
    expect(await jobs.waiting(A)).toBe(3);
    expect(await jobs.waiting(B)).toBe(0);
    expect(await jobs.list(B, "ct-1")).toEqual([]);
    expect(await jobs.get(B, "j-1")).toBeNull();
  });

  it("lets only the worker holding the latest claim beat, finish or fail", async () => {
    const first = await running("j-1");
    expect(await jobs.heartbeat(A, first, 40, at(2))).toBe(true);
    expect((await jobs.get(A, "j-1"))!.progress).toBe(40);
    // Gone quiet: taken again under claim 2.
    const second = await jobs.next(at(10), 120_000);
    expect(second).toEqual({ orgId: "org-a", id: "j-1", claim: 2 });
    expect(await jobs.heartbeat(A, first, 50, at(10))).toBe(false);
    expect(await jobs.finish(A, first, result("k-1"), at(11))).toBe(false);
    expect(await jobs.fail(A, first, "late", at(11))).toBe(false);
    expect(await jobs.finish(A, second!, result("k-2"), at(12))).toBe(true);
    expect(await jobs.get(A, "j-1")).toMatchObject({ state: "ready", objectKey: "k-2", bytes: 1234, sha256: "b".repeat(64), parts: 1, progress: 100, claim: 2, finishedAt: at(12).toISOString() });
    // A finished job is no one's to fail.
    expect(await jobs.fail(A, second!, "after", at(13))).toBe(false);
  });

  it("keeps a failure's reason, cut to 500 characters", async () => {
    const claim = await running("j-1");
    expect(await jobs.fail(A, claim, "x".repeat(900), at(2))).toBe(true);
    const job = (await jobs.get(A, "j-1"))!;
    expect(job.state).toBe("failed");
    expect(job.error).toHaveLength(500);
  });

  it("keeps parts 2 and on as jobs of their own, ready beside the first, and lists each export's parts in order", async () => {
    const claim = await running("j-1");
    const more = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((part) => ({ part, objectKey: `k-${part}`, bytes: part, sha256: String(part % 10).repeat(64), wrappedKey: `w-${part}` }));
    await expect(jobs.finish(A, claim, result("k-1", { parts: 3, more: more.slice(0, 1) }), at(2))).rejects.toThrow(/numbered/);
    expect(await jobs.finish(A, claim, result("k-1", { parts: 11, more }), at(2))).toBe(true);
    await jobs.queue(A, draft("j-0", { at: at(-5) }));
    const listed = await jobs.list(A, "ct-1");
    expect(listed.map((j) => j.id)).toEqual(["j-1", ...more.map((p) => partJobId("j-1", p.part)), "j-0"]);
    expect(listed[1]).toMatchObject({ id: "j-1.p2", part: 2, parts: 11, state: "ready", objectKey: "k-2", wrappedKey: "w-2", downloads: 0, kind: "media", requestedBy: "u-owner", requestedAt: T0.toISOString() });
    expect(exportIdOf("j-1.p11")).toBe("j-1");
    expect(exportIdOf("j-1")).toBe("j-1");
    // A part is never handed to a worker.
    expect(await jobs.next(at(3), 0)).toEqual({ orgId: "org-a", id: "j-0", claim: 1 });
    expect(await jobs.next(at(4), 120_000)).toBeNull();
  });

  it("counts downloads up to three, only while ready and unexpired", async () => {
    const claim = await running("j-1");
    expect(await jobs.takeDownload(A, "j-1", at(2))).toBeNull();
    await jobs.finish(A, claim, result("k-1"), at(2));
    for (const n of [1, 2, 3]) expect((await jobs.takeDownload(A, "j-1", at(3)))!.downloads).toBe(n);
    expect(await jobs.takeDownload(A, "j-1", at(3))).toBeNull();
    expect(await jobs.takeDownload(B, "j-1", at(3))).toBeNull();

    const other = await running("j-2", { at: at(1) });
    await jobs.finish(A, other, result("k-2", { expiresAt: at(60) }), at(2));
    expect(await jobs.takeDownload(A, "j-2", at(61))).toBeNull();
  });

  it("expires ready jobs past their time, and revokes one, an export with its parts, or a contest's", async () => {
    const one = await running("j-1");
    await jobs.finish(A, one, result("k-1", { expiresAt: at(60) }), at(2));
    expect((await jobs.expire(A, at(59))).length).toBe(0);
    expect((await jobs.expire(A, at(60))).map((j) => j.objectKey)).toEqual(["k-1"]);
    expect((await jobs.get(A, "j-1"))!).toMatchObject({ state: "expired", objectKey: "k-1", wrappedKey: null });
    expect(await trashed()).toEqual(["k-1"]);
    expect(await jobs.revoke(A, "j-1", at(61))).toBeNull();

    const two = await running("j-2", { at: at(1) });
    await jobs.finish(A, two, result("k-2", { parts: 2, more: [{ part: 2, objectKey: "k-2b", bytes: 1, sha256: HASH, wrappedKey: "w" }] }), at(3));
    // A job whose id starts like j-2's is not one of its parts.
    await jobs.queue(A, draft("j-2.px"));
    const revoked = await jobs.revokeExport(A, "j-2.p2", at(4));
    expect(revoked.map((j) => j.id).sort()).toEqual(["j-2", "j-2.p2"]);
    // Their keys dropped and their objects queued for the sweep, in the same transaction.
    expect(revoked.every((j) => j.wrappedKey === null)).toBe(true);
    expect(await trashed()).toEqual(["k-1", "k-2", "k-2b"]);
    await jobs.untrash(A, ["k-1", "k-2"]);
    expect(await trashed()).toEqual(["k-2b"]);
    expect((await jobs.get(A, "j-2.px"))!.state).toBe("queued");

    await jobs.queue(A, draft("j-3", { at: at(2) }));
    const three = (await jobs.next(at(5), 0))!;
    expect(three.id).toBe("j-2.px");
    const gone = await jobs.revokeForContest(A, "ct-1", at(6));
    expect(gone.map((j) => j.id).sort()).toEqual(["j-2.px", "j-3"]);
    // Its worker learns at the next beat.
    expect(await jobs.heartbeat(A, three, 10, at(7))).toBe(false);
    expect((await jobs.get(A, "j-1"))!.state).toBe("expired");
  });

  it("refuses a part's download once its first part is not ready, and revokes a part left ready behind it", async () => {
    const claim = await running("j-1");
    const more = [2, 3].map((part) => ({ part, objectKey: `k-${part}`, bytes: part, sha256: HASH, wrappedKey: `w-${part}` }));
    await jobs.finish(A, claim, result("k-1", { parts: 3, more }), at(2));
    expect((await jobs.takeDownload(A, "j-1.p2", at(3)))!.downloads).toBe(1);
    // A revoke that met the finish half-way revoked the first part only (as one row revoked alone here).
    await jobs.revoke(A, "j-1", at(4));
    expect(await jobs.takeDownload(A, "j-1.p2", at(5))).toBeNull();
    expect(await jobs.takeDownload(A, "j-1.p3", at(5))).toBeNull();
    expect((await jobs.get(A, "j-1.p2"))!.state).toBe("ready");
    // The sweep then revokes the parts left behind, well before their seven days, and queues their objects.
    const swept = await jobs.expire(A, at(6));
    expect(swept.map((j) => [j.id, j.state, j.wrappedKey])).toEqual([
      ["j-1.p2", "revoked", null],
      ["j-1.p3", "revoked", null],
    ]);
    expect(await trashed()).toEqual(["k-1", "k-2", "k-3"]);
    expect(await jobs.expire(A, at(7))).toEqual([]);
  });

  it("revokes, from a contest, the parts a worker added in its finish, and keeps objects a worker could not delete for the sweep", async () => {
    const claim = await running("j-1");
    await jobs.finish(A, claim, result("k-1", { parts: 2, more: [{ part: 2, objectKey: "k-2", bytes: 1, sha256: HASH, wrappedKey: "w" }] }), at(2));
    expect((await jobs.revokeForContest(A, "ct-1", at(3))).map((j) => j.id).sort()).toEqual(["j-1", "j-1.p2"]);
    await jobs.trash(A, ["exports/org-a/ct-1/j-9-c1-part1.bin", "k-1"]);
    expect(await trashed()).toEqual(["exports/org-a/ct-1/j-9-c1-part1.bin", "k-1", "k-2"]);
    await jobs.trash(B, ["theirs"]);
    expect(await trashed()).not.toContain("theirs");
  });

  it("reads what a worker writes from: the contest, its candidates with their photos' sizes, and an attempt's photos", async () => {
    expect(await jobs.contest(A, "ct-1")).toEqual({ id: "ct-1", examId: "exam-1", slug: "december-cup", title: "December Cup", state: "ended" });
    expect(await jobs.contest(B, "ct-1")).toBeNull();
    expect(await jobs.candidates(A, "ct-1")).toEqual([
      { attemptId: "att-1", displayName: "Coder One", photos: 4, photoBytes: 20000 + 40000 + PHOTO_GUESS_BYTES + 1000 },
      // The phone photo of a link never confirmed on the laptop is not counted.
      { attemptId: "att-2", displayName: "Coder Two", photos: 2, photoBytes: 12000 },
    ]);
    expect(await jobs.candidates(A, "ct-1", { attemptId: "att-1", includeIdPhotos: true })).toEqual([
      { attemptId: "att-1", displayName: "Coder One", photos: 5, photoBytes: 20000 + 30000 + 40000 + PHOTO_GUESS_BYTES + 1000 },
    ]);
    expect((await jobs.photos(A, "att-1")).map((p) => [p.id, p.kind])).toEqual([
      ["m-4", "screen"],
      ["m-1", "selfie"],
      ["m-0", "snapshot"],
      ["m-3", "snapshot"],
    ]);
    expect((await jobs.photos(A, "att-1", { includeIdPhotos: true })).map((p) => p.id)).toContain("m-2");
    expect((await jobs.photos(A, "att-2")).map((p) => p.id)).toEqual(["p-1", "p-2"]);
    expect(await jobs.photos(B, "att-1")).toEqual([]);
  });
});
