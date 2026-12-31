import { Onboarding } from "./onboarding.js";
import { OperatorService, Operators } from "./operator.js";
import { LibraryService } from "./library.js";
import { QuestionDrafts } from "./question-drafts.js";
import { Candidates } from "./candidates.js";
import { HireService } from "./hire.js";
import { HirePipeline } from "./hire-pipeline.js";
import { HireInvitations } from "./hire-invites.js";
import { HirePrivacy } from "./hire-privacy.js";
import { HirePlace } from "./hire-place.js";
import { HireScreening } from "./hire-screen.js";
import { HireTests } from "./hire-tests.js";
import { HireLearn } from "./hire-learn.js";
import { HireInterviews } from "./hire-interviews.js";
import { LiveVideoService } from "./live-video.js";
import { HireRooms } from "./hire-rooms.js";
import { HireOffers } from "./hire-offers.js";
import { HireQuestions } from "./hire-questions.js";
import { HireIntegrity } from "./hire-integrity.js";
import { HireInsight } from "./hire-insight.js";
import { HireOperator } from "./hire-operator.js";
import { HireStaffMail } from "./hire-staff-mail.js";
import { HireApplications } from "./hire-apply.js";
import type Anthropic from "@anthropic-ai/sdk";
import { BillingStore, FeedbackStore, IdentityStore, LabStore, RecheckStore, MarkingStore, PlacementStore, SeatStore, ShortlistStore, InterviewStore, AiInterviewStore, LiveVideoStore, HireRoomStore, SafeBrowserStore,
  AccommodationStore, ProxyStore, ReviewStore, DepartmentStore, ProctorStore, InvigilationStore, InvitationStore, LedgerStore, PracticeStore, PrepCampusStore, LearnSettingsStore, LearnAnnouncementStore, LearnCatalogStore, LearnSearchStore, LearnCountsStore, ClassStore, PrepCommunityStore, PrepEngageStore, PrepPlusStore, PrepStore, PrivacyStore, QuestionBank, QuestionMedia, ReportStore, LibraryStore, QuestionDraftStore, CandidateStore, HireStore, HireApplicationStore, HirePipelineStore, HirePrivacyStore, HirePlaceStore, HireScreeningStore, HireTestStore, HireInterviewStore, HireOfferStore, HireIntegrityStore, HireLearnStore, HireQuestionStore, HireReportStore, HireOperatorStore, OutboxStore, ContentStore, ContentTakedownStore, DataKeys, type SqlExecutor } from "@parikshaa/store";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core";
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
import { ProxyService } from "./proxy.js";
import { ExamReviewService } from "./exam-review.js";
import { DepartmentService } from "./departments.js";
import { AttemptTokens } from "./auth.js";
import { InviteCodes } from "./invite-codes.js";
import { InvigilationService } from "./invigilation.js";
import { AiInterviewService } from "./ai-interview.js";
import { PrivacyService } from "./privacy.js";
import { BillingService } from "./billing.js";
import { ProctorService } from "./proctoring.js";
import { InvitationService } from "./invitation-service.js";
import { buildIntegrations } from "./integrations.js";
import { ResultsService } from "./results.js";
import { PracticeService } from "./practice.js";
import { LearnMedia } from "./content-view.js";
import { PrepService } from "./prep.js";
import { PrepPlus } from "./prep-plus.js";
import { PrepEngage } from "./prep-engage.js";
import { PrepCampus } from "./prep-campus.js";
import { PrepCommunity } from "./prep-community.js";
import { StarterPacks } from "./starter-packs.js";
import { ContentUploads } from "./content-uploads.js";
import { Sahayak } from "./sahayak.js";
import { PracticeIdentity } from "./practice-identity.js";
import { LearnerReset } from "./learner-reset.js";
import { buildServer } from "./server.js";
import { LearnSettings } from "./learn-settings.js";
import { LearnAnnouncements } from "./learn-announcements.js";
import { LearnCatalog } from "./learn-catalog.js";
import { createLearnLanes } from "./learn-lanes.js";
import { LearnSearch } from "./learn-search.js";
import { LearnHome } from "./learn-home.js";
import { ContentManager } from "./content-manager.js";
import { ContentTakedowns } from "./content-takedowns.js";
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
import { ExamService } from "./service.js";
import { StaffAuth } from "./staff-auth.js";
import { StaffSecrets } from "./staff-secrets.js";
import { StaffSecurity } from "./staff-security.js";

