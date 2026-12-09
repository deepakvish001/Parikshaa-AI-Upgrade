import { describe, expect, it } from "vitest";
import { orgId } from "@parikshaa/core";
import { ERASED, NoDataKey, type AuditRecord, type ContestSubmissionRecord, type StaffRegistrationRecord } from "@parikshaa/store";
import { ContestError } from "./contest-errors.js";
import { strFromU8, unzipSync } from "fflate";
import { AUDIT_SCAN, ContestDownloads, contestExportFiles, storeExportSource } from "./contest-downloads.js";
import type { ContestBase } from "./contest-wiring.js";
import type { Actor } from "./staff-auth.js";
import { CPP_SOURCE, exportFixture, registrations, submissions } from "./testing/contest-exports.js";

/**
 * The downloads' reads from the stores, and the service's own rules (docs/learn/CONTEST.md §5.12; lane C5a): every
 * page read, a photo whose key is gone left out rather than failing the file, the audit kept to the contest, and one
 * heavy download per person at a time.
 */

const ORG = orgId("org-a");
const owner: Actor = { kind: "user", id: "u-owner", orgId: ORG, role: "owner", name: "Ravi Owner", email: "ravi@nit.test", totpEnabled: true, twoStep: true };

/** A ContestBase of the few stores the reads use, each a stand-in that records what it was asked. */
function base(parts: Record<string, unknown>): ContestBase {
  return parts as unknown as ContestBase;
}

