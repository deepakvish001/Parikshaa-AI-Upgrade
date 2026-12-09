import { createHash } from "node:crypto";
import { Readable } from "node:stream";
import { strToU8, Zip, ZipDeflate, ZipPassThrough } from "fflate";
import { istFileTime } from "./contest-csv.js";

/**
 * A contest's ZIP as it is laid out (docs/learn/CONTEST.md §5.12; lane C5a, used by C5b's export job too): where each
 * file goes, the README and manifest every archive starts with, and the archive streamed as it is made.
 *
 * Every path is made only of the attempt's id, a problem's letter, a count, an IST time and a slug of the display
 * name in `[a-z0-9-]`: a name a learner chose ("../../x", "CON", right-to-left marks) never becomes a path, so an
 * archive cannot write outside its folder, or a file Windows cannot open, when it is unpacked. The names as written
 * are in the manifest, as text.
 */

/** Names Windows keeps for devices: a file named so cannot be opened there. */
const RESERVED = /^(con|prn|aux|nul|com[0-9]|lpt[0-9]|conin\$|conout\$)$/i;

/**
 * A slug of a display name for a folder: letters with their accents taken off, lower case, digits, and single dashes
 * between them; at most `max` characters; `fallback` when nothing is left (a name in another script, or only marks).
 */
export function safeSlug(text: string, max = 30, fallback = "candidate"): string {
  const slug = text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, max)
    .replace(/-+$/, "");
  if (slug === "") return fallback;
  return RESERVED.test(slug) ? `${slug}-x` : slug;
}

/** An id as a path segment: letters, digits, `_` and `-` only, at most 64; never empty, `.` or `..`, or a device name. */
export function safeId(id: string): string {
  const cleaned = id.replace(/[^A-Za-z0-9_-]/g, "-").slice(0, 64);
  if (cleaned === "" || /^-+$/.test(cleaned)) return "x";
  return RESERVED.test(cleaned) ? `${cleaned}-x` : cleaned;
}

/** A candidate's folder: `candidates/<attemptId>__<name-slug>`. */
export const candidateDir = (attemptId: string, displayName: string): string => `candidates/${safeId(attemptId)}__${safeSlug(displayName)}`;

/** A file name's extension for a program in `language`. */
export function codeExtension(language: string): string {
  const known: Readonly<Record<string, string>> = {
    cpp: "cpp",
    "c++": "cpp",
    c: "c",
    java: "java",
    python: "py",
    python3: "py",
    javascript: "js",
    js: "js",
    sql: "sql",
    go: "go",
    rust: "rs",
    kotlin: "kt",
  };
  return known[language.toLowerCase()] ?? "txt";
}

const letterOf = (letter: string): string => (/^[A-Z]$/.test(letter) ? letter : "X");
const wordOf = (word: string): string =>
  word
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "-")
    .slice(0, 20) || "x";

/** A submission's code in its candidate's folder: `code/<letter>/<n>-<verdict>-<IST>.<ext>`, n its place among theirs on that letter. */
export const codeFile = (letter: string, n: number, verdict: string, at: string, language: string): string =>
  `code/${letterOf(letter)}/${Math.max(1, Math.floor(n))}-${wordOf(verdict)}-${istFileTime(at)}.${codeExtension(language)}`;

/** The same under the folder: `<dir>/code/…`. */
export const codePath = (dir: string, letter: string, n: number, verdict: string, at: string, language: string): string =>
  `${dir}/${codeFile(letter, n, verdict, at, language)}`;

/** How a problem's code was typed, as the editor's changes, in its candidate's folder: `playback/<letter>.json`. */
export const playbackFile = (letter: string): string => `playback/${letterOf(letter)}.json`;

export const playbackPath = (dir: string, letter: string): string => `${dir}/${playbackFile(letter)}`;

