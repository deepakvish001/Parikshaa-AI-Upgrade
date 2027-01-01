import { createHash } from "node:crypto";
import type { Readable } from "node:stream";
import type { AttemptId, LedgerEntry, OrgId, TimelineOp } from "@parikshaa/core";
import {
  ERASED,
  NoDataKey,
  staffScope,
  type Announcement,
  type AuditRecord,
  type ClarificationRecord,
  type ContestProblemRecord,
  type ContestRecord,
  type ContestSubmissionRecord,
  type PairRecord,
  type PauseRecord,
  type ProctorEventRecord,
  type StaffRegistrationRecord,
  type WarningRecord,
} from "@parikshaa/store";
import type { ContestBase } from "./contest-wiring.js";
import { ContestError } from "./contest-errors.js";
import {
  announcementsTable,
  auditTable,
  boardTable,
  clarificationsTable,
  concernsContest,
  breathe,
  contestLine,
  csv,
  csvText,
  devicesTable,
  eventsTable,
  eventsTableInPieces,
  integrityTable,
  Names,
  pausesTable,
  problemsTable,
  registrationsTable,
  similarityTable,
  submissionsTable,
  warningsTable,
  type AttemptDevices,
  type AuditAbout,
  type CaseWithAppeal,
  type ExportBoard,
  type ExportEvent,
  type ExportOrigin,
  type StaffName,
  type Table,
} from "./contest-csv.js";
import { drawContestReport, gatherReport } from "./contest-report.js";
import {
  archiveBytes,
  archiveName,
  candidateDir,
  codeFile,
  playbackFile,
  safeSlug,
  textEntry,
  UniquePaths,
  withReadme,
  zipStream,
  type ArchiveFacts,
  type ZipEntry,
} from "./contest-zip.js";
import { refusalOf, type Actor, type Permission } from "./staff-auth.js";
import { xlsx } from "./xlsx.js";

/**
 * A proctored contest's downloads made at once (docs/learn/CONTEST.md §5.2 #40-#47, #88, §5.12; lane C5a): every
 * table as CSV, the board as a workbook too, one candidate's report as a PDF, and the code and data ZIPs streamed as
 * they are made. The ZIP with photos is lane C5b's background job, from the same layout (contest-zip.ts).
 *
 * Every download is a person's (contest:export for the records, contest:export_evidence for the evidence; the routes
 * ask, and so does this, for whoever else calls it) and is audited as contest.exported before its first byte leaves.
 * A copy taken away is the taker's to keep safe: Parikshaa cannot erase it, and the README says so.
 */

// --- what the downloads read ------------------------------------------------------------------------------------------

/** A photo as the export lists it: no image, just what it is and when. */
export interface ExportPhoto {
  readonly id: string;
  readonly kind: string;
  readonly takenAt: string;
  /** 'interval' or 'event:<kind>' (0093); null for photos from before it. */
  readonly trigger: string | null;
  readonly bytes: number | null;
}

/**
 * Everything the downloads read, by organisation: the contest's stores, the exam's ledger, the photos, and two things
 * other lanes give (the board, C1a; the addresses as they were, C1b). {@link storeExportSource} builds it from the
 * stores; a test gives its own.
 */
export interface ContestExportSource {
  contest(orgId: OrgId, contestId: string): Promise<ContestRecord | null>;
  problems(orgId: OrgId, contestId: string): Promise<readonly ContestProblemRecord[]>;
  /** Every registration, with the learner's name and address. */
  registrations(orgId: OrgId, contestId: string): Promise<readonly StaffRegistrationRecord[]>;
  /** Every submission, oldest first. */
  submissions(orgId: OrgId, contestId: string): Promise<readonly ContestSubmissionRecord[]>;
  pairs(orgId: OrgId, contestId: string): Promise<readonly PairRecord[]>;
  /** The contest's cases (or one attempt's), each with its appeal. */
  cases(orgId: OrgId, filter: { readonly contestId: string; readonly attemptId?: string }): Promise<readonly CaseWithAppeal[]>;
  clarifications(orgId: OrgId, contestId: string): Promise<readonly ClarificationRecord[]>;
  announcements(orgId: OrgId, examId: string): Promise<readonly Announcement[]>;
  warnings(orgId: OrgId, attemptId: string): Promise<readonly WarningRecord[]>;
  pauses(orgId: OrgId, contestId: string): Promise<readonly PauseRecord[]>;
  /** The devices an attempt ran on, and its addresses and browsers as they were (null where they cannot be read). */
  devices(orgId: OrgId, attemptId: string): Promise<AttemptDevices>;
  /** An attempt's events in the server's order, at most `limit`. */
  events(orgId: OrgId, attemptId: string, limit: number): Promise<readonly ExportEvent[]>;
  /** An attempt's photos, oldest first, without the images. */
  photos(orgId: OrgId, attemptId: string): Promise<readonly ExportPhoto[]>;
  /** One photo's bytes; null when it is gone (erased, or its key is). */
  photo(orgId: OrgId, attemptId: string, mediaId: string): Promise<Uint8Array | null>;
  /** The attempt's ledger, opened: the code, the consent, the identity review. */
  ledger(orgId: OrgId, attemptId: string): Promise<readonly LedgerEntry[]>;
  /** How each code answer was typed, as sent (JSON arrays of the editor's changes). */
  timeline(orgId: OrgId, attemptId: string): Promise<readonly { readonly questionId: string; readonly batch: string }[]>;
  /** This contest's audit lines; `complete` false when older ones were not searched. */
  audit(orgId: OrgId, about: AuditAbout): Promise<{ readonly records: readonly AuditRecord[]; readonly complete: boolean }>;
  /** The organisation's staff, for names. */
  staff(orgId: OrgId): Promise<ReadonlyMap<string, StaffName>>;
  /** The organisation's name, for the report's heading. */
  organisation(orgId: OrgId): Promise<string>;
  /** The staff board, unfrozen and whole (lane C1a, contest-board.ts); null until it is given. */
  readonly board: ((orgId: OrgId, contestId: string) => Promise<ExportBoard>) | null;
}