describe("the reads from the stores", () => {
  it("reads every page of registrations and of submissions, oldest submission first", async () => {
    const many: StaffRegistrationRecord[] = Array.from({ length: 1_203 }, (_, i) => ({ ...registrations[0]!, id: `r${i}`, attemptId: `a${i}` }));
    const subs: ContestSubmissionRecord[] = Array.from({ length: 2_500 }, (_, i) => ({ ...submissions[0]!, id: `s${i}`, seq: i + 1 }));
    const asked: unknown[] = [];
    const source = storeExportSource(
      base({
        stores: {
          contests: {
            registrations: async (_s: unknown, _c: string, page: { page: number; size: number }) => {
              asked.push(page);
              return { rows: many.slice((page.page - 1) * page.size, page.page * page.size), total: many.length };
            },
            // As the store answers after a seq: oldest first, at most `limit`.
            submissions: async (_s: unknown, _c: string, filter: { after: number; limit: number }) =>
              subs.filter((s) => s.seq > filter.after).slice(0, filter.limit),
          },
        },
      }),
    );
    expect((await source.registrations(ORG, "c1")).map((r) => r.id)).toEqual(many.map((r) => r.id));
    expect(asked).toEqual([1, 2, 3].map((page) => ({ page, size: 500 })));
    const read = await source.submissions(ORG, "c1");
    expect(read).toHaveLength(2_500);
    expect(read.map((s) => s.seq)).toEqual(subs.map((s) => s.seq));
  });

  it("reads an event's id, detail and source where the store gives them, and makes do where it does not yet", async () => {
    const source = storeExportSource(
      base({
        proctor: {
          events: async (_s: unknown, attemptId: string) =>
            attemptId === "new"
              ? [{ id: "e9", kind: "devtools", at: "2026-12-08T08:00:00.000Z", source: "page", detail: { how: "size" } }]
              : [{ kind: "tab_hidden", at: "2026-12-08T08:00:00.000Z" }],
          media: async () => [
            { id: "m2", kind: "snapshot", takenAt: "2026-12-08T08:02:00.000Z", sha256: "x" },
            { id: "m1", kind: "screen", takenAt: "2026-12-08T08:01:00.000Z", sha256: "y", trigger: "event:blur", bytes: 1234 },
          ],
        },
      }),
    );
    expect(await source.events(ORG, "new", 10)).toEqual([
      { attemptId: "new", id: "e9", kind: "devtools", at: "2026-12-08T08:00:00.000Z", source: "page", detail: { how: "size" } },
    ]);
    expect(await source.events(ORG, "old", 10)).toEqual([
      { attemptId: "old", id: "old#1", kind: "tab_hidden", at: "2026-12-08T08:00:00.000Z", source: "page", detail: null },
    ]);
    expect(await source.photos(ORG, "a1")).toEqual([
      { id: "m1", kind: "screen", takenAt: "2026-12-08T08:01:00.000Z", trigger: "event:blur", bytes: 1234 },
      { id: "m2", kind: "snapshot", takenAt: "2026-12-08T08:02:00.000Z", trigger: null, bytes: null },
    ]);
  });

  it("leaves out a photo whose attempt was erased, and still fails on anything else", async () => {
    const source = storeExportSource(
      base({
        proctor: {
          open: async (_s: unknown, _a: string, mediaId: string) => {
            if (mediaId === "erased") throw new NoDataKey();
            if (mediaId === "broken") throw new Error("storage down");
            return mediaId === "gone" ? null : { record: {}, image: Buffer.from([1, 2, 3]) };
          },
        },
      }),
    );
    expect(await source.photo(ORG, "a1", "erased")).toBeNull();
    expect(await source.photo(ORG, "a1", "gone")).toBeNull();
    expect(Array.from((await source.photo(ORG, "a1", "ok"))!)).toEqual([1, 2, 3]);
    await expect(source.photo(ORG, "a1", "broken")).rejects.toThrow("storage down");
  });

  it("keeps the contest's audit lines, and says when older ones were not searched", async () => {
    const line = (target: string, detail: Record<string, unknown> = {}): AuditRecord => ({
      at: "2026-12-08T08:00:00.000Z",
      actorKind: "user",
      actorId: "u",
      action: "x",
      target,
      detail,
    });
    let lines: AuditRecord[] = [line("c1"), line("a1"), line("other"), line("x", { contestId: "c1" })];
    const source = storeExportSource(base({ ledger: { listAudit: async (_s: unknown, limit: number) => lines.slice(0, limit) } }));
    const about = { contestId: "c1", examId: "e1", ids: new Set(["a1"]) };
    const first = await source.audit(ORG, about);
    expect(first.records.map((r) => r.target)).toEqual(["c1", "a1", "x"]);
    expect(first.complete).toBe(true);
    lines = Array.from({ length: AUDIT_SCAN }, () => line("other"));
    expect((await source.audit(ORG, about)).complete).toBe(false);
  });

  it("asks for an appeal only of a case that was appealed", async () => {
    const asked: string[] = [];
    const record = (id: string, state: string) => ({ id, state });
    const source = storeExportSource(
      base({
        stores: {
          integrity: {
            cases: async () => [record("k1", "open"), record("k2", "appealed"), record("k3", "upheld"), record("k4", "confirmed")],
            appeal: async (_s: unknown, caseId: string) => {
              asked.push(caseId);
              return { id: `ap-${caseId}` };
            },
          },
        },
      }),
    );
    const cases = await source.cases(ORG, { contestId: "c1" });
    expect(asked).toEqual(["k2", "k3"]);
    expect(cases.map((c) => c.appeal?.id ?? null)).toEqual([null, "ap-k2", "ap-k3", null]);
  });
});

