import type { PushSender } from "./push.js";
import type Anthropic from "@anthropic-ai/sdk";
import type { FastifyInstance } from "fastify";
import type { CodeRunner } from "@parikshaa/runner";
import type { JudgeOptions, JudgeQueue } from "./judge-queue.js";
import { attemptId, examId, orgId, type OrgId } from "@parikshaa/core";
import { BillingStore, DataKeys, IdentityStore, ProctorStore, InvigilationStore, InvitationStore, LedgerStore, OutboxStore, PracticeStore, PrepCampusStore, ClassStore, PrepCommunityStore, PrepEngageStore, PrepPlusStore, PrepStore, LearnSettingsStore, LearnAnnouncementStore, LearnCatalogStore, LearnSearchStore, LearnCountsStore, PrivacyStore, QuestionBank, QuestionMedia, ReportStore, FeedbackStore, LabStore, RecheckStore, MarkingStore, PlacementStore, SeatStore, ShortlistStore, InterviewStore, AiInterviewStore,
  AccommodationStore, ProxyStore, ReviewStore, DepartmentStore, staffScope, LibraryStore, QuestionDraftStore, CandidateStore, HireStore, HireApplicationStore, HirePipelineStore, HirePrivacyStore, HirePlaceStore, HireScreeningStore, HireTestStore, HireInterviewStore, LiveVideoStore, HireRoomStore, SafeBrowserStore, HireOfferStore, HireIntegrityStore, HireLearnStore, HireQuestionStore, HireReportStore, HireOperatorStore, ContentStore, ContentMediaStore, ContentTakedownStore, seesTakenDown, type BlobStore, type SqlExecutor } from "@parikshaa/store";
import { MediaEncoder } from "./content-media-encode.js";
import { ContentUploads } from "./content-uploads.js";
import { TestSets } from "./test-sets.js";
import { LabService } from "./lab.js";
import { SafeBrowserService } from "./safe-browser.js";
import { RecheckService } from "./rechecks.js";
import { MarkingService } from "./marking.js";
import { PlacementService } from "./placement.js";
import { SeatService } from "./seats.js";
import { ShortlistService } from "./shortlists.js";
import { CandidateReports } from "./candidate-report.js";
import { ClassService } from "./classes.js";
import { AccommodationService } from "./accommodations.js";
import { InterviewService } from "./interviews.js";
import { AiInterviewService } from "./ai-interview.js";
import { StudentMessages } from "./student-messages.js";
import { ProxyService } from "./proxy.js";
import { ExamReviewService } from "./exam-review.js";
import { DepartmentService } from "./departments.js";
import { AttemptTokens } from "./auth.js";
import { DeliveryWorker, type Mailer, type SmsSender, type WhatsAppSender } from "./delivery.js";
import { buildIntegrations } from "./integrations.js";
import type { AtsBaseUrls } from "./ats.js";
import type { SafeHttpOptions } from "./safe-http.js";
import { InvigilationService } from "./invigilation.js";
import { contestServices, contestStores, examContestOptions, type ContestServices } from "./contest-wiring.js";
import { InviteCodes } from "./invite-codes.js";
import { InvitationService } from "./invitation-service.js";
import { PrivacyService } from "./privacy.js";
import { BillingService } from "./billing.js";
import { ProctorService } from "./proctoring.js";
import type { BankDetails, Supplier } from "./gst.js";
import type { PaymentGateway } from "./razorpay.js";
import { ResultsService } from "./results.js";
import { PracticeService } from "./practice.js";
import { LearnMedia, type MediaPurge } from "./content-view.js";
import { PrepService } from "./prep.js";
import { LearnSettings } from "./learn-settings.js";
import { LearnAnnouncements } from "./learn-announcements.js";
import { LearnCatalog } from "./learn-catalog.js";
import { createLearnLanes, type LearnLanes } from "./learn-lanes.js";
import { LearnSearch } from "./learn-search.js";
import { LearnHome } from "./learn-home.js";
import { ContentManager } from "./content-manager.js";
import { ContentTakedowns, takedownPictures } from "./content-takedowns.js";
// ---- TP1 L1 ----
// ---- end L1 ----
// ---- TP1 L4a ----
// ---- end L4a ----
// ---- TP1 L5a ----
// ---- end L5a ----
// ---- TP1 L5b ----
// ---- end L5b ----
// ---- TP1 L6 ----
// ---- end L6 ----
// ---- TP1 L7 ----
// ---- end L7 ----
import { PrepEngage } from "./prep-engage.js";
import { PrepCampus } from "./prep-campus.js";
import { PrepPlus } from "./prep-plus.js";
import { PrepCommunity } from "./prep-community.js";
import { StarterPacks } from "./starter-packs.js";
import { Sahayak } from "./sahayak.js";
import { PracticeIdentity } from "./practice-identity.js";
import { LearnerReset } from "./learner-reset.js";
import { buildServer, type ServerOptions } from "./server.js";
import { ExamService } from "./service.js";
import { StaffAuth } from "./staff-auth.js";
import { StaffSecrets } from "./staff-secrets.js";
import { StaffSecurity } from "./staff-security.js";
import { OperatorService, Operators } from "./operator.js";
import { LibraryService } from "./library.js";
import { QuestionDrafts } from "./question-drafts.js";
import { Candidates } from "./candidates.js";
import { HireService } from "./hire.js";
import { HireApplications, NOTICES_WITH_PHOTOS, type HireContact } from "./hire-apply.js";
import { HireMessages } from "./hire-messages.js";
import { HirePipeline } from "./hire-pipeline.js";
import { HireInvitations } from "./hire-invites.js";
import { HirePrivacy } from "./hire-privacy.js";
import { HirePlace } from "./hire-place.js";
import { HireScreening } from "./hire-screen.js";
import { testPrivacy } from "./hire-proctoring.js";
import { HireTests, unread } from "./hire-tests.js";
import { HireLearn } from "./hire-learn.js";
import { HireInterviews } from "./hire-interviews.js";
import { LiveVideoService } from "./live-video.js";
import { HireRooms } from "./hire-rooms.js";
import type { LiveVideo } from "./live-video-provider.js";
import { HireOffers } from "./hire-offers.js";
import { HireQuestions } from "./hire-questions.js";
import { HireIntegrity } from "./hire-integrity.js";
import { HireChecks } from "./hire-checks.js";
import { HireInsight } from "./hire-insight.js";
import { HireOperator } from "./hire-operator.js";
import { HireStaffMail, STAFF_PURPOSE } from "./hire-staff-mail.js";
import type { InterviewListener } from "./interviews.js";
import type { AiInterviewListener } from "./ai-interview.js";
import type { EventListener } from "./webhooks.js";
import { Onboarding, type SignupPolicy } from "./onboarding.js";
import { DailyPilotReport } from "./pilot-report.js";

