import { createHash } from "node:crypto";
import sharp from "sharp";
import { encodeCodeAnswer, type AttemptId, type ExamEvent, type LedgerEntry, type OrgId, type QuestionId } from "@parikshaa/core";
import type {
  AuditRecord,
  ContestProblemRecord,
  ContestRecord,
  ContestSubmissionRecord,
  DeviceRecord,
  PairRecord,
  StaffRegistrationRecord,
} from "@parikshaa/store";
import type { CaseWithAppeal, ExportBoard, ExportEvent } from "../contest-csv.js";
import type { ContestExportSource, ExportPhoto } from "../contest-downloads.js";

/**
 * A small contest, as the downloads read it (lane C5a's tests): two candidates who entered and one who did not, a
 * name chosen to break a spreadsheet and a path, submissions with their code in the ledger, photos (JPEG and PNG),
 * events, a case with an appeal, a pair, devices and addresses. Read through {@link ContestExportSource}, as the
 * stores give it once their lanes build them.
 */

export const EVIL_NAME = '=HYPERLINK("http://x")/../CON';
export const CPP_SOURCE = '#include <cstdio>\nint main() {\n\tint a, b; scanf("%d %d", &a, &b);\n\tprintf("%d\\n", a + b);\n}\n';
export const CONTEST_ID = "c1";

const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
const at = (minute: number) => new Date(Date.UTC(2026, 11, 8, 8, minute, 0)).toISOString();

export const contestRecord: ContestRecord = {
  id: CONTEST_ID,
  examId: "e1",
  slug: "dec-open",
  title: "December Open",
  description: "",
  visibility: "listed",
  rated: true,
  registrationOpensAt: null,
  registrationClosesAt: null,
  lobbyMinutes: 30,
  startsAt: at(0),
  endsAt: at(120),
  lateEntryMinutes: 15,
  scoring: "icpc",
  penaltyMinutes: 20,
  wrongPenaltyPoints: 0,
  freezeMinutes: 0,
  results: "after_review",
  feedback: "first_failure",
  maxSubmitsPerProblem: 50,
  languages: ["cpp", "python"],
  preset: "strict",
  eligibility: { kind: "open" },
  capacity: null,
  adultsOnly: false,
  appealDays: 7,
  mediaKeepDays: 90,
  identityReviewTop: 100,
  state: "reviewing",
  pausedAt: null,
  createdBy: "u-owner",
  createdAt: at(-1000),
  updatedAt: at(-900),
  scheduledBy: "u-owner",
  scheduledAt: at(-900),
  endedBy: null,
  endedAt: at(121),
  endReason: null,
  resultsPublishedBy: null,
  resultsPublishedAt: null,
};

const problems: ContestProblemRecord[] = [
  {
    letter: "A",
    questionId: "q_AAAAAAAAAAAAAAAAAAAAAA",
    sourceProblemId: "p-sum",
    sourceStamp: at(-2000),
    points: 100,
    groups: [],
    checkedAt: at(-950),
    textHiLatn: null,
    position: 0,
  },
  {
    letter: "B",
    questionId: "q_BBBBBBBBBBBBBBBBBBBBBB",
    sourceProblemId: null,
    sourceStamp: null,
    points: 200,
    groups: [],
    checkedAt: null,
    textHiLatn: null,
    position: 1,
  },
];

