import { examId as toExamId, featureOn, type LearnConfig, type OrgId, type Timestamp } from "@parikshaa/core";
import {
  staffScope,
  CodeCounterStore,
  ContestChecksStore,
  ContestEyeStore,
  ContestLiveStore,
  ContestStore,
  ExportJobStore,
  IntegrityStore,
  InvigilationStore,
  type BlobStore,
  type DataKeys,
  type IdentityStore,
  type InvitationStore,
  type LedgerStore,
  type PracticeStore,
  type ProctorStore,
  type SqlExecutor,
} from "@parikshaa/store";
import { ContestDownloads, contestExportFiles, storeExportSource, type ExportWiring } from "./contest-downloads.js";
import { EyeService } from "./contest-eye.js";
import { StrictTests } from "./hire-proctoring.js";
import type { Mailer, SmsSender } from "./delivery.js";
import { IntegrityService } from "./integrity.js";
import type { InvigilationService } from "./invigilation.js";
import { judgeSettingsFromEnv, type JudgeOptions } from "./judge-queue.js";
import type { InvitationService } from "./invitation-service.js";
import type { LabService } from "./lab.js";
import type { PracticeService } from "./practice.js";
import type { PrivacyService } from "./privacy.js";
import type { ProctorService } from "./proctoring.js";
import type { ResultsService } from "./results.js";
import { ContestLiveService, examControls, type ContestViewer } from "./contest-live.js";
import { SessionLock } from "./contest-lock.js";
import { ContestSweep } from "./contest-sweep.js";
import type { AttemptSessionLock } from "./server.js";
import type { ExamService, ServiceOptions } from "./service.js";
import type { TestSets } from "./test-sets.js";
import { ContestClocks, ContestService } from "./contest.js";
import { CodeRounds } from "./contest-code-round.js";
import { ContestChecksReview } from "./contest-checks.js";
import { OwnTests } from "./contest-own-tests.js";
import { ContestMcqService } from "./contest-mcq.js";
import { ContestExports, EXPORT_SWEEP_MS, exportJobSource, exportPartBytesFromEnv } from "./contest-export.js";

/**
 * Where a proctored contest's services are built (docs/learn/CONTEST.md §5.4, §8.2; lane C0b). testing/harness.ts and
 * assemble.ts call the three functions here once each and hand {@link ContestServices} to the server, which gives it
 * to every contest route; so a lane adds its service here and in its own files, and never touches server.ts,
 * assemble.ts or the harness (which wave 3 shares). Each lane writes under its own line below, so their changes do
 * not meet.
 */

/** The contest's own tables (migrations 0091-0095; C0a's skeletons, each filled in by its lane). */
export interface ContestStores {
  readonly contests: ContestStore;
  readonly counters: CodeCounterStore;
  readonly live: ContestLiveStore;
  readonly integrity: IntegrityStore;
  readonly eye: ContestEyeStore;
  readonly exportJobs: ExportJobStore;
  /** C5a: the exam's announcements (0008), which the downloads list as announcements.csv. */
  readonly announcements: InvigilationStore;
  /** The contest's own checks (0127): what each candidate is given, the hidden sets, the questions about their code. */
  readonly checks: ContestChecksStore;
}

export function contestStores(sql: SqlExecutor): ContestStores {
  return {
    contests: new ContestStore(sql),
    counters: new CodeCounterStore(sql),
    live: new ContestLiveStore(sql),
    integrity: new IntegrityStore(sql),
    eye: new ContestEyeStore(sql),
    exportJobs: new ExportJobStore(sql),
    announcements: new InvigilationStore(sql),
    checks: new ContestChecksStore(sql),
  };
}

/**
 * What the exam service is given for contest mode (§5.4, §5.5: the judge's lane, the stored tests, the durable
 * counters, the contest's clock). Empty until lane C1a gives ServiceOptions those fields; then C1a fills it in here,
 * and every ExamService the harness and assemble.ts build has them.
 */
