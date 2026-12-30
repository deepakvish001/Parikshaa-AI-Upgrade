import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { once } from "node:events";
import { createReadStream, createWriteStream, type WriteStream } from "node:fs";
import { mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { finished } from "node:stream/promises";
import { Zip, ZipDeflate, ZipPassThrough } from "fflate";
import type { OrgId } from "@parikshaa/core";
import {
  exportIdOf,
  NoDataKey,
  partJobId,
  staffScope,
  type AuditEntry,
  type BlobStore,
  type DataKeys,
  type ExportCandidateRow,
  type ExportClaim,
  type ExportContest,
  type ExportJobRecord,
  type ExportJobStore,
  type ExportKind,
  type ExportPartResult,
  type ExportPhotoRow,
  type IdentityStore,
  type ProctorStore,
} from "@parikshaa/store";
import { ContestError } from "./contest-errors.js";
import { refusalOf, type Actor, type Permission, type Refusal } from "./staff-auth.js";
import { StorageTooLarge, streamingOf, type StreamingBlobs } from "./storage.js";

/**
 * A contest's large downloads, made in the background (docs/learn/CONTEST.md §5.2 #48-#53, §5.12, §7.4, §7.5; lane
 * C5b): photos and everything else in ZIP files, encrypted at rest, fetched through a link of fifteen minutes that
 * asks again, at every download, whether its person may still have them.
 *
 * **Making one.** A person with `contest:export_evidence` asks (one a minute for a contest, three waiting in an
 * organisation). A worker takes the job from the queue ({@link ExportJobStore.next}: one job at a time in a process),
 * and writes the ZIP as a stream (fflate: JPEGs stored as they are, text deflated) into a temporary file, sealing it
 * on the way in frames of 1 MiB under the export's own data key (AES-256-GCM; the key wrapped by the key-encryption
 * key, as an attempt's is; each frame bound to its organisation, part, number and whether it is the last, so frames
 * cannot be moved, dropped or cut off unnoticed). The plaintext is never on disk. The file goes to the bucket in
 * pieces ({@link StreamingBlobs.putStream}), the temporary file is deleted, and the job is ready for seven days and
 * three downloads. A worker that loses its claim (the job revoked, or taken again after it went quiet) stops and
 * deletes what it wrote.
 *
 * **Parts.** Without ZIP64 a ZIP holds at most 2 GiB and 65,535 files: a contest's photos are cut into parts, by
 * candidate (one candidate's folder in one part unless it is bigger than a part), each a ZIP of its own with its own
 * README and manifest, kept as a job of its own beside the first (export-job-store.ts).
 *
 * **What is inside** (§5.12): README.txt (whose first line says the copy is the downloader's to look after),
 * manifest.json (every file with its size and SHA-256, the candidates by the names they chose, what was skipped), the
 * contest's tables, and a folder per candidate named only from their attempt id and a slug of `[a-z0-9-]` from their
 * name: never a path from anyone's text. Photos: the selfie always, an ID card only when asked for apart with a
 * reason, webcam, screen, phone and room. The tables and each candidate's report, events and code are lane C5a's
 * ({@link ContestExportFiles}): until a server has them, it makes `media` exports only and says so.
 *
 * **Fetching one.** A link names the job, the person and fifteen minutes, signed with the server's secret. At each
 * download the person is read again (still there, not paused, still `contest:export_evidence`, still with a second
 * factor and a checked address), the job must still be ready and unexpired, and one of its three downloads is taken;
 * then the file streams from the bucket, opened frame by frame. Every request, link, download and deletion is in the
 * audit log.
 *
 * **Before it starts.** An export whose photos would take more than {@link MAX_PARTS} parts is refused when it is asked
 * for, from the photos' sizes as kept ({@link estimateParts}), and again when its worker starts. A photo storage will
 * not give is asked for again, then listed as skipped; many in a row stop the job. A job whose worker's process stops
 * three times fails ({@link MAX_CLAIMS}). Storage refusing a part as too large says so, naming the operator's fix
 * (its upload limit, or EXPORT_PART_MB).
 *
 * **Ending.** Seven days on, the sweep ({@link ContestExports.sweepEvery}, every five minutes in a server with a
 * bucket) expires it. Erasing an attempt revokes its contest's exports (they held its data). Either way its key is
 * dropped at once, so its files cannot be opened again, and its files are deleted, or queued in media_trash for the
 * retention sweep when storage will not delete them now. Copies already downloaded are out of Parikshaa's hands: the
 * README and the downloads page say so.
 */

// --- limits ----------------------------------------------------------------------------------------------------------

/** A download link lives fifteen minutes (§5.12). */
export const EXPORT_LINK_MS = 15 * 60_000;
/** A ready export is kept seven days (§7.4). */
export const EXPORT_KEEP_MS = 7 * 24 * 60 * 60_000;
/** What is sealed at once: 1 MiB of the ZIP. */
export const FRAME_BYTES = 1 << 20;
/** A part's ZIP: 2 GiB at most (no ZIP64), or less as EXPORT_PART_MB sets ({@link exportPartBytesFromEnv}). */
export const PART_LIMIT_BYTES = 2 * 1024 ** 3;
/** ZIP's own limit for an offset without ZIP64 (4 GiB), less room for its directory: no part ever passes it. */
const ZIP32_BYTES = 2 ** 32 - (1 << 24);
/** Files in one part's ZIP, under ZIP's 65,535 with room for the README and manifest. */
export const PART_MAX_FILES = 60_000;
/** Parts of one export (0095). */
export const MAX_PARTS = 50;
/** Exports of an organisation queued or running at once (§5.3). */
export const MAX_WAITING = 3;
/** A worker beats this often; one quiet for {@link STALE_MS} is taken over. */
const HEARTBEAT_MS = 10_000;
export const STALE_MS = 2 * 60_000;
/** Photos opened ahead of the one being written. */
const PREFETCH = 8;
/** A job taken this many times and never finished (its worker's process stopped each time) fails rather than loops. */
export const MAX_CLAIMS = 3;
/** A photo storage would not give is asked for this many times, waiting longer each time, then listed as skipped. */
const PHOTO_TRIES = 3;
/** Photos in a row that could not be read before a job gives up: then it is storage that is down, not one photo. */
export const MAX_UNREADABLE_IN_A_ROW = 20;
/** What a file is pushed into its ZIP entry at once: a large table is deflated in steps, the server answering between. */
const PUSH_BYTES = 1 << 20;
/** What a photo weighs in a part beyond its bytes: its entry's headers, its name twice, its line in the manifest. */
const PHOTO_ENTRY_BYTES = 512;
/** The sweep runs this often in a server that makes exports, the first a minute after it starts. */
export const EXPORT_SWEEP_MS = 5 * 60_000;

const EVIDENCE: Permission = "contest:export_evidence";

// --- sealing in frames -----------------------------------------------------------------------------------------------

/** A frame's IV and tag around its ciphertext. */
const FRAME_OVERHEAD = 28;

const frameAad = (base: string, n: number, last: boolean) => Buffer.from(`${base}/${n}/${last ? "end" : "more"}`);

/** What an export's frames are bound to: the organisation and the part's own id. */
export const exportAad = (orgId: string, rowId: string) => `parikshaa-export/v1/${orgId}/${rowId}`;

/** The name an export's data key is wrapped under (DataKeys binds it, so it never unwraps as an attempt's). */
export const exportKeyName = (rowId: string) => `export:${rowId}`;

function sealFrame(key: Buffer, plain: Buffer, aad: Buffer): Buffer {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(aad);
  const body = Buffer.concat([cipher.update(plain), cipher.final()]);
  return Buffer.concat([iv, body, cipher.getAuthTag()]);
}

function openFrame(key: Buffer, sealed: Buffer, aad: Buffer): Buffer {
  if (sealed.length < FRAME_OVERHEAD) throw new Error("An export's frame is cut short");
  const decipher = createDecipheriv("aes-256-gcm", key, sealed.subarray(0, 12));
  decipher.setAAD(aad);
  decipher.setAuthTag(sealed.subarray(sealed.length - 16));
  return Buffer.concat([decipher.update(sealed.subarray(12, sealed.length - 16)), decipher.final()]);
}

/**
 * Seals a stream in frames of {@link FRAME_BYTES}: every frame full but the last, which may be empty. A frame is sealed
 * only once more bytes follow it, so the last one is known for the last.
 */
export class FrameSealer {
  readonly #key: Buffer;
  readonly #aad: string;
  readonly #frame: number;
  #held: Buffer[] = [];
  #heldBytes = 0;
  #n = 0;
  #ended = false;

  constructor(key: Buffer, aad: string, frameBytes = FRAME_BYTES) {
    this.#key = key;
    this.#aad = aad;
    this.#frame = frameBytes;
  }

  push(chunk: Uint8Array): Buffer[] {
    if (this.#ended) throw new Error("The sealer has ended");
    if (chunk.length === 0) return [];
    this.#held.push(Buffer.from(chunk.buffer, chunk.byteOffset, chunk.length));
    this.#heldBytes += chunk.length;
    if (this.#heldBytes <= this.#frame) return [];
    const all = Buffer.concat(this.#held, this.#heldBytes);
    const out: Buffer[] = [];
    let at = 0;
    while (all.length - at > this.#frame) {
      out.push(sealFrame(this.#key, all.subarray(at, at + this.#frame), frameAad(this.#aad, this.#n, false)));
      this.#n += 1;
      at += this.#frame;
    }
    this.#held = [all.subarray(at)];
    this.#heldBytes = all.length - at;
    return out;
  }

  end(): Buffer {
    if (this.#ended) throw new Error("The sealer has ended");
    this.#ended = true;
    return sealFrame(this.#key, Buffer.concat(this.#held, this.#heldBytes), frameAad(this.#aad, this.#n, true));
  }
}

/** Opens what {@link FrameSealer} sealed, as it arrives in pieces of any size; throws on anything moved, cut or changed. */
export async function* openFrames(source: AsyncIterable<Uint8Array>, key: Buffer, aad: string, frameBytes = FRAME_BYTES): AsyncGenerator<Buffer> {
  const sealedFrame = frameBytes + FRAME_OVERHEAD;
  let held: Buffer[] = [];
  let heldBytes = 0;
  let n = 0;
  for await (const chunk of source) {
    if (chunk.length === 0) continue;
    held.push(Buffer.from(chunk.buffer, chunk.byteOffset, chunk.length));
    heldBytes += chunk.length;
    if (heldBytes <= sealedFrame) continue;
    const all = Buffer.concat(held, heldBytes);
    let at = 0;
    while (all.length - at > sealedFrame) {
      yield openFrame(key, all.subarray(at, at + sealedFrame), frameAad(aad, n, false));
      n += 1;
      at += sealedFrame;
    }
    held = [all.subarray(at)];
    heldBytes = all.length - at;
  }
  yield openFrame(key, Buffer.concat(held, heldBytes), frameAad(aad, n, true));
}

// --- links -----------------------------------------------------------------------------------------------------------

export interface ExportLinkClaims {
  readonly jobId: string;
  readonly userId: string;
  /** Milliseconds since the epoch. */
  readonly expiresAt: number;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** An id in a link: a UUID (with a part's number) in 18 bytes, anything else as its text. */
function packId(id: string): Buffer {
  const match = /^(.*)\.p([0-9]{1,3})$/.exec(id);
  const base = match === null ? id : match[1]!;
  const part = match === null ? 1 : Number(match[2]);
  if (UUID.test(base) && (match === null || (part >= 2 && part <= 255))) {
    return Buffer.concat([Buffer.from([1]), Buffer.from(base.replace(/-/g, ""), "hex"), Buffer.from([part])]);
  }
  const text = Buffer.from(id, "utf8");
  if (text.length > 255) throw new Error("An id too long for a link");
  return Buffer.concat([Buffer.from([0, text.length]), text]);
}

/** The id at `at`, and where the next field starts; null when the bytes are not one. */
function unpackId(bytes: Buffer, at: number): readonly [string, number] | null {
  if (bytes[at] === 1 && bytes.length >= at + 18) {
    const hex = bytes.subarray(at + 1, at + 17).toString("hex");
    const part = bytes[at + 17]!;
    if (part < 1) return null;
    const uuid = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    return [part === 1 ? uuid : `${uuid}.p${part}`, at + 18];
  }
  if (bytes[at] === 0 && bytes.length >= at + 2) {
    const length = bytes[at + 1]!;
    if (bytes.length < at + 2 + length) return null;
    return [bytes.subarray(at + 2, at + 2 + length).toString("utf8"), at + 2 + length];
  }
  return null;
}

/**
 * A download link's token (§5.12): which job, whose, until when, and an HMAC-SHA256 of that (its first 128 bits) under
 * a key derived from the server's own key, packed small enough for a path (a UUID as its 16 bytes): about 75
 * characters, under the 100 a path parameter may be. The organisation is the person's, read again at each download
 * with everything else about them. Nothing in it is hidden but the signature: a link that is copied still asks its
 * person's role and second factor again.
 */
export class ExportLinks {
  readonly #key: Buffer;

  constructor(serverKey: string) {
    this.#key = createHmac("sha256", serverKey).update("parikshaa-contest-export-links").digest();
  }

  #mac(payload: Buffer): string {
    return createHmac("sha256", this.#key).update(payload).digest().subarray(0, 16).toString("base64url");
  }

  issue(claims: ExportLinkClaims): string {
    const expiry = Buffer.alloc(4);
    expiry.writeUInt32BE(Math.floor(claims.expiresAt / 1000));
    const payload = Buffer.concat([Buffer.from([1]), packId(claims.jobId), packId(claims.userId), expiry]);
    return `${payload.toString("base64url")}.${this.#mac(payload)}`;
  }

  /** The link's claims; "invalid" if it was not ours or was changed, "expired" past its time. */
  verify(token: string, now: number): ExportLinkClaims | "invalid" | "expired" {
    const match = /^([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]{22})$/.exec(token);
    if (match === null) return "invalid";
    const payload = Buffer.from(match[1]!, "base64url");
    const given = Buffer.from(match[2]!);
    const expected = Buffer.from(this.#mac(payload));
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) return "invalid";
    if (payload[0] !== 1) return "invalid";
    const job = unpackId(payload, 1);
    const user = job === null ? null : unpackId(payload, job[1]);
    if (job === null || user === null || payload.length !== user[1] + 4) return "invalid";
    const expiresAt = payload.readUInt32BE(user[1]) * 1000;
    if (now >= expiresAt) return "expired";
    return { jobId: job[0], userId: user[0], expiresAt };
  }
}

// --- names in the ZIP ------------------------------------------------------------------------------------------------

/** A path in an export that is not made only of safe segments. */
export class UnsafeExportPath extends Error {
  constructor(path: string) {
    super(`Not a safe path in an export: ${JSON.stringify(path.slice(0, 120))}`);
    this.name = "UnsafeExportPath";
  }
}

const SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/;
/** Names Windows keeps for devices, with or without an extension. */
const RESERVED = /^(con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³])(\..*)?$/i;

/**
 * A path in an export as it is written: segments of letters, digits, '.', '-' and '_', none starting with a dot or
 * ending with one, none a device name of Windows, at most 8 deep and 400 long. Anything else throws, whoever made it:
 * no `..`, no absolute path, no backslash, no name from right to left.
 */
export function safeExportPath(path: string): string {
  if (path.length === 0 || path.length > 400) throw new UnsafeExportPath(path);
  const segments = path.split("/");
  if (segments.length > 8) throw new UnsafeExportPath(path);
  for (const segment of segments) {
    if (!SEGMENT.test(segment) || segment.endsWith(".") || RESERVED.test(segment)) throw new UnsafeExportPath(path);
  }
  return path;
}

/** A name as a slug of `[a-z0-9-]`, at most 30 long: letters lose their accents, anything else becomes '-'. */
export function nameSlug(displayName: string): string {
  const slug = displayName
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 30)
    .replace(/-+$/, "");
  return slug === "" ? "candidate" : slug;
}

/** An id as a path segment: itself when it is plain, or a hash of it. */
const idSegment = (id: string) => (/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(id) ? id : `x-${createHash("sha256").update(id).digest("hex").slice(0, 20)}`);

/** A candidate's folder: their attempt id and a slug of the name they chose, never their text as it is. */
export const candidateFolder = (attemptId: string, displayName: string) => `candidates/${idSegment(attemptId)}__${nameSlug(displayName)}`;

const IST_MS = (5 * 60 + 30) * 60_000;

/** A time as India Standard Time, for a file name: `20261220-153105` (as lane C5a's archives name them). */
export function istStamp(at: string | number | Date): string {
  const shifted = new Date(new Date(at).getTime() + IST_MS).toISOString();
  return `${shifted.slice(0, 10).replace(/-/g, "")}-${shifted.slice(11, 19).replace(/:/g, "")}`;
}

/** A time as India Standard Time, for a person: `20 Dec 2026, 15:31 IST`. */
function istText(at: string | number | Date): string {
  const shifted = new Date(new Date(at).getTime() + IST_MS);
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][shifted.getUTCMonth()];
  return `${shifted.getUTCDate()} ${month} ${shifted.getUTCFullYear()}, ${shifted.toISOString().slice(11, 16)} IST`;
}

/** Where a photo of each kind goes in a candidate's folder. */
const PHOTO_DIRS: Readonly<Record<string, string>> = {
  selfie: "identity",
  id: "identity",
  snapshot: "webcam",
  screen: "screen",
  phone: "phone",
  room: "room",
};

/**
 * A photo's name in a candidate's folder, as lane C5a's archives name them (contest-zip.ts mediaPath): identity/selfie.jpg,
 * identity/id.jpg, room/1.jpg, webcam/<IST>.jpg… A second one of the same name gets -2 (one export's names are unique).
 */
export function photoPath(kind: string, takenAt: string, nth: number): string {
  const dir = PHOTO_DIRS[kind];
  if (dir === undefined) return `other/${kind.toLowerCase().replace(/[^a-z0-9_]/g, "-").slice(0, 20) || "x"}-${istStamp(takenAt)}.jpg`;
  if (kind === "selfie" || kind === "id") return `${dir}/${kind}.jpg`;
  if (kind === "room") return `${dir}/${nth}.jpg`;
  return `${dir}/${istStamp(takenAt)}.jpg`;
}

/** The same name twice in one export gets -2, -3… before its extension. */
function uniqueName(taken: Set<string>, path: string): string {
  if (!taken.has(path)) {
    taken.add(path);
    return path;
  }
  const dot = path.lastIndexOf(".");
  const slash = path.lastIndexOf("/");
  const [stem, ext] = dot > slash ? [path.slice(0, dot), path.slice(dot)] : [path, ""];
  for (let n = 2; ; n += 1) {
    const candidate = `${stem}-${n}${ext}`;
    if (!taken.has(candidate)) {
      taken.add(candidate);
      return candidate;
    }
  }
}

// --- what goes in ----------------------------------------------------------------------------------------------------

/** One file of an export, read when it is written. */
export interface ExportFile {
  /** Relative: from the ZIP's top for a table, from the candidate's folder for a candidate's file. Safe segments only. */
  readonly path: string;
  /** Text is deflated; a JPEG or PDF is stored as it is. */
  readonly compress: boolean;
  /** Its size as far as known before it is read, to plan the parts by (a streamed file's, its best guess). */
  readonly size: number;
  /** Its bytes; null when it is gone meanwhile (it is then listed as skipped). */
  read(): Promise<Uint8Array | null>;
  /**
   * Its bytes in pieces, for a file too large to hold whole (events.csv of a large contest): when given, the worker
   * takes it instead of {@link read}, deflating piece by piece and beating between them. Null when it is gone.
   */
  stream?(): Promise<AsyncIterable<Uint8Array> | null>;
}

/**
 * The contest's tables and each candidate's papers (lane C5a: contest-csv.ts, contest-report.ts, contest-zip.ts): the
 * CSVs at the top (§5.12: scoreboard, registrations, submissions, events, similarity, cases, audit, devices…), and in a
 * candidate's folder their report.pdf, events.csv, code/<letter>/… and playback/<letter>.json. Which files a kind
 * carries is theirs to say: `everything` all, `code` the code, submissions, playback and tables, `data` the tables,
 * `candidate` the one candidate's. Absent on a server: only `media` exports are made.
 */
export interface ContestExportFiles {
  tables(orgId: OrgId, contestId: string, kind: ExportKind): Promise<readonly ExportFile[]>;
  candidate(orgId: OrgId, contestId: string, attemptId: string, kind: ExportKind, options: { readonly includeIdPhotos: boolean }): Promise<readonly ExportFile[]>;
  /**
   * One job's reader, opened once when the job starts, so what every candidate's files are made from (the contest's
   * registrations, submissions, names) is read once and not once a candidate: preferred, and used when given.
   */
  forJob?(orgId: OrgId, contestId: string, kind: ExportKind, options: { readonly includeIdPhotos: boolean }): Promise<ContestExportJobFiles>;
}

/** {@link ContestExportFiles} for one job: its tables, and a candidate's files. */
export interface ContestExportJobFiles {
  tables(): Promise<readonly ExportFile[]>;
  candidate(attemptId: string): Promise<readonly ExportFile[]>;
}

/** One job's reader from lane C5a's files: their own when they give one ({@link ContestExportFiles.forJob}). */
async function jobFiles(files: ContestExportFiles, orgId: OrgId, contestId: string, kind: ExportKind, includeIdPhotos: boolean): Promise<ContestExportJobFiles> {
  if (files.forJob !== undefined) return files.forJob(orgId, contestId, kind, { includeIdPhotos });
  return {
    tables: () => files.tables(orgId, contestId, kind),
    candidate: (attemptId) => files.candidate(orgId, contestId, attemptId, kind, { includeIdPhotos }),
  };
}

/**
 * How many parts an export of these candidates' photos would take, as the worker cuts them: a candidate's folder in a
 * new part when it would not fit in this one (and fits in nine tenths of a part), photos one after another, each part
 * within its bytes and files. Planned from proctor_media.bytes before anything is written (§5.12); stops counting
 * past `cap`. Infinity when one photo is larger than a part.
 */
export function estimateParts(
  candidates: readonly { readonly photos: number; readonly photoBytes: number }[],
  limitBytes: number,
  maxFiles: number,
  cap = MAX_PARTS,
): number {
  // README and the manifest's own lines; each candidate's line in it.
  const base = 16 * 1024;
  let parts = 1;
  let bytes = base;
  let files = 2;
  const fresh = () => {
    parts += 1;
    bytes = base;
    files = 2;
  };
  for (const candidate of candidates) {
    if (candidate.photos <= 0) continue;
    const size = candidate.photoBytes + candidate.photos * PHOTO_ENTRY_BYTES + MANIFEST_CANDIDATE_BYTES;
    if (files > 2 && size > limitBytes - bytes && size < limitBytes * 0.9) fresh();
    const each = size / candidate.photos;
    if (each > limitBytes - base) return Number.POSITIVE_INFINITY;
    let left = candidate.photos;
    while (left > 0) {
      const fit = Math.min(left, Math.floor((limitBytes - bytes) / each), maxFiles - 1 - files);
      if (fit <= 0) {
        fresh();
        if (parts > cap) return parts;
        continue;
      }
      left -= fit;
      bytes += fit * each;
      files += fit;
    }
  }
  return parts;
}

/** Where an export reads the contest, its candidates and their photos (the stores; a test's stand-in). */
export interface ExportSource {
  contest(orgId: OrgId, contestId: string): Promise<ExportContest | null>;
  candidates(orgId: OrgId, contestId: string, options: { readonly attemptId: string | null; readonly includeIdPhotos: boolean }): Promise<readonly ExportCandidateRow[]>;
  photos(orgId: OrgId, attemptId: string, options: { readonly includeIdPhotos: boolean }): Promise<readonly ExportPhotoRow[]>;
  /** A photo's image as taken, or null when it is gone (erased meanwhile). */
  openPhoto(orgId: OrgId, attemptId: string, photoId: string): Promise<Uint8Array | null>;
}

/** The source of a server: the export store's reads, and the photos opened by the proctoring store (sealed per attempt). */
export function exportJobSource(jobs: ExportJobStore, proctor: ProctorStore): ExportSource {
  return {
    contest: (orgId, contestId) => jobs.contest(staffScope(orgId), contestId),
    candidates: (orgId, contestId, options) => jobs.candidates(staffScope(orgId), contestId, options),
    photos: (orgId, attemptId, options) => jobs.photos(staffScope(orgId), attemptId, options),
    openPhoto: async (orgId, attemptId, photoId) => {
      try {
        return (await proctor.open(staffScope(orgId), attemptId, photoId))?.image ?? null;
      } catch (error) {
        if (error instanceof NoDataKey) return null;
        throw error;
      }
    },
  };
}

/** Which kinds of export carry what. */
const CARRIES: Readonly<Record<ExportKind, { readonly tables: boolean; readonly candidates: boolean; readonly photos: boolean; readonly papers: boolean }>> = {
  everything: { tables: true, candidates: true, photos: true, papers: true },
  code: { tables: true, candidates: true, photos: false, papers: true },
  media: { tables: false, candidates: true, photos: true, papers: false },
  data: { tables: true, candidates: false, photos: false, papers: false },
  candidate: { tables: false, candidates: true, photos: true, papers: true },
};

// --- writing one part ------------------------------------------------------------------------------------------------

/** A worker that lost its job (revoked, or taken over): it stops and deletes what it wrote, and fails nothing. */
class Abandoned extends Error {}

/** A job that cannot be made, in words for the person who asked (kept as its error). */
class ExportProblem extends Error {}

/** What deflate can make of `n` bytes at worst (stored blocks and their headers), with room to spare. */
const deflateBound = (n: number) => n + 5 * (Math.floor(n / 16_383) + 1) + 64;
/** A ZIP entry's local header and data descriptor (fflate), and its central directory record, around its name. */
const LOCAL_BYTES = 30 + 16;
const CENTRAL_BYTES = 46;
const END_BYTES = 22;
/** The manifest before its files and candidates; each candidate's line at most. */
const MANIFEST_BASE_BYTES = 8_192;
const MANIFEST_CANDIDATE_BYTES = 640;
const MANIFEST_NAME = "manifest.json";

interface ManifestFile {
  readonly path: string;
  readonly bytes: number;
  readonly sha256: string;
}

/**
 * One part's ZIP as it is written: fflate's streaming Zip, its output hashed and counted as plaintext, sealed in
 * frames and written to a temporary file (mode 600). It knows what it would weigh with one more file, closed, so a
 * part never passes its limit.
 */
class PartFile {
  readonly #zip: Zip;
  readonly #pending: Uint8Array[] = [];
  #zipError: Error | null = null;
  readonly #hash = createHash("sha256");
  #plainBytes = 0;
  #cipherBytes = 0;
  readonly #sealer: FrameSealer;
  readonly #out: WriteStream;
  readonly #entries: ManifestFile[] = [];
  #centralBytes = END_BYTES;
  #manifestBytes = MANIFEST_BASE_BYTES;
  readonly #mtime: Date;

  constructor(readonly path: string, key: Buffer, aad: string, mtime: Date) {
    this.#zip = new Zip((error, data) => {
      if (error) this.#zipError = error;
      else this.#pending.push(data);
    });
    this.#sealer = new FrameSealer(key, aad);
    this.#out = createWriteStream(path, { flags: "wx", mode: 0o600 });
    this.#out.on("error", (error) => {
      this.#outError = error;
    });
    this.#mtime = mtime;
  }

  /** The temporary file's failure (a full disk), kept to be thrown at the next write rather than lost. */
  #outError: Error | null = null;

  /** Files in it so far, the README among them. */
  get files(): number {
    return this.#entries.length;
  }

  /** What it would weigh closed with one more file (and one more candidate's line in the manifest). */
  projected(path: string, size: number, compress: boolean, manifestExtra: number): number {
    const name = Buffer.byteLength(path);
    const data = compress ? deflateBound(size) : size;
    const manifest = this.#manifestBytes + name + 100 + manifestExtra;
    const manifestEntry = LOCAL_BYTES + MANIFEST_NAME.length + deflateBound(manifest) + CENTRAL_BYTES + MANIFEST_NAME.length;
    return this.#plainBytes + LOCAL_BYTES + name + data + this.#centralBytes + CENTRAL_BYTES + name + manifestEntry;
  }

  noteCandidate(): void {
    this.#manifestBytes += MANIFEST_CANDIDATE_BYTES;
  }

  /**
   * One file in, from its pieces: each pushed in steps of at most {@link PUSH_BYTES}, written out as it goes, with
   * `between` (the worker's beat) and a turn of the event loop between steps, so a large table neither blocks the
   * server nor lets the job look gone. Returns its size.
   */
  async add(path: string, pieces: AsyncIterable<Uint8Array>, compress: boolean, between: () => Promise<void> = async () => undefined): Promise<number> {
    const file = compress ? new ZipDeflate(path, { level: 6 }) : new ZipPassThrough(path);
    file.mtime = this.#mtime;
    this.#zip.add(file);
    const hash = createHash("sha256");
    let bytes = 0;
    for await (const piece of pieces) {
      for (let at = 0; at < piece.length; at += PUSH_BYTES) {
        if (bytes > 0) {
          await nextTurn();
          await between();
        }
        const step = piece.subarray(at, Math.min(piece.length, at + PUSH_BYTES));
        file.push(step, false);
        hash.update(step);
        bytes += step.length;
        await this.#drain();
        if (this.#plainBytes > ZIP32_BYTES) throw new ExportProblem(`One file (${path}) grew past what a ZIP may hold`);
      }
    }
    file.push(new Uint8Array(0), true);
    this.#entries.push({ path, bytes, sha256: hash.digest("hex") });
    this.#centralBytes += CENTRAL_BYTES + Buffer.byteLength(path);
    this.#manifestBytes += Buffer.byteLength(path) + 100;
    await this.#drain();
    return bytes;
  }

  get entries(): readonly ManifestFile[] {
    return this.#entries;
  }

  async #drain(): Promise<void> {
    if (this.#zipError !== null) throw this.#zipError;
    while (this.#pending.length > 0) {
      const chunk = this.#pending.shift()!;
      this.#hash.update(chunk);
      this.#plainBytes += chunk.length;
      for (const frame of this.#sealer.push(chunk)) await this.#write(frame);
    }
  }

  async #write(frame: Buffer): Promise<void> {
    if (this.#outError !== null) throw this.#outError;
    this.#cipherBytes += frame.length;
    if (!this.#out.write(frame)) await once(this.#out, "drain");
  }

  /** The manifest added last, the ZIP ended, the last frame sealed and the file closed: what it weighs, and its hash. */
  async close(manifest: unknown): Promise<{ readonly plainBytes: number; readonly sha256: string; readonly cipherBytes: number }> {
    const file = new ZipDeflate(MANIFEST_NAME, { level: 6 });
    file.mtime = this.#mtime;
    this.#zip.add(file);
    file.push(Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`), true);
    this.#zip.end();
    await this.#drain();
    await this.#write(this.#sealer.end());
    this.#out.end();
    await finished(this.#out);
    return { plainBytes: this.#plainBytes, sha256: this.#hash.digest("hex"), cipherBytes: this.#cipherBytes };
  }

  /** The file closed (its opening may still be under way) and deleted. */
  async discard(): Promise<void> {
    if (!this.#out.closed) {
      const closed = once(this.#out, "close").catch(() => undefined);
      this.#out.destroy();
      await closed;
    }
    await rm(this.path, { force: true });
  }
}

/** A turn of the event loop: what else the server has to do runs before the next step. */
const nextTurn = () => new Promise<void>((resolve) => setImmediate(resolve));

/** Bytes held whole, as pieces. */
async function* whole(data: Uint8Array): AsyncGenerator<Uint8Array> {
  yield data;
}

/**
 * A file's bytes, opened once they are asked for and not before: storage may refuse a part without reading any of it, and
 * a stream opened for it then would be nobody's. It would hold the deleted file's disk space until the server restarts,
 * or, with the file deleted before it opened, end the server with an error nobody listens for.
 */
async function* fileBytes(path: string): AsyncGenerator<Uint8Array> {
  yield* createReadStream(path);
}

/** A stream that lets `beat` run between its chunks (it throws when the worker has lost its job). */
async function* beating(source: AsyncIterable<Uint8Array>, beat: () => Promise<void>): AsyncGenerator<Uint8Array> {
  for await (const chunk of source) {
    await beat();
    yield chunk;
  }
}

/** Open each item ahead of the one being used, at most `ahead` at once, in their order. */
async function* inOrder<T, R>(items: readonly T[], open: (item: T) => Promise<R>, ahead: number): AsyncGenerator<readonly [T, R]> {
  const started: (Promise<R> | undefined)[] = [];
  for (let i = 0; i < items.length; i += 1) {
    while (started.length < Math.min(items.length, i + ahead)) {
      const promise = open(items[started.length]!);
      promise.catch(() => undefined);
      started.push(promise);
    }
    const value = await started[i]!;
    started[i] = undefined;
    yield [items[i]!, value] as const;
  }
}

function readme(o: {
  readonly contest: ExportContest;
  readonly job: ExportJobRecord;
  readonly part: number;
  readonly requestedBy: string;
  readonly madeAt: number;
  readonly carries: (typeof CARRIES)[ExportKind];
}): string {
  const lines = [
    "Is ZIP ki copy aapki zimmedaari hai: Parikshaa ise mita nahi sakta. Candidate ke erasure par ise bhi mitaayein.",
    "This copy is yours to look after: Parikshaa cannot delete it. When a candidate's data is erased, delete it here too.",
    "",
    `Contest: ${o.contest.title} (${o.contest.slug})`,
    `Export: ${o.job.kind}, part ${o.part}. Each part is a ZIP of its own; together they are the whole export.`,
    `Asked for: ${istText(o.job.requestedAt)}, by ${o.requestedBy}`,
    `Made: ${istText(o.madeAt)}`,
    o.job.includeIdPhotos ? `ID card photos: included, because "${o.job.idPhotosReason ?? ""}"` : "ID card photos: not included (they are asked for apart, with a reason).",
    "",
    "What is inside",
    "- manifest.json: every file in this part with its size and SHA-256, the candidates by the names they chose, and anything that could not be included.",
  ];
  if (o.carries.tables) lines.push("- The contest's tables (CSV, times in IST), in part 1.");
  if (o.carries.candidates) {
    lines.push("- candidates/<attempt id>__<name>/: one folder per candidate, named from their attempt id and their name in plain letters.");
    if (o.carries.photos) {
      lines.push(
        "  identity/ (the selfie; id.jpg only when ID card photos were asked for), webcam/, screen/ and phone/ (photos named by when they were taken, IST), room/ (the room scan).",
      );
    }
    if (o.carries.papers) lines.push("  report.pdf, events.csv, code/<problem>/ and playback/: their report, timeline, every submission and how it was typed.");
  }
  lines.push(
    "",
    "Times in file names and tables are India Standard Time (UTC+05:30); a file name's time is written YYYYMMDD-HHMMSS.",
    "",
    "Checking it: each file's SHA-256 is in manifest.json (sha256sum on Linux, shasum -a 256 on a Mac, certutil -hashfile <file> SHA256 on Windows).",
    "This ZIP's own SHA-256 is shown beside its download in the console.",
    "",
    "Photos, screen pictures and events are what proctoring observed, not findings. A person decides; a second agrees; the learner may appeal.",
    "",
  );
  return lines.join("\r\n");
}

// --- the service -----------------------------------------------------------------------------------------------------

/** The job asked for, as the console reads it. */
export interface ExportRequest {
  readonly kind: ExportKind;
  readonly attemptId?: string | undefined;
  readonly includeIdPhotos?: boolean | undefined;
  readonly idPhotosReason?: string | undefined;
}

/** A download, ready to stream: its name, size, hash, and its bytes as they are opened. */
export interface ExportDownload {
  readonly filename: string;
  readonly bytes: number;
  readonly sha256: string;
  readonly body: AsyncIterable<Uint8Array>;
}

/** Why a download link was refused, with the status it answers. */
export interface ExportLinkRefusal {
  readonly status: 401 | 403 | 404 | 410;
  readonly error: string;
  readonly message: string;
}

export interface ContestExportsOptions {
  readonly jobs: ExportJobStore;
  readonly source: ExportSource;
  /** Lane C5a's tables and papers; null or absent: only `media` exports. */
  readonly files?: ContestExportFiles | null;
  readonly identity: IdentityStore;
  readonly audit: (orgId: OrgId, entry: AuditEntry) => Promise<void>;
  readonly keys: DataKeys;
  /** The bucket the files go to; null: no export is made (409 exports_unavailable). */
  readonly blobs: BlobStore | null;
  readonly secret: string;
  /** Where the site is: links are `<publicUrl>/api/exports/<token>`. */
  readonly publicUrl: string;
  readonly now?: () => number;
  readonly newId?: () => string;
  /** Where a part is sealed before it goes to the bucket (EXPORT_TMP_DIR; the system's temporary folder). */
  readonly tmpDir?: string;
  readonly partLimitBytes?: number;
  readonly partMaxFiles?: number;
  /** Take jobs up in the background as they are asked for and swept (the server); off: only {@link ContestExports.work} does. */
  readonly runInBackground?: boolean;
  /** How long a worker waits before asking storage for a photo again (then four times as long); tests pass 0. */
  readonly photoRetryMs?: number;
  readonly warn?: (line: string) => void;
}

/** What an error says, for the operator's log. */
const said = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** A size as a person reads it in a refusal: MB under a GB, else GB. */
const sizeWords = (bytes: number) => (bytes < 1024 ** 3 ? `${Math.round(bytes / 1024 ** 2)} MB` : `${(bytes / 1024 ** 3).toFixed(1)} GB`);

/**
 * EXPORT_PART_MB: the most a part's ZIP may weigh, in MiB (5 to 2,048; 2 GiB when unset). Lower it below the storage
 * project's upload limit when that cannot be raised (Supabase's is 50 MB unless set higher, and Free cannot): more
 * parts, each smaller. Anything else stops the server at start, saying so.
 */
export function exportPartBytesFromEnv(env: NodeJS.ProcessEnv): number | undefined {
  const raw = (env["EXPORT_PART_MB"] ?? "").trim();
  if (raw === "") return undefined;
  const mb = Number(raw);
  if (!Number.isInteger(mb) || mb < 5 || mb > 2048) throw new Error(`EXPORT_PART_MB is a whole number of MiB from 5 to 2048, not "${raw}"`);
  return mb * 1024 ** 2;
}

const objectKeyOf = (orgId: string, contestId: string, jobId: string, claim: number, part: number) =>
  `exports/${orgId}/${contestId}/${jobId}-c${claim}-part${part}.bin`;

export class ContestExports {
  readonly #jobs: ExportJobStore;
  readonly #source: ExportSource;
  readonly #files: ContestExportFiles | null;
  readonly #identity: IdentityStore;
  readonly #audit: (orgId: OrgId, entry: AuditEntry) => Promise<void>;
  readonly #keys: DataKeys;
  readonly #blobs: StreamingBlobs | null;
  readonly #links: ExportLinks;
  readonly #publicUrl: string;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #tmpDir: string;
  readonly #partLimit: number;
  readonly #partMaxFiles: number;
  readonly #background: boolean;
  readonly #photoRetryMs: number;
  readonly #warn: (line: string) => void;
  #working: Promise<number> | null = null;
  #sweeping = false;

  constructor(options: ContestExportsOptions) {
    this.#jobs = options.jobs;
    this.#source = options.source;
    this.#files = options.files ?? null;
    this.#identity = options.identity;
    this.#audit = options.audit;
    this.#keys = options.keys;
    this.#blobs = options.blobs === null ? null : streamingOf(options.blobs);
    this.#links = new ExportLinks(options.secret);
    this.#publicUrl = options.publicUrl.replace(/\/$/, "");
    this.#now = options.now ?? Date.now;
    this.#newId = options.newId ?? randomUUID;
    this.#tmpDir = options.tmpDir ?? tmpdir();
    this.#partLimit = options.partLimitBytes ?? PART_LIMIT_BYTES;
    this.#partMaxFiles = Math.min(options.partMaxFiles ?? PART_MAX_FILES, PART_MAX_FILES);
    this.#background = options.runInBackground ?? false;
    this.#photoRetryMs = Math.max(0, options.photoRetryMs ?? 500);
    this.#warn = options.warn ?? (() => undefined);
  }

  /** The kinds this server makes: `media` always (with a bucket), the rest once lane C5a's files are given. */
  kinds(): readonly ExportKind[] {
    if (this.#blobs === null) return [];
    return this.#files === null ? ["media"] : ["everything", "code", "media", "data", "candidate"];
  }

  #require(actor: Actor): OrgId {
    const refusal = refusalOf(actor, EVIDENCE);
    if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
    return actor.orgId;
  }

  async #contest(orgId: OrgId, contestId: string): Promise<ExportContest> {
    const contest = await this.#source.contest(orgId, contestId);
    if (contest === null) throw new ContestError(404, "not_found", "No such contest");
    return contest;
  }

  async #job(orgId: OrgId, contestId: string, jobId: string): Promise<ExportJobRecord> {
    const job = await this.#jobs.get(staffScope(orgId), jobId);
    if (job === null || job.contestId !== contestId) throw new ContestError(404, "not_found", "No such export");
    return job;
  }

  /** Ask for an export (§5.2 #48): queued, audited, and taken up by this server's worker when it runs in the background. */
  async request(actor: Actor, contestId: string, request: ExportRequest): Promise<ExportJobRecord> {
    const orgId = this.#require(actor);
    await this.#contest(orgId, contestId);
    if (this.#blobs === null) {
      throw new ContestError(409, "exports_unavailable", "This server keeps no files in storage, so it cannot make a background export. The downloads made at once still work.");
    }
    if (!this.kinds().includes(request.kind)) {
      throw new ContestError(409, "export_kind_unavailable", `This server makes photo exports (media) only for now: the ${request.kind} export needs the contest's tables and reports.`);
    }
    const attemptId = request.attemptId ?? null;
    if ((request.kind === "candidate") !== (attemptId !== null)) {
      throw new ContestError(400, "bad_request", request.kind === "candidate" ? "Say whose: a candidate's export names their attempt" : "Only a candidate's export names an attempt");
    }
    const includeIdPhotos = request.includeIdPhotos === true;
    const reason = request.idPhotosReason?.trim() ?? "";
    if (includeIdPhotos && reason.length < 10) {
      throw new ContestError(400, "reason_required", "ID card photos are included only with a reason of at least 10 characters");
    }
    if (includeIdPhotos && !CARRIES[request.kind].photos) {
      throw new ContestError(400, "bad_request", `A ${request.kind} export carries no photos`);
    }
    const scope = staffScope(orgId);
    if (attemptId !== null || CARRIES[request.kind].photos) {
      const candidates = await this.#source.candidates(orgId, contestId, { attemptId, includeIdPhotos });
      if (attemptId !== null && candidates.length === 0) throw new ContestError(404, "not_found", "That attempt is not one of this contest's");
      // Too large is said now, from the photos' sizes as kept, before anything is queued or written (§5.12).
      const tooLarge = CARRIES[request.kind].photos ? this.#tooLarge(candidates) : null;
      if (tooLarge !== null) throw new ContestError(409, "export_too_large", tooLarge);
    }
    if ((await this.#jobs.waiting(scope)) >= MAX_WAITING) {
      throw new ContestError(429, "exports_waiting", `${MAX_WAITING} exports are already being made in this organisation: ask again when one is ready`);
    }
    const job = await this.#jobs.queue(scope, {
      id: this.#newId(),
      contestId,
      kind: request.kind,
      attemptId,
      includeIdPhotos,
      idPhotosReason: includeIdPhotos ? reason : null,
      requestedBy: actor.id,
      at: new Date(this.#now()),
    });
    await this.#audit(orgId, {
      actorKind: actor.kind,
      actorId: actor.id,
      action: "contest.export_requested",
      target: job.id,
      detail: { contestId, jobId: job.id, kind: job.kind, attemptId, includeIdPhotos, ...(includeIdPhotos ? { idPhotosReason: reason } : {}) },
    });
    this.kick();
    return job;
  }

  /** Why an export of these candidates' photos is too large for {@link MAX_PARTS} parts, or null when it is not. */
  #tooLarge(candidates: readonly ExportCandidateRow[]): string | null {
    const parts = estimateParts(candidates, this.#partLimit, this.#partMaxFiles);
    if (parts <= MAX_PARTS) return null;
    const photoBytes = candidates.reduce((sum, c) => sum + c.photoBytes, 0);
    return Number.isFinite(parts)
      ? `This export would take more than ${MAX_PARTS} parts of ${sizeWords(this.#partLimit)} (about ${sizeWords(photoBytes)} of photos): ask for one candidate's ZIP at a time instead`
      : `A photo of this contest is larger than a part of ${sizeWords(this.#partLimit)} may be`;
  }

  /** A contest's exports (§5.2 #49); a look at them also takes up any job left waiting. */
  async list(actor: Actor, contestId: string): Promise<readonly ExportJobRecord[]> {
    const orgId = this.#require(actor);
    await this.#contest(orgId, contestId);
    const jobs = await this.#jobs.list(staffScope(orgId), contestId);
    if (jobs.some((job) => job.state === "queued" || job.state === "running")) this.kick();
    return jobs;
  }

  /** One export or part (§5.2 #50). */
  async get(actor: Actor, contestId: string, jobId: string): Promise<ExportJobRecord> {
    return this.#job(this.#require(actor), contestId, jobId);
  }

  /** A link of fifteen minutes to a ready export, for this person (§5.2 #51): 409 before it is ready, 410 once it is gone. */
  async link(actor: Actor, contestId: string, jobId: string): Promise<{ readonly url: string; readonly expiresAt: string }> {
    const orgId = this.#require(actor);
    const job = await this.#job(orgId, contestId, jobId);
    const now = this.#now();
    if (job.state === "queued" || job.state === "running") throw new ContestError(409, "export_not_ready", "This export is still being made");
    if (job.state !== "ready" || job.expiresAt === null || Date.parse(job.expiresAt) <= now) throw new ContestError(410, "export_gone", "This export has expired or was deleted");
    if (job.downloads >= job.maxDownloads) throw new ContestError(410, "downloads_spent", `This export has been downloaded ${job.maxDownloads} times, all it may be`);
    // A part is the export's only while its first part is ready: deleted or erased with it.
    if (job.part > 1 && (await this.#jobs.get(staffScope(orgId), exportIdOf(job.id)))?.state !== "ready") {
      throw new ContestError(410, "export_gone", "This export has expired or was deleted");
    }
    const expiresAt = now + EXPORT_LINK_MS;
    const token = this.#links.issue({ jobId: job.id, userId: actor.id, expiresAt });
    await this.#audit(orgId, {
      actorKind: actor.kind,
      actorId: actor.id,
      action: "contest.export_link",
      target: job.id,
      detail: { contestId, jobId: job.id, kind: job.kind, part: job.part, expiresAt: new Date(expiresAt).toISOString() },
    });
    return { url: `${this.#publicUrl}/api/exports/${token}`, expiresAt: new Date(expiresAt).toISOString() };
  }

  /** What a link says, signature and time checked, nothing read: for the route's limits (a guess, or a real link). */
  checkLink(token: string): ExportLinkClaims | "invalid" | "expired" {
    return this.#links.verify(token, this.#now());
  }

  /**
   * A download by its link (§5.2 #52). The link's person is read again: still there and not paused, still with
   * `contest:export_evidence`, a second factor and a checked address; the export still ready and unexpired; one of its
   * downloads is taken. Then the file streams, opened as it goes. Audited.
   */
  async download(token: string): Promise<ExportDownload | ExportLinkRefusal> {
    const now = this.#now();
    const claims = this.#links.verify(token, now);
    if (claims === "invalid") return { status: 401, error: "invalid_link", message: "This download link is not valid" };
    if (claims === "expired") return { status: 401, error: "link_expired", message: "This download link has expired: make a new one in the console" };
    const person = await this.#person(claims.userId);
    if ("error" in person) return { status: 403, error: person.error, message: person.message };
    const orgId = person.orgId;
    const scope = staffScope(orgId);
    const job = await this.#jobs.get(scope, claims.jobId);
    if (job === null) return { status: 404, error: "not_found", message: "No such export" };
    const taken = await this.#jobs.takeDownload(scope, job.id, new Date(now));
    if (taken === null) {
      // A part goes with its export's first part: gone when that is (deleted, erased or expired).
      const first = job.part > 1 ? await this.#jobs.get(scope, exportIdOf(job.id)) : job;
      const spent = job.state === "ready" && job.expiresAt !== null && Date.parse(job.expiresAt) > now && first?.state === "ready";
      return spent
        ? { status: 410, error: "downloads_spent", message: `This export has been downloaded ${job.maxDownloads} times, all it may be` }
        : { status: 410, error: "export_gone", message: "This export has expired or was deleted" };
    }
    const contest = await this.#source.contest(orgId, taken.contestId);
    const stream = this.#blobs === null || taken.objectKey === null ? null : await this.#blobs.getStream(taken.objectKey);
    if (stream === null || taken.wrappedKey === null || taken.sha256 === null || taken.bytes === null) {
      this.#warn(`Export ${taken.id} of ${orgId} is ready but its file is missing`);
      return { status: 410, error: "export_gone", message: "This export's file is gone" };
    }
    const key = this.#keys.unwrap(orgId, exportKeyName(taken.id), taken.wrappedKey);
    await this.#audit(orgId, {
      actorKind: "user",
      actorId: claims.userId,
      action: "contest.export_downloaded",
      target: taken.id,
      detail: { contestId: taken.contestId, jobId: taken.id, kind: taken.kind, part: taken.part, downloads: taken.downloads, bytes: taken.bytes },
    });
    const slug = contest?.slug ?? "contest";
    return {
      filename: `contest-${slug}-${taken.kind}-part${taken.part}.zip`,
      bytes: taken.bytes,
      sha256: taken.sha256,
      body: openFrames(stream, key, exportAad(orgId, taken.id)),
    };
  }

  /**
   * A link's person as they are now: their organisation, or why they may not download (gone, paused, no longer
   * contest:export_evidence, no second factor, address not checked).
   */
  async #person(userId: string): Promise<{ readonly orgId: OrgId } | Refusal> {
    const gone: Refusal = { error: "forbidden", message: "This account can no longer download exports" };
    const email = await this.#identity.emailState(userId);
    if (email === null || email.disabled) return gone;
    const orgId = email.orgId;
    const [user, totp, organisation] = await Promise.all([this.#identity.findUser(orgId, userId), this.#identity.totpState(userId), this.#identity.getOrganisation(orgId)]);
    if (user === null || user.disabled || organisation === null || organisation.suspended !== null) return gone;
    const twoStep = totp.secret !== null;
    const actor: Actor = {
      kind: "user",
      id: user.id,
      orgId,
      role: user.role,
      name: user.name,
      email: user.email,
      ...(email.verified ? {} : { emailUnverified: true }),
      ...(twoStep ? { totpEnabled: true, twoStep: true } : {}),
    };
    return refusalOf(actor, EVIDENCE) ?? { orgId };
  }

  /** Delete an export with all its parts (§5.2 #53): revoked, its files deleted, its links dead. Audited. */
  async remove(actor: Actor, contestId: string, jobId: string): Promise<void> {
    const orgId = this.#require(actor);
    const job = await this.#job(orgId, contestId, jobId);
    const revoked = await this.#jobs.revokeExport(staffScope(orgId), job.id, new Date(this.#now()));
    await this.#deleteObjects(orgId, revoked);
    const exportId = exportIdOf(job.id);
    await this.#audit(orgId, {
      actorKind: actor.kind,
      actorId: actor.id,
      action: "contest.export_revoked",
      target: exportId,
      detail: { contestId, jobId: exportId, kind: job.kind, parts: revoked.length },
    });
  }

  /**
   * Every export of a contest revoked and its files deleted: an attempt of it was erased, and they held its data
   * (§7.5; for lane C1c's erasure and the contest sweep). Returns how many were revoked.
   */
  async revokeForContest(orgId: OrgId, contestId: string, why: string): Promise<number> {
    const revoked = await this.#jobs.revokeForContest(staffScope(orgId), contestId, new Date(this.#now()));
    await this.#deleteObjects(orgId, revoked);
    if (revoked.length > 0) {
      await this.#audit(orgId, { actorKind: "system", actorId: null, action: "contest.export_revoked", target: contestId, detail: { contestId, jobs: revoked.length, why } });
    }
    return revoked.length;
  }

  /**
   * The sweep (every few minutes, {@link sweepEvery}): exports past their seven days expired and their files deleted,
   * any part left ready behind a revoked first part revoked, in every organisation; then the queue taken up, so a job
   * left queued or stalled by a restart goes on. Returns how many it ended.
   */
  async sweep(): Promise<number> {
    let expired = 0;
    const now = new Date(this.#now());
    for (const orgId of await this.#identity.organisationIds()) {
      const gone = await this.#jobs.expire(staffScope(orgId), now);
      await this.#deleteObjects(orgId, gone);
      expired += gone.length;
    }
    this.kick();
    return expired;
  }

  /**
   * The sweep on a timer, in a server that makes exports (contest-wiring.ts): the first a minute after it starts, then
   * every `everyMs`, one at a time; its timers keep no process alive. Returns what stops it.
   */
  sweepEvery(everyMs = EXPORT_SWEEP_MS, firstAfterMs = 60_000): () => void {
    let busy = false;
    const run = () => {
      if (busy) return;
      busy = true;
      this.sweep()
        .catch((error: unknown) => this.#warn(`The export sweep failed: ${said(error)}`))
        .finally(() => {
          busy = false;
        });
    };
    const first = setTimeout(run, firstAfterMs);
    const every = setInterval(run, everyMs);
    first.unref();
    every.unref();
    this.#sweeping = true;
    return () => {
      clearTimeout(first);
      clearInterval(every);
      this.#sweeping = false;
    };
  }

  /** Whether {@link sweepEvery} runs. */
  get sweeping(): boolean {
    return this.#sweeping;
  }

  /**
   * Revoked or expired exports' files deleted now, and taken off media_trash; what storage would not delete stays
   * there, for the retention sweep (their keys are gone already: the files can no longer be opened).
   */
  async #deleteObjects(orgId: OrgId, jobs: readonly ExportJobRecord[]): Promise<void> {
    const keys = jobs.flatMap((job) => (job.objectKey === null ? [] : [job.objectKey]));
    if (keys.length === 0 || this.#blobs === null) return;
    try {
      await this.#blobs.remove(keys);
    } catch (error) {
      this.#warn(`Could not delete ${keys.length} export files now; the retention sweep deletes them: ${said(error)}`);
      return;
    }
    await this.#jobs.untrash(staffScope(orgId), keys).catch((error: unknown) => this.#warn(`Export files deleted, but not taken off the trash: ${said(error)}`));
  }

  /** What a worker wrote and could not delete itself: deleted now if storage will, else queued for the retention sweep. */
  async #discardObjects(orgId: OrgId, keys: readonly string[]): Promise<void> {
    if (keys.length === 0 || this.#blobs === null) return;
    try {
      await this.#blobs.remove(keys);
    } catch {
      await this.#jobs.trash(staffScope(orgId), keys).catch((error: unknown) => this.#warn(`${keys.length} export files of a stopped job are left in storage: ${said(error)}`));
    }
  }

  /**
   * A photo's image, asked for again (after {@link photoRetryMs}, then four times that) when storage fails; null when
   * it is gone (erased), "unreadable" when storage would not give it.
   */
  async #photo(orgId: OrgId, attemptId: string, photoId: string): Promise<Uint8Array | null | "unreadable"> {
    for (let tryNo = 1; ; tryNo += 1) {
      try {
        return await this.#source.openPhoto(orgId, attemptId, photoId);
      } catch (error) {
        if (tryNo >= PHOTO_TRIES) {
          this.#warn(`Photo ${photoId} of ${orgId} could not be read for an export: ${said(error)}`);
          return "unreadable";
        }
        await new Promise((resolve) => setTimeout(resolve, this.#photoRetryMs * 4 ** (tryNo - 1)));
      }
    }
  }

  /** Take the queue up in the background, once at a time in this process; nothing when the server does not run jobs. */
  kick(): void {
    if (!this.#background || this.#blobs === null || this.#working !== null) return;
    this.#working = this.work()
      .catch((error: unknown) => {
        this.#warn(`The export worker stopped: ${error instanceof Error ? error.message : String(error)}`);
        return 0;
      })
      .finally(() => {
        this.#working = null;
      });
  }

  /** Make every job waiting, one at a time, until none is left; how many were taken. */
  async work(): Promise<number> {
    if (this.#blobs === null) return 0;
    let taken = 0;
    for (;;) {
      const claim = await this.#jobs.next(new Date(this.#now()), STALE_MS);
      if (claim === null) return taken;
      taken += 1;
      await this.#make(claim);
    }
  }

  /** Make one job under its claim: write its parts, put them in the bucket, and mark it ready, or failed. */
  async #make(claim: ExportClaim): Promise<void> {
    const blobs = this.#blobs!;
    const scope = staffScope(claim.orgId);
    const job = await this.#jobs.get(scope, claim.id);
    if (job === null || job.state !== "running" || job.claim !== claim.claim) return;
    const written: string[] = [];
    let part: PartFile | null = null;
    // The claim kept alive on a timer while the worker is busy (a large table read, a report made), and lost when the
    // job is revoked or taken over: the next beat then stops the work.
    let lost = false;
    let progress = 0;
    let pulsing: Promise<void> | null = null;
    const pulse = () => {
      if (pulsing !== null) return;
      pulsing = this.#jobs
        .heartbeat(scope, claim, progress, new Date(this.#now()))
        .then((ours) => {
          if (!ours) lost = true;
        })
        .catch(() => undefined)
        .finally(() => {
          pulsing = null;
        });
    };
    const ticker = setInterval(pulse, HEARTBEAT_MS);
    ticker.unref();
    try {
      // What the workers before this one may have left, gone quiet mid-way: their claims' files.
      if (claim.claim > 1) {
        const old: string[] = [];
        for (let c = 1; c < claim.claim; c += 1) for (let p = 1; p <= MAX_PARTS; p += 1) old.push(objectKeyOf(claim.orgId, job.contestId, job.id, c, p));
        await this.#discardObjects(claim.orgId, old);
      }
      // Taken again and again, never finished: its worker's process stopped each time (out of memory, a deploy). It
      // fails, rather than being taken up every two minutes for ever.
      if (claim.claim > MAX_CLAIMS) {
        throw new ExportProblem(`This export stopped ${MAX_CLAIMS} times while it was being made: ask for a smaller one (one candidate's), or ask again later`);
      }
      const contest = await this.#source.contest(claim.orgId, job.contestId);
      if (contest === null) throw new ExportProblem("The contest is gone");
      const carries = CARRIES[job.kind];
      if ((carries.tables || carries.papers) && this.#files === null) {
        throw new ExportProblem(`This server makes photo exports (media) only for now: the ${job.kind} export needs the contest's tables and reports`);
      }
      const madeAt = this.#now();
      const requester = await this.#identity.findUser(claim.orgId, job.requestedBy).catch(() => null);
      const requestedBy = requester === null ? job.requestedBy : `${requester.name} (${job.requestedBy})`;
      const candidates = carries.candidates
        ? await this.#source.candidates(claim.orgId, job.contestId, { attemptId: job.attemptId, includeIdPhotos: job.includeIdPhotos })
        : [];
      if (job.kind === "candidate" && candidates.length === 0) throw new ExportProblem("That attempt is not one of this contest's");
      // Photos added since it was asked for may make it too large: said before anything is written.
      const tooLarge = carries.photos ? this.#tooLarge(candidates) : null;
      if (tooLarge !== null) throw new ExportProblem(tooLarge);
      const files = this.#files === null ? null : await jobFiles(this.#files, claim.orgId, job.contestId, job.kind, job.includeIdPhotos);

      const results: ExportPartResult[] = [];
      const names = new Set<string>();
      let partNo = 0;
      let current: { rowId: string; wrapped: string; candidates: { folder: string; attemptId: string; displayName: string }[]; skipped: { path: string; reason: string }[] } | null = null;
      let lastBeat = this.#now();
      let unreadable = 0;
      let unreadableInARow = 0;

      const beat = async () => {
        if (lost) throw new Abandoned();
        const now = this.#now();
        if (now - lastBeat < HEARTBEAT_MS) return;
        lastBeat = now;
        if (!(await this.#jobs.heartbeat(scope, claim, progress, new Date(now)))) throw new Abandoned();
      };

      const open = async () => {
        partNo += 1;
        if (partNo > MAX_PARTS) throw new ExportProblem(`This export would take more than ${MAX_PARTS} parts: ask for one candidate's at a time`);
        const rowId = partJobId(job.id, partNo);
        const wrapped = this.#keys.newWrapped(claim.orgId, exportKeyName(rowId));
        const key = this.#keys.unwrap(claim.orgId, exportKeyName(rowId), wrapped);
        await mkdir(this.#tmpDir, { recursive: true });
        part = new PartFile(join(this.#tmpDir, `parikshaa-export-${randomUUID()}.sealed`), key, exportAad(claim.orgId, rowId), new Date(madeAt));
        current = { rowId, wrapped, candidates: [], skipped: [] };
        await part.add("README.txt", whole(Buffer.from(readme({ contest, job, part: partNo, requestedBy, madeAt, carries }))), true);
      };

      const close = async () => {
        const file = part!;
        const now = current!;
        const sums = await file.close({
          format: "parikshaa-contest-export/1",
          contest: { id: contest.id, slug: contest.slug, title: contest.title },
          export: {
            id: now.rowId,
            of: job.id,
            kind: job.kind,
            part: partNo,
            requestedBy,
            requestedAt: job.requestedAt,
            madeAt: new Date(madeAt).toISOString(),
            includeIdPhotos: job.includeIdPhotos,
            idPhotosReason: job.idPhotosReason,
            times: "File names use India Standard Time (UTC+05:30); times here are UTC (ISO 8601).",
          },
          candidates: now.candidates,
          files: file.entries,
          skipped: now.skipped,
        });
        const objectKey = objectKeyOf(claim.orgId, job.contestId, job.id, claim.claim, partNo);
        written.push(objectKey);
        // A part of 2 GiB takes minutes to send: the worker beats as it goes, so it is not taken for gone meanwhile.
        await blobs.putStream(objectKey, beating(fileBytes(file.path), beat), sums.cipherBytes);
        await rm(file.path, { force: true });
        part = null;
        results.push({ part: partNo, objectKey, bytes: sums.plainBytes, sha256: sums.sha256, wrappedKey: now.wrapped });
      };

      /**
       * One file in, of `size` (exact for bytes held, a guess for a stream): a new part first when this one would pass
       * its limit or its count.
       */
      const put = async (rawPath: string, size: number, pieces: AsyncIterable<Uint8Array>, compress: boolean, candidate: (ExportCandidateRow & { folder: string }) | null) => {
        const path = uniqueName(names, safeExportPath(rawPath));
        if (part === null) await open();
        const isNew = (c: { folder: string }) => !current!.candidates.some((seen) => seen.folder === c.folder);
        let extra = candidate !== null && isNew(candidate) ? MANIFEST_CANDIDATE_BYTES : 0;
        if (part!.files > 1 && (part!.projected(path, size, compress, extra) > this.#partLimit || part!.files + 1 >= this.#partMaxFiles)) {
          await close();
          await open();
          extra = candidate === null ? 0 : MANIFEST_CANDIDATE_BYTES;
        }
        if (part!.projected(path, size, compress, extra) > this.#partLimit) {
          throw new ExportProblem(`One file (${path}) is larger than a part may be`);
        }
        if (candidate !== null && isNew(candidate)) {
          current!.candidates.push({ folder: candidate.folder, attemptId: candidate.attemptId, displayName: candidate.displayName });
          part!.noteCandidate();
        }
        await part!.add(path, pieces, compress, beat);
        await beat();
      };

      /** One of lane C5a's files in: streamed when it can be, else read whole; skipped when it is gone. */
      const putFile = async (path: string, file: ExportFile, candidate: (ExportCandidateRow & { folder: string }) | null) => {
        if (file.stream !== undefined) {
          const pieces = await file.stream();
          if (pieces === null) skip(path, "gone while the export was made");
          else await put(path, file.size, pieces, file.compress, candidate);
          return;
        }
        const data = await file.read();
        if (data === null) skip(path, "gone while the export was made");
        else await put(path, data.length, whole(data), file.compress, candidate);
      };

      const skip = (path: string, reason: string) => {
        if (part === null) return;
        current!.skipped.push({ path, reason });
      };

      await open();
      if (carries.tables) {
        for (const file of await files!.tables()) await putFile(file.path, file, null);
      }
      const total = candidates.length + 1;
      for (const [index, row] of candidates.entries()) {
        const candidate = { ...row, folder: candidateFolder(row.attemptId, row.displayName) };
        // A candidate's folder stays in one part when it fits in one: a new part first if it would not fit here.
        if (carries.photos && part!.files > 1) {
          const room = this.#partLimit - part!.projected("", 0, false, MANIFEST_CANDIDATE_BYTES);
          if (row.photoBytes > room && row.photoBytes < this.#partLimit * 0.9) {
            await close();
            await open();
          }
        }
        if (carries.photos) {
          const photos = (await this.#source.photos(claim.orgId, row.attemptId, { includeIdPhotos: job.includeIdPhotos })).filter(
            (photo) => job.includeIdPhotos || photo.kind !== "id",
          );
          const counts = new Map<string, number>();
          for await (const [photo, image] of inOrder(photos, (p) => this.#photo(claim.orgId, row.attemptId, p.id), PREFETCH)) {
            const nth = (counts.get(photo.kind) ?? 0) + 1;
            counts.set(photo.kind, nth);
            const path = `${candidate.folder}/${photoPath(photo.kind, photo.takenAt, nth)}`;
            if (image === "unreadable") {
              // One photo storage would not give, after its tries, is listed and the rest go on; many in a row is
              // storage being down, and the job stops rather than making a ZIP of gaps.
              skip(path, "could not be read from storage");
              unreadable += 1;
              unreadableInARow += 1;
              if (unreadableInARow >= MAX_UNREADABLE_IN_A_ROW) {
                throw new ExportProblem(`Storage did not give ${MAX_UNREADABLE_IN_A_ROW} photos in a row: ask for the export again later`);
              }
              continue;
            }
            unreadableInARow = 0;
            if (image === null) skip(path, "erased or missing");
            else await put(path, image.length, whole(image), false, candidate);
          }
        }
        if (carries.papers) {
          for (const file of await files!.candidate(row.attemptId)) await putFile(`${candidate.folder}/${file.path}`, file, candidate);
        }
        progress = Math.floor((99 * (index + 2)) / total);
        await beat();
      }
      await close();
      if (unreadable > 0) this.#warn(`Export ${claim.id} of ${claim.orgId} was made without ${unreadable} photos storage would not give (listed in its manifest)`);

      const [first, ...more] = results;
      const done = await this.#jobs.finish(
        scope,
        claim,
        { objectKey: first!.objectKey, bytes: first!.bytes, sha256: first!.sha256, wrappedKey: first!.wrappedKey, parts: results.length, expiresAt: new Date(this.#now() + EXPORT_KEEP_MS), more },
        new Date(this.#now()),
      );
      if (!done) await this.#discardObjects(claim.orgId, written);
    } catch (error) {
      const open = part as PartFile | null;
      if (open !== null) await open.discard().catch(() => undefined);
      await this.#discardObjects(claim.orgId, written);
      if (error instanceof Abandoned) return;
      const message =
        error instanceof ExportProblem || error instanceof UnsafeExportPath
          ? error.message
          : error instanceof StorageTooLarge
            ? `Storage refused a part of ${sizeWords(error.bytes)} as larger than its upload limit. The site's operator raises that limit (Supabase: Storage settings) or sets EXPORT_PART_MB below it; then ask again.`
            : "The export could not be made; ask for it again";
      if (!(error instanceof ExportProblem)) this.#warn(`Export ${claim.id} of ${claim.orgId} failed: ${said(error)}`);
      await this.#jobs.fail(scope, claim, message, new Date(this.#now())).catch(() => undefined);
    } finally {
      clearInterval(ticker);
    }
  }
}