/**
 * The whole service, wired: the server and the delivery worker over one
 * database. `main.ts` fills this in from the environment; the browser, chaos
 * and load harnesses fill it in with a scripted model, so what they exercise
 * is what production runs.
 */
export interface AssembleOptions {
  readonly sql: SqlExecutor;
  readonly client: Anthropic;
  readonly runner?: CodeRunner;
  /** How practice's programs queue for the runner: at most so many at once, contests first. */
  readonly judge?: JudgeOptions;
  /** The server's secret: attempt tokens, invitation codes and integration secrets derive from it. */
  readonly secret: string;
  /** Where candidates open their links. */
  readonly publicUrl: string;
  /**
   * The key-encryption key for attempts' data keys (`PARIKSHAA_DATA_KEY`): 32
   * bytes, base64. Candidates' answers and identities are sealed under keys it
   * wraps; lose it and no sealed ledger can be read again.
   */
  readonly dataKey: string;
  /** Razorpay, to sell prepaid credits. Without it credits are still spent; they can only be granted. */
  readonly gateway?: PaymentGateway | null;
  /** The practice tutor's model; Claude Opus 5.5 unless set. */
  readonly tutorModel?: string;
  /**
   * Sahayak's AI is coming soon (sahayak.ts TUTOR_COMING_SOON): every ask that would call the model is refused with
   * 403 coming_soon, and Plus sells no credits pack. Absent: the constant. False only for a server that opens the AI
   * on purpose (`SAHAYAK=on`), and for the browser suite's stack, which answers with a scripted model.
   */
  readonly tutorSoon?: boolean;
  /** Opens this server for Sahayak in projects (project-agent.ts), which a site then turns on (`projectAgent`). Absent: it is nowhere. */
  readonly projectAgent?: { readonly model?: string };
  /** Who Parikshaa's tax invoices are issued by. */
  readonly supplier?: Supplier | null;
  /** Where bank transfers against a quotation go. */
  readonly bank?: BankDetails | null;
  readonly mailer?: Mailer | null;
  /** Web Push for the learners' daily reminder; absent or null: none. */
  readonly push?: PushSender | null;
  readonly sms?: SmsSender | null;
  readonly whatsapp?: WhatsAppSender | null;
  /** Lever's API root, such as its sandbox https://api.sandbox.lever.co; Lever's own when absent. */
  readonly atsBases?: AtsBaseUrls;
  /** Outbound requests to webhooks and ATSs: only a browser-suite server lets them reach private addresses. */
  readonly http?: SafeHttpOptions;
  /** Institutions may sign themselves up, on these terms. Absent: only the admin CLI makes organisations. */
  readonly signup?: SignupPolicy | null;
  /** The operator's address for the pilot report each morning. Absent: no report is sent. */
  readonly pilotReportTo?: string | null;
  /** A bucket for proctoring photos (Supabase Storage). Absent: they stay in Postgres. */
  readonly blobs?: BlobStore | null;
  /** Who carries the video of live interviews (live-video-provider.ts). Absent or null: they keep their outside link. */
  readonly liveVideo?: LiveVideo | null;
  /**
   * A bucket for test sets over 64 KiB (Supabase Storage, `learn-tests`; test-sets.ts). Absent: they stay in their
   * rows, unless `requireTestStorage`, when an item with one fails its check and nothing large reaches the database.
   */
  readonly testBlobs?: BlobStore | null;
  /** Production: a large test set is never kept in the database (NODE_ENV=production). */
  readonly requireTestStorage?: boolean;
  /**
   * The bucket for Learn's pictures (Supabase Storage, `learn-media`; plan P11). Absent: their bytes go in the
   * library's rows, in development and CI only: where `requireMediaStorage` (else `requireTestStorage`, production),
   * an upload with a picture is refused until the bucket is set up (the owner's O28). The uploads write to it and the
   * learner's picture routes read from it: both must be given this one store.
   */
  readonly learnMediaBlobs?: BlobStore | null;
  readonly requireMediaStorage?: boolean;
  /** The judge's cache of stored test sets, in bytes (256 MiB unless set). */
  readonly testsCacheBytes?: number;
  /**
   * Empties the CDN's copies of Learn's open pictures at a takedown (media-routes.ts `mediaPurgeFromEnv`, plan O34).
   * Absent or null: the CDN keeps no picture, so nothing taken down is served from it.
   */
  readonly learnMediaPurge?: MediaPurge | null;
  /** Parikshaa's operators by address (PARIKSHAA_OPERATORS): the operator panel is theirs alone. */
  readonly operators?: readonly string[];
  /** Networks the operator's pages open from (OPERATOR_ALLOW_CIDRS). Empty or absent: any. */
  readonly operatorNetworks?: readonly string[];
  /** Parikshaa's grievance officer, named in Hire's notice (S8). Absent or null: Hire takes no applications. */
  readonly hireGrievance?: HireContact | null;
  /** Jobs may have applications read by the AI as they arrive (P16). Off until its readings have been measured; staff can always ask. */
  readonly hireAutoScreen?: boolean;
  /** The address (slug) of Parikshaa's own Learn site, whose learners are one person with the candidates of Jobs (M1). Absent: joined to nothing. */
  readonly hireLearnSite?: string;
  readonly server?: Pick<ServerOptions, "clients" | "log" | "trustProxy" | "rateLimits" | "loginThrottle" | "attemptTtlSeconds" | "signupLimit" | "openerPolicy" | "androidApp" | "sha" | "watch" | "telemetry">;
}