export function examContestOptions(stores: ContestStores, judge: JudgeOptions = judgeSettingsFromEnv(process.env)): Partial<ServiceOptions> {
  // C1a: the durable counters, the contest's clock (one cache with the contest service's, clocksOf), and which exams are
  // contests'. The judge's contest lane is the exam service's own queue on its runner, with the judge's settings
  // (JUDGE_CONCURRENCY, JUDGE_WAIT_MS, JUDGE_QUEUE_MAX: main.ts reads the same for practice's queue); stored tests are
  // bound in contestServices (ExamService.useTests), once the server has them.
  const clocks = clocksOf(stores);
  return {
    counters: stores.counters,
    contestClock: (orgId, examId) => clocks.clock(orgId, examId),
    contestExams: (orgId) => stores.contests.examIds(staffScope(orgId)),
    judgeOptions: { ...(judge.concurrency === undefined ? {} : { concurrency: judge.concurrency }), ...(judge.waitMs === undefined ? {} : { waitMs: judge.waitMs }), ...(judge.maxWaiting === undefined ? {} : { maxWaiting: judge.maxWaiting }) },
  };
}

/** How long practice keeps the problems of an organisation's live contests before reading them again. */
const LIVE_PROBLEMS_KEEP_MS = 5_000;

/** One clock cache per set of stores: the exam service's contestClock and the contest service share it (C1a). */
const CLOCKS = new WeakMap<ContestStores, ContestClocks>();
function clocksOf(stores: ContestStores): ContestClocks {
  let clocks = CLOCKS.get(stores);
  if (clocks === undefined) CLOCKS.set(stores, (clocks = new ContestClocks(stores.contests)));
  return clocks;
}

/** Everything a contest's services are built from: its stores, and the services and senders it leans on. */
export interface ContestBase {
  readonly stores: ContestStores;
  readonly exams: ExamService;
  readonly ledger: LedgerStore;
  readonly identity: IdentityStore;
  readonly invitations: InvitationService;
  readonly invitationStore: InvitationStore;
  readonly lab: LabService;
  readonly proctor: ProctorStore;
  readonly proctoring: ProctorService;
  readonly invigilation: InvigilationService;
  readonly privacy: PrivacyService;
  readonly results: ResultsService;
  readonly practice: PracticeService;
  readonly practiceStore: PracticeStore;
  readonly tests: TestSets;
  readonly mailer: Mailer | null;
  readonly sms: SmsSender | null;
  /** The bucket for photos and export files (Supabase Storage); null: photos stay in Postgres, and no export job runs. */
  readonly blobs: BlobStore | null;
  readonly keys: DataKeys;
  /** The server's secret: HMACs of the phone's codes, guardians' links and export links derive from it. */
  readonly secret: string;
  readonly publicUrl: string;
  readonly now?: () => Timestamp;
  readonly newId?: () => string;
  /** How soon a board is computed again after a verdict here (ContestServiceOptions.boardChangedMs); tests give 0. */
  readonly boardChangedMs?: number;
  /** Learn's settings, for the switch the contest's own checks hang on (`contestChecks`). Absent: they stay off. */
  readonly learnSettings?: (orgId: OrgId) => Promise<Pick<LearnConfig, "features">>;
  /** For what a sweep or a job should tell the operator. */
  readonly warn: (line: string) => void;
}

/**
 * The services behind a contest's routes, each absent until its lane builds it; a route whose service is absent
 * answers 501 not_built. Each lane adds its own field under its line.
 */