/** What other lanes give the export: the board (C1a) and the addresses unsealed (C1b). Absent: not yet. */
export interface ExportWiring {
  readonly board?: (orgId: OrgId, contestId: string) => Promise<ExportBoard>;
  readonly origins?: (orgId: OrgId, attemptId: string) => Promise<readonly ExportOrigin[] | null>;
}

/** How many of the organisation's latest audit lines are searched for the contest's (LedgerStore has no query by target). */
export const AUDIT_SCAN = 50_000;

/** A page of registrations as the export reads them (the store's largest). */
const REGISTRATIONS_PAGE = 500;
/** A page of submissions as the export reads them, after a seq, oldest first. */
const PAGE = 1_000;

/** Cases at most, per contest: far above what a contest opens. */
const CASES = 100_000;

/** Photos at most, per attempt: above what §5.3's caps let a contest take. */
const PHOTOS = 5_000;

/** A field a newer store adds (C1b: an event's id, detail and source; a photo's trigger and size), read where it is. */
type Maybe<T> = { readonly [K in keyof T]?: T[K] | undefined };

/** The downloads' reads, from the contest's stores and the services beside them (contest-wiring.ts ContestBase). */
export function storeExportSource(base: ContestBase, wiring: ExportWiring = {}): ContestExportSource {
  const { stores } = base;
  const scope = staffScope;
  return {
    contest: (orgId, contestId) => stores.contests.get(scope(orgId), contestId),
    problems: (orgId, contestId) => stores.contests.problems(scope(orgId), contestId),
    async registrations(orgId, contestId) {
      const rows: StaffRegistrationRecord[] = [];
      for (let page = 1; ; page++) {
        const { rows: batch, total } = await stores.contests.registrations(scope(orgId), contestId, { page, size: REGISTRATIONS_PAGE });
        rows.push(...batch);
        if (batch.length === 0 || rows.length >= total) return rows;
      }
    },
    async submissions(orgId, contestId) {
      // After a seq, oldest first (the live feed's order): page on until a short page.
      const rows = new Map<string, ContestSubmissionRecord>();
      let after = 0;
      for (;;) {
        const batch = await stores.contests.submissions(scope(orgId), contestId, { after, limit: PAGE });
        for (const s of batch) rows.set(s.id, s);
        if (batch.length < PAGE) break;
        after = Math.max(after, ...batch.map((s) => s.seq));
      }
      return [...rows.values()].sort((a, b) => a.seq - b.seq);
    },
    pairs: (orgId, contestId) => stores.integrity.similarity(scope(orgId), contestId),
    async cases(orgId, filter) {
      const records = await stores.integrity.cases(scope(orgId), { ...filter, limit: CASES });
      // An appeal exists only once a case was appealed: ask for the others' no more.
      return Promise.all(
        records.map(async (record) => ({
          record,
          appeal: ["appealed", "upheld", "overturned"].includes(record.state) ? await stores.integrity.appeal(scope(orgId), record.id) : null,
        })),
      );
    },
    clarifications: (orgId, contestId) => stores.live.clarifications(scope(orgId), { contestId }),
    announcements: (orgId, examId) => stores.announcements.announcements(scope(orgId), examId),
    warnings: (orgId, attemptId) => stores.live.warnings(scope(orgId), attemptId),
    pauses: (orgId, contestId) => stores.live.pauses(scope(orgId), contestId),
    async devices(orgId, attemptId) {
      const [devices, origins] = await Promise.all([
        stores.live.devices(scope(orgId), attemptId),
        wiring.origins === undefined ? null : wiring.origins(orgId, attemptId),
      ]);
      return { attemptId, devices, origins };
    },
    async events(orgId, attemptId, limit) {
      const events = await base.proctor.events(scope(orgId), attemptId, limit);
      return events.map((e, i) => {
        const more = e as typeof e & Maybe<ProctorEventRecord>;
        return { attemptId, id: more.id ?? `${attemptId}#${i + 1}`, kind: e.kind, at: e.at, source: more.source ?? "page", detail: more.detail ?? null };
      });
    },
    async photos(orgId, attemptId) {
      const photos = await base.proctor.media(scope(orgId), attemptId, undefined, PHOTOS);
      return photos
        .map((p) => {
          const more = p as typeof p & Maybe<{ trigger: string | null; bytes: number | null }>;
          return { id: p.id, kind: p.kind, takenAt: p.takenAt, trigger: more.trigger ?? null, bytes: more.bytes ?? null };
        })
        .sort((a, b) => a.takenAt.localeCompare(b.takenAt));
    },
    async photo(orgId, attemptId, mediaId) {
      try {
        const opened = await base.proctor.open(scope(orgId), attemptId, mediaId);
        return opened === null ? null : new Uint8Array(opened.image);
      } catch (error) {
        if (error instanceof NoDataKey) return null;
        throw error;
      }
    },
    ledger: (orgId, attemptId) => base.ledger.load(scope(orgId), attemptId as AttemptId),
    timeline: (orgId, attemptId) => base.proctor.timeline(scope(orgId), attemptId),
    async audit(orgId, about) {
      const lines = await base.ledger.listAudit(scope(orgId), AUDIT_SCAN);
      return { records: lines.filter((line) => concernsContest(line, about)), complete: lines.length < AUDIT_SCAN };
    },
    async staff(orgId) {
      return new Map((await base.identity.listUsers(orgId)).map((u) => [u.id, { name: u.name, email: u.email }]));
    },
    async organisation(orgId) {
      return (await base.identity.getOrganisation(orgId))?.name ?? "";
    },
    board: wiring.board ?? null,
  };
}

