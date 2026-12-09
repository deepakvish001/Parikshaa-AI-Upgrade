import type { LedgerEntry, OrgId } from "@parikshaa/core";
import type { ContestRecord, ContestSubmissionRecord, PairRecord, StaffRegistrationRecord, WarningRecord } from "@parikshaa/store";
import { contestLine, flat, istTime, type AttemptDevices, type CaseWithAppeal, type ExportEvent, type Names } from "./contest-csv.js";
import type { ContestExportSource, ExportPhoto } from "./contest-downloads.js";
import { codeOfSubmission } from "./contest-downloads.js";
import { A4, fit, monoWrap, Page, pdf, wrap, type Rgb } from "./pdf.js";

/**
 * One candidate's report as a PDF (docs/learn/CONTEST.md §5.12, §5.2 #47; lane C5a): who they are (the selfie and the
 * photo ID beside their account's name, the identity review, the consent), the devices and the address and browser
 * as they were, a strip of their photos with the times, every event, every submission with its tests and its code,
 * the similarity pairs and the integrity cases with each step and appeal.
 *
 * For the people who may see evidence (contest:export_evidence). It says what was recorded; what was observed is for
 * a person to weigh, and the report says so on every page.
 */

/** Photos in the report at most, by size: the rest are in the photos export, and the report says how many. */
export const REPORT_PHOTO_BYTES = 8 * 1024 * 1024;
/** Photos in the strip at most, whatever their size. */
export const REPORT_PHOTOS = 96;
/** A program's lines shown before saying how many more are in the code ZIP. */
const CODE_LINES = 400;
/** The strip keeps one photo of each kind per this many minutes, and every photo an event took. */
const STRIP_EVERY_MS = 10 * 60_000;

export interface ReportPhoto extends ExportPhoto {
  readonly image: Uint8Array;
}

export interface ReportSubmission {
  readonly record: ContestSubmissionRecord;
  /** Null: the program is not in the record (erased, or never committed). */
  readonly code: string | null;
}

export interface ReportPair extends PairRecord {
  /** The other side's display name, and whether this candidate is side A. */
  readonly other: string;
  readonly mine: "a" | "b";
}

/** What the attempt's ledger says about the person: the consent, the identity review, start, end, a void. */
export interface LedgerFacts {
  readonly startedAt: number | null;
  readonly submittedAt: number | null;
  readonly voided: { readonly at: number; readonly reason: string; readonly by: string | null } | null;
  readonly consent: { readonly at: number; readonly version: number; readonly hash: string } | null;
  readonly identity: { readonly at: number; readonly outcome: string; readonly reason: string; readonly by: string } | null;
  readonly extensions: readonly { readonly at: number; readonly minutes: number; readonly reason: string; readonly by: string }[];
}

export interface ContestReportData {
  readonly organisation: string;
  readonly contest: Pick<ContestRecord, "id" | "title" | "slug" | "startsAt" | "endsAt" | "scoring" | "rated" | "preset">;
  readonly registration: StaffRegistrationRecord;
  readonly attemptId: string;
  readonly issuedAt: number;
  readonly ledger: LedgerFacts;
  readonly selfie: Uint8Array | null;
  readonly idPhoto: Uint8Array | null;
  readonly devices: AttemptDevices;
  /** The strip, oldest first. */
  readonly photos: readonly ReportPhoto[];
  /** Photos of the attempt by kind, all of them. */
  readonly photoCounts: Readonly<Record<string, number>>;
  /** Photos left out of the strip for room. */
  readonly photosLeftOut: number;
  readonly events: readonly ExportEvent[];
  readonly warnings: readonly WarningRecord[];
  readonly submissions: readonly ReportSubmission[];
  readonly pairs: readonly ReportPair[];
  readonly cases: readonly CaseWithAppeal[];
  readonly staff: (id: string | null) => string;
}

