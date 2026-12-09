import type { Timestamp } from "@parikshaa/core";
import {
  CodeCounterStore,
  ContestEyeStore,
  ContestLiveStore,
  ContestStore,
  ExportJobStore,
  IntegrityStore,
  type BlobStore,
  type DataKeys,
  type IdentityStore,
  type InvitationStore,
  type LedgerStore,
  type PracticeStore,
  type ProctorStore,
  type SqlExecutor,
} from "@parikshaa/store";
import type { Mailer, SmsSender } from "./delivery.js";
import type { InvigilationService } from "./invigilation.js";
import type { InvitationService } from "./invitation-service.js";
import type { LabService } from "./lab.js";
import type { PracticeService } from "./practice.js";
import type { PrivacyService } from "./privacy.js";
import type { ProctorService } from "./proctoring.js";
import type { ResultsService } from "./results.js";
import type { AttemptSessionLock } from "./server.js";
import type { ExamService, ServiceOptions } from "./service.js";
import type { TestSets } from "./test-sets.js";
// C5b: the export jobs.
import { staffScope as exportScope } from "@parikshaa/store";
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
}

export function contestStores(sql: SqlExecutor): ContestStores {
  return {
    contests: new ContestStore(sql),
    counters: new CodeCounterStore(sql),
    live: new ContestLiveStore(sql),
    integrity: new IntegrityStore(sql),
    eye: new ContestEyeStore(sql),
    exportJobs: new ExportJobStore(sql),
  };
}

/**
 * What the exam service is given for contest mode (§5.4, §5.5: the judge's lane, the stored tests, the durable
 * counters, the contest's clock). Empty until lane C1a gives ServiceOptions those fields; then C1a fills it in here,
 * and every ExamService the harness and assemble.ts build has them.
 */
export function examContestOptions(stores: ContestStores): Partial<ServiceOptions> {
  void stores;
  // C1a, once ServiceOptions has them: counters (stores.counters), contestClock, the judge's contest lane, tests.
  return {};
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
  /** For what a sweep or a job should tell the operator. */
  readonly warn: (line: string) => void;
}

/**
 * The services behind a contest's routes, each absent until its lane builds it; a route whose service is absent
 * answers 501 not_built. Each lane adds its own field under its line.
 */
export interface ContestServices {
  // C1a: the contest, its board, and a learner's way in (contest.ts, contest-board.ts).
  // C1b: the session lock, the beat, the wall, warnings, pauses and clarifications (contest-live.ts, contest-lock.ts).
  /** Asked on every attempt request (server.ts requireAttempt, §5.9). Absent: no lock, as for any exam. */
  readonly sessionLock?: AttemptSessionLock;
  // C1c: similarity, integrity cases, appeals, the reviewers' setting, erasure (contest-similarity.ts, integrity.ts).
  // C5a: the downloads made at once (contest-csv.ts, contest-report.ts, contest-zip.ts).
  // C5b: the export jobs and their links (contest-export.ts).
  /** Photos and everything else in ZIPs made in the background, sealed at rest, fetched by links of 15 minutes. */
  readonly exports?: ContestExports;
  // C7: the phone's third eye (contest-eye.ts).
}

/** The contest's services, built once from {@link ContestBase}. Each lane sets its own under its line. */
export function contestServices(base: ContestBase): ContestServices {
  void base;
  const services: { -readonly [K in keyof ContestServices]: ContestServices[K] } = {};
  // C1a:
  // C1b:
  // C1c:
  // C5a:
  // C5b:
  const exportPartBytes = exportPartBytesFromEnv(process.env);
  services.exports = new ContestExports({
    jobs: base.stores.exportJobs,
    source: exportJobSource(base.stores.exportJobs, base.proctor),
    // Lane C5a's tables and each candidate's report, events and code (contest-csv.ts, contest-report.ts): until they
    // are given here, the server makes photo (media) exports only, and says so.
    files: null,
    identity: base.identity,
    audit: (orgId, entry) => base.ledger.appendAudit(exportScope(orgId), entry),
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
  return services;
}