// --- the code of a submission -----------------------------------------------------------------------------------------------

const sha256 = (text: string): string => createHash("sha256").update(text, "utf8").digest("hex");

/** A code answer as the ledger keeps it: JSON {language, source}, or (older) the source itself. */
function decodeAnswer(answer: string, fallbackLanguage: string): { readonly language: string; readonly source: string } {
  try {
    const parsed: unknown = JSON.parse(answer);
    if (typeof parsed === "object" && parsed !== null && typeof (parsed as { source?: unknown }).source === "string") {
      const language = (parsed as { language?: unknown }).language;
      return { language: typeof language === "string" ? language : fallbackLanguage, source: (parsed as { source: string }).source };
    }
  } catch {
    // Not JSON: the source itself.
  }
  return { language: fallbackLanguage, source: answer };
}

/**
 * A submission's program, from the attempt's ledger (contest_submissions keeps only its SHA-256): an answer to its
 * question whose code (or, in the older form, whole answer) hashes to it, the one committed at its time first. A
 * program is only ever the one that was judged: an answer with another hash is never taken for it, even at the same
 * time. Null when none is there: erased (the ledger keeps "[erased]" in its place), or never committed.
 */
export function codeOfSubmission(ledger: readonly LedgerEntry[], submission: SubmissionFacts): string | null {
  return codesOf(ledger)(submission);
}

type SubmissionFacts = Pick<ContestSubmissionRecord, "questionId" | "codeSha256" | "at" | "language">;

/** {@link codeOfSubmission} for all of an attempt's: each answer is read and hashed once, however many submissions ask. */
export function codesOf(ledger: readonly LedgerEntry[]): (submission: SubmissionFacts) => string | null {
  const answers = new Map<string, { readonly source: string; readonly at: number }[]>();
  for (const { event } of ledger) {
    if (event.type !== "answer_submitted" || event.response.answer === ERASED) continue;
    const { questionId, answer, submittedAt } = event.response;
    const { source } = decodeAnswer(answer, "");
    for (const hash of new Set([sha256(source), sha256(answer)])) {
      const key = `${questionId}\n${hash}`;
      const list = answers.get(key);
      if (list === undefined) answers.set(key, [{ source, at: submittedAt }]);
      else list.push({ source, at: submittedAt });
    }
  }
  return ({ questionId, codeSha256, at }) => {
    const found = answers.get(`${questionId}\n${codeSha256}`);
    return found === undefined ? null : (found.find((a) => a.at === Date.parse(at)) ?? found[0]!).source;
  };
}

/** Each question's editor changes, in the order they came. */
export function playbackOf(batches: readonly { readonly questionId: string; readonly batch: string }[]): ReadonlyMap<string, readonly TimelineOp[]> {
  const out = new Map<string, TimelineOp[]>();
  for (const { questionId, batch } of batches) {
    let ops: unknown;
    try {
      ops = JSON.parse(batch);
    } catch {
      continue;
    }
    if (!Array.isArray(ops)) continue;
    const list = out.get(questionId) ?? [];
    list.push(...(ops as TimelineOp[]));
    out.set(questionId, list);
  }
  return out;
}

// --- reading a contest's records ---------------------------------------------------------------------------------------------

