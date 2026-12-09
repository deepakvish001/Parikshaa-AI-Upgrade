import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import sharp from "sharp";
import { getDocumentProxy } from "unpdf";
import { describe, expect, it } from "vitest";
import { orgId, type AttemptId, type LedgerEntry } from "@parikshaa/core";
import { ERASED } from "@parikshaa/store";
import { Names, type ExportEvent } from "./contest-csv.js";
import { codeOfSubmission, playbackOf, type ExportPhoto } from "./contest-downloads.js";
import {
  codeAllotment,
  drawContestReport,
  gatherReport,
  ledgerFacts,
  REPORT_BYTES,
  REPORT_CODE_LINES,
  REPORT_EVENTS,
  REPORT_PHOTO_BYTES,
  REPORT_PHOTOS,
  stripOf,
  timelineOf,
  type ContestReportData,
  type ReportSubmission,
} from "./contest-report.js";
import { contestRecord, CPP_SOURCE, exportFixture, registrations, submissions } from "./testing/contest-exports.js";

/**
 * One candidate's report (docs/learn/CONTEST.md §5.12; lane C5a): what goes in it, what is left for the photos
 * export, and that it says what was recorded and no more.
 */

const ORG = orgId("org-a");
const photo = (id: string, kind: string, minute: number, trigger: string | null = "interval", bytes: number | null = 30_000): ExportPhoto => ({
  id,
  kind,
  takenAt: new Date(Date.UTC(2026, 11, 8, 8, minute)).toISOString(),
  trigger,
  bytes,
});

const textOf = async (bytes: Uint8Array): Promise<string> => {
  const doc = await getDocumentProxy(new Uint8Array(bytes), { stopAtErrors: false });
  let text = "";
  for (let i = 1; i <= doc.numPages; i++)
    text += `${(await (await doc.getPage(i)).getTextContent()).items.map((item) => ("str" in item ? item.str : "")).join(" ")}\n`;
  return text;
};