describe("the service", () => {
  it("makes one heavy download per person at a time, and lets the next one through once it is done", async () => {
    const { source } = await exportFixture(ORG);
    let release: () => void = () => undefined;
    const held = new Promise<void>((resolve) => (release = resolve));
    const slow = { ...source, ledger: async (o: typeof ORG, a: string) => (await held, source.ledger(o, a)) };
    const downloads = new ContestDownloads({ source: slow, audit: async () => undefined });
    const first = downloads.archive(owner, "c1", "code");
    await new Promise((resolve) => setTimeout(resolve, 10));
    const second = await downloads.archive(owner, "c1", "data").catch((error: unknown) => error);
    expect(second).toBeInstanceOf(ContestError);
    expect(second).toMatchObject({ status: 429, code: "export_busy" });
    // Someone else is not held up by it.
    const other: Actor = { ...owner, id: "u-reviewer", role: "reviewer" };
    expect((await downloads.table(other, "c1", "registrations")).table).toHaveLength(4);
    release();
    await first;
    await expect(downloads.archive(owner, "c1", "data")).resolves.toMatchObject({ filename: "contest-dec-open-data.zip" });
  });

  /** The fixture with forty candidates who entered, each with `perAttempt` events, and a count of the attempts read. */
  const crowded = async (perAttempt: number, detail: Record<string, string> | null = null) => {
    const { source } = await exportFixture(ORG);
    const many: StaffRegistrationRecord[] = Array.from({ length: 40 }, (_, i) => ({ ...registrations[0]!, id: `r${i}`, attemptId: `a${i}`, displayName: `C${i}` }));
    const read: string[] = [];
    const events = async (_o: unknown, attemptId: string) => {
      read.push(attemptId);
      return Array.from({ length: perAttempt }, (_, i) => ({ attemptId, id: `${attemptId}-${i}`, kind: "blur", at: "2026-12-08T08:00:00.000Z", source: "page", detail }));
    };
    return { source: { ...source, registrations: async () => many, events }, read };
  };

  it("refuses data.zip past the events' rows as soon as it reads them, not after reading every attempt", async () => {
    const { source, read } = await crowded(10);
    const downloads = new ContestDownloads({ source, audit: async () => undefined, maxEventRows: 50 });
    // events.csv and data.zip carry the same events, and are refused alike.
    await expect(downloads.table(owner, "c1", "events")).rejects.toMatchObject({ status: 409, code: "use_export_job" });
    read.length = 0;
    await expect(downloads.archive(owner, "c1", "data")).rejects.toMatchObject({ status: 409, code: "use_export_job", message: expect.stringContaining("data.zip") });
    // Eight attempts are read at a time: 80 events are past 50, and the other 32 attempts are never read.
    expect(read).toHaveLength(8);
    // The code export reads no events.
    await expect(downloads.archive(owner, "c1", "code")).resolves.toMatchObject({ filename: "contest-dec-open-code.zip" });
  });

  it("refuses events whose details a page filled to the limit sooner, by their bytes", async () => {
    const detail: Record<string, string> = {};
    for (let k = 0; k < 8; k++) detail[`${"k".repeat(31)}${k}`] = "v".repeat(80);
    const { source, read } = await crowded(100, detail);
    const downloads = new ContestDownloads({ source, audit: async () => undefined, maxEventBytes: 500_000 });
    // 4,000 events are far below 200,000 rows, but about 4 MB.
    await expect(downloads.table(owner, "c1", "events")).rejects.toMatchObject({ status: 409, code: "use_export_job" });
    expect(read).toHaveLength(8);
    await expect(downloads.archive(owner, "c1", "data")).rejects.toMatchObject({ status: 409, code: "use_export_job" });
    // Within the bytes, both are made.
    const roomy = new ContestDownloads({ source, audit: async () => undefined });
    expect((await roomy.table(owner, "c1", "events")).table).toHaveLength(4_001);
    await expect(roomy.archive(owner, "c1", "data")).resolves.toBeDefined();
  });

  it("refuses an archive at its bytes while the tables are made, before reading the events", async () => {
    const { source, read } = await crowded(10);
    const downloads = new ContestDownloads({ source, audit: async () => undefined, maxArchiveBytes: 2_000 });
    await expect(downloads.archive(owner, "c1", "data")).rejects.toMatchObject({ status: 409, code: "use_export_job" });
    expect(read).toHaveLength(0);
  });

  it("lists an erased candidate's programs as not in the record, and writes none of them", async () => {
    const { source } = await exportFixture(ORG);
    const erased = async (o: typeof ORG, attemptId: string) =>
      (await source.ledger(o, attemptId)).map((entry) =>
        entry.event.type === "answer_submitted" ? { ...entry, event: { ...entry.event, response: { ...entry.event.response, answer: ERASED } } } : entry,
      );
    const downloads = new ContestDownloads({ source: { ...source, ledger: erased }, audit: async () => undefined, now: () => Date.UTC(2026, 11, 9) });
    const { stream } = await downloads.archive(owner, "c1", "code");
    const parts: Buffer[] = [];
    for await (const part of stream) parts.push(part as Buffer);
    const files = unzipSync(new Uint8Array(Buffer.concat(parts)));
    expect(Object.keys(files).filter((path) => path.includes("/code/"))).toEqual([]);
    const readme = strFromU8(files["README.txt"]!);
    for (const id of ["s1", "s2", "s3"]) expect(readme, id).toContain(`(${id}): the program is not in the record`);
    expect(Object.values(files).some((bytes) => strFromU8(bytes) === ERASED)).toBe(false);
  });

  it("asks the permission itself, for any caller that is not a route", async () => {
    const { source } = await exportFixture(ORG);
    const downloads = new ContestDownloads({ source, audit: async () => undefined });
    const contentReviewer: Actor = { ...owner, id: "u-cr", role: "content_reviewer" };
    await expect(downloads.table(contentReviewer, "c1", "registrations")).resolves.toBeDefined();
    for (const call of [
      () => downloads.table(contentReviewer, "c1", "events"),
      () => downloads.archive(contentReviewer, "c1", "code"),
      () => downloads.report(contentReviewer, "c1", "a1"),
    ]) {
      await expect(call()).rejects.toMatchObject({ status: 403, code: "forbidden" });
    }
    const oneStep: Actor = { ...owner, twoStep: false };
    await expect(downloads.table(oneStep, "c1", "registrations")).rejects.toMatchObject({ status: 403, code: "two_factor_required" });
  });
});

