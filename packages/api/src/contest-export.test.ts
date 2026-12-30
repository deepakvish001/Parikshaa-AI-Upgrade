import { createHash } from "node:crypto";
import { mkdtemp, readdir, readlink, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { PGlite } from "@electric-sql/pglite";
import { unzipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import {
  DataKeys,
  ExportJobStore,
  IdentityStore,
  pgliteExecutor,
  ProctorStore,
  staffScope,
  withScope,
  type AuditEntry,
  type ExportCandidateRow,
  type ExportPhotoRow,
  type SqlExecutor,
} from "@parikshaa/store";
import {
  candidateFolder,
  ContestExports,
  EXPORT_KEEP_MS,
  EXPORT_LINK_MS,
  estimateParts,
  exportPartBytesFromEnv,
  ExportLinks,
  FrameSealer,
  istStamp,
  MAX_CLAIMS,
  MAX_PARTS,
  MAX_UNREADABLE_IN_A_ROW,
  nameSlug,
  openFrames,
  PART_MAX_FILES,
  safeExportPath,
  STALE_MS,
  type ContestExportFiles,
  type ExportDownload,
  type ExportLinkRefusal,
  type ExportSource,
} from "./contest-export.js";
import { ContestError } from "./contest-errors.js";
import type { Actor } from "./staff-auth.js";
import { MemoryStreamingBlobs, StorageTooLarge } from "./storage.js";
import { DATA_KEY, freshDatabase } from "./testing/harness.js";

/**
 * A contest's background exports (docs/learn/CONTEST.md §5.12, §9.5 #19; lane C5b): the ZIP's frames sealed at rest,
 * its links, its paths, and the worker: parts within their limit, a manifest whose hashes are the files', ID photos
 * only when asked for, a lost claim leaving nothing behind, and the downloads checked again each time.
 */

const ORG = orgId("org-a");
const OTHER = orgId("org-b");
const T0 = Date.parse("2026-12-21T10:00:00Z");
const SECRET = "s".repeat(40);

// --- frames, links, paths ----------------------------------------------------------------------------------------------

async function* pieces(bytes: Buffer, size: number) {
  for (let at = 0; at < bytes.length; at += size) yield bytes.subarray(at, Math.min(bytes.length, at + size));
}

async function opened(sealed: Buffer, key: Buffer, aad: string, frame: number, piece = 7): Promise<Buffer> {
  const out: Buffer[] = [];
  for await (const chunk of openFrames(pieces(sealed, piece), key, aad, frame)) out.push(chunk);
  return Buffer.concat(out);
}

function seal(plain: Buffer, key: Buffer, aad: string, frame: number): { sealed: Buffer; frames: Buffer[] } {
  const sealer = new FrameSealer(key, aad, frame);
  const frames: Buffer[] = [];
  for (let at = 0; at < plain.length; at += 13) frames.push(...sealer.push(plain.subarray(at, Math.min(plain.length, at + 13))));
  frames.push(sealer.end());
  return { sealed: Buffer.concat(frames), frames };
}

describe("an export's frames", () => {
  const key = Buffer.alloc(32, 1);
  const aad = "parikshaa-export/v1/org-a/j-1";

  it("seal and open again whatever the length, read in pieces of any size", async () => {
    for (const length of [0, 1, 63, 64, 65, 128, 129, 1000]) {
      const plain = Buffer.from(Array.from({ length }, (_, i) => i % 256));
      const { sealed, frames } = seal(plain, key, aad, 64);
      expect(frames.length).toBe(Math.max(1, Math.ceil(length / 64)));
      expect((await opened(sealed, key, aad, 64)).equals(plain)).toBe(true);
      expect((await opened(sealed, key, aad, 64, 100_000)).equals(plain)).toBe(true);
    }
  });

  it("refuse a changed byte, a frame dropped from the end or the middle, frames swapped, another key or another export", async () => {
    const plain = Buffer.alloc(300, 5);
    const { sealed, frames } = seal(plain, key, aad, 64);
    const changed = Buffer.from(sealed);
    changed[40] = changed[40]! ^ 1;
    await expect(opened(changed, key, aad, 64)).rejects.toThrow();
    await expect(opened(Buffer.concat(frames.slice(0, -1)), key, aad, 64)).rejects.toThrow();
    await expect(opened(Buffer.concat([frames[0]!, ...frames.slice(2)]), key, aad, 64)).rejects.toThrow();
    await expect(opened(Buffer.concat([frames[1]!, frames[0]!, ...frames.slice(2)]), key, aad, 64)).rejects.toThrow();
    await expect(opened(sealed, Buffer.alloc(32, 2), aad, 64)).rejects.toThrow();
    await expect(opened(sealed, key, "parikshaa-export/v1/org-a/j-2", 64)).rejects.toThrow();
    // A file cut at a frame's edge, the full frames before it whole: still refused, the last is not marked last.
    const full = seal(Buffer.alloc(256, 5), key, aad, 64);
    await expect(opened(Buffer.concat(full.frames.slice(0, 2)), key, aad, 64)).rejects.toThrow();
  });
});

describe("an export's links", () => {
  it("say which job, whose and until when, signed; changed, foreign or late links are refused", () => {
    const links = new ExportLinks(SECRET);
    const token = links.issue({ jobId: "j-1", userId: "u-1", expiresAt: T0 + EXPORT_LINK_MS });
    expect(token).toMatch(/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{22}$/);
    expect(links.verify(token, T0)).toEqual({ jobId: "j-1", userId: "u-1", expiresAt: T0 + EXPORT_LINK_MS });
    expect(links.verify(token, T0 + EXPORT_LINK_MS)).toBe("expired");
    expect(new ExportLinks("t".repeat(40)).verify(token, T0)).toBe("invalid");
    const [payload, mac] = token.split(".") as [string, string];
    const [forged] = links.issue({ jobId: "j-2", userId: "u-1", expiresAt: T0 + EXPORT_LINK_MS }).split(".");
    expect(links.verify(`${forged}.${mac}`, T0)).toBe("invalid");
    expect(links.verify(`${payload}.${mac}x`, T0)).toBe("invalid");
    expect(links.verify("not-a-token-at-all-really", T0)).toBe("invalid");
    expect(links.verify(`${payload}.${mac}.${mac}`, T0)).toBe("invalid");
  });

  it("fit in a path (100 characters) for the ids a server makes: a part of an export and a person, as UUIDs", () => {
    const links = new ExportLinks(SECRET);
    const job = "50677c08-5e51-4806-bcd6-33f88bff8528";
    const user = "b1435603-34dc-4dc4-8dd2-dde227e1d0aa";
    for (const jobId of [job, `${job}.p2`, `${job}.p50`]) {
      const token = links.issue({ jobId, userId: user, expiresAt: T0 + EXPORT_LINK_MS });
      expect(token.length).toBeLessThanOrEqual(100);
      expect(links.verify(token, T0)).toEqual({ jobId, userId: user, expiresAt: T0 + EXPORT_LINK_MS });
    }
    // An id that only looks like a part's keeps its text.
    expect(links.verify(links.issue({ jobId: "x.p2", userId: user, expiresAt: T0 + 1000 }), T0)).toMatchObject({ jobId: "x.p2" });
  });
});

describe("an export's paths", () => {
  it("are made of safe segments only: no climbing out, no device names, nothing right to left", () => {
    expect(safeExportPath("candidates/att-1__asha-k/webcam/20261220-153105.jpg")).toBe("candidates/att-1__asha-k/webcam/20261220-153105.jpg");
    for (const bad of ["", "../x", "a/../b", "/etc/passwd", "a\\b", "a//b", ".hidden", "a/./b", "x.", "CON", "con.txt", "a/LPT1.csv", "a\u202egpj.exe", "C:/x", "a/b/c/d/e/f/g/h/i"]) {
      expect(() => safeExportPath(bad), bad).toThrow(/Not a safe path/);
    }
  });

  it("take a candidate's folder from their attempt id and a plain slug of the name they chose", () => {
    expect(nameSlug("Aśhā Kumārī")).toBe("asha-kumari");
    expect(nameSlug("../../etc/passwd")).toBe("etc-passwd");
    expect(nameSlug("\u202egpj.exe")).toBe("gpj-exe");
    expect(nameSlug("आशा")).toBe("candidate");
    expect(nameSlug("a".repeat(50))).toHaveLength(30);
    expect(candidateFolder("att-1", "CON")).toBe("candidates/att-1__con");
    expect(candidateFolder("../x", "Asha")).toMatch(/^candidates\/x-[0-9a-f]{20}__asha$/);
    expect(istStamp("2026-12-20T10:01:05Z")).toBe("20261220-153105");
  });
});

// --- the worker and the service ------------------------------------------------------------------------------------------

/** A JPEG as a test makes one: its magic, a marker no sealed file may show, and filler. */
const jpeg = (label: string, size = 2_000) => {
  const head = Buffer.from([0xff, 0xd8, 0xff, 0xe0]);
  const marker = Buffer.from(`JFIF-PARIKSHAA-TEST-${label}`);
  return Buffer.concat([head, marker, Buffer.alloc(Math.max(0, size - head.length - marker.length - 2), label.length % 251), Buffer.from([0xff, 0xd9])]);
};

const sha = (data: Uint8Array) => createHash("sha256").update(data).digest("hex");

interface Fixture {
  readonly candidates: ExportCandidateRow[];
  readonly photos: Map<string, ExportPhotoRow[]>;
  readonly images: Map<string, Buffer>;
}

/** `n` candidates, each with a selfie, an ID card, two webcam photos, a screen photo, a phone photo and a room photo. */
function fixture(n: number, size = 2_000): Fixture {
  const candidates: ExportCandidateRow[] = [];
  const photos = new Map<string, ExportPhotoRow[]>();
  const images = new Map<string, Buffer>();
  for (let i = 1; i <= n; i += 1) {
    const attemptId = `att-${String(i).padStart(5, "0")}`;
    const list: ExportPhotoRow[] = [];
    const add = (kind: string, at: string) => {
      const id = `${attemptId}-${kind}-${list.length}`;
      const image = jpeg(id, size);
      images.set(id, image);
      list.push({ id, kind, takenAt: at, bytes: image.length, sha256: sha(image) });
    };
    add("id", "2026-12-20T09:41:00Z");
    add("phone", "2026-12-20T10:02:00Z");
    add("room", "2026-12-20T09:45:00Z");
    add("screen", "2026-12-20T10:01:00Z");
    add("selfie", "2026-12-20T09:40:00Z");
    add("snapshot", "2026-12-20T10:00:00Z");
    add("snapshot", "2026-12-20T10:00:00Z");
    photos.set(attemptId, list);
    candidates.push({ attemptId, displayName: i === 1 ? "../../Aśhā\u202e" : `Coder ${i}`, photos: list.length, photoBytes: list.reduce((s, p) => s + p.bytes!, 0) });
  }
  return { candidates, photos, images };
}

const contestRow = { id: "ct-1", examId: "exam-1", slug: "december-cup", title: "December Cup", state: "ended" };

function sourceOf(f: Fixture, hooks: { open?: (photoId: string) => Promise<void> | void } = {}): ExportSource {
  return {
    contest: async (_org, id) => (id === "ct-1" ? contestRow : null),
    candidates: async (_org, _contest, options) => f.candidates.filter((c) => options.attemptId === null || c.attemptId === options.attemptId),
    photos: async (_org, attemptId, options) => (f.photos.get(attemptId) ?? []).filter((p) => options.includeIdPhotos || p.kind !== "id"),
    openPhoto: async (_org, _attempt, photoId) => {
      await hooks.open?.(photoId);
      return f.images.get(photoId) ?? null;
    },
  };
}

/** Lane C5a's tables and papers, as a stand-in: two CSVs, and a report, events and two programs per candidate. */
const papers: ContestExportFiles = {
  tables: async (_org, _contest, kind) => [
    { path: "scoreboard.csv", compress: true, size: 40, read: async () => Buffer.from(`\uFEFFrank,name\n1,Coder 2\n${kind}\n`) },
    { path: "registrations.csv", compress: true, size: 20, read: async () => Buffer.from("name\nCoder 2\n") },
  ],
  candidate: async (_org, _contest, attemptId, kind) => [
    ...(kind === "code" ? [] : [{ path: "report.pdf", compress: false, size: 3_000, read: async () => Buffer.concat([Buffer.from("%PDF-1.4\n"), Buffer.alloc(3_000, 1)]) }]),
    { path: "events.csv", compress: true, size: 100, read: async () => Buffer.from(`at,kind\n20261220-150000,tab_hidden\n${attemptId}\n`) },
    { path: "code/A/1-wrong_answer-20261220-153000.cpp", compress: true, size: 50, read: async () => Buffer.from("int main() { return 1; }\n") },
    { path: "code/A/2-accepted-20261220-154000.cpp", compress: true, size: 50, read: async () => Buffer.from("int main() { return 0; }\n") },
  ],
};

let db: PGlite;
let sql: SqlExecutor;
let jobs: ExportJobStore;
let identity: IdentityStore;
let blobs: MemoryStreamingBlobs;
let audits: (AuditEntry & { orgId: string })[];
let warnings: string[];
let now: number;
let tmp: string;
let owner: Actor & { kind: "user" };

const keys = new DataKeys(DATA_KEY);

beforeEach(async () => {
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  identity = new IdentityStore(sql);
  await identity.createOrganisation(ORG, "NIT");
  await identity.createOrganisation(OTHER, "Other");
  const user = await identity.createUser({ orgId: ORG, email: "owner@nit.test", name: "Owner One", role: "owner", passwordHash: "x" });
  await identity.setPendingTotp(user.id, "sealed-secret");
  await identity.enableTotp(user.id, 1, []);
  owner = { kind: "user", id: user.id, orgId: ORG, role: "owner", name: "Owner One", email: "owner@nit.test", totpEnabled: true, twoStep: true };
  await sql.exec(`
    INSERT INTO exams (org_id, id, title, definition) VALUES ('org-a', 'exam-1', 'Contest exam', '{}'), ('org-a', 'exam-2', 'Other contest', '{}');
    INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by) VALUES
      ('org-a', 'ct-1', 'exam-1', 'december-cup', 'December Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u'),
      ('org-a', 'ct-2', 'exam-2', 'january-cup', 'January Cup', 'ended', '2026-12-20T10:00:00Z', '2026-12-20T12:00:00Z', 'strict', 'u');
    INSERT INTO attempts (org_id, id, exam_id, candidate_id) VALUES ('org-a', 'att-00002', 'exam-1', 'learner:l-2');
  `);
  await db.exec(`SET ROLE parikshaa_app`);
  jobs = new ExportJobStore(sql);
  blobs = new MemoryStreamingBlobs();
  audits = [];
  warnings = [];
  now = T0;
  tmp = await mkdtemp(join(tmpdir(), "parikshaa-export-test-"));
  ids = 0;
});

afterEach(async () => {
  await db.close();
  await rm(tmp, { recursive: true, force: true });
});

let ids = 0;
function service(f: Fixture, options: { files?: ContestExportFiles | null; partLimitBytes?: number; partMaxFiles?: number; source?: ExportSource; blobs?: MemoryStreamingBlobs | null } = {}) {
  return new ContestExports({
    jobs,
    source: options.source ?? sourceOf(f),
    files: options.files ?? null,
    identity,
    audit: async (org, entry) => {
      audits.push({ ...entry, orgId: org });
    },
    keys,
    blobs: options.blobs === undefined ? blobs : options.blobs,
    secret: SECRET,
    publicUrl: "https://exam.test/",
    now: () => now,
    newId: () => `job-${(ids += 1)}`,
    tmpDir: tmp,
    photoRetryMs: 0,
    ...(options.partLimitBytes === undefined ? {} : { partLimitBytes: options.partLimitBytes }),
    ...(options.partMaxFiles === undefined ? {} : { partMaxFiles: options.partMaxFiles }),
    warn: (line) => warnings.push(line),
  });
}

const tokenOf = (url: string) => {
  expect(url.startsWith("https://exam.test/api/exports/")).toBe(true);
  return url.slice("https://exam.test/api/exports/".length);
};

async function bytesOf(download: ExportDownload | ExportLinkRefusal): Promise<Buffer> {
  if ("status" in download) throw new Error(`refused: ${download.status} ${download.error}`);
  const chunks: Buffer[] = [];
  for await (const chunk of download.body) chunks.push(Buffer.from(chunk));
  const all = Buffer.concat(chunks);
  expect(all.length).toBe(download.bytes);
  expect(sha(all)).toBe(download.sha256);
  return all;
}

interface Manifest {
  readonly export: { readonly id: string; readonly of: string; readonly kind: string; readonly part: number; readonly includeIdPhotos: boolean };
  readonly candidates: readonly { readonly folder: string; readonly attemptId: string; readonly displayName: string }[];
  readonly files: readonly { readonly path: string; readonly bytes: number; readonly sha256: string }[];
  readonly skipped: readonly { readonly path: string; readonly reason: string }[];
}

/** A part unpacked, its manifest checked against what is inside: every file listed, each hash its file's. */
function unpack(zip: Buffer): { files: Record<string, Uint8Array>; manifest: Manifest } {
  const files = unzipSync(zip);
  const manifest = JSON.parse(Buffer.from(files["manifest.json"]!).toString("utf8")) as Manifest;
  expect(Object.keys(files).sort()).toEqual([...manifest.files.map((f) => f.path), "manifest.json"].sort());
  for (const entry of manifest.files) {
    expect(sha(files[entry.path]!), entry.path).toBe(entry.sha256);
    expect(files[entry.path]!.length).toBe(entry.bytes);
  }
  return { files, manifest };
}

/** Every part of a ready export, downloaded through a link of its own. */
async function downloadAll(exports: ContestExports, contestId = "ct-1"): Promise<{ files: Record<string, Uint8Array>; manifest: Manifest; zip: Buffer }[]> {
  const parts = (await exports.list(owner, contestId)).filter((j) => j.state === "ready");
  const out = [];
  for (const part of parts) {
    const link = await exports.link(owner, contestId, part.id);
    const zip = await bytesOf(await exports.download(tokenOf(link.url)));
    out.push({ ...unpack(zip), zip });
  }
  return out;
}

describe("ContestExports", () => {
  it("makes a media export: photos by candidate under safe names, no ID card without a reason, a manifest whose hashes are the files', sealed at rest", async () => {
    const f = fixture(3);
    const exports = service(f);
    const job = await exports.request(owner, "ct-1", { kind: "media" });
    expect(job).toMatchObject({ id: "job-1", state: "queued", kind: "media", includeIdPhotos: false, requestedBy: owner.id });
    expect(await exports.work()).toBe(1);
    const ready = await exports.get(owner, "ct-1", "job-1");
    expect(ready).toMatchObject({ state: "ready", part: 1, parts: 1, progress: 100, downloads: 0, maxDownloads: 3, expiresAt: new Date(T0 + EXPORT_KEEP_MS).toISOString() });

    // At rest: the object is ciphertext, no photo or ZIP header in it, and nothing was left in the temporary folder.
    expect([...blobs.objects.keys()]).toEqual(["exports/org-a/ct-1/job-1-c1-part1.bin"]);
    const stored = blobs.objects.get("exports/org-a/ct-1/job-1-c1-part1.bin")!;
    expect(stored.includes(Buffer.from("JFIF-PARIKSHAA-TEST"))).toBe(false);
    expect(stored.includes(Buffer.from("README"))).toBe(false);
    expect(stored.subarray(0, 4).equals(Buffer.from("PK\u0003\u0004"))).toBe(false);
    expect(await readdir(tmp)).toEqual([]);

    const [part] = await downloadAll(exports);
    const { files, manifest, zip } = part!;
    expect(zip.length).toBe(ready.bytes);
    expect(sha(zip)).toBe(ready.sha256);
    const readme = Buffer.from(files["README.txt"]!).toString("utf8");
    expect(readme.split("\r\n")[0]).toBe("Is ZIP ki copy aapki zimmedaari hai: Parikshaa ise mita nahi sakta. Candidate ke erasure par ise bhi mitaayein.");
    expect(readme).not.toMatch(/cheating/i);
    // The first candidate chose "../../Aśhā" with a right-to-left mark: their folder is their attempt id and a plain slug.
    const first = "candidates/att-00001__asha";
    expect(Object.keys(files).filter((p) => p.startsWith(`${first}/`)).sort()).toEqual([
      `${first}/identity/selfie.jpg`,
      `${first}/phone/20261220-153200.jpg`,
      `${first}/room/1.jpg`,
      `${first}/screen/20261220-153100.jpg`,
      `${first}/webcam/20261220-153000-2.jpg`,
      `${first}/webcam/20261220-153000.jpg`,
    ]);
    expect(Buffer.from(files[`${first}/identity/selfie.jpg`]!).equals(f.images.get("att-00001-selfie-4")!)).toBe(true);
    expect(Object.keys(files).some((p) => p.endsWith("/id.jpg"))).toBe(false);
    expect(manifest.candidates[0]).toEqual({ folder: first, attemptId: "att-00001", displayName: "../../Aśhā\u202e" });
    expect(manifest.export).toMatchObject({ id: "job-1", of: "job-1", kind: "media", part: 1, includeIdPhotos: false });
    expect(Object.keys(files).every((p) => p === "README.txt" || p === "manifest.json" || p.startsWith("candidates/"))).toBe(true);

    expect(audits.map((a) => a.action)).toEqual(["contest.export_requested", "contest.export_link", "contest.export_downloaded"]);
    expect(audits[2]).toMatchObject({ actorKind: "user", actorId: owner.id, target: "job-1", detail: { contestId: "ct-1", jobId: "job-1", part: 1, downloads: 1 } });
  });

  it("puts ID card photos in only when asked for apart, with a reason of ten characters", async () => {
    const f = fixture(1);
    const exports = service(f);
    await expect(exports.request(owner, "ct-1", { kind: "media", includeIdPhotos: true })).rejects.toMatchObject({ status: 400, code: "reason_required" });
    await expect(exports.request(owner, "ct-1", { kind: "media", includeIdPhotos: true, idPhotosReason: "  audit   " })).rejects.toMatchObject({ code: "reason_required" });
    await exports.request(owner, "ct-1", { kind: "media", includeIdPhotos: true, idPhotosReason: "The university asked for the record" });
    expect(audits[0]!.detail).toMatchObject({ includeIdPhotos: true, idPhotosReason: "The university asked for the record" });
    await exports.work();
    const [part] = await downloadAll(exports);
    expect(part!.files["candidates/att-00001__asha/identity/id.jpg"]).toBeDefined();
    expect(Buffer.from(part!.files["README.txt"]!).toString()).toContain("The university asked for the record");
  });

  it("cuts a large export into parts within their limit, each candidate's folder whole in one, each part a job of its own", async () => {
    const f = fixture(6, 20_000);
    const limit = 400_000;
    const exports = service(f, { partLimitBytes: limit });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const listed = await exports.list(owner, "ct-1");
    expect(listed.length).toBeGreaterThan(1);
    expect(listed.map((j) => j.part)).toEqual(listed.map((_, i) => i + 1));
    expect(listed.every((j) => j.parts === listed.length && j.state === "ready")).toBe(true);
    expect(listed.map((j) => j.id)).toEqual(["job-1", ...listed.slice(1).map((j) => `job-1.p${j.part}`)]);
    const parts = await downloadAll(exports);
    const seen = new Map<string, number>();
    for (const [n, part] of parts.entries()) {
      expect(part.zip.length).toBeLessThanOrEqual(limit);
      expect(part.manifest.export.part).toBe(n + 1);
      expect(part.files["README.txt"]).toBeDefined();
      for (const c of part.manifest.candidates) {
        expect(seen.has(c.folder), c.folder).toBe(false);
        seen.set(c.folder, n);
      }
    }
    expect(seen.size).toBe(6);
    const photos = parts.flatMap((p) => Object.keys(p.files).filter((k) => k.endsWith(".jpg")));
    expect(photos).toHaveLength(6 * 6);
    // Planned before the work starts, from the photos' sizes as kept: the parts it takes.
    expect(estimateParts(f.candidates.map((c) => ({ ...c, photos: c.photos - 1, photoBytes: c.photoBytes - 20_000 })), limit, PART_MAX_FILES)).toBe(listed.length);
  });

  it("cuts by the number of files too: a ZIP without ZIP64 holds at most 65,535", async () => {
    const f = fixture(4);
    const exports = service(f, { partMaxFiles: 10 });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const parts = await downloadAll(exports);
    expect(parts.length).toBeGreaterThan(2);
    for (const part of parts) expect(Object.keys(part.files).length).toBeLessThanOrEqual(10);
    expect(parts.flatMap((p) => Object.keys(p.files).filter((k) => k.endsWith(".jpg")))).toHaveLength(4 * 6);
  });

  it("stops and deletes what it wrote when its job is revoked under it, and fails nothing", async () => {
    const f = fixture(6, 20_000);
    let revoked = false;
    const exports = service(f, {
      partLimitBytes: 200_000,
      source: sourceOf(f, {
        open: async (photoId) => {
          if (photoId.startsWith("att-00005") && !revoked) {
            revoked = true;
            await jobs.revokeExport(staffScope(ORG), "job-1", new Date(now));
            now += 11_000;
          }
        },
      }),
    });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    expect(revoked).toBe(true);
    expect((await exports.get(owner, "ct-1", "job-1")).state).toBe("revoked");
    expect(blobs.objects.size).toBe(0);
    expect(await readdir(tmp)).toEqual([]);
    expect(warnings).toEqual([]);
  });

  it("beats while it sends a part, and stops sending when it learns the job is no longer its own", async () => {
    const f = fixture(2, 200_000);
    class SlowBucket extends MemoryStreamingBlobs {
      override async putStream(key: string, source: AsyncIterable<Uint8Array>, length: number): Promise<void> {
        // Minutes pass while the part goes up; meanwhile the export is deleted.
        await jobs.revokeExport(staffScope(ORG), "job-1", new Date(now));
        now += 11_000;
        return super.putStream(key, source, length);
      }
    }
    const slow = new SlowBucket();
    const exports = service(f, { blobs: slow });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    expect(slow.objects.size).toBe(0);
    expect((await exports.get(owner, "ct-1", "job-1")).state).toBe("revoked");
    expect(await readdir(tmp)).toEqual([]);
  });

  it("asks storage again for a photo it would not give, and lists one it never gives as skipped rather than failing the export", async () => {
    const f = fixture(3, 20_000);
    const tries = new Map<string, number>();
    const exports = service(f, {
      partLimitBytes: 200_000,
      source: sourceOf(f, {
        open: (photoId) => {
          tries.set(photoId, (tries.get(photoId) ?? 0) + 1);
          // Once busy, then given; and one never given.
          if (photoId === "att-00002-screen-3" && tries.get(photoId) === 1) throw new Error("Storage answered 503");
          if (photoId === "att-00003-room-2") throw new Error("Storage answered 503");
        },
      }),
    });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    expect((await exports.get(owner, "ct-1", "job-1")).state).toBe("ready");
    expect(tries.get("att-00002-screen-3")).toBe(2);
    expect(tries.get("att-00003-room-2")).toBe(3);
    const parts = await downloadAll(exports);
    const all = parts.flatMap((p) => Object.keys(p.files));
    expect(all).toContain("candidates/att-00002__coder-2/screen/20261220-153100.jpg");
    expect(all).not.toContain("candidates/att-00003__coder-3/room/1.jpg");
    expect(parts.flatMap((p) => p.manifest.skipped)).toEqual([{ path: "candidates/att-00003__coder-3/room/1.jpg", reason: "could not be read from storage" }]);
    expect(warnings.join("\n")).toContain("without 1 photos storage would not give");
  });

  it("fails a job when storage gives nothing for many photos in a row, keeping a reason a person can read, and leaves no file behind", async () => {
    const f = fixture(6, 20_000);
    const exports = service(f, {
      partLimitBytes: 200_000,
      source: sourceOf(f, {
        open: (photoId) => {
          if (photoId >= "att-00003") throw new Error("storage refused");
        },
      }),
    });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const job = await exports.get(owner, "ct-1", "job-1");
    expect(job).toMatchObject({ state: "failed", error: `Storage did not give ${MAX_UNREADABLE_IN_A_ROW} photos in a row: ask for the export again later` });
    expect(blobs.objects.size).toBe(0);
    expect(await readdir(tmp)).toEqual([]);
    expect(warnings.join("\n")).toContain("storage refused");
    await expect(exports.link(owner, "ct-1", "job-1")).rejects.toMatchObject({ status: 410, code: "export_gone" });
  });

  it("fails a job it cannot make for any other reason, keeping a plain reason, and leaves no file behind", async () => {
    const f = fixture(3, 20_000);
    const exports = service(f, { partLimitBytes: 200_000, source: { ...sourceOf(f), photos: async () => Promise.reject(new Error("database went away")) } });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    expect(await exports.get(owner, "ct-1", "job-1")).toMatchObject({ state: "failed", error: "The export could not be made; ask for it again" });
    expect(blobs.objects.size).toBe(0);
    expect(warnings.join("\n")).toContain("database went away");
  });

  it("says, before anything is queued or written, that an export would take more than 50 parts", async () => {
    // 60 candidates of about 140 KB each, in parts of 150 KB: one part each.
    const f = fixture(60, 20_000);
    const exports = service(f, { partLimitBytes: 150_000 });
    await expect(exports.request(owner, "ct-1", { kind: "media" })).rejects.toMatchObject({ status: 409, code: "export_too_large" });
    expect(await exports.list(owner, "ct-1")).toEqual([]);
    expect(blobs.objects.size).toBe(0);
    expect(estimateParts(f.candidates, 150_000, PART_MAX_FILES)).toBeGreaterThan(MAX_PARTS);
    // Photos added after it was asked for: the worker says so at its start, and writes nothing.
    const later = fixture(60, 20_000);
    const grows = service(f, { partLimitBytes: 150_000, source: { ...sourceOf(later), candidates: async () => (grew ? later.candidates : later.candidates.slice(0, 2)) } });
    let grew = false;
    await grows.request(owner, "ct-1", { kind: "media" });
    grew = true;
    await grows.work();
    expect((await grows.list(owner, "ct-1"))[0]).toMatchObject({ state: "failed", error: expect.stringMatching(/more than 50 parts/) });
    expect(blobs.objects.size).toBe(0);
    // A photo larger than a part.
    expect(estimateParts([{ photos: 1, photoBytes: 10_000_000 }], 1_000_000, PART_MAX_FILES)).toBe(Number.POSITIVE_INFINITY);
    expect(estimateParts([], 1_000_000, PART_MAX_FILES)).toBe(1);
    expect(estimateParts([{ photos: 100, photoBytes: 1_000 }], 1_000_000, 10)).toBeGreaterThan(10);
  });

  it("fails a job taken over and over and never finished, rather than taking it up for ever", async () => {
    const f = fixture(2);
    const exports = service(f);
    await exports.request(owner, "ct-1", { kind: "media" });
    // Three workers take it, and each one's process stops.
    for (let n = 1; n <= MAX_CLAIMS; n += 1) {
      expect(await jobs.next(new Date(now), STALE_MS)).toMatchObject({ id: "job-1", claim: n });
      blobs.objects.set(`exports/org-a/ct-1/job-1-c${n}-part1.bin`, Buffer.from("half written"));
      now += STALE_MS + 1;
    }
    expect(await exports.work()).toBe(1);
    expect(await exports.get(owner, "ct-1", "job-1")).toMatchObject({ state: "failed", claim: MAX_CLAIMS + 1, error: expect.stringMatching(/stopped 3 times/) });
    expect(blobs.objects.size).toBe(0);
    expect(await exports.work()).toBe(0);
  });

  it("fails with what to do when storage refuses a part as larger than its upload limit", async () => {
    const f = fixture(2);
    class Limited extends MemoryStreamingBlobs {
      override async putStream(_key: string, _source: AsyncIterable<Uint8Array>, length: number): Promise<void> {
        throw new StorageTooLarge(length);
      }
    }
    const exports = service(f, { blobs: new Limited() });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const job = await exports.get(owner, "ct-1", "job-1");
    expect(job.state).toBe("failed");
    expect(job.error).toMatch(/larger than its upload limit/);
    expect(job.error).toMatch(/EXPORT_PART_MB/);
    expect(exportPartBytesFromEnv({})).toBeUndefined();
    expect(exportPartBytesFromEnv({ EXPORT_PART_MB: "45" })).toBe(45 * 1024 ** 2);
    for (const bad of ["4", "2049", "1.5", "lots"]) expect(() => exportPartBytesFromEnv({ EXPORT_PART_MB: bad })).toThrow(/EXPORT_PART_MB/);
  });

  it.skipIf(process.platform !== "linux")("holds no file of a part that storage refused unread: its disk space is free again", async () => {
    class Limited extends MemoryStreamingBlobs {
      override async putStream(_key: string, _source: AsyncIterable<Uint8Array>, length: number): Promise<void> {
        // As the real one: its answer takes a while to come, and the part's bytes were never asked for.
        await new Promise((resolve) => setTimeout(resolve, 50));
        throw new StorageTooLarge(length);
      }
    }
    const exports = service(fixture(2), { blobs: new Limited() });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    expect((await exports.get(owner, "ct-1", "job-1")).state).toBe("failed");
    const open = await Promise.all((await readdir("/proc/self/fd")).map((fd) => readlink(`/proc/self/fd/${fd}`).catch(() => "")));
    expect(open.filter((path) => path.startsWith(tmp))).toEqual([]);
  });

  it("takes over a job whose worker went quiet, deleting what that worker left", async () => {
    const f = fixture(2);
    const exports = service(f);
    await exports.request(owner, "ct-1", { kind: "media" });
    // A worker takes it and dies, having put part 1.
    await jobs.next(new Date(now), STALE_MS);
    blobs.objects.set("exports/org-a/ct-1/job-1-c1-part1.bin", Buffer.from("half written"));
    expect(await exports.work()).toBe(0);
    now += STALE_MS + 1;
    expect(await exports.work()).toBe(1);
    expect([...blobs.objects.keys()]).toEqual(["exports/org-a/ct-1/job-1-c2-part1.bin"]);
    expect((await exports.get(owner, "ct-1", "job-1")).claim).toBe(2);
  });

  it("makes the tables, code and one candidate's exports once lane C5a's files are given, and says so until then", async () => {
    const f = fixture(2);
    const bare = service(f);
    expect(bare.kinds()).toEqual(["media"]);
    for (const kind of ["everything", "code", "data", "candidate"] as const) {
      await expect(bare.request(owner, "ct-1", { kind, ...(kind === "candidate" ? { attemptId: "att-00002" } : {}) })).rejects.toMatchObject({ status: 409, code: "export_kind_unavailable" });
    }
    expect(service(f, { blobs: null }).kinds()).toEqual([]);
    await expect(service(f, { blobs: null }).request(owner, "ct-1", { kind: "media" })).rejects.toMatchObject({ status: 409, code: "exports_unavailable" });

    const full = service(f, { files: papers });
    await full.request(owner, "ct-1", { kind: "code" });
    await full.request(owner, "ct-1", { kind: "data" });
    await full.request(owner, "ct-1", { kind: "candidate", attemptId: "att-00002" });
    expect(await full.work()).toBe(3);
    const code = await downloadAll(full);
    const byKind = Object.fromEntries(code.map((p) => [p.manifest.export.kind, p.files]));
    expect(Object.keys(byKind["code"]!).sort()).toEqual(
      [
        "README.txt",
        "manifest.json",
        "registrations.csv",
        "scoreboard.csv",
        ...["att-00001__asha", "att-00002__coder-2"].flatMap((d) => [`candidates/${d}/code/A/1-wrong_answer-20261220-153000.cpp`, `candidates/${d}/code/A/2-accepted-20261220-154000.cpp`, `candidates/${d}/events.csv`]),
      ].sort(),
    );
    expect(Object.keys(byKind["data"]!).sort()).toEqual(["README.txt", "manifest.json", "registrations.csv", "scoreboard.csv"]);
    const one = Object.keys(byKind["candidate"]!);
    expect(one.every((p) => ["README.txt", "manifest.json"].includes(p) || p.startsWith("candidates/att-00002__coder-2/"))).toBe(true);
    expect(one).toContain("candidates/att-00002__coder-2/report.pdf");
    expect(one).toContain("candidates/att-00002__coder-2/identity/selfie.jpg");
    expect(one.some((p) => p.endsWith("/id.jpg"))).toBe(false);
  });

  it("refuses what makes no sense, and a fourth export waiting in the organisation", async () => {
    const f = fixture(2);
    const exports = service(f, { files: papers });
    await expect(exports.request(owner, "ct-9", { kind: "media" })).rejects.toMatchObject({ status: 404 });
    await expect(exports.request(owner, "ct-1", { kind: "candidate" })).rejects.toMatchObject({ status: 400 });
    await expect(exports.request(owner, "ct-1", { kind: "media", attemptId: "att-00001" })).rejects.toMatchObject({ status: 400 });
    await expect(exports.request(owner, "ct-1", { kind: "candidate", attemptId: "att-404" })).rejects.toMatchObject({ status: 404 });
    await expect(exports.request(owner, "ct-1", { kind: "data", includeIdPhotos: true, idPhotosReason: "The university asked" })).rejects.toMatchObject({ status: 400 });
    for (const _ of [1, 2, 3]) await exports.request(owner, "ct-1", { kind: "media" });
    await expect(exports.request(owner, "ct-1", { kind: "media" })).rejects.toMatchObject({ status: 429, code: "exports_waiting" });
    const reviewer: Actor = { ...owner, role: "content_reviewer" };
    await expect(exports.request(reviewer, "ct-1", { kind: "media" })).rejects.toBeInstanceOf(ContestError);
    await expect(exports.list({ ...owner, twoStep: false }, "ct-1")).rejects.toMatchObject({ status: 403, code: "two_factor_required" });
    await expect(exports.get(owner, "ct-2", "job-1")).rejects.toMatchObject({ status: 404 });
    await expect(exports.link(owner, "ct-1", "job-1")).rejects.toMatchObject({ status: 409, code: "export_not_ready" });
  });

  it("checks the link's person again at every download, gives at most three, and none once expired or deleted", async () => {
    const f = fixture(1);
    const exports = service(f);
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const { url } = await exports.link(owner, "ct-1", "job-1");
    const token = tokenOf(url);

    expect(await exports.download(`${token}x`)).toMatchObject({ status: 401, error: "invalid_link" });
    // Their role taken away, then given back.
    await identity.setRole(ORG, owner.id, "invigilator");
    expect(await exports.download(token)).toMatchObject({ status: 403, error: "forbidden" });
    await identity.setRole(ORG, owner.id, "reviewer");
    await bytesOf(await exports.download(token));
    // Their second factor turned off.
    await identity.disableTotp(owner.id);
    expect(await exports.download(token)).toMatchObject({ status: 403, error: "two_factor_required" });
    await identity.setPendingTotp(owner.id, "sealed-again");
    await identity.enableTotp(owner.id, 2, []);
    // Paused by Parikshaa's operator.
    await db.exec(`RESET ROLE; UPDATE organisations SET suspended_at = now(), suspended_reason = 'x' WHERE id = 'org-a'; SET ROLE parikshaa_app`);
    expect(await exports.download(token)).toMatchObject({ status: 403 });
    await db.exec(`RESET ROLE; UPDATE organisations SET suspended_at = NULL, suspended_reason = NULL WHERE id = 'org-a'; SET ROLE parikshaa_app`);

    await bytesOf(await exports.download(token));
    await bytesOf(await exports.download(token));
    expect(await exports.download(token)).toMatchObject({ status: 410, error: "downloads_spent" });
    await expect(exports.link(owner, "ct-1", "job-1")).rejects.toMatchObject({ status: 410, code: "downloads_spent" });
    expect(audits.filter((a) => a.action === "contest.export_downloaded").map((a) => a.detail!["downloads"])).toEqual([1, 2, 3]);

    // Fifteen minutes on, the link is dead.
    now += EXPORT_LINK_MS;
    expect(await exports.download(token)).toMatchObject({ status: 401, error: "link_expired" });
  });

  it("expires an export after seven days, deletes one with all its parts, and revokes a contest's on erasure", async () => {
    const f = fixture(4, 20_000);
    const exports = service(f, { partLimitBytes: 200_000 });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    now += 60_000;
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const parts = (await exports.list(owner, "ct-1")).filter((j) => j.id.startsWith("job-1"));
    expect(parts.length).toBeGreaterThan(1);
    const keysBefore = blobs.objects.size;

    // Deleting part 2 deletes the export: every part and its file.
    const token = tokenOf((await exports.link(owner, "ct-1", "job-1")).url);
    await exports.remove(owner, "ct-1", "job-1.p2");
    expect((await exports.list(owner, "ct-1")).filter((j) => j.id.startsWith("job-1")).every((j) => j.state === "revoked")).toBe(true);
    expect(blobs.objects.size).toBe(keysBefore - parts.length);
    expect(await exports.download(token)).toMatchObject({ status: 410, error: "export_gone" });
    expect(audits.at(-1)).toMatchObject({ action: "contest.export_revoked", target: "job-1", detail: { parts: parts.length } });

    // An attempt of the contest erased: its exports go, files and all.
    expect(await exports.revokeForContest(ORG, "ct-1", "erasure")).toBeGreaterThan(0);
    expect(blobs.objects.size).toBe(0);
    expect(audits.at(-1)).toMatchObject({ actorKind: "system", action: "contest.export_revoked", target: "ct-1", detail: { contestId: "ct-1", why: "erasure" } });

    // A third, left to expire.
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    expect(await exports.sweep()).toBe(0);
    now += EXPORT_KEEP_MS;
    expect(await exports.sweep()).toBeGreaterThan(0);
    expect(blobs.objects.size).toBe(0);
    expect((await exports.list(owner, "ct-1")).filter((j) => j.state === "ready")).toEqual([]);
  });

  it("drops a deleted export's key at once, and leaves a file storage would not delete for the retention sweep", async () => {
    const f = fixture(2);
    class Stubborn extends MemoryStreamingBlobs {
      refuse = true;
      override async remove(keys: readonly string[]): Promise<void> {
        if (this.refuse) throw new Error("Storage answered 503 when deleting objects");
        return super.remove(keys);
      }
    }
    const bucket = new Stubborn();
    const exports = service(f, { blobs: bucket });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const [key] = [...bucket.objects.keys()];
    await exports.remove(owner, "ct-1", "job-1");
    // Still in the bucket, but its key is gone: the file can no longer be opened by anyone.
    expect(bucket.objects.has(key!)).toBe(true);
    expect((await jobs.get(staffScope(ORG), "job-1"))!.wrappedKey).toBeNull();
    expect(warnings.join("\n")).toContain("the retention sweep deletes them");
    const trash = () => withScope(sql, staffScope(ORG), (tx) => tx.query<{ object_key: string }>(`SELECT object_key FROM media_trash`));
    expect((await trash()).map((r) => r.object_key)).toEqual([key]);
    // The retention sweep (ProctorStore.emptyTrash, as assemble.ts runs it hourly) deletes it once storage answers.
    bucket.refuse = false;
    expect(await new ProctorStore(sql, keys, { blobs: bucket }).emptyTrash(staffScope(ORG))).toBe(1);
    expect(bucket.objects.has(key!)).toBe(false);
    expect(await trash()).toEqual([]);
  });

  it("deletes at once and takes off the trash what storage does delete", async () => {
    const f = fixture(2);
    const exports = service(f);
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    await exports.remove(owner, "ct-1", "job-1");
    expect(blobs.objects.size).toBe(0);
    expect(await withScope(sql, staffScope(ORG), (tx) => tx.query(`SELECT object_key FROM media_trash`))).toEqual([]);
  });

  it("gives no link to a part whose export's first part is gone", async () => {
    const f = fixture(4, 20_000);
    const exports = service(f, { partLimitBytes: 200_000 });
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    const token = tokenOf((await exports.link(owner, "ct-1", "job-1.p2")).url);
    // A revoke that met the worker's finish half-way: the first part revoked, the second left ready.
    await jobs.revoke(staffScope(ORG), "job-1", new Date(now));
    await expect(exports.link(owner, "ct-1", "job-1.p2")).rejects.toMatchObject({ status: 410, code: "export_gone" });
    expect(await exports.download(token)).toMatchObject({ status: 410, error: "export_gone" });
    // The sweep revokes it and deletes its file.
    expect(await exports.sweep()).toBeGreaterThan(0);
    expect((await exports.get(owner, "ct-1", "job-1.p2")).state).toBe("revoked");
    expect([...blobs.objects.keys()].some((k) => k.endsWith("part2.bin"))).toBe(false);
  });

  it("writes a large table from a stream in steps, and reads the contest once a job through lane C5a's job reader", async () => {
    const f = fixture(3);
    const step = Buffer.alloc(700_000);
    for (let i = 0; i < step.length; i += 1) step[i] = 97 + (i % 26);
    const whole: Buffer[] = [];
    let opened = 0;
    let candidateCalls = 0;
    const streamed: ContestExportFiles = {
      tables: async () => Promise.reject(new Error("the job reader is used")),
      candidate: async () => Promise.reject(new Error("the job reader is used")),
      forJob: async (_org, contestId, kind, options) => {
        opened += 1;
        expect([contestId, kind, options.includeIdPhotos]).toEqual(["ct-1", "everything", false]);
        return {
          tables: async () => [
            {
              path: "events.csv",
              compress: true,
              size: 5 * step.length,
              read: async () => Promise.reject(new Error("a streamed file is not read whole")),
              stream: async () =>
                (async function* () {
                  for (let n = 0; n < 5; n += 1) {
                    whole.push(step);
                    yield step;
                  }
                })(),
            },
            { path: "gone.csv", compress: true, size: 10, read: async () => null, stream: async () => null },
          ],
          candidate: async (attemptId) => {
            candidateCalls += 1;
            return [{ path: "events.csv", compress: true, size: 20, read: async () => Buffer.from(`at,kind\n${attemptId}\n`) }];
          },
        };
      },
    };
    const exports = service(f, { files: streamed });
    await exports.request(owner, "ct-1", { kind: "everything" });
    await exports.work();
    expect(opened).toBe(1);
    expect(candidateCalls).toBe(3);
    const [part] = await downloadAll(exports);
    expect(Buffer.from(part!.files["events.csv"]!).equals(Buffer.concat(whole))).toBe(true);
    expect(part!.manifest.files.find((x) => x.path === "events.csv")).toMatchObject({ bytes: 5 * step.length });
    expect(part!.manifest.skipped).toEqual([{ path: "gone.csv", reason: "gone while the export was made" }]);
    expect(Buffer.from(part!.files["candidates/att-00002__coder-2/events.csv"]!).toString()).toContain("att-00002");
  });

  it("sweeps on a timer of its own once started, and stops when told", async () => {
    const f = fixture(1);
    const exports = service(f);
    await exports.request(owner, "ct-1", { kind: "media" });
    await exports.work();
    now += EXPORT_KEEP_MS;
    expect(exports.sweeping).toBe(false);
    const stop = exports.sweepEvery(20, 5);
    expect(exports.sweeping).toBe(true);
    for (let i = 0; i < 200 && (await exports.get(owner, "ct-1", "job-1")).state === "ready"; i += 1) await new Promise((r) => setTimeout(r, 25));
    stop();
    expect(exports.sweeping).toBe(false);
    expect((await exports.get(owner, "ct-1", "job-1")).state).toBe("expired");
    expect(blobs.objects.size).toBe(0);
  });

  it("makes a 2,000-candidate media export, and a 2,000-candidate code export in under two minutes (§8.2 C5b)", async () => {
    const f = fixture(2_000, 600);
    const exports = service(f, { files: papers });
    await exports.request(owner, "ct-1", { kind: "media" });
    let started = Date.now();
    await exports.work();
    const media = (await exports.list(owner, "ct-1")).filter((j) => j.kind === "media");
    expect(media.every((j) => j.state === "ready")).toBe(true);
    const mediaMs = Date.now() - started;
    const [part] = await downloadAll(exports);
    expect(part!.manifest.candidates).toHaveLength(2_000);
    expect(Object.keys(part!.files).filter((p) => p.endsWith(".jpg"))).toHaveLength(2_000 * 6);

    now += 60_000;
    await exports.request(owner, "ct-1", { kind: "code" });
    started = Date.now();
    await exports.work();
    const codeMs = Date.now() - started;
    expect((await exports.list(owner, "ct-1")).filter((j) => j.kind === "code").every((j) => j.state === "ready")).toBe(true);
    expect(codeMs).toBeLessThan(120_000);
    process.stdout.write(`2,000 candidates: media export ${mediaMs} ms, code export ${codeMs} ms\n`);
  }, 300_000);
});