describe("the report's pieces", () => {
  it("keeps one photo of each kind per ten minutes, every one an event took, and the room scan; identity photos apart", () => {
    const strip = stripOf([
      photo("s", "selfie", 0, null),
      photo("w1", "snapshot", 1),
      photo("w2", "snapshot", 5),
      photo("w3", "snapshot", 12),
      photo("e1", "snapshot", 13, "event:no_face"),
      photo("sc1", "screen", 2),
      photo("sc2", "screen", 4),
      photo("r1", "room", 0, null),
      photo("r2", "room", 0, null),
    ]);
    // Oldest first, whatever order they came in.
    expect(strip.map((p) => p.id)).toEqual(["r1", "r2", "w1", "sc1", "w3", "e1"]);
    expect(stripOf(Array.from({ length: 300 }, (_, i) => photo(`e${i}`, "snapshot", i, "event:blur")))).toHaveLength(REPORT_PHOTOS);
  });

  it("samples the strip over the whole attempt: photos a page labels by the hundred in its first minute push nothing out", () => {
    const second = (s: number) => new Date(Date.UTC(2026, 11, 8, 8, 0, s)).toISOString();
    const flood: ExportPhoto[] = [];
    // 60 webcam and 60 screen photos "an event took", all in the first minute.
    for (let i = 0; i < 60; i++) {
      flood.push({ id: `fw${i}`, kind: "snapshot", takenAt: second(i), trigger: "event:blur", bytes: 30_000 });
      flood.push({ id: `fs${i}`, kind: "screen", takenAt: second(i), trigger: "event:blur", bytes: 30_000 });
    }
    // Then two hours of interval photos, one a minute, webcam and screen in turn.
    for (let i = 0; i < 120; i++) flood.push(photo(`iv${i}`, i % 2 === 0 ? "snapshot" : "screen", i + 1));
    const strip = stripOf(flood);
    expect(strip.length).toBeLessThanOrEqual(REPORT_PHOTOS);
    // Every ten minutes of the attempt has its webcam and its screen photo.
    const slots = new Set(strip.filter((p) => p.id.startsWith("iv") || p.id.startsWith("f")).map((p) => `${p.kind}:${Math.floor(Date.parse(p.takenAt) / 600_000)}`));
    for (let slot = 0; slot < 12; slot++)
      for (const kind of ["snapshot", "screen"]) expect(slots.has(`${kind}:${Math.floor(Date.UTC(2026, 11, 8, 8, slot * 10) / 600_000)}`), `${kind} ${slot}`).toBe(true);
    expect(strip.at(-1)!.takenAt >= new Date(Date.UTC(2026, 11, 8, 9, 50)).toISOString()).toBe(true);
    // The flood keeps a few of each kind for its ten minutes, no more.
    expect(strip.filter((p) => p.id.startsWith("fw")).length).toBeLessThanOrEqual(4);
    expect(strip.filter((p) => p.id.startsWith("fs")).length).toBeLessThanOrEqual(4);
    // Oldest first.
    expect([...strip].sort((a, b) => a.takenAt.localeCompare(b.takenAt))).toEqual(strip);
  });

  it("thins a long timeline evenly by kind: a rare kind keeps every row, a flooded one its share, all in order", () => {
    const events: ExportEvent[] = Array.from({ length: 10_000 }, (_, i) => ({
      attemptId: "a1",
      id: `e${i}`,
      kind: i % 1000 === 7 ? "second_screen" : i % 3 === 0 ? "blur" : "code_run",
      at: new Date(Date.UTC(2026, 11, 8, 8, 0, 0, i * 500)).toISOString(),
      source: "page",
      detail: null,
    }));
    expect(timelineOf(events.slice(0, 50))).toHaveLength(50);
    const shown = timelineOf(events);
    expect(shown).toHaveLength(REPORT_EVENTS);
    expect(shown.filter((e) => e.kind === "second_screen")).toHaveLength(10);
    const blur = shown.filter((e) => e.kind === "blur").length;
    const run = shown.filter((e) => e.kind === "code_run").length;
    expect(Math.abs(blur - run)).toBeLessThanOrEqual(1);
    // In the server's order, and the flooded kind spread to the attempt's end.
    expect(shown.map((e) => Number(e.id.slice(1)))).toEqual([...shown.map((e) => Number(e.id.slice(1)))].sort((a, b) => a - b));
    expect(Number(shown.at(-1)!.id.slice(1))).toBeGreaterThan(9_900);
  });

  it("gives the code's room to each problem's last program and every accepted one first", () => {
    const code = Array.from({ length: 300 }, (_, i) => `line ${i}`).join("\n");
    const list: ReportSubmission[] = Array.from({ length: 40 }, (_, i) => ({
      record: { ...submissions[0]!, id: `s${i}`, seq: i, letter: i < 20 ? "A" : "B", verdict: i === 3 ? "accepted" : "wrong_answer" },
      code,
    }));
    const allotted = codeAllotment(list, 120);
    const total = [...allotted.values()].reduce((sum, n) => sum + n, 0);
    expect(total).toBe(REPORT_CODE_LINES);
    // A's accepted (#4), A's last (#20) and B's last (#40) have all their lines.
    for (const id of ["s3", "s19", "s39"]) expect(allotted.get(id)).toBe(300);
    // The others share what is left, in order: the first ones whole, the last ones none.
    expect(allotted.get("s0")).toBe(300);
    expect(allotted.get("s38") ?? 0).toBe(0);
  });

  it("reads the consent, the identity review, start, end, more time and a void from the ledger", () => {
    const a = "a1" as AttemptId;
    const ledger: LedgerEntry[] = [
      { seq: 0, timestamp: 1, prevHash: "", hash: "", event: { type: "consent_given", attemptId: a, noticeVersion: 2, noticeHash: "h" } },
      { seq: 1, timestamp: 2, prevHash: "", hash: "", event: { type: "attempt_started", attemptId: a, examId: "e1" as never, candidateId: "c" as never } },
      { seq: 2, timestamp: 3, prevHash: "", hash: "", event: { type: "attempt_submitted", attemptId: a } },
      {
        seq: 3,
        timestamp: 4,
        prevHash: "",
        hash: "",
        event: { type: "attempt_reopened", attemptId: a, extraMs: 600_000, reason: "Power cut", decidedBy: { userId: "u", name: "Inv" } },
      },
      { seq: 4, timestamp: 5, prevHash: "", hash: "", event: { type: "attempt_voided", attemptId: a, reason: "Proxy" } },
    ];
    const facts = ledgerFacts(ledger);
    expect(facts).toMatchObject({
      startedAt: 2,
      submittedAt: null,
      consent: { version: 2, hash: "h" },
      voided: { at: 5, reason: "Proxy", by: null },
      identity: null,
    });
    expect(facts.extensions).toEqual([{ at: 4, minutes: 10, reason: "Reopened: Power cut", by: "Inv" }]);
  });

  it("finds a submission's program in the ledger by its hash, and never one with another hash, even at its time", async () => {
    const { source } = await exportFixture(ORG);
    const ledger = await source.ledger(ORG, "a1");
    expect(codeOfSubmission(ledger, submissions[1]!)).toBe(CPP_SOURCE);
    // The same program committed at another time is still the program.
    expect(codeOfSubmission(ledger, { ...submissions[1]!, at: "2026-12-08T10:00:00.000Z" })).toBe(CPP_SOURCE);
    // At its time, but with another hash: not the program that was judged.
    expect(codeOfSubmission(ledger, { ...submissions[1]!, codeSha256: "0".repeat(64) })).toBeNull();
    expect(codeOfSubmission([], submissions[0]!)).toBeNull();
  });

  it("says an erased candidate's program is not in the record, not that it was \"[erased]\"", async () => {
    const { source } = await exportFixture(ORG);
    // After erasure the ledger keeps the entries, each sealed answer opened as "[erased]".
    const erased = (await source.ledger(ORG, "a1")).map((entry) =>
      entry.event.type === "answer_submitted" ? { ...entry, event: { ...entry.event, response: { ...entry.event.response, answer: ERASED } } } : entry,
    );
    for (const s of submissions.filter((s) => s.attemptId === "a1")) expect(codeOfSubmission(erased, s), s.id).toBeNull();
    // Even when the program was the word itself.
    const word = { ...submissions[1]!, codeSha256: createHash("sha256").update(ERASED).digest("hex") };
    expect(codeOfSubmission(erased, word)).toBeNull();

    const names = new Names(registrations, await source.staff(ORG));
    const data = await gatherReport({ ...source, ledger: async () => erased }, { orgId: ORG, contest: contestRecord, registration: registrations[0]!, names, issuedAt: 0 });
    expect(data.submissions.map((s) => s.code)).toEqual([null, null]);
    const text = await textOf(drawContestReport(data).bytes);
    expect(text.match(/The program is not in the record/g)).toHaveLength(2);
    expect(text).not.toContain("[erased]");
  });

  it("puts each question's editor changes together, skipping a batch that is not a list", () => {
    const ops = playbackOf([
      { questionId: "q1", batch: '[{"t":1,"at":0,"del":0,"ins":"a"}]' },
      { questionId: "q1", batch: "not json" },
      { questionId: "q1", batch: '{"t":2}' },
      { questionId: "q1", batch: '[{"t":3,"at":1,"del":0,"ins":"b"}]' },
    ]);
    expect(ops.get("q1")?.map((op) => op.ins)).toEqual(["a", "b"]);
  });
});