/** What the ledger says, read once. */
export function ledgerFacts(ledger: readonly LedgerEntry[]): LedgerFacts {
  let startedAt: number | null = null;
  let submittedAt: number | null = null;
  let voided: LedgerFacts["voided"] = null;
  let consent: LedgerFacts["consent"] = null;
  let identity: LedgerFacts["identity"] = null;
  const extensions: { at: number; minutes: number; reason: string; by: string }[] = [];
  for (const { event, timestamp } of ledger) {
    switch (event.type) {
      case "attempt_started":
        startedAt ??= timestamp;
        break;
      case "attempt_submitted":
        submittedAt = timestamp;
        break;
      case "attempt_reopened":
        submittedAt = null;
        extensions.push({ at: timestamp, minutes: Math.round(event.extraMs / 60_000), reason: `Reopened: ${event.reason}`, by: event.decidedBy.name });
        break;
      case "time_extended":
        extensions.push({ at: timestamp, minutes: Math.round(event.extraMs / 60_000), reason: event.reason, by: event.decidedBy.name });
        break;
      case "attempt_voided":
        voided = { at: timestamp, reason: event.reason, by: event.decidedBy?.name ?? null };
        break;
      case "consent_given":
        consent = { at: timestamp, version: event.noticeVersion, hash: event.noticeHash };
        break;
      case "identity_reviewed":
        identity = { at: timestamp, outcome: event.outcome, reason: event.reason, by: event.decidedBy.name };
        break;
      default:
        break;
    }
  }
  return { startedAt, submittedAt, voided, consent, identity, extensions };
}

/**
 * The strip: every photo an event took, and one of each kind per ten minutes, oldest first; identity photos are on
 * the first page instead. At most {@link REPORT_PHOTOS}.
 */
export function stripOf(photos: readonly ExportPhoto[]): readonly ExportPhoto[] {
  const seen = new Set<string>();
  const strip = [...photos]
    .sort((a, b) => a.takenAt.localeCompare(b.takenAt))
    .filter((p) => {
      if (p.kind === "selfie" || p.kind === "id") return false;
      if (p.kind === "room" || (p.trigger !== null && p.trigger.startsWith("event:"))) return true;
      const slot = `${p.kind}:${Math.floor(Date.parse(p.takenAt) / STRIP_EVERY_MS)}`;
      if (seen.has(slot)) return false;
      seen.add(slot);
      return true;
    });
  return strip.slice(0, REPORT_PHOTOS);
}

const latest = (photos: readonly ExportPhoto[], kind: string): ExportPhoto | undefined => photos.filter((p) => p.kind === kind).at(-1);

/** Everything the report shows, read through the export's source. */
export async function gatherReport(
  source: ContestExportSource,
  what: {
    readonly orgId: OrgId;
    readonly contest: ContestRecord;
    readonly registration: StaffRegistrationRecord;
    readonly names: Names;
    readonly issuedAt: number;
  },
): Promise<ContestReportData> {
  const { orgId, contest, registration, names } = what;
  const attemptId = registration.attemptId!;
  const [ledger, photos, devices, events, warnings, submissions, cases, pairs] = await Promise.all([
    source.ledger(orgId, attemptId),
    source.photos(orgId, attemptId),
    source.devices(orgId, attemptId),
    source.events(orgId, attemptId, 10_001),
    source.warnings(orgId, attemptId),
    source.submissions(orgId, contest.id),
    source.cases(orgId, { contestId: contest.id, attemptId }),
    source.pairs(orgId, contest.id),
  ]);
  const own = submissions.filter((s) => s.attemptId === attemptId);
  const ownIds = new Set(own.map((s) => s.id));
  const attemptOf = new Map(submissions.map((s) => [s.id, s.attemptId]));

  const selfie = latest(photos, "selfie");
  const id = latest(photos, "id");
  const [selfieBytes, idBytes] = await Promise.all([
    selfie === undefined ? null : source.photo(orgId, attemptId, selfie.id),
    id === undefined ? null : source.photo(orgId, attemptId, id.id),
  ]);

  const strip: ReportPhoto[] = [];
  let used = (selfieBytes?.length ?? 0) + (idBytes?.length ?? 0);
  const chosen = stripOf(photos);
  for (const photo of chosen) {
    if (photo.bytes !== null && used + photo.bytes > REPORT_PHOTO_BYTES) break;
    const image = await source.photo(orgId, attemptId, photo.id);
    if (image === null) continue;
    if (used + image.length > REPORT_PHOTO_BYTES) break;
    used += image.length;
    strip.push({ ...photo, image });
  }
  const photoCounts: Record<string, number> = {};
  for (const p of photos) photoCounts[p.kind] = (photoCounts[p.kind] ?? 0) + 1;

  return {
    organisation: await source.organisation(orgId),
    contest,
    registration,
    attemptId,
    issuedAt: what.issuedAt,
    ledger: ledgerFacts(ledger),
    selfie: selfieBytes,
    idPhoto: idBytes,
    devices,
    photos: strip,
    photoCounts,
    photosLeftOut: photos.filter((p) => p.kind !== "selfie" && p.kind !== "id").length - strip.length,
    events,
    warnings,
    submissions: own.map((record) => ({ record, code: codeOfSubmission(ledger, record) })),
    pairs: pairs
      .filter((p) => ownIds.has(p.a) || ownIds.has(p.b))
      .map((p) => {
        const mine = ownIds.has(p.a) ? "a" : "b";
        return { ...p, mine, other: names.candidate(attemptOf.get(mine === "a" ? p.b : p.a) ?? null) || "another candidate" };
      }),
    cases,
    staff: (staffId) => names.staff(staffId),
  };
}

