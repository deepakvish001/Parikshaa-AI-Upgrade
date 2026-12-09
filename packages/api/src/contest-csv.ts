import type { z } from "zod";
import type {
  AppealRecord,
  AuditRecord,
  CaseRecord,
  ClarificationRecord,
  ContestProblemRecord,
  ContestRecord,
  ContestSubmissionRecord,
  DeviceRecord,
  PairRecord,
  PauseRecord,
  StaffRegistrationRecord,
  WarningRecord,
} from "@parikshaa/store";
import type { Announcement } from "@parikshaa/store";
import type * as C from "./contest-schemas.js";
import type { Cell } from "./xlsx.js";

/**
 * A proctored contest's records as tables (docs/learn/CONTEST.md §5.2 #40-#46, #88, §5.12; lane C5a): the board,
 * registrations, submissions, similarity pairs, integrity cases and appeals, clarifications, announcements, events,
 * the audit, devices, warnings and pauses. Each is a header row and one row per record, times in IST, every person
 * named; the routes send them as CSV or a workbook, and the ZIPs (contest-zip.ts) carry them as CSV.
 *
 * Pure: what the rows are made of is read elsewhere (contest-downloads.ts). Nothing here judges anyone: a table says
 * what was recorded, and an observation stays an observation.
 */

export type { Cell };
export type Table = readonly (readonly Cell[])[];

// --- cells ----------------------------------------------------------------------------------------------------------------

/**
 * What a spreadsheet would read as the start of a formula, after any spaces: = + - @, a tab or a line break, and
 * their full-width forms (U+FF1D, U+FF0B, U+FF0D, U+FF20), which some spreadsheets fold into the ASCII ones.
 */
const FORMULA_START = /^[\s ]*[=+\-@\t\r\n＝＋－＠]/;

/**
 * A CSV cell: always quoted, and a text a spreadsheet would run as a formula (a learner's display name, a question, a
 * reason) defused with a leading apostrophe, which shows the text as it was written. Numbers stay numbers.
 */