/** At most this many events in events.csv made at once (§5.2 #44); more is the export job's. */
export const MAX_EVENT_ROWS = 200_000;
/**
 * At most this many bytes of events (near enough, as {@link eventBytes} counts them) read for events.csv or data.zip
 * made at once. 200,000 rows of ordinary events are about 25 MB; a page that fills every detail to its limit is sent
 * to the export job sooner, before the server holds hundreds of megabytes for it.
 */
export const MAX_EVENT_BYTES = 32 * 1024 * 1024;
/** At most this many bytes (before compression) in a ZIP made at once (§5.12); more is the export job's. */
export const MAX_ARCHIVE_BYTES = 200 * 1024 * 1024;
/** Events read per attempt: above the 10,000 rows §5.3 lets an attempt keep. */
const EVENTS_PER_ATTEMPT = 10_001;
/** How many attempts' reads run at once: a contest of 2,000 is read in batches, not one by one nor all at once. */
const READ_TOGETHER = 8;

/** `items` in groups of `size`, in order. */
function* groups<T>(items: readonly T[], size: number): Generator<readonly T[]> {
  for (let i = 0; i < items.length; i += size) yield items.slice(i, i + size);
}

const tooMany = (what: string) =>
  new ContestError(
    409,
    "use_export_job",
    `${what} is too large to make at once: ask for it as an export (POST /contests/{contestId}/exports), which is made in the background.`,
  );

/** How many events a download made at once may read, and what it is called when it may not. */
export interface EventLimit {
  readonly rows: number;
  readonly bytes: number;
  readonly what: string;
}

const NO_EVENT_LIMIT: EventLimit = { rows: Number.POSITIVE_INFINITY, bytes: Number.POSITIVE_INFINITY, what: "" };

/** An event's size in a CSV row, near enough, without writing it: its detail's keys and values, and the rest of the row. */
export function eventBytes(e: ExportEvent): number {
  let bytes = 120 + e.attemptId.length + e.kind.length + e.source.length + e.id.length;
  if (e.detail !== null)
    for (const [key, value] of Object.entries(e.detail))
      bytes += key.length + 3 + (typeof value === "string" ? value.length : value === null || typeof value !== "object" ? 24 : JSON.stringify(value).length);
  return bytes;
}

/**
 * Every event of these attempts, a few attempts at a time; refused (409 use_export_job) as soon as they pass the
 * limit's rows or bytes, before the rest are read.
 */
async function readEvents(source: ContestExportSource, orgId: OrgId, attempts: readonly string[], limit: EventLimit = NO_EVENT_LIMIT): Promise<ExportEvent[]> {
  const events: ExportEvent[] = [];
  let bytes = 0;
  for (const group of groups(attempts, READ_TOGETHER)) {
    for (const own of await Promise.all(group.map((attemptId) => source.events(orgId, attemptId, EVENTS_PER_ATTEMPT))))
      for (const e of own) {
        events.push(e);
        bytes += eventBytes(e);
      }
    if (events.length > limit.rows || bytes > limit.bytes) throw tooMany(limit.what);
  }
  return events;
}

/** The audit lines about the contest: its id, its exam, and every attempt, registration, submission and case of it. */
async function auditLinesOf(
  source: ContestExportSource,
  orgId: OrgId,
  contest: ContestRecord,
  registrations: readonly StaffRegistrationRecord[],
  names: Names,
): Promise<Table> {
  const [submissions, cases] = await Promise.all([source.submissions(orgId, contest.id), source.cases(orgId, { contestId: contest.id })]);
  const ids = new Set<string>([...submissions.map((s) => s.id), ...cases.map((c) => c.record.id)]);
  for (const r of registrations) {
    ids.add(r.id);
    if (r.attemptId !== null) ids.add(r.attemptId);
    if (r.invitationId !== null) ids.add(r.invitationId);
  }
  const { records, complete } = await source.audit(orgId, { contestId: contest.id, examId: contest.examId, ids });
  const table = auditTable(records, names);
  return complete
    ? table
    : [...table, ["", "", "", "(note)", "", `Only the organisation's latest ${AUDIT_SCAN} audit lines were searched; ask for an export for the older ones.`]];
}

/** What a contest's records are read with once: its registrations, the names, and its submissions. */
interface Reading {
  readonly contest: ContestRecord;
  readonly registrations: readonly StaffRegistrationRecord[];
  readonly names: Names;
  readonly submissions: readonly ContestSubmissionRecord[];
}

async function readContest(source: ContestExportSource, orgId: OrgId, contest: ContestRecord): Promise<Reading> {
  const [registrations, staff, submissions] = await Promise.all([
    source.registrations(orgId, contest.id),
    source.staff(orgId),
    source.submissions(orgId, contest.id),
  ]);
  return { contest, registrations, names: new Names(registrations, staff), submissions };
}

/** How large an archive made at once may grow, and its name: it is refused as soon as it would pass them, not after. */
export interface ArchiveLimits {
  readonly what: string;
  readonly bytes: number;
  readonly eventRows: number;
  readonly eventBytes: number;
}