// --- drawing ---------------------------------------------------------------------------------------------------------------------

const BRAND: Rgb = [0.15, 0.25, 0.62];
const MUTED: Rgb = [0.42, 0.45, 0.52];
const SOFT: Rgb = [0.95, 0.96, 0.98];
const BAD: Rgb = [0.7, 0.12, 0.12];

/** An event's detail for a reader: the page's own clock as an IST time, the rest as it is. */
function eventDetail(detail: ExportEvent["detail"]): string {
  if (detail === null) return "";
  const { clientAt, ...rest } = detail;
  const page = typeof clientAt === "number" || typeof clientAt === "string" ? istTime(clientAt) : "";
  return [flat(rest), page === "" ? "" : `page's clock ${page.slice(11)}`].filter((part) => part !== "").join("; ");
}

const KIND_NAMES: Readonly<Record<string, string>> = { snapshot: "Webcam", screen: "Screen", phone: "Phone", room: "Room", selfie: "Selfie", id: "Photo ID" };
const IDENTITY_OUTCOMES: Readonly<Record<string, string>> = { verified: "Matched", rejected: "Did not match" };

/**
 * The report on A4. Page one is the person: identity, the record of the attempt, devices and addresses; the photo
 * strip comes next, then the timeline, the submissions with their code, the pairs and the cases.
 */