/**
 * Build the OpenAPI document from the running route table.
 *
 * Generated from the same schemas the routes validate against, so the published
 * contract cannot describe an endpoint that does not behave that way. Nothing
 * here touches a database or a model: the document comes from route
 * registration, and the dependencies exist only to satisfy the constructor.
 */
export async function specDocument(): Promise<Record<string, unknown>> {
  const unused = () => Promise.reject(new Error("the spec generator reads nothing"));
  const unusable: SqlExecutor = {
    query: () => Promise.reject(new Error("the spec generator does not query")),
    exec: () => Promise.reject(new Error("the spec generator does not query")),
    transaction: () => Promise.reject(new Error("the spec generator does not query")),
  };

  const identity = new IdentityStore(unusable);
  const store = new LedgerStore(unusable);
  const service = new ExamService({ store, identity, client: {} as unknown as Anthropic });
  const tokens = new AttemptTokens("x".repeat(40));
  const invitationStore = new InvitationStore(unusable);
  const invitations = new InvitationService({
    exams: service,
    store,
    invitations: invitationStore,
    codes: new InviteCodes("x".repeat(40)),
    tokens,
    publicUrl: "https://example.invalid",
  });
  const { webhooks, greenhouse, ats, lti } = buildIntegrations({
    sql: unusable,
    store,
    invitationStore,
    invitations,
    exams: service,
    secret: "x".repeat(40),
    publicUrl: "https://example.invalid",
  });
  const secrets = new StaffSecrets("x".repeat(40));
  // With Learn's pictures, so their two routes (media-routes.ts) are in the contract.
  const practice = new PracticeService({ store: new PracticeStore(unusable), bank: new QuestionBank(unusable), media: LearnMedia.on(unusable, { serverSecret: "x".repeat(40) }) });
  const auth = new StaffAuth(identity, { secrets });
  const results = new ResultsService({ store, invitations: invitationStore, exams: service });
  const app = buildServer({
    service,
    invitations,
    results,
    webhooks,
    greenhouse,
    ats,
    lti,
    invigilation: new InvigilationService({ store, invitations: invitationStore, invigilation: new InvigilationStore(unusable), exams: service }),
    privacy: new PrivacyService({ store, privacy: new PrivacyStore(unusable), invitations: invitationStore, identity, exams: service }),
    billing: new BillingService({ store, billing: new BillingStore(unusable), identity, exams: service }),
    proctor: new ProctorService({ store, proctor: new ProctorStore(unusable, null), exams: service }),
    departments: new DepartmentService({ departments: new DepartmentStore(unusable), identity, exams: service, invite: async () => null }),
    examReviews: new ExamReviewService({ reviews: new ReviewStore(unusable), ledger: store, exams: service }),
    proxy: new ProxyService({ store: new ProxyStore(unusable), proctor: new ProctorService({ store, proctor: new ProctorStore(unusable, null), exams: service }), results, exams: service, secret: "x".repeat(40) }),
    feedback: new FeedbackStore(unusable),
    safeBrowser: new SafeBrowserService({
      store: new SafeBrowserStore(unusable), exams: service, ledger: store, invitations: () => invitations, tokens, accounts: new CandidateStore(unusable), secret: "x".repeat(40), publicUrl: "https://example.invalid", attemptTtlSeconds: 1,
      hire: () => { throw new Error("unused"); },
    }),
    lab: new LabService({ lab: new LabStore(unusable), invitations: invitationStore, store, exams: service }),
    marking: new MarkingService({ store, marking: new MarkingStore(unusable), exams: service }),
    seats: new SeatService({ seats: new SeatStore(unusable), invitations: invitationStore, store, identity, exams: service, codes: new InviteCodes("x".repeat(40)), secret: "x".repeat(40) }),
    interviews: new InterviewService({ store: new InterviewStore(unusable), exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    aiInterviews: new AiInterviewService({ store: new AiInterviewStore(unusable), exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    accommodations: new AccommodationService({ store: new AccommodationStore(unusable), exams: service }),
    classes: new ClassService({ classes: new ClassStore(unusable), campus: new PrepCampusStore(unusable), prep: new PrepStore(unusable), practice: new PracticeStore(unusable), results, exams: service, identity }),
    reports: new CandidateReports({ results, identity, exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    shortlists: new ShortlistService({ store: new ShortlistStore(unusable), results, identity, exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    placement: new PlacementService({ placement: new PlacementStore(unusable), store, exams: service, invitations, results, bank: new QuestionBank(unusable), publicUrl: "https://example.invalid", identity }),
    rechecks: new RecheckService({ store, rechecks: new RecheckStore(unusable), invitations: invitationStore, identity, exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    tokens,
    auth,
    security: new StaffSecurity({ identity, auth, secrets, publicUrl: "https://example.invalid" }),
    onboarding: new Onboarding({ identity, auth, billing: new BillingStore(unusable), bank: new QuestionBank(unusable), exams: service }),
    operator: new OperatorService({ identity, billing: new BillingStore(unusable), reports: new ReportStore(unusable), exams: service, operators: new Operators([]), now: () => 0 }),
    questionDrafts: new QuestionDrafts({ store: new QuestionDraftStore(unusable), bank: new QuestionBank(unusable), library: new LibraryStore(unusable), identity, exams: service, outbox: new OutboxStore(unusable) }),
    library: new LibraryService({
      library: new LibraryStore(unusable),
      operator: new OperatorService({ identity, billing: new BillingStore(unusable), reports: new ReportStore(unusable), exams: service, operators: new Operators([]), now: () => 0 }),
      exams: service,
    }),
    candidates: new Candidates({ store: new CandidateStore(unusable), keys: new DataKeys(Buffer.alloc(32)), mailer: null, eraseApplications: async () => undefined }),
    hireInvitations: new HireInvitations({ jobs: new HireStore(unusable), store: new HirePrivacyStore(unusable), identity, keys: new DataKeys(Buffer.alloc(32)), recordAudit: async () => undefined }),
    hireLearn: new HireLearn({
      store: new HireLearnStore(unusable), site: null, practice, learners: new PracticeStore(unusable), jobs: new HireStore(unusable), pipeline: new HirePipelineStore(unusable),
      identity: { signInProven: () => Promise.reject(new Error("not here")) }, lanes: { space: null as never, proof: null as never },
      candidates: new Candidates({ store: new CandidateStore(unusable), keys: new DataKeys(Buffer.alloc(32)), mailer: null, eraseApplications: async () => undefined }), accounts: new CandidateStore(unusable),
      applications: { orgOf: () => Promise.reject(new Error("not here")), one: () => Promise.reject(new Error("not here")), shareLearn: null },
    }),
    hireTests: new HireTests({ store: new HireTestStore(unusable), jobs: new HireStore(unusable), invitations, invitationStore, results, billing: new BillingStore(unusable), identity, recordAudit: async () => undefined, eraseAttempt: async () => "erased", safeBrowser: async () => false, gradeByKey: async () => "needs_person", noticeFrom: async () => null, lock: () => null }),
    hirePlace: new HirePlace({ store: new HirePlaceStore(unusable), identity, recordAudit: async () => undefined }),
    hireOperator: new HireOperator({
      places: new HirePlaceStore(unusable),
      store: new HireOperatorStore(unusable), identity, jobs: new HireStore(unusable), accounts: new CandidateStore(unusable), exams: service, reporters: new DataKeys(Buffer.alloc(32)).blind("hire-report"),
      operator: new OperatorService({ identity, billing: new BillingStore(unusable), reports: new ReportStore(unusable), exams: service, operators: new Operators([]), now: () => 0 }),
      candidates: { signOutEverywhere: async () => 0, eraseFor: async () => undefined },
    }),
    hireInsight: new HireInsight({ jobs: new HireStore(unusable), pipeline: new HirePipelineStore(unusable), screenings: new HireScreeningStore(unusable), integrity: new HireIntegrityStore(unusable), reports: new HireReportStore(unusable), results, proctor: new ProctorStore(unusable, new DataKeys(Buffer.alloc(32))), evidence: { photo: unused, watched: unused, playback: unused, assists: unused } }),
    hireIntegrity: new HireIntegrity({ store: new HireIntegrityStore(unusable), jobs: new HireStore(unusable), pipeline: new HirePipelineStore(unusable), results, proctor: new ProctorStore(unusable, new DataKeys(Buffer.alloc(32))), identity, recordAudit: async () => undefined }),
    hireQuestions: new HireQuestions({
      store: new HireQuestionStore(unusable), integrity: { allowed: async () => undefined }, signs: new HireIntegrityStore(unusable), identity, recordAudit: async () => undefined,
      applications: { one: async () => Promise.reject(new Error("unusable")), orgOf: async () => Promise.reject(new Error("unusable")) },
    }),
    hireOffers: {
      offers: new HireOffers({
        store: new HireOfferStore(unusable), jobs: new HireStore(unusable), hire: new HireService({ store: new HireStore(unusable), identity, recordAudit: async () => undefined }),
        pipeline: new HirePipelineStore(unusable), candidates: { confirm: async () => false }, identity, recordAudit: async () => undefined,
      }),
      mornings: new HireStaffMail({ store: new HireOfferStore(unusable), questions: new HireQuestionStore(unusable), identity, applications: new HireApplicationStore(unusable), mailer: null, consoleUrl: "https://example.invalid/console/" }),
    },
    liveVideo: new LiveVideoService({
      store: new LiveVideoStore(unusable), provider: null, managed: async () => new Set(), interviews: new InterviewStore(unusable), jobs: new HireStore(unusable), identity, blobs: null, keys: new DataKeys(Buffer.alloc(32)),
      booked: async () => { throw new Error("unused"); }, secret: "x".repeat(40), publicUrl: "https://example.invalid", recordAudit: async () => undefined,
    }),
    hireRooms: new HireRooms({
      store: new HireRoomStore(unusable, new DataKeys(Buffer.alloc(32)).records("hire")), runner: null, managed: async () => new Set(), interviews: new InterviewStore(unusable), identity,
      booked: async () => { throw new Error("unused"); }, writeCode: async () => undefined, mailLink: async () => undefined, publicUrl: "https://example.invalid",
    }),
    hireInterviews: new HireInterviews({
      store: new HireInterviewStore(unusable), jobs: new HireStore(unusable), calendar: new InterviewStore(unusable), identity, recordAudit: async () => undefined,
      ai: new AiInterviewService({ store: new AiInterviewStore(unusable), exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
      live: new InterviewService({ store: new InterviewStore(unusable), exams: service, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    }),
    hireScreening: new HireScreening({ store: new HireScreeningStore(unusable), applications: new HireApplicationStore(unusable), jobs: new HireStore(unusable), identity, exams: service, outbox: new OutboxStore(unusable) }),
    hirePrivacy: new HirePrivacy({ store: new HirePrivacyStore(unusable), accounts: new CandidateStore(unusable), identity, privacy: new PrivacyStore(unusable), recordAudit: async () => undefined }),
    hire: new HireService({ store: new HireStore(unusable), identity, recordAudit: async () => undefined }),
    hirePipeline: new HirePipeline({ jobs: new HireStore(unusable), list: async () => [], pipeline: new HirePipelineStore(unusable), screenings: new HireScreeningStore(unusable), identity, recordAudit: async () => undefined }),
    hireApplications: new HireApplications({
      place: new HirePlaceStore(unusable),
      jobs: new HireStore(unusable),
      applications: new HireApplicationStore(unusable),
      accounts: new CandidateStore(unusable),
      identity,
      privacy: new PrivacyStore(unusable),
      retention: new HirePrivacyStore(unusable),
      keys: new DataKeys(Buffer.alloc(32)),
      grievance: null,
    }),
    identity,
    bank: new QuestionBank(unusable),
    media: new QuestionMedia(unusable),
    practice,
    practiceIdentity: new PracticeIdentity({ store: new PracticeStore(unusable), practice, secrets, secret: "x".repeat(40), publicUrl: "https://example.invalid" }),
    learnerReset: new LearnerReset({ sql: unusable, practice, settings: async () => DEFAULT_LEARN_CONFIG, publicUrl: "https://example.invalid" }),
    prep: new PrepService({ practice: new PracticeStore(unusable), store: new PrepStore(unusable) }),
    starterPacks: new StarterPacks({
      practice: new PracticeStore(unusable),
      prep: new PrepStore(unusable),
      service: new PrepService({ practice: new PracticeStore(unusable), store: new PrepStore(unusable) }),
    }),
    contentUploads: new ContentUploads({ store: new ContentStore(unusable), practice: new PracticeStore(unusable), prep: new PrepStore(unusable), run: null }),
    prepCommunity: new PrepCommunity({ practice: new PracticeStore(unusable), prep: new PrepStore(unusable), store: new PrepCommunityStore(unusable) }),
    prepEngage: new PrepEngage({
      store: new PrepEngageStore(unusable),
      practiceStore: new PracticeStore(unusable),
      practice,
      prep: new PrepService({ practice: new PracticeStore(unusable), store: new PrepStore(unusable) }),
      mailer: null,
      secret: "x".repeat(40),
      publicUrl: "https://example.invalid",
    }),
    learnSettings: new LearnSettings({ store: new LearnSettingsStore(unusable) }),
    learnAnnouncements: new LearnAnnouncements({ store: new LearnAnnouncementStore(unusable) }),
    learnCatalog: new LearnCatalog({ prep: new PrepService({ practice: new PracticeStore(unusable), store: new PrepStore(unusable) }), store: new LearnCatalogStore(unusable) }),
    learnSearch: new LearnSearch({ store: new LearnSearchStore(unusable) }),
    learnHome: new LearnHome({ store: new LearnCountsStore(unusable), settings: async () => DEFAULT_LEARN_CONFIG }),
    contentManager: new ContentManager({ store: new ContentStore(unusable) }),
    contentTakedowns: new ContentTakedowns({ store: new ContentTakedownStore(unusable), pictures: null }),
    learnLanes: createLearnLanes({
      sql: unusable,
      practice,
      prep: new PrepService({ practice: new PracticeStore(unusable), store: new PrepStore(unusable) }),
      plus: new PrepPlus({ store: new PrepPlusStore(unusable), practice: new PracticeStore(unusable) }),
      community: new PrepCommunity({ practice: new PracticeStore(unusable), prep: new PrepStore(unusable), store: new PrepCommunityStore(unusable) }),
      service,
      identity,
      contests: null,
      settings: async () => DEFAULT_LEARN_CONFIG,
      secret: "x".repeat(40),
      publicUrl: "https://example.invalid",
      now: () => 0,
      warn: () => undefined,
    }),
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
    prepCampus: new PrepCampus({ store: new PrepCampusStore(unusable), plus: new PrepPlusStore(unusable) }),
    prepPlus: (() => {
      const plus = new PrepPlus({ store: new PrepPlusStore(unusable), practice: new PracticeStore(unusable) });
      return { plus, tutor: new Sahayak({ client: null, practice: new PracticeStore(unusable), prep: new PrepStore(unusable), plus }) };
    })(),
  });

  await app.ready();
  const document = app.swagger() as Record<string, unknown>;
  await app.close();
  return document;
}