/**
 * The tables at an archive's top (§5.12): `records` for the code export (problems, board, registrations, submissions,
 * similarity), `all` for the data export and the job's everything (those, and events, runs, devices with the addresses
 * as they were, warnings, pauses, clarifications, announcements, cases and the audit). What cannot be made is said in
 * `missing`. With `limits` (an archive made at once) the events stop being read past theirs, and the tables past the
 * archive's bytes, with 409 use_export_job; each table is made in pieces, with turns for other requests between.
 */
export async function tableFiles(
  source: ContestExportSource,
  orgId: OrgId,
  reading: Reading,
  set: "records" | "all",
  missing: string[],
  limits?: ArchiveLimits,
): Promise<ZipEntry[]> {
  const { contest, registrations, names, submissions } = reading;
  const [problems, pairs] = await Promise.all([source.problems(orgId, contest.id), source.pairs(orgId, contest.id)]);
  const files: ZipEntry[] = [];
  let bytes = 0;
  const add = async (path: string, table: Table) => {
    const entry = textEntry(path, await csvText(table));
    bytes += entry.data.length;
    if (limits !== undefined && bytes > limits.bytes) throw tooMany(limits.what);
    files.push(entry);
    await breathe();
  };
  await add("problems.csv", problemsTable(problems));
  if (source.board === null) missing.push("scoreboard.csv: the board cannot be made on this server yet");
  else await add("scoreboard.csv", boardTable(await source.board(orgId, contest.id)));
  await add("registrations.csv", registrationsTable(registrations, names));
  await add("submissions.csv", submissionsTable(submissions, names));
  await add("similarity.csv", similarityTable(pairs, submissions, names));
  if (set === "records") return files;

  const attempts = names.attempts;
  const events = await readEvents(
    source,
    orgId,
    attempts,
    limits === undefined ? NO_EVENT_LIMIT : { rows: limits.eventRows, bytes: Math.min(limits.eventBytes, limits.bytes - bytes), what: limits.what },
  );
  const devices: AttemptDevices[] = [];
  const warnings: WarningRecord[] = [];
  for (const group of groups(attempts, READ_TOGETHER)) {
    for (const [d, w] of await Promise.all(
      group.map(async (attemptId) => [await source.devices(orgId, attemptId), await source.warnings(orgId, attemptId)] as const),
    )) {
      devices.push(d);
      warnings.push(...w);
    }
  }
  if (devices.some((d) => d.origins === null)) {
    missing.push("devices.csv: the addresses and browsers as they were, where this server cannot unseal them (or they were erased); their hashes are there");
  }
  const [cases, pauses, clarifications, announcements] = await Promise.all([
    source.cases(orgId, { contestId: contest.id }),
    source.pauses(orgId, contest.id),
    source.clarifications(orgId, contest.id),
    source.announcements(orgId, contest.examId),
  ]);
  await add("events.csv", await eventsTableInPieces(events, names));
  await add(
    "runs.csv",
    await eventsTableInPieces(
      events.filter((e) => e.kind === "code_run"),
      names,
    ),
  );
  await add("devices.csv", devicesTable(devices, names));
  await add("warnings.csv", warningsTable(warnings, names));
  await add("pauses.csv", pausesTable(pauses, names));
  await add("clarifications.csv", clarificationsTable(clarifications, names));
  await add("announcements.csv", announcementsTable(announcements));
  await add("integrity-cases.csv", integrityTable(cases, names));
  await add("audit.csv", await auditLinesOf(source, orgId, contest, registrations, names));
  return files;
}

/**
 * A candidate's programs and how they were typed, in their folder (`code/<letter>/…`, `playback/<letter>.json`): each
 * submission's code from the ledger, a submission whose program is not there said in `missing`.
 */
export async function codeFiles(
  source: ContestExportSource,
  orgId: OrgId,
  attemptId: string,
  own: readonly ContestSubmissionRecord[],
  letterOf: ReadonlyMap<string, string>,
  missing: string[],
): Promise<ZipEntry[]> {
  const [ledger, timeline] = await Promise.all([own.length === 0 ? [] : source.ledger(orgId, attemptId), source.timeline(orgId, attemptId)]);
  const files: ZipEntry[] = [];
  const paths = new UniquePaths();
  const count = new Map<string, number>();
  const codeOf = codesOf(ledger);
  for (const s of [...own].sort((a, b) => a.seq - b.seq)) {
    const n = (count.get(s.letter) ?? 0) + 1;
    count.set(s.letter, n);
    const code = codeOf(s);
    if (code === null) missing.push(`${attemptId} ${s.letter} #${n} (${s.id}): the program is not in the record`);
    else files.push(textEntry(paths.take(codeFile(s.letter, n, s.verdict, s.at, s.language)), code));
  }
  for (const [questionId, ops] of playbackOf(timeline)) {
    const letter = letterOf.get(questionId);
    if (letter !== undefined) files.push(textEntry(paths.take(playbackFile(letter)), JSON.stringify(ops)));
  }
  return files;
}