export interface ContestServices {
  // C1a: the contest, its board, and a learner's way in (contest.ts, contest-board.ts).
  readonly contest?: ContestService;
  // C1b: the session lock, the beat, the wall, warnings, pauses and clarifications (contest-live.ts, contest-lock.ts).
  /** Asked on every attempt request (server.ts requireAttempt, §5.9). Absent: no lock, as for any exam. */
  readonly sessionLock?: AttemptSessionLock;
  /** The session lock itself (the same object as `sessionLock`): the lobby's enter and a takeover claim the attempt with `lock.enter` (§5.9). */
  readonly lock?: SessionLock;
  /** The contest while it runs: the beat, the wall, warnings, pauses, extensions, reopening, ending, clarifications (contest-live.ts). */
  readonly live?: ContestLiveService;
  /** The contest's clock and the server's own signals: run `sweep.tick()` every 15 s (§5.4); a lane adds its part with `sweep.use(hook)`. */
  readonly sweep?: ContestSweep;
  /**
   * The contest as staff see it (contestResponse), for the live routes that answer with it (pause, resume, extend, end):
   * C1a's view, set under C1a's line. Until it is, those routes answer 501 before they act.
   */
  readonly contestView?: ContestViewer;
  // C1c: similarity, integrity cases, appeals, the reviewers' setting, erasure (contest-similarity.ts, integrity.ts).
  /** Similarity, integrity cases from rule to appeal, a learner's own cases, the reviewers' setting, erasure (§5.10, §5.11, §7.5). */
  readonly integrity?: IntegrityService;
  // C5a: the downloads made at once (contest-csv.ts, contest-report.ts, contest-zip.ts).
  /** Every table as CSV, the board as a workbook, a candidate's PDF, and the code and data ZIPs (contest-downloads.ts). */
  readonly downloads?: ContestDownloads;
  // C5b: the export jobs and their links (contest-export.ts).
  /** Photos and everything else in ZIPs made in the background, sealed at rest, fetched by links of 15 minutes. */
  readonly exports?: ContestExports;
  // C7: the phone's third eye (contest-eye.ts).
  /** The phone's pairing, photos and events, and the check for a phone gone quiet (`sweep`, for C1b's sweep to call). */
  readonly eye?: EyeService;
  /** The contest's own checks as staff read them: page codes, what each candidate was given, their answers (contest-checks.ts). */
  readonly checks?: ContestChecksReview;
  /** The questions about a candidate's own accepted code; Learn's lanes give it the engine (learn-lanes.ts). */
  readonly codeRounds?: CodeRounds;
  /** Hidden tests that differ between candidates, made before the lobby opens: the sweep starts it (contest-own-tests.ts). */
  readonly ownTests?: OwnTests;
  /** A job's tests at the stricter levels (docs/HIRE-V2.md §10 M4): their beat and the server's own observations (hire-proctoring.ts). */
  readonly strictTests?: StrictTests;
  // ---- contest CB (MCQs) ----
  /** MCQs in a contest: the wizard's list, the practice MCQs to copy, marks, and the candidate's sheet (contest-mcq.ts). */
  readonly mcq?: ContestMcqService;
  // ---- end contest CB ----
}