/** Where a photo goes: identity photos by name, webcam/screen/phone by IST time, the room scan by number. */
export function mediaPath(dir: string, kind: string, takenAt: string, n: number): string {
  switch (kind) {
    case "selfie":
      return `${dir}/identity/selfie.jpg`;
    case "id":
      return `${dir}/identity/id.jpg`;
    case "room":
      return `${dir}/room/${Math.max(1, Math.floor(n))}.jpg`;
    case "snapshot":
      return `${dir}/webcam/${istFileTime(takenAt)}.jpg`;
    case "screen":
    case "phone":
      return `${dir}/${kind}/${istFileTime(takenAt)}.jpg`;
    default:
      return `${dir}/other/${wordOf(kind)}-${istFileTime(takenAt)}.jpg`;
  }
}

/**
 * Paths given out once each: a second file at a path already taken (two photos in one second) gets `-2`, `-3`… before
 * its extension.
 */
export class UniquePaths {
  readonly #taken = new Set<string>();

  take(path: string): string {
    if (!this.#taken.has(path)) {
      this.#taken.add(path);
      return path;
    }
    const dot = path.lastIndexOf(".");
    const slash = path.lastIndexOf("/");
    const [stem, ext] = dot > slash ? [path.slice(0, dot), path.slice(dot)] : [path, ""];
    for (let i = 2; ; i++) {
      const next = `${stem}-${i}${ext}`;
      if (!this.#taken.has(next)) {
        this.#taken.add(next);
        return next;
      }
    }
  }
}

// --- the archive ---------------------------------------------------------------------------------------------------------------

/** One file of an archive. `compress`: deflate it (text); a JPEG is stored as it is. */
export interface ZipEntry {
  readonly path: string;
  readonly data: Uint8Array;
  readonly compress: boolean;
}

export const textEntry = (path: string, text: string): ZipEntry => ({ path, data: strToU8(text), compress: true });

/** The kinds of archive (contest_export_jobs.kind, 0095): code and data are made at once; the rest are C5b's job. */
export type ArchiveKind = "everything" | "code" | "media" | "data" | "candidate";

export interface ArchiveFacts {
  readonly kind: ArchiveKind;
  readonly contest: { readonly id: string; readonly slug: string; readonly title: string };
  /** The contest in a line: when (IST), scoring, rated (contest-csv.ts contestLine). */
  readonly contestLine: string;
  readonly madeAt: string;
  readonly madeBy: { readonly id: string; readonly name: string };
  /** The export job's id and part, for C5b; null for one streamed at once. */
  readonly job: { readonly id: string; readonly part: number; readonly parts: number } | null;
  /** How many of what: candidates, submissions, photos… */
  readonly counts: Readonly<Record<string, number>>;
  /** Display names as written, by the folder they were slugged into (the manifest keeps them as text). */
  readonly names: Readonly<Record<string, string>>;
  /** What could not be put in, and why (a program not in the record, a photo whose key was erased). */
  readonly missing: readonly string[];
}

/** The archive's file name: `contest-<slug>-<kind>[-partN].zip`. */
export const archiveName = (slug: string, kind: ArchiveKind, part: number | null = null): string =>
  `contest-${safeSlug(slug, 80, "contest")}-${kind}${part === null ? "" : `-part${part}`}.zip`;