/** One attempt's events as CSV, for its folder. */
async function candidateEvents(source: ContestExportSource, orgId: OrgId, attemptId: string, names: Names): Promise<ZipEntry> {
  return textEntry("events.csv", csv(eventsTable(await source.events(orgId, attemptId, EVENTS_PER_ATTEMPT), names)));
}

// --- the service --------------------------------------------------------------------------------------------------------------

/** The tables a route sends on their own (#40-#46, #88). */
export const TABLES = ["board", "registrations", "submissions", "similarity", "integrity", "clarifications", "announcements", "events", "audit"] as const;
export type TableName = (typeof TABLES)[number];

/** Which permission each download needs (§5.1): the records, or the evidence. */
export const TABLE_PERMISSION: Readonly<Record<TableName, Permission>> = {
  board: "contest:export",
  registrations: "contest:export",
  submissions: "contest:export",
  similarity: "contest:export",
  integrity: "contest:export",
  clarifications: "contest:export",
  announcements: "contest:export",
  events: "contest:export_evidence",
  audit: "contest:export_evidence",
};

export interface ContestDownloadsOptions {
  readonly source: ContestExportSource;
  /** Records an audit line (ExamService.recordAudit). */
  readonly audit: (actor: Actor, action: string, target: string, detail: Record<string, unknown>) => Promise<void>;
  readonly now?: () => number;
  readonly maxEventRows?: number;
  readonly maxEventBytes?: number;
  readonly maxArchiveBytes?: number;
}

export interface TableFile {
  readonly filename: string;
  readonly table: Table;
}

export interface StreamedFile {
  readonly filename: string;
  readonly stream: Readable;
  /** The files' bytes before compression. */
  readonly bytes: number;
}

interface ArchiveContent {
  readonly files: readonly ZipEntry[];
  readonly missing: readonly string[];
  readonly names: Readonly<Record<string, string>>;
  readonly counts: Readonly<Record<string, number>>;
}

export class ContestDownloads {
  readonly #o: Required<ContestDownloadsOptions>;
  /** People making an archive, a report or the events just now: one each at a time. */
  readonly #busy = new Set<string>();

  constructor(options: ContestDownloadsOptions) {
    this.#o = { now: () => Date.now(), maxEventRows: MAX_EVENT_ROWS, maxEventBytes: MAX_EVENT_BYTES, maxArchiveBytes: MAX_ARCHIVE_BYTES, ...options };
  }

  #limits(what: string): ArchiveLimits {
    return { what, bytes: this.#o.maxArchiveBytes, eventRows: this.#o.maxEventRows, eventBytes: this.#o.maxEventBytes };
  }

  /** Whether the board can be made yet: it is lane C1a's to give. */
  get hasBoard(): boolean {
    return this.#o.source.board !== null;
  }

