import { describe, expect, it } from "vitest";
import type { AuditRecord, CaseRecord, ContestSubmissionRecord, PairRecord, StaffRegistrationRecord } from "@parikshaa/store";
import {
  auditTable,
  boardTable,
  clarificationsTable,
  concernsContest,
  csv,
  csvCell,
  devicesTable,
  eventsTable,
  flat,
  integrityTable,
  istFileTime,
  istTime,
  Names,
  pausesTable,
  registrationsTable,
  similarityTable,
  submissionsTable,
  type ExportBoard,
} from "./contest-csv.js";

/**
 * A contest's records as tables (docs/learn/CONTEST.md §5.12, §9.5 #19; lane C5a): safe in a spreadsheet whatever a
 * learner typed, in IST, and every id given a name.
 */

const registration = (over: Partial<StaffRegistrationRecord> = {}): StaffRegistrationRecord => ({
  id: "reg-1",
  contestId: "c-1",
  learnerId: "l-1",
  displayName: "Asha",
  adultDeclared: true,
  birthYear: null,
  rulesVersion: "a".repeat(64),
  eligibilityBasis: "open",
  state: "registered",
  registeredAt: "2026-12-01T04:30:00.000Z",
  withdrawnAt: null,
  checkedAt: "2026-12-02T05:00:00.000Z",
  checkResult: { camera: true, screens: 1 },
  invitationId: "inv-1",
  attemptId: "att-1",
  disqualifiedBy: null,
  disqualifiedAt: null,
  disqualifiedReason: null,
  learnerName: "Asha Rao",
  learnerEmail: "asha@example.test",
  attemptState: null,
  device: null,
  guardianState: null,
  guardianAskAgain: false,
  ...over,
});

const submission = (over: Partial<ContestSubmissionRecord> = {}): ContestSubmissionRecord => ({
  id: "sub-1",
  contestId: "c-1",
  attemptId: "att-1",
  letter: "A",
  questionId: "q_aaaaaaaaaaaaaaaaaaaaaa",
  seq: 1,
  at: "2026-12-08T08:31:05.000Z",
  language: "cpp",
  codeSha256: "b".repeat(64),
  verdict: "wrong_answer",
  passed: 22,
  total: 40,
  score: null,
  verdicts: "AAW",
  timesMs: [12, 15, 30],
  maxTimeMs: 30,
  maxMemoryKb: 2048,
  firstFailed: 3,
  stoppedEarly: true,
  runnerMs: 80,
  afterEnd: false,
  judgedAt: "2026-12-08T08:31:07.000Z",
  voidedAt: null,
  voidedBy: null,
  voidReason: null,
  ...over,
});

const people = new Map([["u-1", { name: "Ravi Owner", email: "ravi@org.test" }]]);
const names = new Names([registration(), registration({ id: "reg-2", attemptId: "att-2", displayName: '=HYPERLINK("x")', learnerName: "Bad Actor" })], people);

describe("a CSV cell", () => {
  it("defuses what a spreadsheet would run as a formula, after spaces and in full-width forms too", () => {
    for (const evil of ["=1+1", "+1", "-2", "@SUM(A1)", "\t=1", "\r=1", "  =cmd", "＝1+1", "＋1", "＠x"]) {
      expect(csvCell(evil).startsWith(`"'`), evil).toBe(true);
    }
    expect(csvCell('Asha, "the" coder')).toBe('"Asha, ""the"" coder"');
    expect(csvCell("a-b")).toBe('"a-b"');
  });

  it("keeps numbers as numbers, and leaves nothing for null or a number that is not one", () => {
    expect(csvCell(-5)).toBe("-5");
    expect(csvCell(3.5)).toBe("3.5");
    expect(csvCell(null)).toBe("");
    expect(csvCell(Number.NaN)).toBe("");
  });

  it("makes a file a spreadsheet reads as UTF-8, CRLF lines", () => {
    const file = csv([
      ["Name", "Score"],
      ["राम", 10],
    ]);
    expect(file.startsWith("﻿")).toBe(true);
    expect(file).toBe('﻿"Name","Score"\r\n"राम",10\r\n');
  });
});

describe("IST", () => {
  it("writes the time in India, to the second, and nothing for none", () => {
    expect(istTime("2026-12-08T08:31:05.000Z")).toBe("2026-12-08 14:01:05");
    expect(istTime(Date.UTC(2026, 11, 31, 18, 30, 0))).toBe("2027-01-01 00:00:00");
    expect(istTime(null)).toBe("");
    expect(istTime("not a time")).toBe("");
    expect(istFileTime("2026-12-08T08:31:05.000Z")).toBe("20261208-140105");
    // Milliseconds are dropped, never rounded up.
    expect(istTime("2026-12-08T08:31:05.999Z")).toBe("2026-12-08 14:01:05");
  });
});