/** What the archive is, for whoever opens it. Its first line says whose the copy is. */
export function readme(facts: ArchiveFacts): string {
  const what: Readonly<Record<ArchiveKind, string>> = {
    everything: "Everything: the records as CSV, and for each candidate their report, photos, code and playback.",
    code: "Code: every submission's program by candidate and problem, how each was typed (playback), and the records as CSV.",
    media: "Photos: webcam, screen, phone and room photos by candidate, with their times.",
    data: "Records: every table as CSV, the addresses and browsers among them.",
    candidate: "One candidate: their report, photos, code, playback and events.",
  };
  return [
    "This copy is yours to keep safe: Parikshaa cannot erase it. When a candidate's data is erased, erase it from this copy too.",
    "",
    `Contest: ${facts.contestLine}`,
    `What: ${what[facts.kind]}`,
    `Made: ${facts.madeAt} (UTC) by ${facts.madeBy.name}${facts.job === null ? "" : `, export ${facts.job.id}, part ${facts.job.part} of ${facts.job.parts}`}`,
    "",
    "Times in the CSV files and in file names are India Standard Time (IST). Each candidate's folder is",
    "candidates/<attempt id>__<name>, the name reduced to a-z, 0-9 and dashes; manifest.json has the names as written.",
    "",
    "manifest.json lists every other file with its size and SHA-256: a file whose SHA-256 differs is not the one exported.",
    "What the proctoring recorded are observations for a person to weigh; a case is decided by people, never by a rule.",
    ...(facts.missing.length === 0 ? [] : ["", `Not in this archive (${facts.missing.length}):`, ...facts.missing.map((m) => `- ${m}`)]),
    "",
  ].join("\r\n");
}

const sha256 = (data: Uint8Array): string => createHash("sha256").update(data).digest("hex");

/** The manifest: the archive's facts, and every file (but the README and itself) with its size and SHA-256. */
export function manifest(facts: ArchiveFacts, entries: readonly ZipEntry[]): string {
  return `${JSON.stringify(
    {
      kind: facts.kind,
      contest: facts.contest,
      madeAt: facts.madeAt,
      madeBy: facts.madeBy,
      job: facts.job,
      counts: facts.counts,
      names: facts.names,
      missing: facts.missing,
      files: entries.map((e) => ({ path: e.path, bytes: e.data.length, sha256: sha256(e.data) })),
    },
    null,
    2,
  )}\n`;
}

/** The archive's files in order: README.txt, manifest.json, then the rest as given. */
export function withReadme(facts: ArchiveFacts, entries: readonly ZipEntry[]): readonly ZipEntry[] {
  return [textEntry("README.txt", readme(facts)), textEntry("manifest.json", manifest(facts, entries)), ...entries];
}

/** The bytes of all the files, before compression: what the cap on a streamed archive counts. */
export const archiveBytes = (entries: readonly ZipEntry[]): number => entries.reduce((sum, e) => sum + e.data.length, 0);

/** How much of a file is pushed through the compressor before the stream lets others run. */
const CHUNK = 256 * 1024;

/**
 * The archive's bytes, as they are made: each file deflated (or stored) a piece at a time, the stream pausing between
 * pieces so a large archive neither holds the event loop nor builds up in memory faster than it is sent.
 */
export async function* zipChunks(entries: readonly ZipEntry[], modified: Date = new Date()): AsyncGenerator<Uint8Array> {
  const ready: Uint8Array[] = [];
  let failure: Error | null = null;
  const zip = new Zip((error, chunk) => {
    if (error !== null) failure = error;
    else ready.push(chunk);
  });
  const drain = function* () {
    if (failure !== null) throw failure;
    while (ready.length > 0) yield ready.shift()!;
  };
  for (const entry of entries) {
    const file = entry.compress ? new ZipDeflate(entry.path, { level: 6 }) : new ZipPassThrough(entry.path);
    file.mtime = modified;
    zip.add(file);
    if (entry.data.length === 0) file.push(new Uint8Array(0), true);
    for (let at = 0; at < entry.data.length; at += CHUNK) {
      file.push(entry.data.subarray(at, at + CHUNK), at + CHUNK >= entry.data.length);
      yield* drain();
      await new Promise<void>((resolve) => setImmediate(resolve));
    }
    yield* drain();
  }
  zip.end();
  yield* drain();
}

/** The archive as a stream for a reply. */
export const zipStream = (entries: readonly ZipEntry[], modified?: Date): Readable => Readable.from(zipChunks(entries, modified), { objectMode: false });