export function assemble(o: AssembleOptions): {
  app: FastifyInstance;
  worker: DeliveryWorker;
  privacy: PrivacyService;
  billing: BillingService;
  identity: IdentityStore;
  /** Null unless {@link AssembleOptions.pilotReportTo} is given. */
  dailyReport: DailyPilotReport | null;
  /** Queues the hour's daily reminders. */
  prepEngage: PrepEngage;
  /** Deletes from the bucket the photos of erased attempts, every organisation's. Returns how many. */
  sweepMedia: () => Promise<number>;
  /** The Parikshaa Library, to file its built-in questions at boot. */
  library: LibraryService;
  questionDrafts: QuestionDrafts;
  /** Candidates' accounts for Hire, for the hourly sweep (F4). */
  candidates: Candidates;
  /** Hire's own sweep: applications past their time, lapsed invitations, stale jobs (S9). */
  hirePrivacy: HirePrivacy;
  /** Hire's AI readings, on a loop of their own (F8). */
  hireScreening: HireScreening;
  /** A job's tests: those nobody opened in time are marked every few minutes (P6). */
  hireTests: HireTests;
  /** Hire's interview rounds; `tick()` ends what nobody came to and tells the rounds that did not hear (H4b). */
  hireInterviews: HireInterviews;
  /** The video of live interviews; `tick()` saves what was recorded, and deletes what is not wanted (row 106). */
  liveVideo: LiveVideoService;
  /** `tick()` makes the checks after a test: photos and code compared (H5b). */
  hireChecks: HireChecks;
  /** `tick()` ends offers past their last day (H4c). */
  hireOffers: HireOffers;
  /** `tick()` queues the hiring team's morning mail (P13). */
  hireStaffMail: HireStaffMail;
  /** `sweep()` drops reports about jobs decided long ago (H7). */
  hireOperator: HireOperator;
  /** The content upload's worker, for the sweep that takes up items left waiting (P16). */
  contentUploads: ContentUploads;
  /** A proctored contest's services: main.ts runs `contests.sweep` every 15 s (contest-wiring.ts). */
  contests: ContestServices;
  /** TP2 to TP8's services, for the hourly sweep (learn-lanes.ts). */
  learnLanes: LearnLanes;
  /** The learners' and the exams' judge queues as they stand (null: no runner), for the server's own watch (ops-watch.ts). */
  judgeStats: () => readonly (ReturnType<JudgeQueue["stats"]> | null)[];
} {
  const keys = new DataKeys(o.dataKey);
  const proctorStore = new ProctorStore(o.sql, keys, { blobs: o.blobs ?? null });
  const store = new LedgerStore(o.sql, { keys });
  const identity = new IdentityStore(o.sql);
  // Metering needs the exam service for its audit, and the exam service meters: bound late.
  let billing: BillingService | undefined;
  const reviewStore = new ReviewStore(o.sql);
  // A paper with its reviewer, or approved, is locked (CL60): bound late, as the review service audits through the exam service.
  let examReviews: ExamReviewService | undefined;
  let departments: DepartmentService | undefined;
  // A proctored contest's tables, and what the exam service is given for contest mode (contest-wiring.ts).
  const contestStoreSet = contestStores(o.sql);
  const hireTestStore = new HireTestStore(o.sql, keys.records("hire"));
  const service = new ExamService({
    departments: (actor) => departments!.scope(actor),
    store,
    identity,
    client: o.client,
    peopleOnly: async (org, attempt) => (await hireTestStore.aiTerms(org, attempt))?.peopleOnly === true,
    locked: async (org, exam, next) => (await examReviews?.locked(org, exam)) ?? (next === undefined ? null : safeBrowser.refuses(org, next)),
    ...(o.runner === undefined ? {} : { runner: o.runner }),
    meter: { consume: (org, attempt) => billing!.consume(org, attempt), refund: (org, attempt) => billing!.refund(org, attempt) },
    ...examContestOptions(contestStoreSet, o.judge),
  });
  const billingStore = new BillingStore(o.sql);
  billing = new BillingService({
    store,
    billing: billingStore,
    identity,
    exams: service,
    gateway: o.gateway ?? null,
    supplier: o.supplier ?? null,
    bank: o.bank ?? null,
  });
  examReviews = new ExamReviewService({ reviews: reviewStore, ledger: store, exams: service });
  const tokens = new AttemptTokens(o.secret);
  const invitationStore = new InvitationStore(o.sql);
  // Records kept sealed outside the ledger (T1), and swept with the retention period.
  const interviewStore = new InterviewStore(o.sql, keys.records("interviews"));
  const placementStore = new PlacementStore(o.sql, keys.records("students"));
  const accommodations = new AccommodationService({ store: new AccommodationStore(o.sql, keys.records("accommodations")), exams: service });
  // Told of what comes of interviews: Hire's rounds, made below (H4b).
  const interviewListeners: InterviewListener[] = [];
  const aiInterviewListeners: AiInterviewListener[] = [];
  const interviews = new InterviewService({
    listeners: interviewListeners,
    store: interviewStore,
    exams: service,
    secret: o.secret,
    publicUrl: o.publicUrl,
    staff: (org) => identity.listUsers(org),
    mailer: o.mailer ?? null,
    enqueue: (org, drafts) => invitationStore.enqueue(staffScope(org), drafts),
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
  });
  const aiInterviewStore = new AiInterviewStore(o.sql, keys.records("ai-interviews"));
  const aiInterviews = new AiInterviewService({
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    listeners: aiInterviewListeners,
    store: aiInterviewStore,
    exams: service,
    secret: o.secret,
    publicUrl: o.publicUrl,
    mailer: o.mailer ?? null,
    enqueue: (org, drafts) => invitationStore.enqueue(staffScope(org), drafts),
  });
  const studentMessages = new StudentMessages({
    placement: placementStore,
    identity,
    mailer: o.mailer ?? null,
    whatsapp: o.whatsapp ?? null,
    enqueue: (org, drafts) => invitationStore.enqueue(staffScope(org), drafts),
    offerLink: (org, code) => `${o.publicUrl.replace(/\/$/, "")}/?offer=${encodeURIComponent(`${org}.${code}`)}`,
    applyLink: (org, code) => `${o.publicUrl.replace(/\/$/, "")}/?apply=${encodeURIComponent(`${org}.${code}`)}`,
  });
  const privacy = new PrivacyService({
    store,
    privacy: new PrivacyStore(o.sql),
    invitations: invitationStore,
    identity,
    exams: service,
    proctor: proctorStore,
    tutor: new PrepPlusStore(o.sql),
    records: [
      { kind: "interviews", sweep: (orgId, before) => interviewStore.sweep(orgId, before) },
      { kind: "ai_interviews", sweep: (orgId, before) => aiInterviewStore.sweep(orgId, before) },
    ],
  });
  const labStore = new LabStore(o.sql);
  const lab = new LabService({ lab: labStore, invitations: invitationStore, store, exams: service });
  // Made below, once the results it reads exist; the hook is called only when a candidate starts.
  let proxy: ProxyService | null = null;
  const seatStore = new SeatStore(o.sql);
  const safeBrowser: SafeBrowserService = new SafeBrowserService({
    store: new SafeBrowserStore(o.sql),
    exams: service,
    ledger: store,
    invitations: () => invitations,
    tokens,
    accounts: new CandidateStore(o.sql),
    hire: () => hireTests,
    secret: o.secret,
    publicUrl: o.publicUrl,
    attemptTtlSeconds: o.server?.attemptTtlSeconds ?? 3 * 60 * 60,
  });
  const invitations: InvitationService = new InvitationService({
    safeBrowser,
    notice: (orgId) => privacy.noticeFor(orgId),
    seat: async (orgId, examId, ref) => (await seatStore.seats(orgId, examId)).find((s) => s.ref === ref) ?? null,
    origin: async (...args) => proxy?.recordOrigin(...args),
    lab,
    exams: service,
    store,
    invitations: invitationStore,
    codes: new InviteCodes(o.secret),
    tokens,
    publicUrl: o.publicUrl,
  });
  invitations.arrangements = accommodations;
  // Told of attempts' events with the webhooks; Hire joins once it is built (F21).
  const attemptListeners: EventListener[] = [];
  const integrations = buildIntegrations({
    listeners: attemptListeners,
    sql: o.sql,
    store,
    invitationStore,
    invitations,
    exams: service,
    secret: o.secret,
    publicUrl: o.publicUrl,
    ...(o.atsBases === undefined ? {} : { atsBases: o.atsBases }),
    ...(o.http === undefined ? {} : { http: o.http }),
  });

  const secrets = new StaffSecrets(o.secret);
  const auth = new StaffAuth(identity, { secrets });
  const security = new StaffSecurity({ identity, auth, secrets, publicUrl: o.publicUrl, mailer: o.mailer ?? null });
  const operators = new Operators(o.operators ?? []);
  departments = new DepartmentService({ departments: new DepartmentStore(o.sql), identity, operators, exams: service, invite: (email) => security.requestReset(email) });

  const bank = new QuestionBank(o.sql);
  const operator = new OperatorService({
    identity,
    billing: billingStore,
    reports: new ReportStore(o.sql),
    exams: service,
    operators,
    networks: o.operatorNetworks,
    now: () => Date.now(),
  });
  const libraryStore = new LibraryStore(o.sql);
  const library = new LibraryService({ library: libraryStore, operator, exams: service });
  const questionDrafts = new QuestionDrafts({ store: new QuestionDraftStore(o.sql), bank, library: libraryStore, identity, exams: service, outbox: new OutboxStore(o.sql) });
  const hireStore = new HireStore(o.sql);
  const hire = new HireService({ store: hireStore, identity, recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail) });
  const candidateStore = new CandidateStore(o.sql, keys.records("candidates"), { blobs: o.blobs ?? null });
  const hirePrivacyStore = new HirePrivacyStore(o.sql, keys.records("hire"), { blobs: o.blobs ?? null });
  const hirePrivacy = new HirePrivacy({
    store: hirePrivacyStore,
    accounts: candidateStore,
    identity,
    privacy: new PrivacyStore(o.sql),
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    eraseHeld: async (orgId) => {
      await hireTests.eraseLeft(orgId);
      await hireInterviews.eraseLeft(orgId);
      await liveVideo.eraseLeft(orgId);
      await hireRooms.eraseLeft(orgId);
      await safeBrowser.sweep(orgId);
    },
    warn: (line) => app.log.warn(line),
  });
  const candidates = new Candidates({ store: candidateStore, keys, mailer: o.mailer ?? null, eraseApplications: (account) => hirePrivacy.eraseCandidate(account) });
  const hireInvitations = new HireInvitations({ jobs: hireStore, store: hirePrivacyStore, identity, keys, recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail) });
  const hireApplicationStore = new HireApplicationStore(o.sql, keys.records("hire"), { blobs: o.blobs ?? null });
  const hirePlaceStore = new HirePlaceStore(o.sql);
  const hireApplications = new HireApplications({ place: hirePlaceStore, settled: (orgId, id) => hireIntegrity.heard(orgId, id), 
    jobs: hireStore,
    applications: hireApplicationStore,
    accounts: candidateStore,
    identity,
    privacy: new PrivacyStore(o.sql),
    retention: hirePrivacyStore,
    keys,
    grievance: o.hireGrievance ?? null,
    autoScreen: o.hireAutoScreen === true,
  });
  const hirePipelineStore = new HirePipelineStore(o.sql, keys.records("hire"), { blobs: o.blobs ?? null });
  const hireScreeningStore = new HireScreeningStore(o.sql, keys.records("hire"));
  const hireScreening = new HireScreening({ settled: (orgId, id) => hireIntegrity.heard(orgId, id), store: hireScreeningStore, applications: hireApplicationStore, jobs: hireStore, identity, exams: service, outbox: new OutboxStore(o.sql) });
  const hirePipeline = new HirePipeline({
    jobs: hireStore,
    list: (actor) => hire.titles(actor),
    pipeline: hirePipelineStore,
    screenings: hireScreeningStore,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
  });
  const hireMessages = new HireMessages({ applications: hireApplicationStore, identity, mailer: o.mailer ?? null, publicUrl: o.publicUrl, interviews });
  const onboarding = new Onboarding({
    identity,
    auth,
    billing: billingStore,
    bank,
    exams: service,
    signup: o.signup ?? null,
    secrets,
    mailer: o.mailer ?? null,
    publicUrl: o.publicUrl,
    operators,
  });
  const practiceStore = new PracticeStore(o.sql);
  // One set of stored tests for the judge and the content worker: one cache, one bucket.
  const testSets = new TestSets({ blobs: o.testBlobs ?? null, requireStorage: o.requireTestStorage ?? false, ...(o.testsCacheBytes === undefined ? {} : { cacheBytes: o.testsCacheBytes }) });
  // Learn's pictures (plan P23): a page's list behind its locks, and the two picture routes. They read the same bucket
  // the uploads write (`learnMediaBlobs`). None yet: bytes stay in their rows (development, CI) until the learn-media
  // bucket is set up (plan O28). The CDN keeps open ones only with a purge (O34).
  const learnMediaBlobs = o.learnMediaBlobs ?? null;
  const learnPictures = LearnMedia.on(o.sql, { serverSecret: o.secret, blobs: learnMediaBlobs, purge: o.learnMediaPurge ?? null, warn: (line) => app.log.warn(line) });
  const practice = new PracticeService({ store: practiceStore, bank, tests: testSets, media: learnPictures, ...(o.runner === undefined ? {} : { runner: o.runner }), ...(o.judge === undefined ? {} : { judge: o.judge }) });
  const prepCampus = new PrepCampus({ store: new PrepCampusStore(o.sql), plus: new PrepPlusStore(o.sql) });
  const practiceIdentity = new PracticeIdentity({
    store: practiceStore,
    practice,
    secrets,
    secret: o.secret,
    publicUrl: o.publicUrl,
    mailer: o.mailer ?? null,
    onVerified: (orgId, learner) => prepCampus.claim(orgId, learner),
  });
  const prepStore = new PrepStore(o.sql);
  // Learn's settings (0097): screens on, off or Soon, and the streak and coin rules Prep pays by.
  const learnSettings = new LearnSettings({ store: new LearnSettingsStore(o.sql) });
  // Credits are sold only while the tutor can spend them: Plus is told what Sahayak is told (tutorSoon).
  const prepPlus = new PrepPlus({ store: new PrepPlusStore(o.sql), practice: practiceStore, gateway: o.gateway ?? null, supplier: o.supplier ?? null, ...(o.tutorSoon === undefined ? {} : { aiSoon: o.tutorSoon }) });
  const prepCommunity = new PrepCommunity({ practice: practiceStore, prep: prepStore, store: new PrepCommunityStore(o.sql), plus: prepPlus, publicUrl: o.publicUrl, profilesOpen: async (orgId) => (await learnSettings.config(orgId)).features.publicProfile });
  const people = (orgId: Parameters<PrepCommunity["people"]>[0], ids: readonly string[]) => prepCommunity.people(orgId, ids);
  practice.usePeople(people);
  practice.useCompanies((site, learner) => prepCommunity.problemCompanies(site, learner));
  // The author's hint on a problem's page obeys the tutor switch, as tutor/hint does.
  practice.useHintsOn(async (site) => (await prepPlus.settings(site.orgId)).tutorEnabled);
  const prepService: PrepService = new PrepService({ practice: practiceStore, store: prepStore, plus: prepPlus, settings: (orgId) => learnSettings.config(orgId), companyProblems: (site, learner) => prepCommunity.targetProblems(site, learner), planLate: (site, learner, plan) => prepEngage.queueLate(site, learner, plan), warn: (line) => app.log.warn(line), media: learnPictures });
  prepService.lockedProblems = (orgId) => practice.lockedProblems(orgId);
  prepService.usePeople(people);
  practice.usePotd((site) => prepService.potdToday(site));
  const prepEngage: PrepEngage = new PrepEngage({
    store: new PrepEngageStore(o.sql),
    practiceStore,
    practice,
    prep: prepService,
    mailer: o.mailer ?? null,
    push: o.push ?? null,
    secret: o.secret,
    publicUrl: o.publicUrl,
  });
  const recheckStore = new RecheckStore(o.sql);
  const rechecks = new RecheckService({ store, rechecks: recheckStore, invitations: invitationStore, identity, exams: service, secret: o.secret, publicUrl: o.publicUrl });
  const results = new ResultsService({ store, invitations: invitationStore, exams: service, proctor: proctorStore, identity, mailer: o.mailer ?? null, whatsapp: (o.whatsapp ?? null) !== null, releases: recheckStore });
  const hireTests: HireTests = new HireTests({
    noticeFrom: async (orgId) => {
      const org = await identity.getOrganisation(orgId);
      return org === null ? null : testPrivacy(org, { privacy: new PrivacyStore(o.sql), retention: hirePrivacyStore, grievance: o.hireGrievance ?? null });
    },
    lock: () => contests.lock ?? null,
    toMark: unread(service, new MarkingStore(o.sql)),
    gradeByKey: (orgId, attemptId) => service.gradeByKey(orgId, attemptId),
    safeBrowser: (orgId, examId) => safeBrowser.required(orgId, examId),
    settled: async (orgId, id) => {
      await hireIntegrity.heard(orgId, id);
      await hireChecks.ask(orgId, id);
    }, 
    store: hireTestStore,
    jobs: hireStore,
    invitations,
    invitationStore,
    results,
    billing: new BillingStore(o.sql),
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    eraseAttempt: (orgId, attemptId) => privacy.eraseForHire(orgId, attemptId),
  });
  attemptListeners.push(hireTests.listener);
  const hireInterviews: HireInterviews = new HireInterviews({ settled: (orgId, id) => hireIntegrity.heard(orgId, id), 
    store: new HireInterviewStore(o.sql, keys.records("hire")),
    jobs: hireStore,
    ai: aiInterviews,
    live: interviews,
    calendar: interviewStore,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
  });
  const liveVideo: LiveVideoService = new LiveVideoService({
    store: new LiveVideoStore(o.sql),
    provider: o.liveVideo ?? null,
    interviews: interviewStore,
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    booked: (account, orgId, applicationId) => hireInterviews.booked(account, orgId, applicationId),
    jobs: hireStore,
    identity,
    blobs: o.blobs ?? null,
    keys: keys,
    secret: o.secret,
    publicUrl: o.publicUrl,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    warn: (line) => app.log.warn(line),
  });
  const hireRooms = new HireRooms({
    store: new HireRoomStore(o.sql, keys.records("hire")),
    runner: o.runner ?? null,
    interviews: interviewStore,
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    booked: (account, orgId, applicationId) => hireInterviews.booked(account, orgId, applicationId),
    writeCode: (account, orgId, applicationId, code, language) => hireInterviews.writeCode(account, orgId, applicationId, code, language),
    identity,
    mailLink: (account, message) => candidates.mailLink(account, message),
    publicUrl: o.publicUrl,
  });
  interviewListeners.push(hireInterviews.onLive, liveVideo.onInterview);
  aiInterviewListeners.push(hireInterviews.onAi);
  const hireIntegrityStore = new HireIntegrityStore(o.sql, keys.records("hire"));
  const hireIntegrity: HireIntegrity = new HireIntegrity({
    store: hireIntegrityStore,
    jobs: hireStore,
    pipeline: hirePipelineStore,
    results,
    proctor: proctorStore,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    warn: (line) => app.log.warn(line),
  });
  const hireChecks: HireChecks = new HireChecks({ store: hireIntegrityStore, outbox: new OutboxStore(o.sql), identity, proxy: () => proxy, results, heard: hireIntegrity.heard });
  const hireOperator = new HireOperator({
    places: hirePlaceStore,
    store: new HireOperatorStore(o.sql, keys.records("hire")),
    operator,
    identity,
    jobs: hireStore,
    accounts: candidateStore,
    candidates,
    exams: service,
    reporters: keys.blind("hire-report"),
  });
  const hireInsight = new HireInsight({ jobs: hireStore, pipeline: hirePipelineStore, screenings: hireScreeningStore, integrity: hireIntegrityStore, reports: new HireReportStore(o.sql), results, proctor: proctorStore, evidence: { photo: (org, attempt, id) => proctorService.photoFor(org, attempt, id), watched: (org, attempt) => proctorService.viewFor(org, attempt), playback: (org, attempt) => proctorService.playbackFor(org, attempt), assists: (org, attempt) => service.assistsFor(org, attempt) } });
  const hireQuestionStore = new HireQuestionStore(o.sql, keys.records("hire"));
  const hireQuestions = new HireQuestions({
    store: hireQuestionStore,
    integrity: hireIntegrity,
    signs: hireIntegrityStore,
    applications: hireApplications,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
  });
  const hireOfferStore = new HireOfferStore(o.sql, keys.records("hire"));
  const hireOffers = new HireOffers({
    store: hireOfferStore,
    jobs: hireStore,
    hire: hire,
    pipeline: hirePipelineStore,
    candidates,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
  });
  const hireStaffMail = new HireStaffMail({ store: hireOfferStore, questions: hireQuestionStore, identity, applications: hireApplicationStore, mailer: o.mailer ?? null, consoleUrl: `${o.publicUrl.replace(/\/$/, "")}/console/` });
  const proctorService = new ProctorService({ store, proctor: proctorStore, exams: service });
  proxy = new ProxyService({
    photos: proctorStore,
    store: new ProxyStore(o.sql),
    proctor: proctorService,
    results,
    exams: service,
    secret: o.secret,
    labbed: async (orgId, examId) => (await labStore.get(staffScope(orgId), examId)).networks.length > 0,
    // A proctored contest's photos never go to AI photo compare (409 not_for_contests, docs/learn/CONTEST.md §9.3).
    contestExam: async (orgId, examId) => (await contestStoreSet.integrity.contestOfExam(staffScope(orgId), examId)) !== null,
    // A job's test: only where the notice its candidate agreed to said so (docs/hire/lanes/L5.md D4).
    photosAgreed: async (orgId, attemptId) => {
      // Nor of anyone who asked for people instead, or was never told, whatever the round's level and whoever asks.
      const terms = await hireTestStore.aiTerms(orgId, attemptId);
      if (terms !== null && (terms.peopleOnly || !terms.notices.every((n) => NOTICES_WITH_PHOTOS.has(n)))) return false;
      const rules = await store.roundRules(staffScope(orgId), attemptId as never);
      return rules === null || rules.level === null ? null : rules.aiPhotos;
    },
  });
  // Learn's pictures (plan P18): the library, its bucket or (development, CI) its rows, and the encoder's child process.
  const mediaInRows = !(o.requireMediaStorage ?? o.requireTestStorage ?? false);
  // What publishes content also finds what was taken down (0168), so a corrected version can go up while it stays down.
  const publishing = seesTakenDown(o.sql);
  const contentUploads = new ContentUploads({
    store: new ContentStore(publishing),
    practice: new PracticeStore(publishing),
    prep: new PrepStore(publishing),
    media: learnMediaBlobs !== null || mediaInRows ? { store: new ContentMediaStore(o.sql), blobs: learnMediaBlobs, encoder: new MediaEncoder() } : null,
    // The judge's content lane (P16): behind learners, on the own runner, as many items at once as it runs.
    run: practice.contentJudging ? (request) => practice.judgeRun(request, "content") : null,
    inFlight: practice.contentConcurrency,
    tests: testSets,
    onError: (error) => app.log.error({ err: error }, "The content upload's worker stopped"),
    log: (line) => app.log.warn(`The content upload's worker: ${line}`),
  });
  const invigilation = new InvigilationService({
    store,
    invitations: invitationStore,
    invigilation: new InvigilationStore(o.sql),
    exams: service,
    proctor: proctorStore,
  });
  const contests = contestServices({
    stores: contestStoreSet,
    exams: service,
    ledger: store,
    identity,
    invitations,
    invitationStore,
    lab,
    proctor: proctorStore,
    proctoring: proctorService,
    invigilation,
    privacy,
    results,
    practice,
    practiceStore,
    tests: testSets,
    mailer: o.mailer ?? null,
    sms: o.sms ?? null,
    blobs: o.blobs ?? null,
    keys,
    secret: o.secret,
    publicUrl: o.publicUrl,
    learnSettings: (orgId) => learnSettings.config(orgId),
    warn: (line) => app.log.warn(line),
  });
  const learnerReset = new LearnerReset({
    sql: o.sql, practice, settings: (orgId) => learnSettings.config(orgId), publicUrl: o.publicUrl, mailer: o.mailer ?? null,
    onVerified: (orgId, learner) => prepCampus.claim(orgId, learner), warn: (line) => app.log.warn(line),
  });
  // TP2 to TP8's services (docs/learn/launch/tp-all/SEAM.md).
  const learnLanes = createLearnLanes({
    sql: o.sql, practice, prep: prepService, plus: prepPlus, community: prepCommunity, service, identity, contests,
    settings: (orgId) => learnSettings.config(orgId), secret: o.secret, publicUrl: o.publicUrl, now: () => Date.now(), warn: (line) => app.log.warn(line),
    ...(o.projectAgent === undefined ? {} : { projectAgent: { client: o.client, ...o.projectAgent } }),
  });
  learnLanes.notices.useSenders({ mailer: o.mailer ?? null, push: (o.push ?? null) === null ? null : (learner, message) => prepEngage.notify(learner, message) });
  prepEngage.useNotices(learnLanes.notices);
  if ((o.push ?? null) !== null) learnLanes.friends.usePush((learner, message) => prepEngage.notify(learner, message));
  const hireLearn = new HireLearn({
    store: new HireLearnStore(o.sql),
    site: o.hireLearnSite ?? null,
    practice,
    learners: practiceStore,
    identity: practiceIdentity,
    lanes: learnLanes,
    candidates,
    accounts: candidateStore,
    applications: hireApplications,
    pipeline: hirePipelineStore,
    jobs: hireStore,
  });
  const app = buildServer({
    service,
    hireLearn,
    invitations,
    results,
    webhooks: integrations.webhooks,
    greenhouse: integrations.greenhouse,
    ats: integrations.ats,
    lti: integrations.lti,
    invigilation,
    privacy,
    billing,
    proctor: proctorService,
    proxy,
    examReviews,
    departments,
    feedback: new FeedbackStore(o.sql),
    lab,
    safeBrowser,
    rechecks,
    marking: new MarkingService({ store, marking: new MarkingStore(o.sql), exams: service, marked: (orgId, attemptId) => hireTests.marked(orgId, attemptId) }),
    seats: new SeatService({ seats: seatStore, invitations: invitationStore, store, identity, exams: service, codes: new InviteCodes(o.secret), secret: o.secret }),
    interviews,
    aiInterviews,
    accommodations,
    classes: new ClassService({ classes: new ClassStore(o.sql), campus: new PrepCampusStore(o.sql), prep: new PrepStore(o.sql), practice: new PracticeStore(o.sql), results, exams: service, identity }),
    reports: new CandidateReports({ results, identity, exams: service, secret: o.secret, publicUrl: o.publicUrl }),
    shortlists: new ShortlistService({ store: new ShortlistStore(o.sql), results, identity, exams: service, secret: o.secret, publicUrl: o.publicUrl }),
    placement: new PlacementService({ placement: placementStore, messages: studentMessages, secret: o.secret, store, exams: service, invitations, results, bank, publicUrl: o.publicUrl, identity }),
    tokens,
    auth,
    security,
    onboarding,
    operator,
    library,
    libraryStore,
    questionDrafts,
    candidates,
    hire,
    hireApplications,
    hirePipeline,
    hireInvitations,
    hirePrivacy,
    hireScreening,
    hireTests,
    hireInterviews,
    liveVideo,
    hireRooms,
    jobTest: (orgId, attemptId) => invitationStore.ofJob(staffScope(orgId), attemptId),
    hirePlace: new HirePlace({ store: hirePlaceStore, identity, recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail) }),
    hireOffers: { offers: hireOffers, mornings: hireStaffMail },
    hireIntegrity,
    hireQuestions,
    hireInsight,
    hireOperator,
    hsts: o.publicUrl.startsWith("https://"),
    identity,
    bank,
    media: new QuestionMedia(o.sql),
    practice,
    practiceIdentity,
    learnerReset,
    prep: prepService,
    starterPacks: new StarterPacks({ practice: practiceStore, prep: prepStore, service: prepService }),
    contentUploads,
    prepCommunity,
    prepEngage,
    learnSettings,
    // Learn's announcements (0098): the banner at the top of Learn's pages.
    learnAnnouncements: new LearnAnnouncements({ store: new LearnAnnouncementStore(o.sql) }),
    // TP1 (0099, 0100): the catalog, search, the dashboard's counts, the console's content manager.
    learnCatalog: new LearnCatalog({ prep: prepService, store: new LearnCatalogStore(o.sql) }),
    learnSearch: new LearnSearch({ store: new LearnSearchStore(o.sql) }),
    learnHome: new LearnHome({ store: new LearnCountsStore(o.sql), settings: (orgId) => learnSettings.config(orgId) }),
    contentManager: new ContentManager({ store: new ContentStore(o.sql) }),
    contentTakedowns: new ContentTakedowns({ store: new ContentTakedownStore(o.sql), pictures: takedownPictures(learnPictures) }),
    learnLanes,
    // ---- TP1 L1 ----
    // ---- end L1 ----
    // ---- TP1 L4a ----
    // ---- end L4a ----
    // ---- TP1 L5a ----
    // ---- end L5a ----
    // ---- TP1 L5b ----
    // ---- end L5b ----
    // ---- TP1 L6 ----
    // ---- end L6 ----
    // ---- TP1 L7 ----
    // ---- end L7 ----
    prepCampus,
    prepPlus: { plus: prepPlus, tutor: new Sahayak({ client: o.client, ...(o.tutorModel === undefined ? {} : { model: o.tutorModel }), ...(o.tutorSoon === undefined ? {} : { soon: o.tutorSoon }), practice: practiceStore, prep: prepStore, plus: prepPlus, lessonOpen: async (site, learner, slug) => !(await prepService.lesson(site, slug, learner)).locked, runningPaper: (site, learner) => learnLanes.runningPaper(site, learner), contestLocked: (org, problem) => practice.contestLocked(org, problem) }) },
    contests,
    ...o.server,
  });

  const dailyReport =
    o.pilotReportTo === undefined || o.pilotReportTo === null
      ? null
      : new DailyPilotReport({ identity, reports: new ReportStore(o.sql), mailer: o.mailer ?? null, to: o.pilotReportTo });

  const worker = new DeliveryWorker({
    outbox: new OutboxStore(o.sql),
    invitations: invitationStore,
    store,
    identity,
    link: (orgId, invitationId) => invitations.link(orgId, invitationId),
    mailer: o.mailer ?? null,
    sms: o.sms ?? null,
    whatsapp: o.whatsapp ?? null,
    recheck: (org, id) => rechecks.note(orgId(org), id),
    result: (org, invitation) => results.candidateResult(orgId(org), attemptId(invitation.attemptId!), examId(invitation.examId)),
    handlers: { ...integrations.handlers, staff_email: (item) =>
      item.purpose === "password_reset" || item.purpose === "staff_invite"
        ? security.resetMail(item)
        : item.purpose === "results_file"
          ? results.mail(item)
          : item.purpose === "pilot_report"
            ? (dailyReport?.mail(item) ?? Promise.resolve({ skip: "No pilot report address" }))
            : onboarding.mail(item),
      learner_email: (item) => (LearnerReset.owns(item) ? learnerReset.mail(item) : item.purpose === "reminder" ? prepEngage.reminderMail(item) : item.purpose === "plan_late" ? prepEngage.lateMail(item) : item.purpose === "learn_notice" ? learnLanes.notices.deliver(item) : practiceIdentity.verificationMail(item)),
      student: (item) => studentMessages.deliver(item), interview: (item) => (item.purpose.startsWith("ai_") ? aiInterviews.deliver(item) : interviews.deliver(item)),
      hire: (item) => (STAFF_PURPOSE.test(item.purpose) ? hireStaffMail.deliver(item) : hireMessages.deliver(item)) },
  });

  const sweepMedia = async () => {
    let deleted = 0;
    for (const org of await identity.organisationIds()) deleted += await proctorStore.emptyTrash(staffScope(org));
    return deleted;
  };

  return { app, worker, privacy, billing, identity, dailyReport, prepEngage, sweepMedia, library, questionDrafts, candidates, hirePrivacy, hireScreening, hireTests, hireInterviews, liveVideo, hireChecks, hireOffers, hireStaffMail, hireOperator, contentUploads, contests, learnLanes, judgeStats: () => [practice.judgeStats(), service.judgeStats()] };
}