  #allow(actor: Actor, permission: Permission): void {
    const refusal = refusalOf(actor, permission);
    if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
  }

  async #contest(actor: Actor, contestId: string): Promise<ContestRecord> {
    const contest = await this.#o.source.contest(actor.orgId, contestId);
    if (contest === null) throw new ContestError(404, "not_found", `No such contest: ${contestId}`);
    return contest;
  }

  async #audited(actor: Actor, contest: ContestRecord, what: string, rows: number, extra: Record<string, unknown> = {}): Promise<void> {
    await this.#o.audit(actor, "contest.exported", contest.id, { contestId: contest.id, what, rows, ...extra });
  }

  /** One person, one heavy download at a time: a second ask while the first is being made is turned back. */
  async #once<T>(actor: Actor, make: () => Promise<T>): Promise<T> {
    const key = `${actor.orgId}:${actor.id}`;
    if (this.#busy.has(key)) throw new ContestError(429, "export_busy", "Your last download is still being made: wait for it, then ask again.");
    this.#busy.add(key);
    try {
      return await make();
    } finally {
      this.#busy.delete(key);
    }
  }

  /**
   * One table (#40-#46, #88), for its route to send as CSV. Audited as `<name>.csv` before it is sent. The events, the
   * heaviest, are one person's one at a time.
   */
  async table(actor: Actor, contestId: string, name: TableName): Promise<TableFile> {
    this.#allow(actor, TABLE_PERMISSION[name]);
    const contest = await this.#contest(actor, contestId);
    const table = name === "events" ? await this.#once(actor, () => this.#table(actor.orgId, contest, name)) : await this.#table(actor.orgId, contest, name);
    await this.#audited(actor, contest, `${name}.csv`, table.length - 1);
    return { filename: `contest-${safeSlug(contest.slug, 80, "contest")}-${name}`, table };
  }

  /** The board as a workbook (#40), audited as board.xlsx. */
  async boardWorkbook(actor: Actor, contestId: string): Promise<{ readonly filename: string; readonly bytes: Uint8Array }> {
    this.#allow(actor, TABLE_PERMISSION.board);
    const contest = await this.#contest(actor, contestId);
    const table = await this.#table(actor.orgId, contest, "board");
    await this.#audited(actor, contest, "board.xlsx", table.length - 1);
    return { filename: `contest-${safeSlug(contest.slug, 80, "contest")}-board`, bytes: xlsx(contest.title, table) };
  }

  async #table(orgId: OrgId, contest: ContestRecord, name: TableName): Promise<Table> {
    const { source } = this.#o;
    if (name === "board") {
      if (source.board === null) throw new ContestError(503, "board_not_ready", "The board cannot be made on this server yet.");
      return boardTable(await source.board(orgId, contest.id));
    }
    const registrations = await source.registrations(orgId, contest.id);
    const names = new Names(registrations, await source.staff(orgId));
    switch (name) {
      case "registrations":
        return registrationsTable(registrations, names);
      case "submissions":
        return submissionsTable(await source.submissions(orgId, contest.id), names);
      case "similarity": {
        const [pairs, submissions] = await Promise.all([source.pairs(orgId, contest.id), source.submissions(orgId, contest.id)]);
        return similarityTable(pairs, submissions, names);
      }
      case "integrity":
        return integrityTable(await source.cases(orgId, { contestId: contest.id }), names);
      case "clarifications":
        return clarificationsTable(await source.clarifications(orgId, contest.id), names);
      case "announcements":
        return announcementsTable(await source.announcements(orgId, contest.examId));
      case "events":
        return eventsTableInPieces(
          await readEvents(source, orgId, names.attempts, { rows: this.#o.maxEventRows, bytes: this.#o.maxEventBytes, what: "events.csv" }),
          names,
        );
      case "audit":
        return auditLinesOf(source, orgId, contest, registrations, names);
    }
  }

  /**
   * One candidate's report (#47): identity, photos, the timeline, every submission with its code, pairs, cases, and
   * the address and browser as they were. A person's, with the evidence permission.
   */
  async report(actor: Actor, contestId: string, attemptId: string): Promise<{ readonly filename: string; readonly bytes: Uint8Array }> {
    this.#allow(actor, "contest:export_evidence");
    const contest = await this.#contest(actor, contestId);
    return this.#once(actor, async () => {
      const registrations = await this.#o.source.registrations(actor.orgId, contest.id);
      const registration = registrations.find((r) => r.attemptId === attemptId);
      if (registration === undefined) throw new ContestError(404, "not_found", `No attempt ${attemptId} in this contest`);
      const names = new Names(registrations, await this.#o.source.staff(actor.orgId));
      const drawn = drawContestReport(await gatherReport(this.#o.source, { orgId: actor.orgId, contest, registration, names, issuedAt: this.#o.now() }));
      await this.#audited(actor, contest, "report.pdf", 1, { attemptId, pages: drawn.pages, photos: drawn.photos });
      return { filename: `contest-${safeSlug(contest.slug, 80, "contest")}-${safeSlug(registration.displayName)}-report.pdf`, bytes: drawn.bytes };
    });
  }

  /**
   * The code or data ZIP (§5.12), streamed as it is made. Everything is read first, so a contest too large for it is
   * told 409 use_export_job before any byte is sent rather than given half an archive.
   */
  async archive(actor: Actor, contestId: string, kind: "code" | "data"): Promise<StreamedFile> {
    this.#allow(actor, "contest:export_evidence");
    const contest = await this.#contest(actor, contestId);
    return this.#once(actor, async () => {
      const content = kind === "code" ? await this.#codeArchive(actor.orgId, contest) : await this.#dataArchive(actor.orgId, contest);
      const bytes = archiveBytes(content.files);
      if (bytes > this.#o.maxArchiveBytes) throw tooMany(`${kind}.zip`);
      const facts: ArchiveFacts = {
        kind,
        contest: { id: contest.id, slug: contest.slug, title: contest.title },
        contestLine: contestLine(contest),
        madeAt: new Date(this.#o.now()).toISOString(),
        madeBy: { id: actor.id, name: actor.kind === "user" ? actor.name : actor.id },
        job: null,
        counts: content.counts,
        names: content.names,
        missing: content.missing,
      };
      await this.#audited(actor, contest, `${kind}.zip`, content.files.length, { bytes });
      return { filename: archiveName(contest.slug, kind), stream: zipStream(withReadme(facts, content.files), new Date(this.#o.now())), bytes };
    });
  }

  async #codeArchive(orgId: OrgId, contest: ContestRecord): Promise<ArchiveContent> {
    const { source } = this.#o;
    const missing: string[] = [];
    const reading = await readContest(source, orgId, contest);
    const files = await tableFiles(source, orgId, reading, "records", missing, this.#limits("code.zip"));
    const letterOf = new Map((await source.problems(orgId, contest.id)).map((p) => [p.questionId, p.letter]));
    const byAttempt = new Map<string, ContestSubmissionRecord[]>();
    for (const s of reading.submissions) {
      const list = byAttempt.get(s.attemptId);
      if (list === undefined) byAttempt.set(s.attemptId, [s]);
      else list.push(s);
    }
    const folders: Record<string, string> = {};
    let bytes = archiveBytes(files);
    let programs = 0;
    const entered = reading.registrations.filter((r): r is StaffRegistrationRecord & { readonly attemptId: string } => r.attemptId !== null);
    for (const group of groups(entered, READ_TOGETHER)) {
      const read = await Promise.all(
        group.map(async (r) => ({ r, own: await codeFiles(source, orgId, r.attemptId, byAttempt.get(r.attemptId) ?? [], letterOf, missing) })),
      );
      for (const { r, own } of read) {
        const dir = candidateDir(r.attemptId, r.displayName);
        folders[dir] = r.displayName;
        for (const file of own) {
          files.push({ ...file, path: `${dir}/${file.path}` });
          bytes += file.data.length;
          if (file.path.startsWith("code/")) programs++;
        }
      }
      if (bytes > this.#o.maxArchiveBytes) throw tooMany("code.zip");
    }
    return { files, missing, names: folders, counts: { candidates: entered.length, submissions: reading.submissions.length, programs } };
  }

  async #dataArchive(orgId: OrgId, contest: ContestRecord): Promise<ArchiveContent> {
    const { source } = this.#o;
    const missing: string[] = [];
    const reading = await readContest(source, orgId, contest);
    const files = await tableFiles(source, orgId, reading, "all", missing, this.#limits("data.zip"));
    const entered = reading.registrations.filter((r) => r.attemptId !== null);
    return {
      files,
      missing,
      names: Object.fromEntries(entered.map((r) => [candidateDir(r.attemptId!, r.displayName), r.displayName])),
      counts: { candidates: entered.length, registrations: reading.registrations.length, submissions: reading.submissions.length },
    };
  }
}

// --- for the export job (lane C5b) --------------------------------------------------------------------------------------------------

/** One file of an export job, read when it is written (contest-export.ts ExportFile, lane C5b). */
export interface ExportJobFile {
  /** From the ZIP's top for a table; from the candidate's folder for a candidate's file. Safe segments only. */
  readonly path: string;
  readonly compress: boolean;
  /** Its size as far as known before it is read. */
  readonly size: number;
  read(): Promise<Uint8Array | null>;
}

export type ExportJobKind = "everything" | "code" | "media" | "data" | "candidate";

/** A report's size before it is made, to plan the parts by: its photos are most of it. */
const REPORT_SIZE_GUESS = 2 * 1024 * 1024;

const ready = (entry: ZipEntry): ExportJobFile => ({ path: entry.path, compress: entry.compress, size: entry.data.length, read: async () => entry.data });

/**
 * What the background export (lane C5b, contest-export.ts ContestExportFiles) carries besides the photos, in the same
 * layout as the archives here: the tables at the top (the code export the records, everything and data all of them),
 * and in each candidate's folder their report.pdf and events.csv (everything, one candidate's), their programs and
 * playback (everything, code, one candidate's). A candidate's report is made when it is written.
 */
export function contestExportFiles(source: ContestExportSource, options: { readonly now?: () => number } = {}) {
  const now = options.now ?? (() => Date.now());
  const contestOf = async (orgId: OrgId, contestId: string): Promise<ContestRecord> => {
    const contest = await source.contest(orgId, contestId);
    if (contest === null) throw new ContestError(404, "not_found", `No such contest: ${contestId}`);
    return contest;
  };
  return {
    async tables(orgId: OrgId, contestId: string, kind: ExportJobKind): Promise<readonly ExportJobFile[]> {
      if (kind === "media" || kind === "candidate") return [];
      const reading = await readContest(source, orgId, await contestOf(orgId, contestId));
      const missing: string[] = [];
      const files = await tableFiles(source, orgId, reading, kind === "code" ? "records" : "all", missing);
      return files.map(ready);
    },
    async candidate(
      orgId: OrgId,
      contestId: string,
      attemptId: string,
      kind: ExportJobKind,
      _options: { readonly includeIdPhotos: boolean },
    ): Promise<readonly ExportJobFile[]> {
      if (kind === "media" || kind === "data") return [];
      const contest = await contestOf(orgId, contestId);
      const reading = await readContest(source, orgId, contest);
      const registration = reading.registrations.find((r) => r.attemptId === attemptId);
      if (registration === undefined) return [];
      const letterOf = new Map((await source.problems(orgId, contest.id)).map((p) => [p.questionId, p.letter]));
      const own = reading.submissions.filter((s) => s.attemptId === attemptId);
      const files: ExportJobFile[] = (await codeFiles(source, orgId, attemptId, own, letterOf, [])).map(ready);
      if (kind === "code") return files;
      const report: ExportJobFile = {
        path: "report.pdf",
        compress: false,
        size: REPORT_SIZE_GUESS,
        read: async () => drawContestReport(await gatherReport(source, { orgId, contest, registration, names: reading.names, issuedAt: now() })).bytes,
      };
      return [report, ready(await candidateEvents(source, orgId, attemptId, reading.names)), ...files];
    },
  };
}