describe("the report", () => {
  it("carries the person, the record, the photos, the timeline, the code, the pairs and the case", async () => {
    const { source } = await exportFixture(ORG);
    const names = new Names(registrations, await source.staff(ORG));
    const data = await gatherReport(source, { orgId: ORG, contest: contestRecord, registration: registrations[0]!, names, issuedAt: Date.UTC(2026, 11, 9, 6) });
    expect(data.photos.map((p) => p.id)).toEqual(["m1", "m4", "m3"]);
    expect(data.photosLeftOut).toBe(1);
    expect(data.photoCounts).toEqual({ selfie: 1, id: 1, snapshot: 3, screen: 1 });
    expect(data.submissions.map((s) => s.code === null)).toEqual([false, false]);
    expect(data.pairs).toHaveLength(1);
    expect(data.pairs[0]).toMatchObject({ mine: "a", other: '=HYPERLINK("http://x")/../CON' });
    const drawn = drawContestReport(data);
    expect(drawn.photos).toBe(3);
    if (process.env["CONTEST_REPORT_OUT"] !== undefined) writeFileSync(process.env["CONTEST_REPORT_OUT"], drawn.bytes);
    const text = await textOf(drawn.bytes);
    for (const expected of [
      "Contest candidate report",
      "Asha Rao",
      "notice version 2",
      "fullscreen_exit",
      "Keep your eyes on your screen.",
      "A #2",
      "accepted",
      "Two faces in the webcam",
      "1 more are in the photos export",
    ]) {
      expect(text, expected).toContain(expected);
    }
    // Every page says what the record is, and is numbered.
    expect(text.match(/observations for a person to weigh/g)!.length).toBe(drawn.pages);
    expect(text).toContain(`1 of ${drawn.pages}`);
  });

  it("says plainly when the address cannot be read here, and when a candidate has no photos or code", async () => {
    const { source } = await exportFixture(ORG, { origins: false });
    const names = new Names(registrations, await source.staff(ORG));
    const data = await gatherReport(source, { orgId: ORG, contest: contestRecord, registration: registrations[1]!, names, issuedAt: 0 });
    expect(data.selfie).toBeNull();
    expect(data.devices.origins).toBeNull();
    const text = await textOf(drawContestReport(data).bytes);
    expect(text).toContain("cannot be read on this server");
    expect(text).toContain("No selfie was taken");
    expect(text).toContain("The program is not in the record");
  });

  /** The fixture's report for a1, with an attempt as heavy as a page can make it. */
  const heavy = async (): Promise<ContestReportData> => {
    const { source } = await exportFixture(ORG);
    const names = new Names(registrations, await source.staff(ORG));
    const data = await gatherReport(source, { orgId: ORG, contest: contestRecord, registration: registrations[0]!, names, issuedAt: 0 });
    // The largest detail a page may send (C1b: 8 keys of 32 letters, values of 80), on 10,000 events.
    const detail: Record<string, string> = {};
    for (let k = 0; k < 8; k++) detail[`${"k".repeat(31)}${k}`] = "v".repeat(80);
    const events: ExportEvent[] = Array.from({ length: 10_000 }, (_, i) => ({
      attemptId: "a1",
      id: `e${i}`,
      kind: i % 50 === 0 ? "blur" : "code_run",
      at: new Date(Date.UTC(2026, 11, 8, 8, 0, 0, i * 700)).toISOString(),
      source: "page",
      detail,
    }));
    // 50 submissions on each of six problems, each of 450 long lines.
    const code = Array.from({ length: 450 }, (_, i) => `int line${i} = ${i}; // ${"x".repeat(60)}`).join("\n");
    const many: ReportSubmission[] = Array.from({ length: 300 }, (_, i) => ({ record: { ...submissions[0]!, id: `s${i}`, seq: i, letter: "ABCDEF"[i % 6]! }, code }));
    return { ...data, events, submissions: many };
  };

  it("draws the heaviest attempt quickly and small, and says what is left to the exports", async () => {
    const data = await heavy();
    const started = performance.now();
    const drawn = drawContestReport(data);
    // It was a minute before: a timeline row cut one letter at a time, and every row and line drawn.
    expect(performance.now() - started).toBeLessThan(8_000);
    expect(drawn.bytes.length).toBeLessThan(2 * 1024 * 1024);
    const text = await textOf(drawn.bytes);
    expect(text).toContain(`Below: ${REPORT_EVENTS} of 10000 events`);
    expect(text).toContain("blur 200");
    expect(text).toContain("more lines in the code export");
    expect(text).toContain("The program is in the code export");
  }, 60_000);

  it("keeps under 10 MB with its photos: the timeline and code stop where the room ends, and say so", async () => {
    const data = await heavy();
    // Photos of most of a megabyte each, all different, leave little room for the text.
    const photos = await Promise.all(
      Array.from({ length: 11 }, async (_, i) => ({
        id: `big${i}`,
        kind: "snapshot",
        takenAt: new Date(Date.UTC(2026, 11, 8, 8, i * 10)).toISOString(),
        trigger: "interval",
        bytes: null,
        image: new Uint8Array(
          await sharp({ create: { width: 1000, height: 750, channels: 3, background: "#888", noise: { type: "gaussian", mean: 128 + i, sigma: 80 } } })
            .jpeg({ quality: 97 })
            .toBuffer(),
        ),
      })),
    );
    const photoBytes = photos.reduce((sum, p) => sum + p.image.length, 0);
    expect(photoBytes).toBeGreaterThan(REPORT_BYTES - 1024 * 1024);
    expect(photoBytes).toBeLessThan(REPORT_BYTES);
    const drawn = drawContestReport({ ...data, photos });
    expect(drawn.photos).toBe(11);
    expect(drawn.bytes.length).toBeLessThan(REPORT_BYTES);
    const text = await textOf(drawn.bytes);
    expect(text.match(/The rest is in the ZIP exports/g)).toHaveLength(1);
    expect(text).toMatch(/\d+ more submissions are in submissions\.csv and the code export/);
    // What comes after still does: the pairs and the case.
    expect(text).toContain("Two faces in the webcam");
  }, 60_000);

  it("stops adding photos at its size, and says how many more there are", async () => {
    const { source } = await exportFixture(ORG);
    const big = new Uint8Array(REPORT_PHOTO_BYTES / 2);
    const photos = Array.from({ length: 5 }, (_, i) => photo(`b${i}`, "snapshot", i * 11, "interval", null));
    const heavy = { ...source, photos: async () => photos, photo: async () => big };
    const names = new Names(registrations, await source.staff(ORG));
    const data = await gatherReport(heavy, { orgId: ORG, contest: contestRecord, registration: registrations[0]!, names, issuedAt: 0 });
    expect(data.photos).toHaveLength(2);
    expect(data.photosLeftOut).toBe(3);
  });
});