/** The contest's services, built once from {@link ContestBase}. Each lane sets its own under its line. */
export function contestServices(base: ContestBase): ContestServices {
  void base;
  const services: { -readonly [K in keyof ContestServices]: ContestServices[K] } = {};
  // C1a: the contest, its board and the learner's way in. Its hooks reach C1b's lock and pauses, C1b's server events,
  // and C1c's notices and identity gate: each is read when called, so the order the lanes are built in here is free.
  const integrity = (): IntegrityService => services.integrity!;
  const reviewersOf = async (orgId: OrgId) => (await integrity().reviewers(orgId)).minReviewers;
  base.exams.useTests(base.tests);
  services.contest = new ContestService({
    stores: base.stores,
    exams: base.exams,
    invitations: base.invitations,
    invitationStore: base.invitationStore,
    lab: base.lab,
    practiceStore: base.practiceStore,
    identity: base.identity,
    privacy: base.privacy,
    proctor: base.proctor,
    mailer: base.mailer,
    secret: base.secret,
    publicUrl: base.publicUrl,
    clocks: clocksOf(base.stores),
    ...(base.now === undefined ? {} : { now: base.now }),
    ...(base.newId === undefined ? {} : { newId: base.newId }),
    ...(base.boardChangedMs === undefined ? {} : { boardChangedMs: base.boardChangedMs }),
    warn: base.warn,
    checksOn: async (orgId) => ({ on: base.learnSettings !== undefined && featureOn(await base.learnSettings(orgId), "contestChecks"), codeQuestions: services.codeRounds?.ready === true }),
    // C1c: the notice says what this contest's policy records, what happens by itself, and how many people review.
    notice: async (orgId, policy, contest) =>
      base.privacy.contestNoticeFor(orgId, policy, { mediaKeepDays: contest.mediaKeepDays, minReviewers: await reviewersOf(orgId), ...(contest.checks === undefined ? {} : { checks: contest.checks }) }),
    guardianNotice: async (orgId, policy, contest) =>
      base.privacy.guardianNoticeFor(orgId, policy, { mediaKeepDays: contest.mediaKeepDays, minReviewers: await reviewersOf(orgId), ...(contest.checks === undefined ? {} : { checks: contest.checks }) }),
    identitiesPending: (orgId, contestId, top) => integrity().identitiesPending(orgId, contestId, top),
    // C1b: the whole contest's pauses for the board's minutes, the session lock's claim at entry, devices released at
    // a disqualification, and late entry as a server event the rules count.
    pauses: async (orgId: OrgId, contestId: string) =>
      (await base.stores.live.pauses(staffScope(orgId), contestId))
        .filter((p) => p.attemptId === null)
        .map((p) => ({ startedAt: Date.parse(p.startedAt), endedAt: p.endedAt === null ? null : Date.parse(p.endedAt) })),
    releaseDevices: async (orgId: OrgId, attemptId: string, at: Date) => void (await base.stores.live.releaseDevices(staffScope(orgId), attemptId, at)),
    claimDevice: (orgId, attemptId, device, takeover) => services.lock!.claim(orgId, attemptId, device, takeover),
    serverEvent: async (orgId, attemptId, kind, detail) => void (await base.proctoring.serverEvent(orgId, attemptId, kind, detail)),
  });
  // The contest as staff see it, for C1b's whole-contest pause, resume, extend and end.
  services.contestView = (actor, contestId) => services.contest!.get(actor, contestId);
  // C1b:
  const lock = new SessionLock({
    live: base.stores.live,
    proctoring: base.proctoring,
    keys: base.keys,
    secret: base.secret,
    ...(base.now === undefined ? {} : { now: base.now }),
  });
  const controls = examControls(base.exams);
  services.lock = lock;
  services.sessionLock = lock;
  services.live = new ContestLiveService({
    live: base.stores.live,
    ledger: base.ledger,
    proctor: base.proctor,
    proctoring: base.proctoring,
    invitations: base.invitationStore,
    exams: controls,
    lock,
    views: () => services.contestView ?? null,
    forgetClock: (orgId, examId) => clocksOf(base.stores).forget(orgId, examId),
    ...(base.now === undefined ? {} : { now: base.now }),
    ...(base.newId === undefined ? {} : { newId: base.newId }),
  });
  services.sweep = new ContestSweep({
    organisations: () => base.identity.organisationIds(),
    live: base.stores.live,
    ledger: base.ledger,
    proctor: base.proctor,
    proctoring: base.proctoring,
    exams: controls,
    warn: base.warn,
    ...(base.now === undefined ? {} : { now: base.now }),
  });
  // C1c:
  services.integrity = new IntegrityService({
    store: base.stores.integrity,
    ledger: base.ledger,
    proctor: base.proctor,
    practice: base.practiceStore,
    identity: base.identity,
    mailer: base.mailer,
    audit: (actor, action, target, detail) => base.exams.recordAudit(actor, action, target, detail),
    publicUrl: base.publicUrl,
    ...(base.now === undefined ? {} : { now: base.now }),
    ...(base.newId === undefined ? {} : { newId: base.newId }),
    warn: base.warn,
  });
  // A learner who deletes their account (practice.ts deleteAccount, §8.4 #10): names and guardians' contacts go at once,
  // attempts once their contest's review no longer rests on them; the sweep finishes what waits.
  base.practice.erasedLearner = (orgId, learnerId) => services.integrity!.eraseLearner(orgId, learnerId);
  // While a proctored contest runs, practice refuses its source problems (§8.4 #9), and battles and messages close.
  base.practice.liveContestProblems = keptWhileLive((orgId) => base.stores.contests.liveSourceProblems(staffScope(orgId)));
  base.practice.liveContest = keptWhileLive((orgId) => base.stores.contests.anyLive(staffScope(orgId)));
  // The review's part of the contest sweep (C1b's ContestSweep.use): rules while live and at the end, similarity at the
  // end, notices, final cases, erased learners.
  services.sweep.use(services.integrity.sweepHook());
  // C5a: the whole board is C1a's, and the real addresses and browsers C1b's lock keeps sealed (ExportWiring).
  const exportWiring: ExportWiring = {
    board: (orgId, contestId) => services.contest!.exportBoard(orgId, contestId),
    origins: (orgId, attemptId) => lock.places(orgId, attemptId),
  };
  const exportSource = storeExportSource(base, exportWiring);
  services.downloads = new ContestDownloads({
    source: exportSource,
    audit: (actor, action, target, detail) => base.exams.recordAudit(actor, action, target, detail),
    ...(base.now === undefined ? {} : { now: base.now }),
  });
  // C5b:
  const exportPartBytes = exportPartBytesFromEnv(process.env);
  services.exports = new ContestExports({
    jobs: base.stores.exportJobs,
    source: exportJobSource(base.stores.exportJobs, base.proctor),
    // Lane C5a's tables and each candidate's report, events and code (contest-downloads.ts), for every kind of export.
    files: withChecksTable(withMcqTables(contestExportFiles(exportSource), () => services.mcq), () => services.checks), // contest CB: the MCQ tables too; P3: checks.csv
    identity: base.identity,
    audit: (orgId, entry) => base.ledger.appendAudit(staffScope(orgId), entry),
    keys: base.keys,
    blobs: base.blobs,
    secret: base.secret,
    publicUrl: base.publicUrl,
    ...(base.now === undefined ? {} : { now: base.now }),
    ...(base.newId === undefined ? {} : { newId: base.newId }),
    // Where a part is sealed before it goes to the bucket: a disk with room for 2 GiB (EXPORT_TMP_DIR).
    ...((process.env["EXPORT_TMP_DIR"] ?? "") === "" ? {} : { tmpDir: process.env["EXPORT_TMP_DIR"]! }),
    // A part's most (EXPORT_PART_MB): below the storage project's upload limit (Supabase's is 50 MB unless raised).
    ...(exportPartBytes === undefined ? {} : { partLimitBytes: exportPartBytes }),
    runInBackground: base.blobs !== null,
    warn: base.warn,
  });
  // Exports past their seven days deleted, parts left behind revoked, and jobs a restart left waiting taken up again.
  if (base.blobs !== null) services.exports.sweepEvery(EXPORT_SWEEP_MS);
  // C7:
  services.eye = new EyeService({
    store: base.stores.eye.sealingWith(base.keys, base.blobs),
    exams: base.exams,
    ledger: base.ledger,
    secret: base.secret,
    publicUrl: base.publicUrl,
    ...(base.now === undefined ? {} : { now: base.now }),
  });
  // A paired phone gone quiet, or an attempt with none, is timed as third_eye_lost by the contest's sweep (§6.6).
  services.sweep.use(services.eye.sweepHook());
  // A job's stricter tests lean on the lock, the phone and the sweep above, and are looked at in the sweep's own tick.
  services.strictTests = new StrictTests({
    live: base.stores.live,
    ledger: base.ledger,
    proctor: base.proctor,
    proctoring: base.proctoring,
    exams: base.exams,
    lock,
    eye: services.eye,
    organisations: () => base.identity.organisationIds(),
    ...(base.now === undefined ? {} : { now: base.now }),
    warn: base.warn,
  });
  services.sweep.use(services.strictTests.sweepHook());
  // P3: the contest's own checks (docs/learn/PROOF-BUILD.md).
  const codeRounds = new CodeRounds({ stores: base.stores, exams: base.exams, keys: base.keys, ...(base.now === undefined ? {} : { now: base.now }), warn: base.warn });
  services.codeRounds = codeRounds;
  services.checks = new ContestChecksReview({
    stores: base.stores,
    audit: (actor, action, target, detail) => base.exams.recordAudit(actor, action, target, detail),
    questions: (orgId, round) => codeRounds.review(orgId, round),
    ...(base.now === undefined ? {} : { now: base.now }),
  });
  services.ownTests = new OwnTests({
    store: base.stores.checks,
    contests: base.stores.contests,
    exam: (orgId, examId) => base.exams.contestExam(orgId, toExamId(examId)),
    tests: base.tests,
    organisations: () => base.identity.organisationIds(),
    run: base.practice.contentJudging ? (request) => base.practice.judgeRun(request, "content") : null,
    ...(base.now === undefined ? {} : { now: base.now }),
    warn: base.warn,
  });
  services.sweep.use(services.ownTests.sweepHook());
  // ---- contest CB (MCQs) ----
  services.mcq = new ContestMcqService({ contests: base.stores.contests, exams: base.exams, practiceStore: base.practiceStore, ...(base.now === undefined ? {} : { now: base.now }) });
  // ---- end contest CB ----
  return services;
}