export function csvCell(value: Cell): string {
  if (value === null) return "";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "";
  const safe = FORMULA_START.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

/** A table as CSV: a byte-order mark so a spreadsheet reads it as UTF-8, CRLF line ends, every cell safe. */
export function csv(table: Table): string {
  return `﻿${table.map((row) => row.map(csvCell).join(",")).join("\r\n")}\r\n`;
}

/** Rows made at a time before the server answers anyone else: a long table is made in pieces, never in one go. */
export const ROWS_AT_A_TIME = 2_000;

/** A turn for the server's other requests (a candidate's beat, a submission) in the middle of a long table. */
export const breathe = (): Promise<void> => new Promise((resolve) => setImmediate(resolve));

/** {@link csv}'s text, made {@link ROWS_AT_A_TIME} rows at a time with a turn for other requests between. */
export async function csvText(table: Table): Promise<string> {
  const parts: string[] = [];
  for (let i = 0; i < table.length; i += ROWS_AT_A_TIME) {
    if (i > 0) await breathe();
    parts.push(
      table
        .slice(i, i + ROWS_AT_A_TIME)
        .map((row) => row.map(csvCell).join(","))
        .join("\r\n"),
    );
  }
  return `\ufeff${parts.join("\r\n")}\r\n`;
}

const IST_PARTS = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** India has kept +05:30 all year since October 1945: from 1946 on, IST is UTC moved on, with no zone table to read. */
const IST_OFFSET_MS = 19_800_000;
const IST_FIXED_FROM = Date.UTC(1946, 0, 1);
const IST_FIXED_TO = Date.UTC(9999, 0, 1);

/**
 * A time's IST parts. From 1946 on they are read off the UTC time moved on by 5:30, as the zone table gives them and
 * many times faster (an events table of 200,000 rows is two times a row); before, from the zone table itself.
 */
const istParts = (ms: number): Record<string, string> => {
  if (ms >= IST_FIXED_FROM && ms < IST_FIXED_TO) {
    const iso = new Date(ms + IST_OFFSET_MS).toISOString();
    return { year: iso.slice(0, 4), month: iso.slice(5, 7), day: iso.slice(8, 10), hour: iso.slice(11, 13), minute: iso.slice(14, 16), second: iso.slice(17, 19) };
  }
  return Object.fromEntries(IST_PARTS.formatToParts(new Date(ms)).map((p) => [p.type, p.value]));
};

const msOf = (value: string | number | Date | null | undefined): number | null => {
  if (value === null || value === undefined) return null;
  const ms = value instanceof Date ? value.getTime() : typeof value === "number" ? value : Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
};

/** "2026-12-08 14:05:09" in India Standard Time, to the second; "" for no time. Columns say "(IST)". */
export function istTime(value: string | number | Date | null | undefined): string {
  const ms = msOf(value);
  if (ms === null) return "";
  const p = istParts(ms);
  return `${p["year"]}-${p["month"]}-${p["day"]} ${p["hour"]}:${p["minute"]}:${p["second"]}`;
}

/** "20261208-140509": an IST time for a file name (digits and a dash only). */
export function istFileTime(value: string | number | Date | null | undefined): string {
  const ms = msOf(value);
  if (ms === null) return "00000000-000000";
  const p = istParts(ms);
  return `${p["year"]}${p["month"]}${p["day"]}-${p["hour"]}${p["minute"]}${p["second"]}`;
}

const yesNo = (value: boolean | null | undefined): string => (value === null || value === undefined ? "" : value ? "yes" : "no");

/** A small object (an event's detail, a system check) as "key=value; key=value", nested values as JSON. */
export function flat(value: Readonly<Record<string, unknown>> | null | undefined): string {
  if (value === null || value === undefined) return "";
  return Object.entries(value)
    .map(([key, v]) => `${key}=${v === null || typeof v !== "object" ? String(v) : JSON.stringify(v)}`)
    .join("; ");
}

// --- who is who -----------------------------------------------------------------------------------------------------------

/** A member of staff as the tables name them. */
export interface StaffName {
  readonly name: string;
  readonly email: string;
}

/**
 * Names for the ids the records keep: a candidate by their display name in the contest (the attempt's or the
 * registration's), staff by name and address. An id with no name is shown as it is; the system as "system".
 */
export class Names {
  readonly #byAttempt = new Map<string, StaffRegistrationRecord>();
  readonly #byRegistration = new Map<string, StaffRegistrationRecord>();
  readonly #staff: ReadonlyMap<string, StaffName>;

  constructor(registrations: readonly StaffRegistrationRecord[], staff: ReadonlyMap<string, StaffName>) {
    for (const r of registrations) {
      this.#byRegistration.set(r.id, r);
      if (r.attemptId !== null) this.#byAttempt.set(r.attemptId, r);
    }
    this.#staff = staff;
  }

  /** The registration an attempt was made for. */
  registrationOf(attemptId: string): StaffRegistrationRecord | undefined {
    return this.#byAttempt.get(attemptId);
  }

  /** A candidate's name in the contest, by their attempt. */
  candidate(attemptId: string | null): string {
    if (attemptId === null) return "";
    return this.#byAttempt.get(attemptId)?.displayName ?? "";
  }

  /** A member of staff, "Name <email>"; "system" for a rule or the sweep; the id when there is no such person. */
  staff(id: string | null): string {
    if (id === null || id === "") return "";
    if (id === "system") return "system";
    const person = this.#staff.get(id);
    return person === undefined ? id : `${person.name} <${person.email}>`;
  }

  /** Every attempt id with a registration. */
  get attempts(): readonly string[] {
    return [...this.#byAttempt.keys()];
  }
}

// --- the board (#40) -----------------------------------------------------------------------------------------------------------

/** The staff board, unfrozen and whole (every row, not a page): lane C1a's board (contest-board.ts) gives it. */
export type ExportBoard = Pick<z.infer<typeof C.contestBoardResponse>, "scoring" | "rated" | "problems" | "rows">;

/** One problem's cell as words: "AC 31 min, 2 wrong", "3 wrong", "1 judging"; IOI points as a number. */
function boardCell(scoring: ExportBoard["scoring"], cell: ExportBoard["rows"][number]["cells"][number] | undefined): Cell {
  if (cell === undefined) return null;
  if (scoring === "ioi") return cell.score;
  const parts: string[] = [];
  if (cell.solved) parts.push(`AC ${cell.minute ?? 0} min`);
  if (cell.wrong > 0) parts.push(`${cell.wrong} wrong`);
  if (cell.pending > 0) parts.push(`${cell.pending} judging`);
  return parts.join(", ");
}

/** The final board: rank, names, the totals, a column per problem, and who was set aside and why. */
export function boardTable(board: ExportBoard): Table {
  const icpc = board.scoring === "icpc";
  const head: Cell[] = [
    "Rank",
    "Display name",
    "Name",
    "Email",
    "Attempt id",
    "Solved",
    icpc ? "Penalty (min)" : "Score",
    "Last solve (min)",
    ...board.problems.map((p) => `${p.letter} (${p.points} pts)`),
    "Set aside",
    "Why set aside",
    "Submitted after the end",
  ];
  const rows = board.rows.map((row): Cell[] => {
    const cells = new Map(row.cells.map((c) => [c.letter, c]));
    return [
      row.rank,
      row.displayName,
      row.learnerName,
      row.learnerEmail,
      row.attemptId,
      row.solved,
      icpc ? row.penalty : row.score,
      row.lastSolveMinute,
      ...board.problems.map((p) => boardCell(board.scoring, cells.get(p.letter))),
      row.setAside ?? "",
      row.setAsideReason ?? "",
      row.afterEnd,
    ];
  });
  return [head, ...rows];
}

// --- registrations (#41) ----------------------------------------------------------------------------------------------------

export function registrationsTable(registrations: readonly StaffRegistrationRecord[], names: Names): Table {
  return [
    [
      "Registration id",
      "Display name",
      "Name",
      "Email",
      "State",
      "Registered (IST)",
      "Withdrawn (IST)",
      "Adult declared",
      "Birth year",
      "Eligible as",
      "Rules version",
      "System check (IST)",
      "System check result",
      "Attempt id",
      "Disqualified (IST)",
      "Disqualified by",
      "Why disqualified",
    ],
    ...registrations.map((r): Cell[] => [
      r.id,
      r.displayName,
      r.learnerName,
      r.learnerEmail,
      r.state,
      istTime(r.registeredAt),
      istTime(r.withdrawnAt),
      yesNo(r.adultDeclared),
      r.birthYear,
      r.eligibilityBasis,
      r.rulesVersion,
      istTime(r.checkedAt),
      flat(r.checkResult),
      r.attemptId ?? "",
      istTime(r.disqualifiedAt),
      names.staff(r.disqualifiedBy),
      r.disqualifiedReason ?? "",
    ]),
  ];
}

// --- submissions (#42) ------------------------------------------------------------------------------------------------------------

/** Every submission, oldest first, without its code: the verdict, each test's letter and time, and the judge's time. */
export function submissionsTable(submissions: readonly ContestSubmissionRecord[], names: Names): Table {
  return [
    [
      "Seq",
      "Submission id",
      "Attempt id",
      "Display name",
      "Problem",
      "Submitted (IST)",
      "Language",
      "Verdict",
      "Passed",
      "Tests",
      "Score",
      "First failed test",
      "Each test (A W T M R E)",
      "Each test's time (ms)",
      "Max time (ms)",
      "Max memory (KB)",
      "Stopped early",
      "Judge time (ms)",
      "After the end",
      "Judged (IST)",
      "Voided (IST)",
      "Voided by",
      "Why voided",
      "Code SHA-256",
    ],
    ...[...submissions]
      .sort((a, b) => a.seq - b.seq)
      .map((s): Cell[] => [
        s.seq,
        s.id,
        s.attemptId,
        names.candidate(s.attemptId),
        s.letter,
        istTime(s.at),
        s.language,
        s.verdict,
        s.passed,
        s.total,
        s.score,
        s.firstFailed,
        s.verdicts ?? "",
        s.timesMs === null ? "" : s.timesMs.join(" "),
        s.maxTimeMs,
        s.maxMemoryKb,
        yesNo(s.stoppedEarly),
        s.runnerMs,
        yesNo(s.afterEnd),
        istTime(s.judgedAt),
        istTime(s.voidedAt),
        names.staff(s.voidedBy),
        s.voidReason ?? "",
        s.codeSha256,
      ]),
  ];
}

// --- similarity (#43) -----------------------------------------------------------------------------------------------------------

/** Each pair, with whose submissions they are, and what a person decided. */
export function similarityTable(pairs: readonly PairRecord[], submissions: readonly ContestSubmissionRecord[], names: Names): Table {
  const attemptOf = new Map(submissions.map((s) => [s.id, s.attemptId]));
  const side = (submissionId: string): Cell[] => {
    const attemptId = attemptOf.get(submissionId) ?? null;
    return [submissionId, attemptId ?? "", names.candidate(attemptId)];
  };
  return [
    [
      "Problem",
      "Kind",
      "Similarity",
      "Shared fingerprints",
      "A submission",
      "A attempt id",
      "A display name",
      "B submission",
      "B attempt id",
      "B display name",
      "Decision",
      "Decided by",
      "Decided (IST)",
      "Reason",
      "Found (IST)",
    ],
    ...[...pairs]
      .sort((a, b) => a.letter.localeCompare(b.letter) || b.similarity - a.similarity)
      .map((p): Cell[] => [
        p.letter,
        p.kind,
        p.similarity,
        p.shared,
        ...side(p.a),
        ...side(p.b),
        p.decision,
        names.staff(p.decidedBy),
        istTime(p.decidedAt),
        p.reason ?? "",
        istTime(p.foundAt),
      ]),
  ];
}

// --- integrity cases and appeals (#46) -----------------------------------------------------------------------------------------------

export interface CaseWithAppeal {
  readonly record: CaseRecord;
  readonly appeal: AppealRecord | null;
}

/**
 * Each case with its whole way so far: opened by what, decided, countersigned (by the same person when the
 * organisation has one reviewer: "single review"), told, appealed, final; and the decisions a countersigner disputed.
 */
export function integrityTable(cases: readonly CaseWithAppeal[], names: Names): Table {
  return [
    [
      "Case id",
      "Attempt id",
      "Display name",
      "Kind",
      "Round",
      "Severity",
      "Opened by",
      "Rule",
      "Summary",
      "State",
      "Opened (IST)",
      "Evidence items",
      "Decided (IST)",
      "Decided by",
      "Decision reason",
      "Countersigned (IST)",
      "Countersigned by",
      "Single review",
      "Disputed decisions",
      "Told the learner (IST)",
      "Appeal deadline (IST)",
      "Final (IST)",
      "Appeal filed (IST)",
      "Appeal late",
      "Appeal",
      "Appeal decided (IST)",
      "Appeal decided by",
      "Appeal outcome",
      "Appeal reason",
    ],
    ...cases.map(({ record: c, appeal }): Cell[] => [
      c.id,
      c.attemptId,
      names.candidate(c.attemptId),
      c.kind,
      c.round,
      c.severity,
      c.origin === "person" ? names.staff(c.openedBy) : c.origin,
      c.rule ?? "",
      c.summary,
      c.state,
      istTime(c.openedAt),
      c.evidence.length,
      istTime(c.decidedAt),
      names.staff(c.decidedBy),
      c.decisionReason ?? "",
      istTime(c.countersignedAt),
      names.staff(c.countersignedBy),
      c.countersignedBy === null ? "" : yesNo(c.countersignedBy === c.decidedBy),
      c.history.map((h) => `${h.outcome} by ${names.staff(h.decidedBy)}, disputed by ${names.staff(h.disputedBy)}: ${h.disputeReason}`).join(" | "),
      istTime(c.notifiedAt),
      istTime(c.appealDeadline),
      istTime(c.finalAt),
      istTime(appeal?.filedAt),
      appeal === null ? "" : yesNo(appeal.late),
      appeal?.body ?? "",
      istTime(appeal?.decidedAt),
      names.staff(appeal?.decidedBy ?? null),
      appeal?.outcome ?? "",
      appeal?.reason ?? "",
    ]),
  ];
}

// --- clarifications and announcements (#88) ---------------------------------------------------------------------------------------

export function clarificationsTable(clarifications: readonly ClarificationRecord[], names: Names): Table {
  return [
    ["Id", "Attempt id", "Display name", "Problem", "Question", "Asked (IST)", "Answer", "Answered by", "Answered (IST)", "Answer to everyone"],
    ...[...clarifications]
      .sort((a, b) => a.askedAt.localeCompare(b.askedAt))
      .map((c): Cell[] => [
        c.id,
        c.attemptId,
        names.candidate(c.attemptId),
        c.letter ?? "",
        c.question,
        istTime(c.askedAt),
        c.answer ?? "",
        names.staff(c.answeredBy),
        istTime(c.answeredAt),
        c.answeredAt === null ? "" : yesNo(c.toAll),
      ]),
  ];
}

export function announcementsTable(announcements: readonly Announcement[]): Table {
  return [["Id", "Said (IST)", "By", "Message"], ...announcements.map((a): Cell[] => [a.id, istTime(a.at), a.authorName, a.message])];
}

// --- events (#44) -----------------------------------------------------------------------------------------------------------------

/** One proctoring event as the export reads it (proctor_events, 0093): the server's time, and who observed it. */
export interface ExportEvent {
  readonly attemptId: string;
  readonly id: string;
  readonly kind: string;
  readonly at: string;
  readonly source: string;
  readonly detail: Readonly<Record<string, unknown>> | null;
}

/** The page's own clock, when it sent one (detail.clientAt): ms since 1970 or ISO. */
const clientTime = (detail: ExportEvent["detail"]): string => {
  const at = detail?.["clientAt"];
  return typeof at === "number" || typeof at === "string" ? istTime(at) : "";
};

/** Every event, by attempt and then the server's time: what the browser, the phone or the server observed. */
const EVENT_COLUMNS: readonly Cell[] = ["Attempt id", "Display name", "At (IST, server)", "Kind", "Observed by", "Page's own time (IST)", "Detail", "Event id"];
const eventRow = (e: ExportEvent, names: Names): Cell[] => [e.attemptId, names.candidate(e.attemptId), istTime(e.at), e.kind, e.source, clientTime(e.detail), flat(e.detail), e.id];

export function eventsTable(events: readonly ExportEvent[], names: Names): Table {
  return [EVENT_COLUMNS, ...events.map((e) => eventRow(e, names))];
}

/** {@link eventsTable}, made {@link ROWS_AT_A_TIME} rows at a time with a turn for other requests between. */
export async function eventsTableInPieces(events: readonly ExportEvent[], names: Names): Promise<Table> {
  const rows: (readonly Cell[])[] = [EVENT_COLUMNS];
  for (let i = 0; i < events.length; i += ROWS_AT_A_TIME) {
    if (i > 0) await breathe();
    for (const e of events.slice(i, i + ROWS_AT_A_TIME)) rows.push(eventRow(e, names));
  }
  return rows;
}

// --- the audit (#45) ---------------------------------------------------------------------------------------------------------------

/** What makes an audit line this contest's: its target is one of the contest's ids, or its detail names the contest. */
export interface AuditAbout {
  readonly contestId: string;
  readonly examId: string;
  /** The contest's attempts, registrations, submissions, cases and anything else a line can target. */
  readonly ids: ReadonlySet<string>;
}

export function concernsContest(record: AuditRecord, about: AuditAbout): boolean {
  if (record.target !== null && (record.target === about.contestId || record.target === about.examId || about.ids.has(record.target))) return true;
  const detail = record.detail;
  return (
    detail["contestId"] === about.contestId ||
    detail["examId"] === about.examId ||
    (typeof detail["attemptId"] === "string" && about.ids.has(detail["attemptId"]))
  );
}

export function auditTable(records: readonly AuditRecord[], names: Names): Table {
  return [
    ["At (IST)", "Who", "Kind", "Action", "Target", "Detail"],
    ...[...records]
      .sort((a, b) => a.at.localeCompare(b.at))
      .map((r): Cell[] => [
        istTime(r.at),
        r.actorKind === "user" ? names.staff(r.actorId) : (r.actorId ?? r.actorKind),
        r.actorKind,
        r.action,
        r.target ?? "",
        JSON.stringify(r.detail),
      ]),
  ];
}

// --- devices, warnings, pauses (data.zip) --------------------------------------------------------------------------------------------

/** An address and browser as they were (contest_devices.origin_sealed, opened): lane C1b's to unseal, for reviewers. */
export interface ExportOrigin {
  readonly ip: string;
  readonly userAgent: string;
  readonly firstSeenAt: string;
}

export interface AttemptDevices {
  readonly attemptId: string;
  readonly devices: readonly DeviceRecord[];
  /** Null when they cannot be read: not unsealed by this server yet, or erased. */
  readonly origins: readonly ExportOrigin[] | null;
}

/**
 * Each device an attempt ran on (its hashes, state and last report), then each address and browser it came from as
 * they were. The addresses are for the people who may see evidence; erased ones are gone.
 */
export function devicesTable(attempts: readonly AttemptDevices[], names: Names): Table {
  const rows: Cell[][] = [];
  for (const a of attempts) {
    for (const d of a.devices) {
      rows.push([
        a.attemptId,
        names.candidate(a.attemptId),
        "device",
        d.state,
        istTime(d.firstSeenAt),
        istTime(d.lastSeenAt),
        "",
        "",
        d.ipHmac,
        d.uaHash,
        d.switches,
        istTime(d.supersededAt),
        flat(d.status as Readonly<Record<string, unknown>> | null),
      ]);
    }
    for (const o of a.origins ?? [])
      rows.push([a.attemptId, names.candidate(a.attemptId), "address", "", istTime(o.firstSeenAt), "", o.ip, o.userAgent, "", "", null, "", ""]);
  }
  return [
    [
      "Attempt id",
      "Display name",
      "Record",
      "State",
      "First seen (IST)",
      "Last seen (IST)",
      "IP address",
      "Browser (User-Agent)",
      "IP HMAC",
      "Browser hash",
      "Switches",
      "Superseded (IST)",
      "Last report",
    ],
    ...rows,
  ];
}

export function warningsTable(warnings: readonly WarningRecord[], names: Names): Table {
  return [
    ["Id", "Attempt id", "Display name", "Ready message", "Message", "Sent by", "Sent (IST)", "Read (IST)"],
    ...[...warnings]
      .sort((a, b) => a.sentAt.localeCompare(b.sentAt))
      .map((w): Cell[] => [
        w.id,
        w.attemptId,
        names.candidate(w.attemptId),
        w.preset ?? "",
        w.message,
        names.staff(w.sentBy),
        istTime(w.sentAt),
        istTime(w.ackedAt),
      ]),
  ];
}

export function pausesTable(pauses: readonly PauseRecord[], names: Names): Table {
  const minutes = (p: PauseRecord): Cell => {
    const from = msOf(p.startedAt);
    const to = msOf(p.endedAt);
    return from === null || to === null ? null : Math.round((to - from) / 6_000) / 10;
  };
  return [
    ["Id", "Whom", "Attempt id", "Display name", "Started (IST)", "Ended (IST)", "Minutes", "Reason", "Started by", "Ended by"],
    ...[...pauses]
      .sort((a, b) => a.startedAt.localeCompare(b.startedAt))
      .map((p): Cell[] => [
        p.id,
        p.attemptId === null ? "whole contest" : "one candidate",
        p.attemptId ?? "",
        names.candidate(p.attemptId),
        istTime(p.startedAt),
        istTime(p.endedAt),
        minutes(p),
        p.reason,
        names.staff(p.startedBy),
        names.staff(p.endedBy),
      ]),
  ];
}

// --- the contest itself (README, manifest, the PDF) --------------------------------------------------------------------------------

/** A line about the contest for a file's first lines: title, when (IST), scoring, rated or not. */
export function contestLine(contest: Pick<ContestRecord, "title" | "slug" | "startsAt" | "endsAt" | "scoring" | "rated" | "preset">): string {
  return `${contest.title} (${contest.slug}): ${istTime(contest.startsAt)} to ${istTime(contest.endsAt)} IST, ${contest.scoring.toUpperCase()}, ${contest.rated ? "rated" : "unrated"}, ${contest.preset} proctoring`;
}

/** The problems, in the contest's order. */
export function problemsTable(problems: readonly ContestProblemRecord[]): Table {
  return [
    ["Problem", "Question id", "Points", "Groups", "Checked (IST)", "Copied from"],
    ...[...problems]
      .sort((a, b) => a.position - b.position)
      .map((p): Cell[] => [
        p.letter,
        p.questionId,
        p.points,
        p.groups.map((g) => `${g.label} ${g.points} pts tests ${g.from}-${g.to}`).join("; "),
        istTime(p.checkedAt),
        p.sourceProblemId ?? "written in the contest",
      ]),
  ];
}