describe("IST without the zone table", () => {
  it("gives what the zone table gives, from 1946 to far ahead, and uses the table before", () => {
    const zone = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const byTable = (ms: number) => {
      const p = Object.fromEntries(zone.formatToParts(new Date(ms)).map((part) => [part.type, part.value]));
      return `${p["year"]}-${p["month"]}-${p["day"]} ${p["hour"]}:${p["minute"]}:${p["second"]}`;
    };
    let seed = 11;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const from = Date.UTC(1940, 0, 1);
    const to = Date.UTC(2200, 0, 1);
    const times = [Date.UTC(1946, 0, 1) - 1, Date.UTC(1946, 0, 1), Date.UTC(1945, 9, 14, 12), Date.UTC(2026, 11, 31, 18, 29, 59, 999), Date.UTC(2028, 1, 28, 18, 30)];
    for (let i = 0; i < 2_000; i++) times.push(Math.floor(from + random() * (to - from)));
    for (const ms of times) expect(istTime(ms), new Date(ms).toISOString()).toBe(byTable(ms));
  });
});

describe("the tables", () => {
  it("name a candidate by the contest's display name, and staff by name and address", () => {
    expect(names.candidate("att-1")).toBe("Asha");
    expect(names.candidate("att-9")).toBe("");
    expect(names.staff("u-1")).toBe("Ravi Owner <ravi@org.test>");
    expect(names.staff("u-gone")).toBe("u-gone");
    expect(names.staff("system")).toBe("system");
  });

  it("board: a column for each problem in words, and who was set aside and why", () => {
    const board: ExportBoard = {
      scoring: "icpc",
      rated: true,
      problems: [
        { letter: "A", points: 100 },
        { letter: "B", points: 100 },
      ],
      rows: [
        {
          rank: 1,
          attemptId: "att-1",
          displayName: "Asha",
          learnerName: "Asha Rao",
          learnerEmail: "asha@example.test",
          solved: 1,
          penalty: 51,
          score: null,
          lastSolveMinute: 31,
          cells: [
            { letter: "A", solved: true, minute: 31, wrong: 1, pending: 0, frozen: 0, score: null, first: true },
            { letter: "B", solved: false, minute: null, wrong: 3, pending: 1, frozen: 0, score: null, first: false },
          ],
          setAside: null,
          setAsideReason: null,
          afterEnd: 0,
        },
        {
          rank: null,
          attemptId: "att-2",
          displayName: '=HYPERLINK("x")',
          learnerName: "Bad Actor",
          learnerEmail: "bad@example.test",
          solved: 0,
          penalty: 0,
          score: null,
          lastSolveMinute: null,
          cells: [],
          setAside: "disqualified",
          setAsideReason: "Another person in the room",
          afterEnd: 2,
        },
      ],
    };
    const table = boardTable(board);
    expect(table[0]).toEqual([
      "Rank",
      "Display name",
      "Name",
      "Email",
      "Attempt id",
      "Solved",
      "Penalty (min)",
      "Last solve (min)",
      "A (100 pts)",
      "B (100 pts)",
      "Set aside",
      "Why set aside",
      "Submitted after the end",
    ]);
    expect(table[1]).toEqual([1, "Asha", "Asha Rao", "asha@example.test", "att-1", 1, 51, 31, "AC 31 min, 1 wrong", "3 wrong, 1 judging", "", "", 0]);
    expect(table[2]!.slice(-3)).toEqual(["disqualified", "Another person in the room", 2]);
    // The name a learner typed reaches the file defused.
    expect(csv(table)).toContain(`"'=HYPERLINK(""x"")"`);
    expect(
      boardTable({ ...board, scoring: "ioi", rows: [{ ...board.rows[0]!, score: 140, cells: [{ ...board.rows[0]!.cells[0]!, score: 100 }] }] })[1]!.slice(6, 9),
    ).toEqual([140, 31, 100]);
  });

  it("registrations: the system check and the state, in IST", () => {
    const table = registrationsTable(
      [registration({ state: "disqualified", disqualifiedBy: "u-1", disqualifiedAt: "2026-12-08T09:00:00.000Z", disqualifiedReason: "Phone in hand" })],
      names,
    );
    const row = table[1]!;
    expect(row).toContain("camera=true; screens=1");
    expect(row).toContain("2026-12-01 10:00:00");
    expect(row.slice(-3)).toEqual(["2026-12-08 14:30:00", "Ravi Owner <ravi@org.test>", "Phone in hand"]);
  });

  it("submissions: oldest first, each test's letter and time, never the code", () => {
    const table = submissionsTable([submission({ seq: 2, id: "sub-2", verdict: "accepted" }), submission()], names);
    expect(table.slice(1).map((r) => r[0])).toEqual([1, 2]);
    const row = table[1]!;
    expect(row).toContain("AAW");
    expect(row).toContain("12 15 30");
    expect(row).toContain("2026-12-08 14:01:05");
    expect(JSON.stringify(table)).not.toMatch(/source|#include/);
  });

  it("similarity: both sides named, the decision and who made it", () => {
    const pair: PairRecord = {
      letter: "A",
      a: "sub-1",
      b: "sub-2",
      similarity: 0.92,
      shared: 41,
      kind: "copy",
      decision: "void_both",
      decidedBy: "u-1",
      decidedAt: "2026-12-09T05:00:00.000Z",
      reason: "Same code",
      foundAt: "2026-12-08T12:00:00.000Z",
    };
    const table = similarityTable([pair], [submission(), submission({ id: "sub-2", attemptId: "att-2" })], names);
    expect(table[1]).toEqual([
      "A",
      "copy",
      0.92,
      41,
      "sub-1",
      "att-1",
      "Asha",
      "sub-2",
      "att-2",
      '=HYPERLINK("x")',
      "void_both",
      "Ravi Owner <ravi@org.test>",
      "2026-12-09 10:30:00",
      "Same code",
      "2026-12-08 17:30:00",
    ]);
  });

  it("integrity: the case's whole way, a single review said so, the appeal beside it", () => {
    const record: CaseRecord = {
      id: "case-1",
      contestId: "c-1",
      examId: "e-1",
      attemptId: "att-1",
      learnerId: "l-1",
      kind: "many_faces",
      round: 1,
      severity: "high",
      origin: "rule",
      rule: "many_faces>=1",
      summary: "Two faces at 14:20",
      evidence: [{ type: "event", id: "ev-1", at: "2026-12-08T08:50:00.000Z" }],
      evidenceUntil: "2027-06-06T00:00:00.000Z",
      history: [{ decidedBy: "u-1", decidedAt: "x", outcome: "cleared", reason: "r", disputedBy: "u-1", disputedAt: "y", disputeReason: "Look again" }],
      state: "appealed",
      openedAt: "2026-12-08T08:51:00.000Z",
      openedBy: null,
      decidedAt: "2026-12-09T08:00:00.000Z",
      decidedBy: "u-1",
      decisionReason: "A second person sat beside the candidate for four minutes",
      countersignedAt: "2026-12-10T08:00:00.000Z",
      countersignedBy: "u-1",
      appealDeadline: "2026-12-17T08:00:00.000Z",
      notifiedAt: "2026-12-10T08:00:00.000Z",
      notifyTries: 1,
      finalAt: null,
    };
    const table = integrityTable(
      [
        {
          record,
          appeal: {
            id: "ap-1",
            caseId: "case-1",
            learnerId: "l-1",
            body: "My brother walked in",
            filedAt: "2026-12-11T08:00:00.000Z",
            late: false,
            decidedAt: null,
            decidedBy: null,
            outcome: null,
            reason: null,
          },
        },
      ],
      names,
    );
    const head = table[0]!;
    const row = table[1]!;
    const at = (name: string) => row[head.indexOf(name)];
    expect(at("Opened by")).toBe("rule");
    expect(at("Single review")).toBe("yes");
    expect(at("Disputed decisions")).toBe("cleared by Ravi Owner <ravi@org.test>, disputed by Ravi Owner <ravi@org.test>: Look again");
    expect(at("Appeal")).toBe("My brother walked in");
    expect(at("Appeal late")).toBe("no");
    expect(at("Evidence items")).toBe(1);
  });

  it("clarifications: in the order asked, with the answer and whether it went to everyone", () => {
    const table = clarificationsTable(
      [
        {
          id: "cl-2",
          contestId: "c-1",
          attemptId: "att-1",
          letter: null,
          question: "Later",
          askedAt: "2026-12-08T09:00:00.000Z",
          answer: null,
          answeredBy: null,
          answeredAt: null,
          toAll: false,
        },
        {
          id: "cl-1",
          contestId: "c-1",
          attemptId: "att-1",
          letter: "B",
          question: "Is n ≥ 1?",
          askedAt: "2026-12-08T08:40:00.000Z",
          answer: "Yes",
          answeredBy: "u-1",
          answeredAt: "2026-12-08T08:42:00.000Z",
          toAll: true,
        },
      ],
      names,
    );
    expect(table.slice(1).map((r) => r[0])).toEqual(["cl-1", "cl-2"]);
    expect(table[1]!.slice(-4)).toEqual(["Yes", "Ravi Owner <ravi@org.test>", "2026-12-08 14:12:00", "yes"]);
    expect(table[2]!.at(-1)).toBe("");
  });

  it("events: the server's time, who observed it, the page's own time and the detail", () => {
    const table = eventsTable(
      [
        {
          attemptId: "att-1",
          id: "ev-1",
          kind: "fullscreen_exit",
          at: "2026-12-08T08:45:00.000Z",
          source: "page",
          detail: { n: 2, expected: false, clientAt: Date.parse("2026-12-08T08:44:58.000Z") },
        },
      ],
      names,
    );
    expect(table[1]).toEqual([
      "att-1",
      "Asha",
      "2026-12-08 14:15:00",
      "fullscreen_exit",
      "page",
      "2026-12-08 14:14:58",
      `n=2; expected=false; clientAt=${Date.parse("2026-12-08T08:44:58.000Z")}`,
      "ev-1",
    ]);
    expect(flat({ a: { b: 1 }, c: null })).toBe('a={"b":1}; c=null');
  });

  it("devices: hashes for each device, and the addresses as they were for those who may see them", () => {
    const table = devicesTable(
      [
        {
          attemptId: "att-1",
          devices: [
            {
              attemptId: "att-1",
              hash: "h",
              state: "superseded",
              firstSeenAt: "2026-12-08T08:00:00.000Z",
              lastSeenAt: "2026-12-08T08:20:00.000Z",
              ipHmac: "ip16",
              uaHash: "ua16",
              status: { online: true },
              switches: 2,
              supersededAt: "2026-12-08T08:20:00.000Z",
            },
          ],
          origins: [{ ip: "203.0.113.7", userAgent: "Mozilla/5.0 Chrome/131", firstSeenAt: "2026-12-08T08:00:00.000Z" }],
        },
        { attemptId: "att-2", devices: [], origins: null },
      ],
      names,
    );
    expect(table).toHaveLength(3);
    expect(table[1]!.slice(2, 4)).toEqual(["device", "superseded"]);
    expect(table[2]!.slice(6, 8)).toEqual(["203.0.113.7", "Mozilla/5.0 Chrome/131"]);
  });

  it("pauses: whole contest or one candidate, and for how long", () => {
    const table = pausesTable(
      [
        {
          id: "p-1",
          contestId: "c-1",
          attemptId: null,
          startedAt: "2026-12-08T09:00:00.000Z",
          endedAt: "2026-12-08T09:04:30.000Z",
          reason: "Judge down",
          startedBy: "u-1",
          endedBy: "u-1",
        },
      ],
      names,
    );
    expect(table[1]!.slice(0, 2)).toEqual(["p-1", "whole contest"]);
    expect(table[1]![6]).toBe(4.5);
  });

  it("audit: only this contest's lines, by target or by what the detail names", () => {
    const about = { contestId: "c-1", examId: "e-1", ids: new Set(["att-1", "reg-1"]) };
    const line = (target: string | null, detail: Record<string, unknown> = {}): AuditRecord => ({
      at: "2026-12-08T08:00:00.000Z",
      actorKind: "user",
      actorId: "u-1",
      action: "x",
      target,
      detail,
    });
    expect(concernsContest(line("c-1"), about)).toBe(true);
    expect(concernsContest(line("e-1"), about)).toBe(true);
    expect(concernsContest(line("att-1"), about)).toBe(true);
    expect(concernsContest(line("other", { contestId: "c-1" }), about)).toBe(true);
    expect(concernsContest(line("other", { attemptId: "att-1" }), about)).toBe(true);
    expect(concernsContest(line("c-2", { contestId: "c-2" }), about)).toBe(false);
    expect(concernsContest(line(null), about)).toBe(false);
    const table = auditTable([line("c-1", { reason: "=bad" })], names);
    expect(table[1]!.slice(0, 2)).toEqual(["2026-12-08 13:30:00", "Ravi Owner <ravi@org.test>"]);
  });
});