export function drawContestReport(data: ContestReportData): { readonly bytes: Uint8Array; readonly pages: number; readonly photos: number } {
  const margin = 40;
  const right = A4.width - margin;
  const width = right - margin;
  const bottom = A4.height - 56;
  const pages: Page[] = [];
  let page = new Page();
  pages.push(page);
  let y = 0;
  const newPage = () => {
    page = new Page();
    pages.push(page);
    y = margin;
  };
  const room = (needed: number) => {
    if (y + needed > bottom) newPage();
  };
  const heading = (text: string) => {
    room(44);
    y += 6;
    page.text(margin, y, text, { size: 12, bold: true, color: BRAND });
    y += 20;
  };
  const line = (text: string, options: { size?: number; bold?: boolean; color?: Rgb; indent?: number } = {}) => {
    const size = options.size ?? 9;
    const indent = options.indent ?? 0;
    for (const part of wrap(text, width - indent, size, options.bold ?? false)) {
      room(size + 4);
      page.text(margin + indent, y, part, {
        size,
        ...(options.bold === undefined ? {} : { bold: options.bold }),
        ...(options.color === undefined ? {} : { color: options.color }),
      });
      y += size + 4;
    }
  };
  const fact = (label: string, value: string, x: number, labelWidth = 96) => {
    for (const [i, part] of wrap(value === "" ? "-" : value, right - x - labelWidth, 9).entries()) {
      room(13);
      if (i === 0) page.text(x, y, label, { size: 8.5, color: MUTED });
      page.text(x + labelWidth, y, part, { size: 9 });
      y += 13;
    }
  };

  const r = data.registration;
  // --- page one: the person ---
  page.box(0, 0, A4.width, 78, BRAND);
  page.text(margin, 22, fit(data.organisation === "" ? "Proctored contest" : data.organisation, width - 120, 15, true), {
    size: 15,
    bold: true,
    color: [1, 1, 1],
  });
  page.text(margin, 46, "Contest candidate report: evidence, for the people who review it", { size: 10, color: [0.86, 0.89, 1] });
  page.text(right, 26, "Parikshaa", { size: 12, bold: true, color: [1, 1, 1], align: "right" });
  y = 94;
  page.text(margin, y, fit(data.contest.title, width, 14, true), { size: 14, bold: true });
  y += 20;
  line(contestLine(data.contest), { size: 8.5, color: MUTED });
  y += 6;

  const photoTop = y;
  const photoW = 128;
  const photoH = 96;
  const idPlaceholder = "No photo ID here: it is not a JPEG, or none was taken. See the photos export.";
  if (data.selfie === null) page.image(margin, photoTop, photoW, photoH, new Uint8Array(), "No selfie was taken");
  else page.image(margin, photoTop, photoW, photoH, data.selfie, "The selfie is not a JPEG: see the photos export");
  if (data.idPhoto === null) page.image(margin + photoW + 10, photoTop, photoW, photoH, new Uint8Array(), idPlaceholder);
  else page.image(margin + photoW + 10, photoTop, photoW, photoH, data.idPhoto, idPlaceholder);
  page.text(margin, photoTop + photoH + 4, "Selfie", { size: 8, color: MUTED });
  page.text(margin + photoW + 10, photoTop + photoH + 4, "Photo ID", { size: 8, color: MUTED });
  const factsX = margin + 2 * photoW + 24;
  y = photoTop;
  const identity = data.ledger.identity;
  for (const [label, value] of [
    ["Display name", r.displayName],
    ["Account name", r.learnerName],
    ["Email", r.learnerEmail],
    ["Attempt", data.attemptId],
    [
      "Identity review",
      identity === null
        ? "Not reviewed"
        : `${IDENTITY_OUTCOMES[identity.outcome] ?? identity.outcome} by ${identity.by}, ${istTime(identity.at)} IST: ${identity.reason}`,
    ],
  ] as const) {
    fact(label, value, factsX, 70);
  }
  y = Math.max(y, photoTop + photoH + 18) + 6;

  heading("The record");
  const ledger = data.ledger;
  fact(
    "Registered",
    `${istTime(r.registeredAt)} IST · ${r.state}${r.state === "disqualified" ? ` by ${data.staff(r.disqualifiedBy)}: ${r.disqualifiedReason ?? ""}` : ""}`,
    margin,
  );
  fact(
    "Eligible as",
    `${r.eligibilityBasis} · adult declared: ${r.adultDeclared ? "yes" : "no"}${r.birthYear === null ? "" : ` · born ${r.birthYear}`}`,
    margin,
  );
  fact("System check", r.checkedAt === null ? "Not done" : `${istTime(r.checkedAt)} IST · ${flat(r.checkResult)}`, margin);
  fact(
    "Consent",
    ledger.consent === null
      ? "Not recorded"
      : `${istTime(ledger.consent.at)} IST · notice version ${ledger.consent.version} · SHA-256 ${ledger.consent.hash.slice(0, 16)}…`,
    margin,
  );
  fact("Started", ledger.startedAt === null ? "Did not start" : `${istTime(ledger.startedAt)} IST`, margin);
  fact("Submitted", ledger.submittedAt === null ? "Not submitted" : `${istTime(ledger.submittedAt)} IST`, margin);
  for (const e of ledger.extensions) fact("More time", `${istTime(e.at)} IST · ${e.minutes} min by ${e.by}: ${e.reason}`, margin);
  if (ledger.voided !== null)
    fact("Set aside", `${istTime(ledger.voided.at)} IST${ledger.voided.by === null ? "" : ` by ${ledger.voided.by}`}: ${ledger.voided.reason}`, margin);

  heading("Devices and addresses");
  if (data.devices.devices.length === 0) line("No device was recorded.", { color: MUTED });
  for (const d of data.devices.devices) {
    line(
      `${d.state} · first ${istTime(d.firstSeenAt)} · last ${istTime(d.lastSeenAt)} IST · address HMAC ${d.ipHmac} · browser hash ${d.uaHash} · ${d.switches} switches`,
    );
  }
  if (data.devices.origins === null)
    line("The address and browser as they were cannot be read on this server (not unsealed here, or erased); the hashes above stay.", { color: MUTED });
  else if (data.devices.origins.length === 0) line("No address was recorded.", { color: MUTED });
  else for (const o of data.devices.origins) line(`${o.ip} · since ${istTime(o.firstSeenAt)} IST · ${o.userAgent}`);

  // --- the photo strip ---
  newPage();
  heading("Photos");
  const counts = Object.entries(data.photoCounts)
    .map(([kind, n]) => `${KIND_NAMES[kind] ?? kind}: ${n}`)
    .join(" · ");
  line(
    `${counts === "" ? "No photos." : counts}. Shown: one of each kind per ten minutes and every photo an event took.${data.photosLeftOut > 0 ? ` ${data.photosLeftOut} more are in the photos export.` : ""}`,
    { color: MUTED },
  );
  y += 4;
  const cols = 4;
  const gap = 8;
  const cellW = (width - gap * (cols - 1)) / cols;
  const cellH = cellW * 0.75;
  data.photos.forEach((photo, i) => {
    const col = i % cols;
    if (col === 0) room(cellH + 26);
    const x = margin + col * (cellW + gap);
    page.image(x, y, cellW, cellH, photo.image, `${KIND_NAMES[photo.kind] ?? photo.kind}: not a JPEG`);
    page.text(x, y + cellH + 3, fit(`${KIND_NAMES[photo.kind] ?? photo.kind} · ${istTime(photo.takenAt).slice(11)}`, cellW, 7.5), { size: 7.5 });
    if (photo.trigger !== null && photo.trigger !== "interval") page.text(x, y + cellH + 12, fit(photo.trigger, cellW, 7), { size: 7, color: BAD });
    if (col === cols - 1 || i === data.photos.length - 1) y += cellH + 24;
  });

  // --- the timeline ---
  heading("Event timeline (server time, IST)");
  if (data.events.length === 0) line("No events.", { color: MUTED });
  for (const e of data.events) {
    room(12);
    page.text(margin, y, istTime(e.at), { size: 7.5, color: MUTED });
    page.text(margin + 86, y, fit(e.kind, 110, 8, true), { size: 8, bold: true });
    page.text(margin + 198, y, e.source, { size: 7.5, color: MUTED });
    page.text(margin + 236, y, fit(eventDetail(e.detail), right - margin - 236, 7.5), { size: 7.5 });
    y += 11;
  }
  if (data.warnings.length > 0) {
    heading("Warnings sent");
    for (const w of data.warnings)
      line(`${istTime(w.sentAt)} IST by ${data.staff(w.sentBy)}: ${w.message} (${w.ackedAt === null ? "not read" : `read ${istTime(w.ackedAt)}`})`);
  }

  // --- submissions ---
  heading("Submissions");
  if (data.submissions.length === 0) line("No submissions.", { color: MUTED });
  const nth = new Map<string, number>();
  for (const { record: s, code } of data.submissions) {
    const n = (nth.get(s.letter) ?? 0) + 1;
    nth.set(s.letter, n);
    room(60);
    page.box(margin, y - 2, width, 15, SOFT);
    page.text(
      margin + 4,
      y + 1,
      fit(
        `${s.letter} #${n} · ${istTime(s.at)} IST · ${s.language} · ${s.verdict}${s.passed === null ? "" : ` · ${s.passed}/${s.total ?? "?"} tests`}${s.score === null ? "" : ` · ${s.score} pts`}`,
        width - 8,
        9,
        true,
      ),
      { size: 9, bold: true },
    );
    y += 18;
    const notes = [
      s.firstFailed === null ? null : `first failed test ${s.firstFailed}`,
      s.stoppedEarly ? "stopped at a failure" : null,
      s.runnerMs === null ? null : `judge ${s.runnerMs} ms`,
      s.maxTimeMs === null ? null : `max ${s.maxTimeMs} ms`,
      s.maxMemoryKb === null ? null : `max ${s.maxMemoryKb} KB`,
      s.afterEnd ? "after the contest's end" : null,
      s.voidedAt === null ? null : `voided ${istTime(s.voidedAt)} by ${data.staff(s.voidedBy)}: ${s.voidReason ?? ""}`,
    ].filter((x): x is string => x !== null);
    if (notes.length > 0) line(notes.join(" · "), { size: 8, color: MUTED });
    if (s.verdicts !== null && s.verdicts !== "") {
      const tests = [...s.verdicts].map((v, i) => `${i + 1}:${v}${s.timesMs?.[i] === undefined ? "" : ` ${s.timesMs[i]}ms`}`).join("  ");
      line(`Tests: ${tests}`, { size: 7.5 });
    }
    if (code === null) line("The program is not in the record (erased, or never committed).", { size: 8, color: MUTED });
    else {
      const lines = monoWrap(code, width - 8, 7);
      for (const text of lines.slice(0, CODE_LINES)) {
        room(9);
        page.text(margin + 8, y, text === "" ? " " : text, { size: 7, mono: true });
        y += 9;
      }
      if (lines.length > CODE_LINES) line(`… ${lines.length - CODE_LINES} more lines in the code export.`, { size: 8, color: MUTED });
    }
    y += 6;
  }

  // --- pairs and cases ---
  heading("Similarity pairs");
  if (data.pairs.length === 0) line("None found.", { color: MUTED });
  for (const p of data.pairs) {
    line(
      `${p.letter} · ${p.kind} · ${Math.round(p.similarity * 100)}% alike (${p.shared} shared) with ${p.other} · ${p.decision}${p.decidedBy === null ? "" : ` by ${data.staff(p.decidedBy)}, ${istTime(p.decidedAt)}: ${p.reason ?? ""}`}`,
    );
  }
  heading("Integrity cases");
  if (data.cases.length === 0) line("None.", { color: MUTED });
  for (const { record: c, appeal } of data.cases) {
    line(
      `${c.kind} · round ${c.round} · ${c.severity} · ${c.state} · opened ${istTime(c.openedAt)} IST by ${c.origin === "person" ? data.staff(c.openedBy) : c.origin}`,
      { bold: true },
    );
    line(c.summary, { indent: 10 });
    if (c.decidedAt !== null) line(`Decided ${istTime(c.decidedAt)} by ${data.staff(c.decidedBy)}: ${c.decisionReason ?? ""}`, { indent: 10 });
    for (const h of c.history)
      line(`Earlier: ${h.outcome} by ${data.staff(h.decidedBy)}, disputed by ${data.staff(h.disputedBy)}: ${h.disputeReason}`, { indent: 10, color: MUTED });
    if (c.countersignedAt !== null) {
      line(
        `Countersigned ${istTime(c.countersignedAt)} by ${data.staff(c.countersignedBy)}${c.countersignedBy === c.decidedBy ? " (single review: one reviewer decided and countersigned)" : ""}`,
        { indent: 10 },
      );
    }
    if (c.notifiedAt !== null) line(`Learner told ${istTime(c.notifiedAt)}; appeal until ${istTime(c.appealDeadline)} IST`, { indent: 10 });
    if (appeal !== null) {
      line(`Appeal ${istTime(appeal.filedAt)}${appeal.late ? " (late)" : ""}: ${appeal.body}`, { indent: 10 });
      if (appeal.outcome !== null)
        line(`Appeal ${appeal.outcome} by ${data.staff(appeal.decidedBy)}, ${istTime(appeal.decidedAt)}: ${appeal.reason ?? ""}`, { indent: 10 });
    }
    if (c.finalAt !== null) line(`Final ${istTime(c.finalAt)} IST`, { indent: 10 });
    y += 4;
  }

  const issued = `Issued ${istTime(data.issuedAt)} IST · What proctoring records are observations for a person to weigh; a case is decided by people.`;
  pages.forEach((p, i) => {
    p.line(margin, A4.height - 44, right, A4.height - 44);
    p.text(margin, A4.height - 38, fit(issued, width - 60, 7), { size: 7, color: MUTED });
    p.text(right, A4.height - 38, `${i + 1} of ${pages.length}`, { size: 7.5, color: MUTED, align: "right" });
  });
  return { bytes: pdf(pages, `Contest report: ${data.registration.displayName} (${data.contest.title})`), pages: pages.length, photos: data.photos.length };
}