const registration = (over: Partial<StaffRegistrationRecord>): StaffRegistrationRecord => ({
  id: "r1",
  contestId: CONTEST_ID,
  learnerId: "l1",
  displayName: "Asha",
  adultDeclared: true,
  birthYear: null,
  rulesVersion: "a".repeat(64),
  eligibilityBasis: "open",
  state: "registered",
  registeredAt: at(-600),
  withdrawnAt: null,
  checkedAt: at(-500),
  checkResult: { camera: "pass", screens: 1 },
  invitationId: "inv1",
  attemptId: "a1",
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

export const registrations: StaffRegistrationRecord[] = [
  registration({}),
  registration({
    id: "r2",
    learnerId: "l2",
    displayName: EVIL_NAME,
    attemptId: "a2",
    invitationId: "inv2",
    learnerName: "Bina Shah",
    learnerEmail: "bina@example.test",
  }),
  registration({
    id: "r3",
    learnerId: "l3",
    displayName: "Chetan",
    attemptId: null,
    invitationId: null,
    checkedAt: null,
    checkResult: null,
    learnerName: "Chetan",
    learnerEmail: "chetan@example.test",
  }),
];

const submission = (over: Partial<ContestSubmissionRecord>): ContestSubmissionRecord => ({
  id: "s1",
  contestId: CONTEST_ID,
  attemptId: "a1",
  letter: "A",
  questionId: problems[0]!.questionId,
  seq: 1,
  at: at(31),
  language: "cpp",
  codeSha256: sha256("int main() { return 1; }"),
  verdict: "wrong_answer",
  passed: 2,
  total: 40,
  score: null,
  verdicts: "AAW",
  timesMs: [10, 12, 30],
  maxTimeMs: 30,
  maxMemoryKb: 1024,
  firstFailed: 3,
  stoppedEarly: true,
  runnerMs: 70,
  afterEnd: false,
  judgedAt: at(31),
  voidedAt: null,
  voidedBy: null,
  voidReason: null,
  ...over,
});

export const submissions: ContestSubmissionRecord[] = [
  submission({}),
  submission({
    id: "s2",
    seq: 2,
    at: at(40),
    codeSha256: sha256(CPP_SOURCE),
    verdict: "accepted",
    passed: 40,
    verdicts: "A".repeat(40),
    timesMs: new Array<number>(40).fill(9),
    firstFailed: null,
    stoppedEarly: false,
  }),
  submission({
    id: "s3",
    seq: 3,
    attemptId: "a2",
    at: at(41),
    codeSha256: sha256(CPP_SOURCE),
    verdict: "accepted",
    passed: 40,
    verdicts: "A".repeat(40),
    timesMs: null,
    firstFailed: null,
    stoppedEarly: false,
  }),
  // Its program is not in a2's ledger: the archive says so.
  submission({
    id: "s4",
    seq: 4,
    attemptId: "a2",
    letter: "B",
    questionId: problems[1]!.questionId,
    at: at(50),
    codeSha256: "f".repeat(64),
    verdict: "compile_error",
    passed: null,
    total: null,
    verdicts: null,
    timesMs: null,
  }),
];

const entry = (seq: number, timestamp: number, event: ExamEvent): LedgerEntry => ({
  seq,
  timestamp,
  event,
  prevHash: "0".repeat(64),
  hash: String(seq).padStart(64, "0"),
});
const answer = (attempt: string, question: string, source: string, minute: number): ExamEvent => ({
  type: "answer_submitted",
  attemptId: attempt as AttemptId,
  response: { questionId: question as QuestionId, answer: encodeCodeAnswer({ language: "cpp", source }), submittedAt: Date.parse(at(minute)) },
});

const ledgers: Record<string, LedgerEntry[]> = {
  a1: [
    entry(0, Date.parse(at(-5)), { type: "consent_given", attemptId: "a1" as AttemptId, noticeVersion: 2, noticeHash: "c".repeat(64) }),
    entry(1, Date.parse(at(0)), { type: "attempt_started", attemptId: "a1" as AttemptId, examId: "e1" as never, candidateId: "learner:l1" as never }),
    entry(2, Date.parse(at(31)), answer("a1", problems[0]!.questionId, "int main() { return 1; }", 31)),
    entry(3, Date.parse(at(40)), answer("a1", problems[0]!.questionId, CPP_SOURCE, 40)),
    entry(4, Date.parse(at(60)), {
      type: "identity_reviewed",
      attemptId: "a1" as AttemptId,
      outcome: "verified",
      reason: "Same face as the college ID",
      decidedBy: { userId: "u-owner", name: "Ravi Owner" },
    }),
    entry(5, Date.parse(at(110)), { type: "attempt_submitted", attemptId: "a1" as AttemptId }),
  ],
  a2: [
    entry(0, Date.parse(at(1)), { type: "attempt_started", attemptId: "a2" as AttemptId, examId: "e1" as never, candidateId: "learner:l2" as never }),
    entry(1, Date.parse(at(41)), answer("a2", problems[0]!.questionId, CPP_SOURCE, 41)),
  ],
};

const events: Record<string, ExportEvent[]> = {
  a1: [
    { attemptId: "a1", id: "ev1", kind: "fullscreen_exit", at: at(20), source: "page", detail: { n: 1, clientAt: Date.parse(at(20)) - 1500 } },
    { attemptId: "a1", id: "ev2", kind: "many_faces", at: at(33), source: "page", detail: { count: 2 } },
    { attemptId: "a1", id: "ev3", kind: "code_run", at: at(35), source: "server", detail: { letter: "A", language: "cpp", ok: true } },
  ],
  a2: [{ attemptId: "a2", id: "ev4", kind: "offline", at: at(70), source: "server", detail: { gapMs: 61_000 } }],
};

const devices: Record<string, DeviceRecord[]> = {
  a1: [
    {
      attemptId: "a1",
      hash: "d".repeat(64),
      state: "active",
      firstSeenAt: at(-5),
      lastSeenAt: at(110),
      ipHmac: "0123456789abcdef",
      uaHash: "fedcba9876543210",
      status: { online: true, face: "one" },
      switches: 0,
      supersededAt: null,
    },
  ],
  a2: [],
};

export const pair: PairRecord = {
  letter: "A",
  a: "s2",
  b: "s3",
  similarity: 0.94,
  shared: 37,
  kind: "copy",
  decision: "pending",
  decidedBy: null,
  decidedAt: null,
  reason: null,
  foundAt: at(125),
};

export const caseWithAppeal: CaseWithAppeal = {
  record: {
    id: "k1",
    contestId: CONTEST_ID,
    examId: "e1",
    attemptId: "a1",
    learnerId: "l1",
    kind: "many_faces",
    round: 1,
    severity: "high",
    origin: "rule",
    rule: "many_faces>=1",
    summary: "Two faces in the webcam at 13:33",
    evidence: [{ type: "event", id: "ev2", at: at(33) }],
    evidenceUntil: at(260_000),
    history: [],
    state: "appealed",
    openedAt: at(122),
    openedBy: null,
    decidedAt: at(200),
    decidedBy: "u-owner",
    decisionReason: "A second person sat beside the candidate",
    countersignedAt: at(260),
    countersignedBy: "u-owner",
    appealDeadline: at(10_340),
    notifiedAt: at(260),
    notifyTries: 1,
    finalAt: null,
  },
  appeal: {
    id: "ap1",
    caseId: "k1",
    learnerId: "l1",
    body: "My younger brother walked in for a moment.",
    filedAt: at(300),
    late: false,
    decidedAt: null,
    decidedBy: null,
    outcome: null,
    reason: null,
  },
};

export const board: ExportBoard = {
  scoring: "icpc",
  rated: true,
  problems: problems.map((p) => ({ letter: p.letter, points: p.points })),
  rows: [
    {
      rank: 1,
      attemptId: "a1",
      displayName: "Asha",
      learnerName: "Asha Rao",
      learnerEmail: "asha@example.test",
      solved: 1,
      penalty: 60,
      score: null,
      lastSolveMinute: 40,
      cells: [{ letter: "A", solved: true, minute: 40, wrong: 1, pending: 0, frozen: 0, score: null, first: false }],
      setAside: null,
      setAsideReason: null,
      afterEnd: 0,
    },
    {
      rank: 1,
      attemptId: "a2",
      displayName: EVIL_NAME,
      learnerName: "Bina Shah",
      learnerEmail: "bina@example.test",
      solved: 1,
      penalty: 41,
      score: null,
      lastSolveMinute: 41,
      cells: [{ letter: "A", solved: true, minute: 41, wrong: 0, pending: 0, frozen: 0, score: null, first: false }],
      setAside: null,
      setAsideReason: null,
      afterEnd: 0,
    },
  ],
};

export interface ExportFixture {
  readonly source: ContestExportSource;
  /** The JPEG every webcam photo is, to find in a PDF. */
  readonly jpeg: Uint8Array;
}

/** The fixture's source for organisation `org`; any other organisation sees no contest. */
export async function exportFixture(org: OrgId | string, options: { readonly board?: boolean; readonly origins?: boolean } = {}): Promise<ExportFixture> {
  const jpeg = new Uint8Array(
    await sharp({ create: { width: 64, height: 48, channels: 3, background: { r: 30, g: 120, b: 200 } } })
      .jpeg({ quality: 60 })
      .toBuffer(),
  );
  const png = new Uint8Array(
    await sharp({ create: { width: 8, height: 8, channels: 3, background: "#fff" } })
      .png()
      .toBuffer(),
  );
  const photos: Record<string, (ExportPhoto & { readonly image: Uint8Array })[]> = {
    a1: [
      { id: "m-selfie", kind: "selfie", takenAt: at(-4), trigger: null, bytes: jpeg.length, image: jpeg },
      { id: "m-id", kind: "id", takenAt: at(-4), trigger: null, bytes: png.length, image: png },
      { id: "m1", kind: "snapshot", takenAt: at(1), trigger: "interval", bytes: jpeg.length, image: jpeg },
      { id: "m2", kind: "snapshot", takenAt: at(2), trigger: "interval", bytes: jpeg.length, image: jpeg },
      { id: "m3", kind: "snapshot", takenAt: at(33), trigger: "event:many_faces", bytes: jpeg.length, image: jpeg },
      { id: "m4", kind: "screen", takenAt: at(5), trigger: "interval", bytes: jpeg.length, image: jpeg },
    ],
    a2: [],
  };
  const mine = (orgId: OrgId | string) => orgId === org;
  const source: ContestExportSource = {
    contest: async (orgId, contestId) => (mine(orgId) && contestId === CONTEST_ID ? contestRecord : null),
    problems: async () => problems,
    registrations: async () => registrations,
    submissions: async () => submissions,
    pairs: async () => [pair],
    cases: async (_orgId, filter) => (filter.attemptId === undefined || filter.attemptId === "a1" ? [caseWithAppeal] : []),
    clarifications: async () => [
      {
        id: "cl1",
        contestId: CONTEST_ID,
        attemptId: "a2",
        letter: "A",
        question: "Can a be negative?",
        askedAt: at(15),
        answer: "No: 0 ≤ a ≤ 10^9.",
        answeredBy: "u-owner",
        answeredAt: at(17),
        toAll: true,
      },
    ],
    announcements: async () => [{ id: "an1", examId: "e1", message: "Problem B's sample 2 is fixed.", authorName: "Ravi Owner", at: at(18) }],
    warnings: async (_orgId, attemptId) =>
      attemptId === "a1"
        ? [
            {
              id: "w1",
              contestId: CONTEST_ID,
              attemptId: "a1",
              preset: "eyes",
              message: "Keep your eyes on your screen.",
              sentBy: "u-owner",
              sentAt: at(34),
              ackedAt: at(35),
            },
          ]
        : [],
    pauses: async () => [
      {
        id: "p1",
        contestId: CONTEST_ID,
        attemptId: null,
        startedAt: at(80),
        endedAt: at(84),
        reason: "Judge restart",
        startedBy: "u-owner",
        endedBy: "u-owner",
      },
    ],
    devices: async (_orgId, attemptId) => ({
      attemptId,
      devices: devices[attemptId] ?? [],
      origins:
        options.origins === false
          ? null
          : attemptId === "a1"
            ? [{ ip: "203.0.113.7", userAgent: "Mozilla/5.0 (X11; Linux x86_64) Chrome/131.0", firstSeenAt: at(-5) }]
            : [],
    }),
    events: async (_orgId, attemptId, limit) => (events[attemptId] ?? []).slice(0, limit),
    photos: async (_orgId, attemptId) => (photos[attemptId] ?? []).map(({ image: _image, ...photo }) => photo),
    photo: async (_orgId, attemptId, mediaId) => photos[attemptId]?.find((p) => p.id === mediaId)?.image ?? null,
    ledger: async (_orgId, attemptId) => ledgers[attemptId] ?? [],
    timeline: async (_orgId, attemptId) =>
      attemptId === "a1"
        ? [
            { questionId: problems[0]!.questionId, batch: JSON.stringify([{ t: 1, at: 0, del: 0, ins: "int main" }]) },
            { questionId: problems[0]!.questionId, batch: JSON.stringify([{ t: 2, at: 8, del: 0, ins: "() {}" }]) },
          ]
        : [],
    audit: async (_orgId, about) => {
      const lines: AuditRecord[] = [
        { at: at(-900), actorKind: "user", actorId: "u-owner", action: "contest.scheduled", target: CONTEST_ID, detail: { contestId: CONTEST_ID } },
        { at: at(34), actorKind: "user", actorId: "u-owner", action: "contest.warning_sent", target: "a1", detail: { contestId: CONTEST_ID } },
        { at: at(35), actorKind: "user", actorId: "u-owner", action: "exam.created", target: "e-other", detail: {} },
      ];
      return { records: lines.filter((line) => line.target === about.contestId || (line.target !== null && about.ids.has(line.target))), complete: true };
    },
    staff: async () => new Map([["u-owner", { name: "Ravi Owner", email: "ravi@nit.test" }]]),
    organisation: async () => "NIT Trichy",
    board: options.board === false ? null : async () => board,
  };
  return { source, jpeg };
}
