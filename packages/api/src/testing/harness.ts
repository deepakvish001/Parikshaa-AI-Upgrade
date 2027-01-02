import type { PushSender } from "../push.js";
import { OperatorService, Operators } from "../operator.js";
import { LibraryService } from "../library.js";
import { QuestionDrafts } from "../question-drafts.js";
import { Candidates } from "../candidates.js";
import { HireService } from "../hire.js";
import { NOTICES_WITH_PHOTOS, HireApplications, type HireContact } from "../hire-apply.js";
import { HireMessages } from "../hire-messages.js";
import { HirePipeline } from "../hire-pipeline.js";
import { HireInvitations } from "../hire-invites.js";
import { HirePrivacy } from "../hire-privacy.js";
import { HirePlace } from "../hire-place.js";
import { HireScreening } from "../hire-screen.js";
import { testPrivacy } from "../hire-proctoring.js";
import { HireTests, unread } from "../hire-tests.js";
import { HireLearn } from "../hire-learn.js";
import { HireInterviews } from "../hire-interviews.js";
import { LiveVideoService } from "../live-video.js";
import { HireRooms } from "../hire-rooms.js";
import type { LiveVideo } from "../live-video-provider.js";
import { HireOffers } from "../hire-offers.js";
import { HireQuestions } from "../hire-questions.js";
import { HireIntegrity } from "../hire-integrity.js";
import { HireChecks } from "../hire-checks.js";
import { HireInsight } from "../hire-insight.js";
import { HireOperator } from "../hire-operator.js";
import { HireStaffMail, STAFF_PURPOSE } from "../hire-staff-mail.js";
import type { InterviewListener } from "../interviews.js";
import type { AiInterviewListener } from "../ai-interview.js";
import type { EventListener } from "../webhooks.js";
import { Onboarding, type SignupPolicy } from "../onboarding.js";
import type Anthropic from "@anthropic-ai/sdk";
import { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { orgId, type OrgId, type Timestamp } from "@parikshaa/core";
import {
  IdentityStore,
  CandidateStore,
  HireApplicationStore,
  HirePipelineStore,
  HirePrivacyStore, HirePlaceStore,
  HireScreeningStore,
  HireTestStore,
  HireInterviewStore, LiveVideoStore, HireRoomStore, SafeBrowserStore, HireOfferStore, HireIntegrityStore, HireLearnStore, HireQuestionStore, HireReportStore, HireOperatorStore,
  OutboxStore,
  HireStore,
  InvigilationStore,
  InvitationStore,
  LedgerStore,
  PrivacyStore,
  BillingStore,
  ProctorStore,
  PracticeStore,
  PrepStore,
  LearnSettingsStore,
  LearnAnnouncementStore, LearnCatalogStore, LearnSearchStore, LearnCountsStore,
  PrepCommunityStore,
  PrepPlusStore,
  PrepEngageStore,
  PrepCampusStore, ClassStore,
  QuestionBank,
  QuestionMedia,
  DataKeys,
  FeedbackStore,
  LabStore,
  RecheckStore,
  MarkingStore,
  PlacementStore,
  SeatStore,
  ShortlistStore,
  InterviewStore,
  AiInterviewStore,
  AccommodationStore,
  ProxyStore,
  ReviewStore,
  DepartmentStore,
  ReportStore,
  LibraryStore, QuestionDraftStore,
  ContentStore,
  ContentTakedownStore,
  seesTakenDown,
  ContentMediaStore,
  staffScope,
  migrate,
  pgliteExecutor,
  type SqlExecutor,
  type StaffRole,
  type BlobStore,
} from "@parikshaa/store";
import type { CodeRunner } from "@parikshaa/runner";
import type { JudgeOptions } from "../judge-queue.js";
import { LabService } from "../lab.js";
import { SafeBrowserService } from "../safe-browser.js";
import { RecheckService } from "../rechecks.js";
import { MarkingService } from "../marking.js";
import { PlacementService } from "../placement.js";
import { SeatService } from "../seats.js";
import { ShortlistService } from "../shortlists.js";
import { CandidateReports } from "../candidate-report.js";
import { ClassService } from "../classes.js";
import { AccommodationService } from "../accommodations.js";
import { InterviewService } from "../interviews.js";
import { AiInterviewService } from "../ai-interview.js";
import { StudentMessages } from "../student-messages.js";
import { ProxyService } from "../proxy.js";
import { ExamReviewService } from "../exam-review.js";
import { DepartmentService } from "../departments.js";
import { AttemptTokens } from "../auth.js";
import { InviteCodes } from "../invite-codes.js";
import { InvigilationService } from "../invigilation.js";
import { contestServices, contestStores, examContestOptions, type ContestServices } from "../contest-wiring.js";
import { InvitationService } from "../invitation-service.js";
import { PrivacyService } from "../privacy.js";
import { BillingService } from "../billing.js";
import { ProctorService } from "../proctoring.js";
import type { Supplier } from "../gst.js";
import { FakeRazorpay } from "../razorpay.js";
import { buildIntegrations } from "../integrations.js";
import type { SafeHttpOptions } from "../safe-http.js";
import { ResultsService } from "../results.js";
import { PracticeService } from "../practice.js";
import { LearnMedia } from "../content-view.js";
import { PrepService } from "../prep.js";
import { LearnSettings } from "../learn-settings.js";
import { LearnAnnouncements } from "../learn-announcements.js";
import { LearnCatalog } from "../learn-catalog.js";
import { createLearnLanes, type LearnLanes } from "../learn-lanes.js";
import { LearnSearch } from "../learn-search.js";
import { LearnHome } from "../learn-home.js";
import { ContentManager } from "../content-manager.js";
import { ContentTakedowns, takedownPictures } from "../content-takedowns.js";
import { PrepPlus } from "../prep-plus.js";
import { PrepCommunity } from "../prep-community.js";
import { PrepEngage } from "../prep-engage.js";
import { PrepCampus } from "../prep-campus.js";
import { StarterPacks } from "../starter-packs.js";
import { ContentUploads } from "../content-uploads.js";
import { MediaEncoder } from "../content-media-encode.js";
import { TestSets } from "../test-sets.js";
import { Sahayak } from "../sahayak.js";
import { PracticeIdentity } from "../practice-identity.js";
import { LearnerReset } from "../learner-reset.js";
import { buildServer, type ServerOptions } from "../server.js";
import { ExamService } from "../service.js";
import { StaffAuth, hashPassword } from "../staff-auth.js";
import { StaffSecrets } from "../staff-secrets.js";
import { StaffSecurity } from "../staff-security.js";
import { stepAt, totpCode } from "../totp.js";
import type { ItemHandler, Mailer, WhatsAppSender } from "../delivery.js";
import type { AtsBaseUrls } from "../ats.js";

/**
 * Wiring shared by the API tests: a server over a real (in-process) Postgres,
 * with real staff accounts behind it.
 *
 * Tests sign in through `POST /auth/login` like any client would, so the
 * session and permission paths they exercise are the production ones.
 */

export const PASSWORD = "correct horse battery staple";
export const TOKEN_SECRET = "a".repeat(40);
export const PUBLIC_URL = "https://exam.test";
/** Every API test seals, as production does. */
export const DATA_KEY = Buffer.alloc(32, 9).toString("base64");
/** Hire's grievance officer in tests (S8). */
export const TEST_GRIEVANCE: HireContact = { name: "Grievance Officer", email: "grievance@parikshaa.test" };
/** Parikshaa as the tests' supplier: registered in Karnataka. */
export const SUPPLIER: Supplier = {
  legalName: "Parikshaa Assessments Pvt Ltd",
  gstin: "29AAGCP4401A1ZW",
  address: "12 Residency Road, Bengaluru 560025",
  sac: "998399",
};
/** Where the tests' bank transfers go. */
export const BANK = { accountName: "Parikshaa Assessments Pvt Ltd", accountNumber: "50200012345678", ifsc: "HDFC0001234", bank: "HDFC Bank, Residency Road" };

/**
 * A migrated, empty database.
 *
 * Starting PGlite and migrating it takes seconds; loading a snapshot of one
 * that already was takes a fraction of that. Migrated once per test file.
 */
let snapshot: Promise<File | Blob> | null = null;
export async function freshDatabase(): Promise<PGlite> {
  snapshot ??= (async () => {
    const template = new PGlite();
    await migrate(pgliteExecutor(template));
    const dump = await template.dumpDataDir("none");
    await template.close();
    return dump;
  })();
  const db = new PGlite({ loadDataDir: await snapshot });
  await db.waitReady;
  return db;
}

/** argon2 is deliberately slow; hash the shared test password once. */
let hashed: Promise<string> | null = null;
const passwordHash = () => (hashed ??= hashPassword(PASSWORD));

export interface Wiring {
  /** The starter packs (with `pendingPacks`, also those waiting for the owner's approval). */
  readonly starterPacks: StarterPacks;
  readonly handlers: ReturnType<typeof buildIntegrations>["handlers"] & {
    readonly staff_email: ItemHandler;
    readonly learner_email: ItemHandler;
    readonly student: ItemHandler;
    readonly interview: ItemHandler;
    readonly hire: ItemHandler;
  };
  /** For a delivery worker's candidate results (DeliveryWorkerOptions.result). */
  readonly results: ResultsService;
  /** For a delivery worker's recheck messages (DeliveryWorkerOptions.recheck). */
  readonly rechecks: RecheckService;
  readonly store: LedgerStore;
  readonly identity: IdentityStore;
  readonly service: ExamService;
  readonly privacy: PrivacyService;
  readonly billing: BillingService;
  readonly razorpay: FakeRazorpay;
  readonly security: StaffSecurity;
  readonly app: FastifyInstance;
  readonly prepEngage: PrepEngage;
  /** The bulk content upload: a test waits on its worker with `idle`. */
  readonly contentUploads: ContentUploads;
  /** Hire's readings and its sweep: a test runs their loops itself. */
  readonly hireScreening: HireScreening;
  readonly hireTests: HireTests;
  /** Drafts for the bank: a test runs their loop itself. */
  readonly questionDrafts: QuestionDrafts;
  readonly practiceIdentity: PracticeIdentity;
  readonly candidates: Candidates;
  readonly hireInterviews: HireInterviews;
  readonly liveVideo: LiveVideoService;
  readonly hireRooms: HireRooms;
  readonly hireOffers: HireOffers;
  readonly hireChecks: HireChecks;
  readonly hireOperator: HireOperator;
  readonly hireStaffMail: HireStaffMail;
  readonly hirePrivacy: HirePrivacy;
  /** A proctored contest's services as the server has them (contest-wiring.ts): a test can tick their sweep. */
  readonly contests: ContestServices;
  /** TP2 to TP8's services, as assemble.ts builds them. */
  readonly learnLanes: LearnLanes;
}

export async function wire(
  sql: SqlExecutor,
  options: {
    readonly client: Anthropic;
    readonly now?: () => Timestamp;
    readonly newId?: () => string;
    readonly runner?: CodeRunner;
    /** The judge's queue for practice, when a test needs it small. */
    readonly judge?: JudgeOptions;
    readonly server?: Partial<ServerOptions>;
    /** For integration tests against a local server. */
    readonly http?: SafeHttpOptions;
    readonly greenhouseHosts?: readonly string[];
    /** Where staff mail (password resets) goes. */
    readonly mailer?: Mailer;
    /** Starter packs may offer the packs still waiting for the owner's approval (PENDING_PACKS). */
    readonly pendingPacks?: boolean;
    readonly push?: PushSender;
    /** Results may go by WhatsApp too, as when the server has it set up. */
    readonly whatsapp?: boolean;
    /** What WhatsApp messages to students (offers, drive alerts) are sent with. */
    readonly whatsappSender?: WhatsAppSender;
    /**
     * The clock staff sign-in runs on. Off by default, so sessions do not
     * expire when a test moves `now` on by days; a second-factor test needs it.
     */
    readonly staffClock?: boolean;
    /** Lever's and Zoho's API roots, when a test stands in for them. */
    readonly atsBases?: AtsBaseUrls;
    /** Stands in for Google in a test of signing in with it. */
    readonly googleIssuer?: string;
    /** An ask's own wait (learner-reset.ts). */
    readonly learnerReset?: { readonly pause?: (ms: number) => Promise<unknown> };
    /** Institutions may sign themselves up, on these terms. */
    readonly signup?: SignupPolicy;
    /** A bucket for proctoring photos, as when Supabase Storage is configured. */
    readonly blobs?: BlobStore;
    /** Who carries live interviews' video; none unless given. */
    readonly liveVideo?: LiveVideo;
    /** A bucket for test sets over 64 KiB, as when Supabase Storage is configured (test-sets.ts). */
    readonly testBlobs?: BlobStore;
    /** As in production: a large test set with no bucket fails its item. */
    readonly requireTestStorage?: boolean;
    /** How the test sets wait between a put's tries (tests pass one that does not wait). */
    readonly testSleep?: (ms: number) => Promise<void>;
    /** The judge's cache of stored test sets, in bytes (0: every load reads storage). */
    readonly testCacheBytes?: number;
    /** Parikshaa's operators, by address (PARIKSHAA_OPERATORS). */
    readonly operators?: readonly string[];
  /** Networks the operator's pages open from (OPERATOR_ALLOW_CIDRS). Empty or absent: any. */
  readonly operatorNetworks?: readonly string[];
    /** Hire's grievance officer (S8); null: Hire takes no applications. A test officer when absent. */
    readonly hireGrievance?: HireContact | null;
    /** Jobs may have applications read as they arrive (P16). */
    readonly hireAutoScreen?: boolean;
    /** The Learn site whose learners are one with the candidates of Jobs. */
    readonly learnSite?: string | null;
    /**
     * Sahayak's AI coming soon, as every server has it (sahayak.ts TUTOR_COMING_SOON), and with it no credits pack
     * sold. Off unless asked, so the tutor's own tests reach the model; a test of the "coming soon" refusals asks for it.
     */
    readonly tutorSoon?: boolean;
    /** Opens Sahayak in projects, answered by `client`; absent: it is nowhere, as on every server today. */
    readonly projectAgent?: { readonly model?: string };
    /** Learn's pictures (content-view.ts), when a test needs a bucket or a CDN purge of its own. */
    readonly learnMedia?: LearnMedia;
  },
): Promise<Wiring> {
  const store = new LedgerStore(sql, { keys: new DataKeys(DATA_KEY), ...(options.now === undefined ? {} : { clock: options.now }) });
  const identity = new IdentityStore(sql);
  let billing: BillingService | undefined;
  let examReviews: ExamReviewService | undefined;
  let departments: DepartmentService | undefined;
  // A proctored contest's tables, and what the exam service is given for contest mode (contest-wiring.ts).
  const contestStoreSet = contestStores(sql);
  const hireTestStore = new HireTestStore(sql, new DataKeys(DATA_KEY).records("hire"));
  const service = new ExamService({
    departments: (actor) => departments!.scope(actor),
    store,
    identity,
    peopleOnly: async (org, attempt) => (await hireTestStore.aiTerms(org, attempt))?.peopleOnly === true,
    locked: async (org, exam, next) => (await examReviews?.locked(org, exam)) ?? (next === undefined ? null : safeBrowser.refuses(org, next)),
    meter: { consume: (org, attempt) => billing!.consume(org, attempt), refund: (org, attempt) => billing!.refund(org, attempt) },
    client: options.client,
    ...(options.now === undefined ? {} : { now: options.now }),
    ...(options.newId === undefined ? {} : { newId: options.newId }),
    ...(options.runner === undefined ? {} : { runner: options.runner }),
    ...examContestOptions(contestStoreSet),
  });
  examReviews = new ExamReviewService({ reviews: new ReviewStore(sql), ledger: store, exams: service, ...(options.now === undefined ? {} : { now: options.now }) });
  const razorpay = new FakeRazorpay();
  billing = new BillingService({
    store,
    billing: new BillingStore(sql),
    identity,
    exams: service,
    gateway: razorpay,
    supplier: SUPPLIER,
    bank: BANK,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const tokens = new AttemptTokens(TOKEN_SECRET);
  const invitationStore = new InvitationStore(sql);
  const records = new DataKeys(DATA_KEY);
  const interviewStore = new InterviewStore(sql, records.records("interviews"));
  const placementStore = new PlacementStore(sql, records.records("students"));
  const accommodations = new AccommodationService({ store: new AccommodationStore(sql, records.records("accommodations")), exams: service, ...(options.now === undefined ? {} : { now: options.now }) });
  const interviewListeners: InterviewListener[] = [];
  const aiInterviewListeners: AiInterviewListener[] = [];
  const interviews = new InterviewService({
    listeners: interviewListeners,
    store: interviewStore,
    exams: service,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    staff: (org) => identity.listUsers(org),
    mailer: options.mailer ?? null,
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    enqueue: (org, drafts) => invitationStore.enqueue(staffScope(org), drafts), ...(options.now === undefined ? {} : { now: options.now }),
  });
  const aiInterviewStore = new AiInterviewStore(sql, records.records("ai-interviews"));
  const aiInterviews = new AiInterviewService({
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    listeners: aiInterviewListeners,
    store: aiInterviewStore,
    exams: service,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    mailer: options.mailer ?? null,
    enqueue: (org, drafts) => invitationStore.enqueue(staffScope(org), drafts),
    ...(options.now === undefined ? {} : { now: options.now }),
    ...(options.newId === undefined ? {} : { newId: options.newId }),
  });
  const studentMessages = new StudentMessages({
    placement: placementStore,
    identity,
    mailer: options.mailer ?? null,
    whatsapp: options.whatsappSender ?? null,
    enqueue: (orgId, drafts) => invitationStore.enqueue(staffScope(orgId), drafts),
    offerLink: (orgId, code) => `${PUBLIC_URL}/?offer=${encodeURIComponent(`${orgId}.${code}`)}`,
    applyLink: (orgId, code) => `${PUBLIC_URL}/?apply=${encodeURIComponent(`${orgId}.${code}`)}`,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const privacy = new PrivacyService({
    records: [
      { kind: "interviews", sweep: (orgId, before) => interviewStore.sweep(orgId, before) },
      { kind: "ai_interviews", sweep: (orgId, before) => aiInterviewStore.sweep(orgId, before) },
    ],
    store,
    proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    privacy: new PrivacyStore(sql),
    invitations: invitationStore,
    identity,
    exams: service,
    tutor: new PrepPlusStore(sql),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const labStore = new LabStore(sql);
  const lab = new LabService({ lab: labStore, invitations: invitationStore, store, exams: service, ...(options.now === undefined ? {} : { now: options.now }) });
  let proxy: ProxyService | null = null;
  const seatStore = new SeatStore(sql);
  const safeBrowser: SafeBrowserService = new SafeBrowserService({
    store: new SafeBrowserStore(sql),
    exams: service,
    ledger: store,
    invitations: () => invitations,
    tokens,
    accounts: new CandidateStore(sql),
    hire: () => hireTests,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    attemptTtlSeconds: 3 * 60 * 60,
    ...(options.now === undefined ? {} : { now: options.now }),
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
    codes: new InviteCodes(TOKEN_SECRET),
    tokens,
    publicUrl: PUBLIC_URL,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  invitations.arrangements = accommodations;
  const attemptListeners: EventListener[] = [];
  const integrations = buildIntegrations({
    listeners: attemptListeners,
    sql,
    store,
    invitationStore,
    invitations,
    exams: service,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    ...(options.http === undefined ? {} : { http: options.http }),
    ...(options.greenhouseHosts === undefined ? {} : { greenhouseHosts: options.greenhouseHosts }),
    ...(options.atsBases === undefined ? {} : { atsBases: options.atsBases }),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const secrets = new StaffSecrets(TOKEN_SECRET);
  const auth = new StaffAuth(identity, {
    secrets,
    ...(options.now === undefined || options.staffClock !== true ? {} : { now: options.now }),
  });
  const security = new StaffSecurity({
    identity,
    auth,
    secrets,
    publicUrl: PUBLIC_URL,
    mailer: options.mailer ?? null,
    ...(options.http === undefined ? {} : { http: options.http }),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const operatorsOf = new Operators(options.operators ?? []);
  departments = new DepartmentService({ departments: new DepartmentStore(sql), identity, operators: operatorsOf, exams: service, invite: (email) => security.requestReset(email) });
  const testSets = new TestSets({
    blobs: options.testBlobs ?? null,
    requireStorage: options.requireTestStorage ?? false,
    ...(options.testSleep === undefined ? {} : { sleep: options.testSleep }),
    ...(options.testCacheBytes === undefined ? {} : { cacheBytes: options.testCacheBytes }),
  });
  // Learn's pictures (plan P23), signed with a key made from the test secret; a test may bring its own (a bucket, a purge).
  const learnMedia = options.learnMedia ?? LearnMedia.on(sql, { serverSecret: TOKEN_SECRET });
  const practice = new PracticeService({
    statsKeepMs: 0,
    store: new PracticeStore(sql),
    bank: new QuestionBank(sql),
    tests: testSets,
    media: learnMedia,
    ...(options.runner === undefined ? {} : { runner: options.runner }),
    ...(options.judge === undefined ? {} : { judge: options.judge }),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const prepPlus = new PrepPlus({
    store: new PrepPlusStore(sql),
    practice: new PracticeStore(sql),
    gateway: razorpay,
    supplier: SUPPLIER,
    // As the tutor below: credits are sold only while it can spend them.
    aiSoon: options.tutorSoon ?? false,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const learnSettings = new LearnSettings({ store: new LearnSettingsStore(sql) });
  const prepCommunity = new PrepCommunity({ practice: new PracticeStore(sql), prep: new PrepStore(sql), store: new PrepCommunityStore(sql), plus: prepPlus, publicUrl: PUBLIC_URL, profilesOpen: async (orgId) => (await learnSettings.config(orgId)).features.publicProfile, ...(options.now === undefined ? {} : { now: options.now }) });
  practice.usePeople((orgId, ids) => prepCommunity.people(orgId, ids));
  practice.useCompanies((site, learner) => prepCommunity.problemCompanies(site, learner));
  // The author's hint on a problem's page obeys the tutor switch, as tutor/hint does.
  practice.useHintsOn(async (site) => (await prepPlus.settings(site.orgId)).tutorEnabled);
  const prepService: PrepService = new PrepService({
    practice: new PracticeStore(sql),
    store: new PrepStore(sql),
    plus: prepPlus,
    settings: (orgId) => learnSettings.config(orgId),
    companyProblems: (site, learner) => prepCommunity.targetProblems(site, learner),
    planLate: (site, learner, plan) => prepEngage.queueLate(site, learner, plan),
    warn: (line) => app.log.warn(line),
    media: learnMedia,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  prepService.lockedProblems = (orgId) => practice.lockedProblems(orgId);
  prepService.usePeople((orgId, ids) => prepCommunity.people(orgId, ids));
  practice.usePotd((site) => prepService.potdToday(site));
  const starterPacks = new StarterPacks({ practice: new PracticeStore(sql), prep: new PrepStore(sql), service: prepService, pending: options.pendingPacks === true });
  const prepEngage: PrepEngage = new PrepEngage({
    store: new PrepEngageStore(sql),
    practiceStore: new PracticeStore(sql),
    practice,
    prep: prepService,
    mailer: options.mailer ?? null,
    push: options.push ?? null,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const prepCampus = new PrepCampus({ store: new PrepCampusStore(sql), plus: new PrepPlusStore(sql), ...(options.now === undefined ? {} : { now: options.now }) });
  const practiceIdentity = new PracticeIdentity({
    onVerified: (orgId, learner) => prepCampus.claim(orgId, learner),
    store: new PracticeStore(sql),
    practice,
    secrets,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    mailer: options.mailer ?? null,
    ...(options.http === undefined ? {} : { http: options.http }),
    ...(options.googleIssuer === undefined ? {} : { issuer: options.googleIssuer }),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const recheckStore = new RecheckStore(sql);
  const rechecks = new RecheckService({
    store,
    rechecks: recheckStore,
    invitations: invitationStore,
    identity,
    exams: service,
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const results = new ResultsService({
    store,
    invitations: invitationStore,
    exams: service,
    proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    identity,
    mailer: options.mailer ?? null,
    whatsapp: options.whatsapp ?? false,
    releases: recheckStore,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const proctorService = new ProctorService({
    store,
    proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    exams: service,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  proxy = new ProxyService({
    photos: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    store: new ProxyStore(sql),
    proctor: proctorService,
    results,
    exams: service,
    secret: TOKEN_SECRET,
    labbed: async (orgId, examId) => (await labStore.get(staffScope(orgId), examId)).networks.length > 0,
    // As assemble.ts: a proctored contest's photos never go to AI photo compare (409 not_for_contests).
    contestExam: async (orgId, examId) => (await contestStoreSet.integrity.contestOfExam(staffScope(orgId), examId)) !== null,
    // A job's test: only where the notice its candidate agreed to said so (docs/hire/lanes/L5.md D4).
    photosAgreed: async (orgId, attemptId) => {
      // Nor of anyone who asked for people instead, or was never told, whatever the round's level and whoever asks.
      const terms = await hireTestStore.aiTerms(orgId, attemptId);
      if (terms !== null && (terms.peopleOnly || !terms.notices.every((n) => NOTICES_WITH_PHOTOS.has(n)))) return false;
      const rules = await store.roundRules(staffScope(orgId), attemptId as never);
      return rules === null || rules.level === null ? null : rules.aiPhotos;
    },
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const operator = new OperatorService({
    identity,
    billing: new BillingStore(sql),
    reports: new ReportStore(sql),
    exams: service,
    operators: operatorsOf,
    networks: options.operatorNetworks,
    now: options.now ?? (() => Date.now()),
  });
  const onboarding = new Onboarding({
    identity,
    auth,
    billing: new BillingStore(sql),
    bank: new QuestionBank(sql),
    exams: service,
    signup: options.signup ?? null,
    secrets,
    mailer: options.mailer ?? null,
    publicUrl: PUBLIC_URL,
    operators: operatorsOf,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireStore = new HireStore(sql);
  const candidateStore = new CandidateStore(sql, new DataKeys(DATA_KEY).records("candidates"), { blobs: options.blobs ?? null });
  const hireApplicationStore = new HireApplicationStore(sql, new DataKeys(DATA_KEY).records("hire"), { blobs: options.blobs ?? null });
  const hirePrivacyStore = new HirePrivacyStore(sql, new DataKeys(DATA_KEY).records("hire"), { blobs: options.blobs ?? null });
  const hirePrivacy = new HirePrivacy({
    store: hirePrivacyStore,
    accounts: candidateStore,
    identity,
    privacy: new PrivacyStore(sql),
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    eraseHeld: async (orgId) => {
      await hireTests.eraseLeft(orgId);
      await hireInterviews.eraseLeft(orgId);
      await liveVideo.eraseLeft(orgId);
      await hireRooms.eraseLeft(orgId);
      await safeBrowser.sweep(orgId);
    },
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireScreeningStore = new HireScreeningStore(sql, new DataKeys(DATA_KEY).records("hire"));
  const hireScreening = new HireScreening({ settled: (orgId, id) => hireIntegrity.heard(orgId, id), 
    store: hireScreeningStore,
    applications: hireApplicationStore,
    jobs: hireStore,
    identity,
    exams: service,
    outbox: new OutboxStore(sql),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const questionDrafts = new QuestionDrafts({ store: new QuestionDraftStore(sql), bank: new QuestionBank(sql), library: new LibraryStore(sql), identity, exams: service, outbox: new OutboxStore(sql), ...(options.now === undefined ? {} : { now: options.now }) });
  const hireTests: HireTests = new HireTests({
    noticeFrom: async (orgId) => {
      const org = await identity.getOrganisation(orgId);
      return org === null ? null : testPrivacy(org, { privacy: new PrivacyStore(sql), retention: hirePrivacyStore, grievance: options.hireGrievance === undefined ? TEST_GRIEVANCE : options.hireGrievance });
    },
    lock: () => contests.lock ?? null,
    toMark: unread(service, new MarkingStore(sql)),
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
    billing: new BillingStore(sql),
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    eraseAttempt: (orgId, attemptId) => privacy.eraseForHire(orgId, attemptId),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  attemptListeners.push(hireTests.listener);
  const hireInterviews: HireInterviews = new HireInterviews({ settled: (orgId, id) => hireIntegrity.heard(orgId, id), 
    store: new HireInterviewStore(sql, new DataKeys(DATA_KEY).records("hire")),
    jobs: hireStore,
    ai: aiInterviews,
    live: interviews,
    calendar: interviewStore,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const liveVideo: LiveVideoService = new LiveVideoService({
    store: new LiveVideoStore(sql),
    provider: options.liveVideo ?? null,
    interviews: interviewStore,
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    booked: (account, orgId, applicationId) => hireInterviews.booked(account, orgId, applicationId),
    jobs: hireStore,
    identity,
    blobs: options.blobs ?? null,
    keys: new DataKeys(DATA_KEY),
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireRooms = new HireRooms({
    store: new HireRoomStore(sql, new DataKeys(DATA_KEY).records("hire")),
    runner: options.runner ?? null,
    interviews: interviewStore,
    managed: (org, user, applications) => hirePipelineStore.managed(org, user, applications),
    booked: (account, orgId, applicationId) => hireInterviews.booked(account, orgId, applicationId),
    writeCode: (account, orgId, applicationId, code, language) => hireInterviews.writeCode(account, orgId, applicationId, code, language),
    identity,
    mailLink: (account, message) => candidates.mailLink(account, message),
    publicUrl: PUBLIC_URL,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  interviewListeners.push(hireInterviews.onLive, liveVideo.onInterview);
  aiInterviewListeners.push(hireInterviews.onAi);
  const hire = new HireService({
    store: hireStore,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const candidates = new Candidates({
    store: candidateStore,
    keys: new DataKeys(DATA_KEY),
    mailer: options.mailer ?? null,
    eraseApplications: (account) => hirePrivacy.eraseCandidate(account),
    ...(options.now === undefined ? {} : { now: () => new Date(options.now!()) }),
  });
  const hirePipelineStore = new HirePipelineStore(sql, new DataKeys(DATA_KEY).records("hire"), { blobs: options.blobs ?? null });
  const hireIntegrityStore = new HireIntegrityStore(sql, new DataKeys(DATA_KEY).records("hire"));
  const hireIntegrity: HireIntegrity = new HireIntegrity({
    store: hireIntegrityStore,
    jobs: hireStore,
    pipeline: hirePipelineStore,
    results,
    proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireChecks: HireChecks = new HireChecks({ store: hireIntegrityStore, outbox: new OutboxStore(sql), identity, proxy: () => proxy, results, heard: hireIntegrity.heard, ...(options.now === undefined ? {} : { now: options.now }) });
  const hirePlaceStore = new HirePlaceStore(sql);
  const hireOperator = new HireOperator({
    places: hirePlaceStore,
    store: new HireOperatorStore(sql, new DataKeys(DATA_KEY).records("hire")),
    operator,
    identity,
    jobs: hireStore,
    accounts: candidateStore,
    candidates,
    exams: service,
    reporters: new DataKeys(DATA_KEY).blind("hire-report"),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireInsight = new HireInsight({ jobs: hireStore, pipeline: hirePipelineStore, screenings: hireScreeningStore, integrity: hireIntegrityStore, reports: new HireReportStore(sql), results, proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }), evidence: { photo: (org, attempt, id) => proctorService.photoFor(org, attempt, id), watched: (org, attempt) => proctorService.viewFor(org, attempt), playback: (org, attempt) => proctorService.playbackFor(org, attempt), assists: (org, attempt) => service.assistsFor(org, attempt) } });
  const hireOfferStore = new HireOfferStore(sql, new DataKeys(DATA_KEY).records("hire"));
  const hireOffers = new HireOffers({
    store: hireOfferStore,
    jobs: hireStore,
    hire,
    pipeline: hirePipelineStore,
    candidates,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireQuestionStore = new HireQuestionStore(sql, new DataKeys(DATA_KEY).records("hire"));
  const hireStaffMail = new HireStaffMail({ store: hireOfferStore, questions: hireQuestionStore, identity, applications: hireApplicationStore, mailer: options.mailer ?? null, consoleUrl: `${PUBLIC_URL}/console/`, ...(options.now === undefined ? {} : { now: options.now }) });
  const hireMessages = new HireMessages({
    applications: hireApplicationStore,
    identity,
    mailer: options.mailer ?? null,
    publicUrl: PUBLIC_URL,
    interviews,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const publishing = seesTakenDown(sql);
  const contentUploads = new ContentUploads({
    store: new ContentStore(publishing),
    practice: new PracticeStore(publishing),
    prep: new PrepStore(publishing),
    // Pictures as assemble.ts has them where no bucket is set up: their bytes in the library's rows (development, CI),
    // none at all where large files must be stored (`requireTestStorage`, production's refusal).
    media: options.requireTestStorage === true ? null : { store: new ContentMediaStore(sql), blobs: null, encoder: new MediaEncoder() },
    run: practice.contentJudging ? (request) => practice.judgeRun(request, "content") : null,
    inFlight: practice.contentConcurrency,
    tests: testSets,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const invigilation = new InvigilationService({
    store,
    proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    invitations: invitationStore,
    invigilation: new InvigilationStore(sql),
    exams: service,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const contests = contestServices({
    stores: contestStoreSet,
    exams: service,
    ledger: store,
    identity,
    invitations,
    invitationStore,
    lab,
    proctor: new ProctorStore(sql, new DataKeys(DATA_KEY), { blobs: options.blobs ?? null }),
    proctoring: proctorService,
    invigilation,
    privacy,
    results,
    practice,
    practiceStore: new PracticeStore(sql),
    tests: testSets,
    mailer: options.mailer ?? null,
    sms: null,
    blobs: options.blobs ?? null,
    keys: new DataKeys(DATA_KEY),
    secret: TOKEN_SECRET,
    publicUrl: PUBLIC_URL,
    ...(options.now === undefined ? {} : { now: options.now }),
    ...(options.newId === undefined ? {} : { newId: options.newId }),
    // A test reads the board right after the verdict it waited for: computed again at once (5 s still the bound).
    boardChangedMs: 0,
    learnSettings: (orgId) => learnSettings.config(orgId),
    warn: (line) => app.log.warn(line),
  });
  const learnerReset = new LearnerReset({
    sql, practice, settings: (orgId) => learnSettings.config(orgId), publicUrl: PUBLIC_URL, mailer: options.mailer ?? null,
    onVerified: (orgId, learner) => prepCampus.claim(orgId, learner), warn: (line) => app.log.warn(line),
    ...(options.now === undefined ? {} : { now: options.now }),
    ...options.learnerReset,
  });
  const learnLanes = createLearnLanes({
    sql, practice, prep: prepService, plus: prepPlus, community: prepCommunity, service, identity, contests,
    settings: (orgId) => learnSettings.config(orgId), secret: TOKEN_SECRET, publicUrl: PUBLIC_URL, now: options.now ?? (() => Date.now()), warn: (line) => app.log.warn(line),
    ...(options.projectAgent === undefined ? {} : { projectAgent: { client: options.client, ...options.projectAgent } }),
  });
  learnLanes.notices.useSenders({ mailer: options.mailer ?? null, push: options.push === undefined ? null : (learner, message) => prepEngage.notify(learner, message) });
  if (options.push !== undefined) learnLanes.friends.usePush((learner, message) => prepEngage.notify(learner, message));
  prepEngage.useNotices(learnLanes.notices);
  const hireApplications = new HireApplications({ place: hirePlaceStore, settled: (orgId, id) => hireIntegrity.heard(orgId, id), 
    jobs: hireStore,
    applications: hireApplicationStore,
    accounts: candidateStore,
    identity,
    privacy: new PrivacyStore(sql),
    retention: hirePrivacyStore,
    keys: new DataKeys(DATA_KEY),
    autoScreen: options.hireAutoScreen === true,
    grievance: options.hireGrievance === undefined ? TEST_GRIEVANCE : options.hireGrievance,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireQuestions = new HireQuestions({
    store: hireQuestionStore,
    integrity: hireIntegrity,
    signs: hireIntegrityStore,
    applications: hireApplications,
    identity,
    recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const hireLearn = new HireLearn({
    store: new HireLearnStore(sql),
    site: options.learnSite ?? null,
    practice,
    learners: new PracticeStore(sql),
    identity: practiceIdentity,
    lanes: learnLanes,
    candidates,
    accounts: candidateStore,
    applications: hireApplications,
    pipeline: hirePipelineStore,
    jobs: hireStore,
    ...(options.now === undefined ? {} : { now: options.now }),
  });
  const app = buildServer({
    service,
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
    feedback: new FeedbackStore(sql),
    lab,
    safeBrowser,
    rechecks,
    marking: new MarkingService({ store, marking: new MarkingStore(sql), exams: service, marked: (orgId, attemptId) => hireTests.marked(orgId, attemptId), ...(options.now === undefined ? {} : { now: options.now }) }),
    seats: new SeatService({ seats: seatStore, invitations: invitationStore, store, identity, exams: service, codes: new InviteCodes(TOKEN_SECRET), secret: TOKEN_SECRET, ...(options.now === undefined ? {} : { now: options.now }) }),
    interviews,
    aiInterviews,
    accommodations,
    classes: new ClassService({ classes: new ClassStore(sql), campus: new PrepCampusStore(sql), prep: new PrepStore(sql), practice: new PracticeStore(sql), results, exams: service, identity, ...(options.now === undefined ? {} : { now: options.now }) }),
    reports: new CandidateReports({ results, identity, exams: service, secret: TOKEN_SECRET, publicUrl: PUBLIC_URL, ...(options.now === undefined ? {} : { now: options.now }) }),
    shortlists: new ShortlistService({ store: new ShortlistStore(sql), results, identity, exams: service, secret: TOKEN_SECRET, publicUrl: PUBLIC_URL, ...(options.now === undefined ? {} : { now: options.now }) }),
    placement: new PlacementService({ placement: placementStore, messages: studentMessages, secret: TOKEN_SECRET, store, exams: service, invitations, results, bank: new QuestionBank(sql), publicUrl: PUBLIC_URL, identity, ...(options.now === undefined ? {} : { now: options.now }), ...(options.newId === undefined ? {} : { newId: options.newId }) }),
    tokens,
    auth,
    security,
    onboarding,
    operator,
    library: new LibraryService({ library: new LibraryStore(sql), operator, exams: service }),
    libraryStore: new LibraryStore(sql),
    questionDrafts,
    hire,
    candidates,
    hirePrivacy,
    hireScreening,
    hireTests,
    hireInterviews,
    liveVideo,
    hireRooms,
    jobTest: (orgId, attemptId) => invitationStore.ofJob(staffScope(orgId), attemptId),
    hirePlace: new HirePlace({ store: hirePlaceStore, identity, recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail), ...(options.now === undefined ? {} : { now: options.now }) }),
    hireOffers: { offers: hireOffers, mornings: hireStaffMail },
    hireIntegrity,
    hireQuestions,
    hireInsight,
    hireOperator,
    hireInvitations: new HireInvitations({
      jobs: hireStore,
      store: hirePrivacyStore,
      identity,
      keys: new DataKeys(DATA_KEY),
      recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
      ...(options.now === undefined ? {} : { now: options.now }),
    }),
    hirePipeline: new HirePipeline({
      jobs: hireStore,
      list: (actor) => hire.titles(actor),
      pipeline: hirePipelineStore,
      screenings: hireScreeningStore,
      identity,
      recordAudit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
      ...(options.now === undefined ? {} : { now: options.now }),
    }),
    hireApplications,
    hireLearn,
    identity,
    bank: new QuestionBank(sql),
    media: new QuestionMedia(sql),
    practice,
    practiceIdentity,
    learnerReset,
    prep: prepService,
    starterPacks,
    contentUploads,
    prepCommunity,
    prepEngage,
    learnSettings,
    learnAnnouncements: new LearnAnnouncements({ store: new LearnAnnouncementStore(sql) }),
    learnCatalog: new LearnCatalog({ prep: prepService, store: new LearnCatalogStore(sql) }),
    learnSearch: new LearnSearch({ store: new LearnSearchStore(sql) }),
    learnHome: new LearnHome({ store: new LearnCountsStore(sql), settings: (orgId) => learnSettings.config(orgId) }),
    contentManager: new ContentManager({ store: new ContentStore(sql) }),
    contentTakedowns: new ContentTakedowns({ store: new ContentTakedownStore(sql), pictures: takedownPictures(learnMedia) }),
    learnLanes,
    prepCampus,
    prepPlus: {
      plus: prepPlus,
      tutor: new Sahayak({
        client: options.client,
        practice: new PracticeStore(sql),
        prep: new PrepStore(sql),
        plus: prepPlus,
        lessonOpen: async (site, learner, slug) => !(await prepService.lesson(site, slug, learner)).locked,
        runningPaper: (site, learner) => learnLanes.runningPaper(site, learner),
        contestLocked: (org, problem) => practice.contestLocked(org, problem),
        ...(options.now === undefined ? {} : { now: options.now }),
        soon: options.tutorSoon ?? false,
      }),
    },
    contests,
    ...options.server,
  });
  await app.ready();
  return {
    learnLanes,
    starterPacks,
    store,
    identity,
    service,
    privacy,
    billing,
    razorpay,
    security,
    app,
    prepEngage,
    contentUploads,
    contests,
    results,
    rechecks,
    hireScreening,
    questionDrafts,
    hireTests,
    practiceIdentity,
    candidates,
    hireInterviews,
    liveVideo,
    hireRooms,
    hireOperator,
    hireChecks,
    hireOffers,
    hireStaffMail,
    hirePrivacy,
    handlers: { ...integrations.handlers, staff_email: (item) =>
      item.purpose === "password_reset" || item.purpose === "staff_invite" ? security.resetMail(item) : item.purpose === "results_file" ? results.mail(item) : onboarding.mail(item), learner_email: (item) => (LearnerReset.owns(item) ? learnerReset.mail(item) : item.purpose === "reminder" ? prepEngage.reminderMail(item) : item.purpose === "plan_late" ? prepEngage.lateMail(item) : item.purpose === "learn_notice" ? learnLanes.notices.deliver(item) : practiceIdentity.verificationMail(item)), student: (item) => studentMessages.deliver(item), interview: (item) => (item.purpose.startsWith("ai_") ? aiInterviews.deliver(item) : interviews.deliver(item)),
      hire: (item) => (STAFF_PURPOSE.test(item.purpose) ? hireStaffMail.deliver(item) : hireMessages.deliver(item)) },
  };
}

export async function addOrganisation(identity: IdentityStore, id: string, name = id): Promise<OrgId> {
  const org = orgId(id);
  if ((await identity.getOrganisation(org)) === null) await identity.createOrganisation(org, name);
  return org;
}

export async function addStaff(
  identity: IdentityStore,
  org: OrgId,
  email: string,
  role: StaffRole,
  name = email.split("@")[0] ?? email,
): Promise<string> {
  const user = await identity.createUser({ orgId: org, email, name, role, passwordHash: await passwordHash() });
  return user.id;
}

/** Sign in through the API and return the session token. */
export async function signIn(app: FastifyInstance, email: string, password = PASSWORD): Promise<string> {
  const res = await app.inject({ method: "POST", url: "/auth/login", payload: { email, password } });
  if (res.statusCode !== 200) throw new Error(`sign-in failed for ${email}: ${res.statusCode} ${res.payload}`);
  return (res.json() as { token: string }).token;
}

export const bearer = (token: string) => ({ authorization: `Bearer ${token}` });

/**
 * Turn on two-step sign-in for a signed-in member, as Account settings does,
 * with the password, so `token`'s session has shown both factors: publishing,
 * reviewing, deleting and exporting Learn content need that (D32). Returns
 * the authenticator key, for later sign-ins. `now` is the server's clock when
 * the test sets one.
 */
export async function enrolTotp(app: FastifyInstance, token: string, now = Date.now(), password = PASSWORD): Promise<string> {
  const setup = await app.inject({ method: "POST", url: "/auth/2fa/setup", headers: bearer(token) });
  if (setup.statusCode !== 200) throw new Error(`2fa setup failed: ${setup.statusCode} ${setup.payload}`);
  const key = (setup.json() as { secret: string }).secret;
  const enabled = await app.inject({ method: "POST", url: "/auth/2fa/enable", headers: bearer(token), payload: { code: totpCode(key, stepAt(now)), password } });
  if (enabled.statusCode !== 200) throw new Error(`2fa enable failed: ${enabled.statusCode} ${enabled.payload}`);
  return key;
}