describe("what the background export carries besides photos (lane C5b's ContestExportFiles)", () => {
  it("gives the code export the records, and the data and everything exports every table; nothing for photos alone", async () => {
    const { source } = await exportFixture(ORG);
    const files = contestExportFiles(source);
    const paths = async (kind: "everything" | "code" | "media" | "data" | "candidate") => (await files.tables(ORG, "c1", kind)).map((f) => f.path);
    expect(await paths("code")).toEqual(["problems.csv", "scoreboard.csv", "registrations.csv", "submissions.csv", "similarity.csv"]);
    for (const kind of ["data", "everything"] as const) {
      expect(await paths(kind)).toEqual([
        "problems.csv",
        "scoreboard.csv",
        "registrations.csv",
        "submissions.csv",
        "similarity.csv",
        "events.csv",
        "runs.csv",
        "devices.csv",
        "warnings.csv",
        "pauses.csv",
        "clarifications.csv",
        "announcements.csv",
        "integrity-cases.csv",
        "audit.csv",
      ]);
    }
    expect(await paths("media")).toEqual([]);
    expect(await paths("candidate")).toEqual([]);
    const registrationsCsv = (await files.tables(ORG, "c1", "data")).find((f) => f.path === "registrations.csv")!;
    const bytes = (await registrationsCsv.read())!;
    expect(bytes.length).toBe(registrationsCsv.size);
    expect(strFromU8(bytes)).toContain("Asha Rao");
  });

  it("puts in a candidate's folder their report and events (everything, one candidate's) and their code (and code)", async () => {
    const { source } = await exportFixture(ORG);
    const files = contestExportFiles(source, { now: () => 0 });
    const of = async (kind: "everything" | "code" | "media" | "data" | "candidate") => files.candidate(ORG, "c1", "a1", kind, { includeIdPhotos: false });
    const everything = await of("everything");
    expect(everything.map((f) => f.path)).toEqual([
      "report.pdf",
      "events.csv",
      "code/A/1-wrong_answer-20261208-140100.cpp",
      "code/A/2-accepted-20261208-141000.cpp",
      "playback/A.json",
    ]);
    expect((await of("candidate")).map((f) => f.path)).toEqual(everything.map((f) => f.path));
    expect((await of("code")).map((f) => f.path)).toEqual(everything.slice(2).map((f) => f.path));
    expect(await of("media")).toEqual([]);
    expect(await of("data")).toEqual([]);
    expect(strFromU8((await everything[3]!.read())!)).toBe(CPP_SOURCE);
    // The report is made when it is written, not when the job plans its parts.
    const report = (await everything[0]!.read())!;
    expect(Buffer.from(report.subarray(0, 5)).toString("latin1")).toBe("%PDF-");
    expect(await files.candidate(ORG, "c1", "a9", "everything", { includeIdPhotos: false })).toEqual([]);
    await expect(files.tables(orgId("org-b"), "c1", "data")).rejects.toMatchObject({ status: 404 });
  });
});