/** What the live contests say of an organisation, read at most every {@link LIVE_PROBLEMS_KEEP_MS}. */
function keptWhileLive<T>(read: (orgId: OrgId) => Promise<T>): (orgId: OrgId) => Promise<T> {
  const kept = new Map<OrgId, { readonly at: number; readonly value: Promise<T> }>();
  return (orgId) => {
    const at = Date.now();
    const last = kept.get(orgId);
    if (last !== undefined && at - last.at < LIVE_PROBLEMS_KEEP_MS) return last.value;
    const value = read(orgId);
    kept.set(orgId, { at, value });
    value.catch(() => kept.delete(orgId));
    return value;
  };
}

/** The whole contest's download with checks.csv beside its tables (P3), for a contest that has any of its own checks on. */
export function withChecksTable<F extends ReturnType<typeof contestExportFiles>>(files: F, checks: () => ContestChecksReview | undefined): F {
  return {
    ...files,
    async tables(orgId, contestId, kind) {
      const own = await files.tables(orgId, contestId, kind);
      const service = checks();
      if (service === undefined || kind !== "everything") return own;
      return [...own, ...(await service.exportTables(orgId, contestId)).map((t) => ({ path: t.path, compress: true, size: t.data.length, read: async () => t.data }))];
    },
  };
}

/** Lane C5a's export files with the contest's MCQ tables (contest CB) beside its own, for the kinds that carry tables. */
export function withMcqTables<F extends ReturnType<typeof contestExportFiles>>(files: F, mcq: () => ContestMcqService | undefined): F {
  return {
    ...files,
    async tables(orgId, contestId, kind) {
      const own = await files.tables(orgId, contestId, kind);
      const service = mcq();
      if (service === undefined || (kind !== "everything" && kind !== "data")) return own;
      const extra = await service.exportTables(orgId, contestId);
      return [...own, ...extra.map((t) => ({ path: t.path, compress: true, size: t.data.length, read: async () => t.data }))];
    },
  };
}
