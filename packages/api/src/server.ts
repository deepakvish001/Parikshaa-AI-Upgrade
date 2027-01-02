import { createHash, randomUUID } from "node:crypto";
import { BlockList, isIPv4, isIPv6 } from "node:net";
import { promisify } from "node:util";
import { gzip } from "node:zlib";
import { z } from "zod";
import fastifyCompress from "@fastify/compress";
import fastifyStatic from "@fastify/static";
import { modelFailure } from "./model-error.js";
import { baseHeaders, FOR_GOOD, isNotebookPage, isPreviewPage, notebookHeaders, pagePolicy, previewHeaders, PYTHON_KIT_PATH } from "./page-headers.js";
import type { OperatorService } from "./operator.js";
import type { Candidates } from "./candidates.js";
import type { HireService } from "./hire.js";
import { registerHireRoutes } from "./hire-routes.js";
import type { HireApplications } from "./hire-apply.js";
import { registerHireApplyRoutes } from "./hire-apply-routes.js";
import type { HirePipeline } from "./hire-pipeline.js";
import type { HireInvitations } from "./hire-invites.js";
import { registerHirePeopleRoutes } from "./hire-people-routes.js";
import type { HirePrivacy } from "./hire-privacy.js";
import type { HireScreening } from "./hire-screen.js";
import { registerHireTestRoutes } from "./hire-test-routes.js";
import type { HireTests } from "./hire-tests.js";
import { registerHireLearnRoutes } from "./hire-learn-routes.js";
import type { HireLearn } from "./hire-learn.js";
import { registerHireInterviewRoutes } from "./hire-interview-routes.js";
import type { HireInterviews } from "./hire-interviews.js";
import { registerLiveVideoRoutes } from "./live-video-routes.js";
import type { LiveVideoService } from "./live-video.js";
import { COMPANYS, entriesFor } from "./job-record.js";
import type { HireRooms } from "./hire-rooms.js";
import { registerHireRoomRoutes } from "./hire-rooms-routes.js";
import { registerHireOfferRoutes } from "./hire-offer-routes.js";
import type { HireOffers } from "./hire-offers.js";
import type { HirePlace } from "./hire-place.js";
import { registerHirePlaceRoutes } from "./hire-place-routes.js";
import { registerHireQuestionRoutes } from "./hire-question-routes.js";
import type { HireQuestions } from "./hire-questions.js";
import { registerHireIntegrityRoutes } from "./hire-integrity-routes.js";
import type { HireIntegrity } from "./hire-integrity.js";
import { registerHireInsightRoutes } from "./hire-insight-routes.js";
import type { HireInsight } from "./hire-insight.js";
import { registerHireOperatorRoutes } from "./hire-operator-routes.js";
import type { HireOperator } from "./hire-operator.js";
import type { HireStaffMail } from "./hire-staff-mail.js";
import { registerHireScreenRoutes } from "./hire-screen-routes.js";
import { registerHirePipelineRoutes } from "./hire-pipeline-routes.js";
import { registerCandidateRoutes } from "./candidate-routes.js";
import { registerOperatorRoutes } from "./operator-routes.js";
import type { LibraryService } from "./library.js";
import { registerLibraryRoutes } from "./library-routes.js";
import fastifySwagger from "@fastify/swagger";
import Fastify, { LogController, type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import {
  hasZodFastifySchemaValidationErrors,
  isResponseSerializationError,
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { DEVICE_HEADER, attemptId, candidateId, examId, questionId, vivaId, type CodeQuestion, type Exam } from "@parikshaa/core";
import { RunnerUnavailable } from "@parikshaa/runner";
import { JudgeBusy } from "./judge-queue.js";
import { TestsUnavailable } from "./test-sets.js";
import { ExamFrozen, type FeedbackStore, type IdentityStore, type LibraryStore, type QuestionBank, type QuestionMedia } from "@parikshaa/store";
import { registerAccountRoutes } from "./account-routes.js";
import type { Onboarding } from "./onboarding.js";
import { registerOnboardingRoutes } from "./onboarding-routes.js";
import { registerBankRoutes } from "./bank-routes.js";
import { PracticeError, type PracticeService } from "./practice.js";
import { registerPracticeRoutes } from "./practice-routes.js";
import type { PrepService } from "./prep.js";
import { registerPrepRoutes } from "./prep-routes.js";
// Learn's pictures (plan P23), served when the practice service has them set up.
import { registerMediaRoutes } from "./media-routes.js";
import type { PrepPlus } from "./prep-plus.js";
import type { PrepCommunity } from "./prep-community.js";
import { registerPrepCommunityRoutes } from "./prep-community-routes.js";
import type { StarterPacks } from "./starter-packs.js";
import { registerContentRoutes } from "./content-routes.js";
import type { ContentUploads } from "./content-uploads.js";
import { registerPrepPlusRoutes } from "./prep-plus-routes.js";
import { registerPrepEngageRoutes } from "./prep-engage-routes.js";
import type { LearnSettings } from "./learn-settings.js";
import { registerLearnSettingsRoutes } from "./learn-settings-routes.js";
import type { LearnAnnouncements } from "./learn-announcements.js";
import { registerLearnAnnouncementRoutes } from "./learn-announcement-routes.js";
import type { LearnCatalog } from "./learn-catalog.js";
import { registerClientErrorRoutes } from "./client-errors.js";
import type { SentrySettings } from "./sentry.js";
import { registerTelemetryRoutes } from "./sentry-tunnel.js";
import { registerLearnCatalogRoutes } from "./learn-catalog-routes.js";
import { registerLearnEngageRoutes } from "./learn-engage-routes.js";
import { registerLearnLaneRoutes, type LearnLanes } from "./learn-lanes.js";
import type { LearnSearch } from "./learn-search.js";
import { registerLearnSearchRoutes } from "./learn-search-routes.js";
import type { LearnHome } from "./learn-home.js";
import { registerLearnHomeRoutes } from "./learn-home-routes.js";
import type { ContentManager } from "./content-manager.js";
import { registerContentManagerRoutes } from "./content-manager-routes.js";
import { registerContentTakedownRoutes } from "./content-takedown-routes.js";
import type { ContentTakedowns } from "./content-takedowns.js";
import { registerMediaAdminRoutes } from "./media-admin-routes.js";
// ---- TP1 L1 ----
// ---- end L1 ----
// ---- TP1 L4a ----
// ---- end L4a ----
// ---- TP1 L5a ----
// ---- end L5a ----
// ---- TP1 L5b ----
import { registerPotdFillRoute } from "./prep-routes.js";
// ---- end L5b ----
// ---- TP1 L6 ----
import { registerContentEditRoutes } from "./content-manager-routes.js";
// ---- end L6 ----
// ---- TP1 L7 ----
// ---- end L7 ----
import { registerPrepCampusRoutes } from "./prep-campus-routes.js";
import type { PrepCampus } from "./prep-campus.js";
import type { PrepEngage } from "./prep-engage.js";
import type { Sahayak } from "./sahayak.js";
import type { PracticeIdentity } from "./practice-identity.js";
import { registerPracticeIdentityRoutes } from "./practice-identity-routes.js";
import type { LearnerReset } from "./learner-reset.js";
import { registerLearnerResetRoutes } from "./learner-reset-routes.js";
import type { InvitationService } from "./invitation-service.js";
import { registerInvitationRoutes } from "./invitation-routes.js";
import type { ResultsService } from "./results.js";
import { registerResultsRoutes } from "./results-routes.js";
import { registerFeedbackRoutes } from "./feedback-routes.js";
import { OutsideNetwork, type LabService } from "./lab.js";
import { registerLabRoutes } from "./lab-routes.js";
import { SafeBrowserRequired, type SafeBrowserService } from "./safe-browser.js";
import { proofOf, registerSafeBrowserRoutes } from "./safe-browser-routes.js";
import type { RecheckService } from "./rechecks.js";
import { registerRecheckRoutes } from "./rechecks-routes.js";
import { registerCandidateReportRoutes } from "./candidate-report-routes.js";
import { registerClassRoutes } from "./classes-routes.js";
import type { ClassService } from "./classes.js";
import type { CandidateReports } from "./candidate-report.js";
import type { MarkingService } from "./marking.js";
import { registerMarkingRoutes } from "./marking-routes.js";
import { ProgressService } from "./progress.js";
import { registerProgressRoutes } from "./progress-routes.js";
import type { PlacementService } from "./placement.js";
import { registerPlacementRoutes } from "./placement-routes.js";
import { JobTestService } from "./job-test.js";
import type { QuestionDrafts } from "./question-drafts.js";
import { registerQuestionDraftRoutes } from "./question-draft-routes.js";
import type { SeatService } from "./seats.js";
import { registerSeatRoutes } from "./seats-routes.js";
import type { ShortlistService } from "./shortlists.js";
import { registerShortlistRoutes } from "./shortlist-routes.js";
import type { AccommodationService } from "./accommodations.js";
import { registerAccommodationRoutes } from "./accommodation-routes.js";
import type { InterviewService } from "./interviews.js";
import { registerInterviewRoutes } from "./interview-routes.js";
import type { AiInterviewService } from "./ai-interview.js";
import { registerAiInterviewRoutes } from "./ai-interview-routes.js";
import type { ProxyService } from "./proxy.js";
import { registerProxyRoutes } from "./proxy-routes.js";
import type { ExamReviewService } from "./exam-review.js";
import { registerExamReviewRoutes } from "./exam-review-routes.js";
import type { DepartmentService } from "./departments.js";
import { registerDepartmentRoutes } from "./department-routes.js";
import { registerJobTestRoutes } from "./job-test-routes.js";
import type { GreenhouseService } from "./greenhouse.js";
import { registerIntegrationRoutes } from "./integration-routes.js";
import { registerAtsRoutes } from "./ats-routes.js";
import type { LtiService } from "./lti.js";
import { registerLtiRoutes } from "./lti-routes.js";
import { UnsafeUrl } from "./safe-http.js";
import type { WebhookService } from "./webhooks.js";
import type { InvigilationService } from "./invigilation.js";
import { registerInvigilationRoutes } from "./invigilation-routes.js";
import type { PrivacyService } from "./privacy.js";
import { BillingNotConfigured, OutOfCredits, type BillingService } from "./billing.js";
import { registerBillingRoutes } from "./billing-routes.js";
import type { ProctorService } from "./proctoring.js";
import { registerProctoringRoutes } from "./proctoring-routes.js";
import { GatewayUnavailable } from "./razorpay.js";
import { registerPrivacyRoutes } from "./privacy-routes.js";
import { registerSecurityRoutes, securityStatus } from "./security-routes.js";
import { CONTEST_ATTEMPT_STATUS, ContestError } from "./contest-errors.js";
import { contestStaff } from "./contest-access.js";
import type { ContestServices } from "./contest-wiring.js";
import { registerContestRoutes } from "./contest-routes.js";
import { registerContestLiveRoutes } from "./contest-live-routes.js";
import { registerContestReviewRoutes } from "./contest-review-routes.js";
import { registerContestExportRoutes } from "./contest-export-routes.js";
import { registerContestExportJobRoutes } from "./contest-export-job-routes.js";
import { registerContestLearnerRoutes } from "./contest-learner-routes.js";
import { registerContestAttemptRoutes } from "./contest-attempt-routes.js";
import { registerContestEyeRoutes } from "./contest-eye-routes.js";
import { registerContestMcqRoutes } from "./contest-mcq-routes.js";
import { registerContestChecksRoutes } from "./contest-checks-routes.js";
import { registerIntegrityLearnerRoutes } from "./integrity-learner-routes.js";
import { AtsError, type AtsService } from "./ats.js";
import { SecurityError, type StaffSecurity } from "./staff-security.js";
import { AttemptTokens, type AttemptClaims } from "./auth.js";
import { DEFAULT_LIMITS, RateLimiter, type RateLimit } from "./rate-limit.js";
import * as S from "./schemas.js";
import { AttemptError, ExamInvalidError, ExamService, Forbidden, SpendCapReached } from "./service.js";
import { AddressUnconfirmed, LoginThrottle, WeakPassword, refusalOf, type Actor, type Permission, type StaffAuth } from "./staff-auth.js";

/** The commit a server was built from, from its environment (`GIT_SHA`): 7 to 64 hex digits, lower case; null for none or anything else. */
export function shaFromEnv(env: Readonly<Record<string, string | undefined>>): string | null {
  const sha = (env["GIT_SHA"] ?? "").trim().toLowerCase();
  return /^[0-9a-f]{7,64}$/.test(sha) ? sha : null;
}

/**
 * Whom to take the client's address from, from a server's environment. `TRUST_PROXY_HOPS`, the number of proxies in
 * front of the API that you run (behind Vercel and then Caddy: 2), takes the address that many hops back from the
 * socket, so a forged X-Forwarded-For the client sent itself is passed over; `TRUST_PROXY=true` alone takes the first
 * address in the header, which is the client's own word unless the one proxy in front replaces the header, as Caddy does
 * and a cloud load balancer does not: give the hops there. Empty is unset; anything but a whole number from 1 to 9 refuses
 * to start, rather than fall back to a guess at a security setting.
 */
export function trustProxyFromEnv(env: Readonly<Record<string, string | undefined>>): boolean | number {
  const hops = (env["TRUST_PROXY_HOPS"] ?? "").trim();
  if (hops === "") return env["TRUST_PROXY"] === "true";
  if (!/^[1-9]$/.test(hops)) throw new Error(`TRUST_PROXY_HOPS must be the number of proxies in front of the API, 1 to 9; it is ${JSON.stringify(hops)}`);
  return Number(hops);
}

/** Where a proxy we run reaches the API from: this machine, or a private network (a container's, the VM's). */
const OUR_NETWORK = (() => {
  const list = new BlockList();
  for (const [net, prefix] of [["127.0.0.0", 8], ["10.0.0.0", 8], ["172.16.0.0", 12], ["192.168.0.0", 16]] as const) list.addSubnet(net, prefix, "ipv4");
  list.addAddress("::1", "ipv6");
  list.addSubnet("fc00::", 7, "ipv6");
  list.addSubnet("fe80::", 10, "ipv6");
  return list;
})();
const ours = (address: string): boolean => (isIPv4(address) ? OUR_NETWORK.check(address, "ipv4") : isIPv6(address) && OUR_NETWORK.check(address, "ipv6"));

/**
 * Fastify's `trustProxy` for `hops` proxies we run in front of the API: the client is the address that many hops back
 * from the socket (hop 0, the last proxy; 1, the one before it, as the last wrote it into X-Forwarded-For; ...), so
 * whatever the client put in the header itself is passed over. Fastify takes a bare number as trusting nothing, since it
 * cannot tell the socket is one of ours; this trusts the header only when the socket is on our own network, so a client
 * that reaches the API directly is taken at its own address.
 */
export function trustHops(hops: number): (address: string, hop: number) => boolean {
  return (address, hop) => hop < hops && (hop > 0 || ours(address));
}

export interface ServerOptions {
  readonly service: ExamService;
  readonly tokens: AttemptTokens;
  /** Resolves staff sessions and API keys into actors. */
  readonly auth: StaffAuth;
  /** Staff accounts and API keys, for the account-management routes. */
  readonly identity: IdentityStore;
  readonly bank: QuestionBank;
  /** Pictures in questions and passages. */
  readonly media: QuestionMedia;
  /** Practice sites (ROADMAP §15). Absent: no practice routes. */
  readonly practice?: PracticeService;
  /** Practice learners' email verification and Google sign-in. */
  readonly practiceIdentity?: PracticeIdentity;
  /** A learner's forgotten password, by mail. Needs `practice`. */
  readonly learnerReset?: LearnerReset;
  /** Tracks, the study plan, revision, notes, lists, the problem of the day and coins (ROADMAP §16). Needs `practice`. */
  readonly prep?: PrepService;
  /** Plus, credits and the tutor (ROADMAP §16). Needs `practice`. */
  readonly prepPlus?: { readonly plus: PrepPlus; readonly tutor: Sahayak };
  /** Daily reminders and the console's analytics. */
  readonly prepEngage?: PrepEngage;
  /** Learn's settings (migration 0097): screens on, off or Soon, streak and coin rules. Needs `practice`. */
  readonly learnSettings?: LearnSettings;
  /** Learn's announcements (migration 0098): the banner, closed per learner, written in the console. Needs `practice`. */
  readonly learnAnnouncements?: LearnAnnouncements;
  /** Learn's catalog (migration 0099): hubs, roadmaps, courses, sheets, and the console's builder. Needs `practice`. */
  readonly learnCatalog?: LearnCatalog;
  /** Learn's global search (TP1). Needs `practice`. */
  readonly learnSearch?: LearnSearch;
  /** Learn's public counts and popular topics (TP1). Needs `practice`. */
  readonly learnHome?: LearnHome;
  /** The console's content manager and picture library (P17, P26, P28, P29a). */
  readonly contentManager?: ContentManager;
  /** Content taken down, and put back (content-takedowns.ts). */
  readonly contentTakedowns?: ContentTakedowns;
  /** TP2 to TP8's services (docs/learn/launch/tp-all/SEAM.md), each lane's routes in its own file. Needs `practice`. */
  readonly learnLanes?: LearnLanes;
  // ---- TP1 L1 ----
  // ---- end L1 ----
  // ---- TP1 L4a ----
  // ---- end L4a ----
  // ---- TP1 L5a ----
  // ---- end L5a ----
  // ---- TP1 L5b ----
  // ---- end L5b ----
  // ---- TP1 L6 ----
  /** Whether a read of a content item's page goes in the audit log; one in 20 when absent (tests pass their own). */
  readonly contentReadAudited?: () => boolean;
  // ---- end L6 ----
  // ---- TP1 L7 ----
  // ---- end L7 ----
  readonly prepCampus?: PrepCampus;
  /** Companies, interview experiences, the coin store and ratings (ROADMAP §16). Needs `practice`. */
  readonly prepCommunity?: PrepCommunity;
  /** Starter content for practice sites (ROADMAP §16). Needs `prepCommunity`. */
  readonly starterPacks?: StarterPacks;
  /** The console's bulk content upload (row 141): bundles in, drafts checked by machine, published by a reviewer. */
  readonly contentUploads?: ContentUploads;
  readonly invitations: InvitationService;
  readonly results: ResultsService;
  readonly webhooks: WebhookService;
  readonly greenhouse: GreenhouseService;
  /** Lever, Zoho Recruit and Darwinbox. Absent: no routes for them. */
  readonly ats?: AtsService;
  /** Moodle and other LMSs, through LTI 1.3. */
  readonly lti?: LtiService;
  readonly invigilation: InvigilationService;
  readonly privacy: PrivacyService;
  readonly billing: BillingService;
  readonly proctor: ProctorService;
  /** What candidates say about the test after submitting (docs/PILOT.md). Absent: none of its routes. */
  readonly feedback?: FeedbackStore;
  /** Lab mode: candidates' requests are checked against the exam's networks. */
  readonly lab?: LabService;
  /** Exams that open only in Safe Exam Browser (row 108). Absent: none do, and there are none of its routes. */
  readonly safeBrowser?: SafeBrowserService;
  /** Results as candidates see them, rechecks and scorecards. */
  readonly rechecks?: RecheckService;
  /** Marking by hand: written answers read after the model. */
  readonly marking?: MarkingService;
  /** The placement cell: students on file and recruitment drives. Absent: none of their routes. */
  readonly placement?: PlacementService;
  /** Seats, admit cards and attendance. Absent: none of their routes. */
  readonly seats?: SeatService;
  /** Shortlist links for hiring managers. Absent: none of their routes. */
  readonly shortlists?: ShortlistService;
  /** The candidate report v2: its PDF and a link for a hiring manager (plan row 90). */
  readonly reports?: CandidateReports;
  /** Classes: a cohort, its course, tests, contests and attendance (plan row 95). */
  readonly classes?: ClassService;
  /** Arrangements for candidates with a disability. Absent: none of their routes. */
  readonly accommodations?: AccommodationService;
  /** The interview room. Absent: none of its routes. */
  readonly interviews?: InterviewService;
  readonly aiInterviews?: AiInterviewService;
  /** Signs of a proxy. Absent: none of its routes. */
  readonly proxy?: ProxyService;
  /** A paper's review and lock. Absent: none of its routes. */
  readonly examReviews?: ExamReviewService;
  /** Departments, and staff from a sheet. Absent: none of their routes. */
  readonly departments?: DepartmentService;
  /** Password reset, a second factor and single sign-on (ROADMAP §1). Absent: none of their routes. */
  readonly security?: StaffSecurity;
  readonly loginThrottle?: LoginThrottle;
  /** Institutions signing themselves up, and the sample exam. Absent: neither's routes. */
  readonly onboarding?: Onboarding;
  /** Parikshaa's operator panel: every organisation by its Company ID (G1). Absent: none of its routes. */
  readonly operator?: OperatorService;
  /** The Parikshaa Library (G2). Absent: none of its routes. */
  readonly library?: LibraryService;
  /** Where a test drafted for a job looks when the bank is short (F16). */
  readonly libraryStore?: LibraryStore;
  /** Questions drafted by the AI for the bank (H6). */
  readonly questionDrafts?: QuestionDrafts;
  /** Candidates' own accounts for Hire (H1a): code sign-in, profile, export, delete. Absent: none of their routes. */
  readonly candidates?: Candidates;
  /** A company's jobs for Hire (H2a). Absent: none of their routes. */
  readonly hire?: HireService;
  /** Applying to a job, its public pages and the candidate's portal (H2b). Needs `candidates`. Absent: none of their routes. */
  readonly hireApplications?: HireApplications;
  /** A job's pipeline for the company: moving, rejecting, restoring, notes and messages (H2c). Absent: none of its routes. */
  readonly hirePipeline?: HirePipeline;
  /** Inviting people to a job (H2d). Needs `hirePrivacy`. Absent: none of their routes. */
  readonly hireInvitations?: HireInvitations;
  /** How long applications are kept (H2d). */
  readonly hirePrivacy?: HirePrivacy;
  /** The AI's reading of applications (H3). Absent: no way to ask for one. */
  readonly hireScreening?: HireScreening;
  /** A job's online test (H4a). Needs `hireApplications` and `candidates`. */
  readonly hireTests?: HireTests;
  /** One sign-in for Learn and Jobs, and the Learn record a candidate shares (docs/HIRE-V2.md §10 M1). */
  readonly hireLearn?: HireLearn;
  /** Hire's interview rounds (H4b). Needs `hireApplications` and `candidates`. */
  readonly hireInterviews?: HireInterviews;
  /** A live interview's video in our own room (row 106). Needs `hireInterviews`. */
  readonly liveVideo?: LiveVideoService;
  /** Running the code and the chat in a live interview (docs/HIRE-V2.md §10 B25). Needs `hireInterviews`. */
  readonly hireRooms?: HireRooms;
  /** Whether an attempt is a job's test: its candidate reads their own part of the record (job-record.ts). */
  readonly jobTest?: (orgId: AttemptClaims["orgId"], attemptId: AttemptClaims["attemptId"]) => Promise<boolean>;
  /** Whether an applicant is who they say (H5a). */
  readonly hireIntegrity?: HireIntegrity;
  readonly hireQuestions?: HireQuestions;
  /** Applicants compared, job reports and the final check's papers (H5b). */
  readonly hireInsight?: HireInsight;
  /** Hire for Parikshaa's operators, and "Report this job" (H7). Needs `operator` and `candidates`. */
  readonly hireOperator?: HireOperator;
  /** Where a company is, and its careers page's address. */
  readonly hirePlace?: HirePlace;
  /** Offers and joining, and the hiring team's mails (H4c). Need `hireApplications` and `candidates`. */
  readonly hireOffers?: { readonly offers: HireOffers; readonly mornings: HireStaffMail };
  /**
   * A proctored contest's services (contest-wiring.ts), given to every contest route; its session lock (§5.9) is asked
   * on every attempt request after the lab's check. Absent, or a service absent: its routes answer 501 not_built, and
   * no lock is asked, as for every exam that is not a contest's.
   */
  readonly contests?: ContestServices;
  /**
   * Send Cross-Origin-Opener-Policy: same-origin, so no other site that
   * opened a page of ours can reach into it. On unless set false, which only
   * the browser suite does: Playwright's Firefox loses a new tab's first
   * navigation when the policy moves it to another process.
   */
  readonly openerPolicy?: boolean;
  /** Sign-ups from one address (`SIGNUPS`: five an hour, unless given). */
  readonly signupLimit?: RateLimit;
  /**
   * Send Strict-Transport-Security: browsers then refuse plain HTTP to this
   * host. On when the deployment is served over HTTPS (`PUBLIC_URL`).
   */
  readonly hsts?: boolean;
  /**
   * Take the client address from X-Forwarded-For. Set only behind a proxy you control. True: the header's first
   * address, which the client can write; a number: the address that many proxies back (`trustHops`).
   */
  readonly trustProxy?: boolean | number;
  /** Lifetime of an issued attempt token. Defaults to three hours. */
  readonly attemptTtlSeconds?: number;
  /**
   * Directories holding the built client bundles.
   *
   * Serving them from the API keeps the deployment to one process: there is no
   * second origin, so no CORS configuration and no cookie or token sharing
   * across origins to get wrong.
   */
  readonly clients?: { readonly web: string; readonly console: string };
  /**
   * The Android app that wraps the practice site (a Trusted Web Activity, Prep
   * plan row 43): its package name and the SHA-256 fingerprints of the keys it
   * is signed with. Published at /.well-known/assetlinks.json, so Android
   * opens the site in the app with no browser bar. Absent: none.
   */
  readonly androidApp?: { readonly packageName: string; readonly fingerprints: readonly string[] } | null;
  /**
   * The commit this server was built from (`GIT_SHA`, main.ts), given by /health so a check after a deploy can tell
   * which code answers (STAGING-FINISH §9 T0). Absent: /health says only that it is up, as before.
   */
  readonly sha?: string | null;
  /** The server watching itself (ops-watch.ts): told of every answer, and asked what is down for /health/ready. Absent: ready whenever it answers. */
  readonly watch?: { count(route: string, status: number): void; down(): readonly string[] };
  /** Where our pages' faults and times go (sentry-tunnel.ts). Absent: the pages are told to keep them. */
  readonly telemetry?: SentrySettings | null;
  /**
   * Structured request logs. Off unless given. Each line names the route
   * pattern, status, duration and organisation — never a body, a query string,
   * a header or an error message, since any of those can carry an answer, a
   * token or someone's email address (see `observability.test.ts`).
   */
  readonly log?: { readonly level?: string; readonly stream?: { write(line: string): void } };
  /** Per-organisation and per-attempt request rates; `false` turns limiting off. */
  readonly rateLimits?: { readonly organisation: RateLimit; readonly attempt: RateLimit } | false;
}

/**
 * The hook a proctored contest's session lock fills (docs/learn/CONTEST.md §5.9; lane C1b's `SessionLock`): given an
 * attempt's claims, the tab's device id (the `x-parikshaa-device` header), the address and the browser, null to go
 * on, or the refusal to send: 403 disqualified, 409 session_superseded. An attempt that is not a contest's goes on at
 * once.
 */
export interface AttemptSessionLock {
  check(
    claims: AttemptClaims,
    device: string | undefined,
    ip: string,
    userAgent: string | undefined,
  ): Promise<{ readonly status: 403 | 409; readonly error: string; readonly message: string } | null>;
}

/** The API's own document as it is sent: its text, packed, and a mark that moves with it. */
async function documentOf(document: unknown): Promise<{ readonly text: string; readonly packed: Buffer; readonly tag: string }> {
  const text = JSON.stringify(document);
  return { text, packed: await promisify(gzip)(text), tag: `"${createHash("sha256").update(text).digest("hex").slice(0, 32)}"` };
}

/** One value of a header, however the client sent it. */
const headerValue = (value: string | readonly string[] | undefined): string | undefined => (typeof value === "string" ? value : value?.[0]);

declare module "fastify" {
  interface FastifyRequest {
    /** The organisation a request acted for, once authenticated: for the log line. */
    orgId?: string;
  }
}

const INSTITUTION = ["Institution"];
const CANDIDATE = ["Candidate"];

/** Every route answers with this shape when it refuses. */
export const errors = {
  400: S.errorResponse,
  401: S.errorResponse,
  402: S.errorResponse,
  403: S.errorResponse,
  429: S.errorResponse,
  503: S.errorResponse,
  404: S.errorResponse,
  409: S.errorResponse,
  410: S.errorResponse,
} as const;

/**
 * Attempt-scoped routes address the attempt as `me`.
 *
 * The attempt is taken from the bearer token, never from the path, so there is
 * no attempt id for a candidate to change. A whole class of access bug simply
 * has nowhere to live.
 *
 * Routes carry Zod schemas for both request and response. The response half is
 * not decoration: serialization drops keys the schema does not name, so the
 * candidate-facing shapes are a second enforcement of the answer-key boundary
 * that `candidateView` closes in the type system.
 */
export function buildServer(options: ServerOptions): FastifyInstance {
  const app = Fastify({
    logger:
      options.log === undefined
        ? false
        : {
            level: options.log.level ?? "info",
            ...(options.log.stream === undefined ? {} : { stream: options.log.stream }),
            // Belt and braces: nothing below logs these, and if a future line does, they are masked.
            redact: {
              paths: ["req.headers", "req.body", "req.query", "*.authorization", "*.password", "*.token", "*.answer", "*.reply", "*.email"],
              censor: "[redacted]",
            },
          },
    // One line per request, written below, instead of Fastify's own pair, which include the URL.
    logController: new LogController({ disableRequestLogging: true }),
    genReqId: () => randomUUID(),
    // Both clients call the API under `/api`, which the Vite dev servers strip
    // before proxying. Served from this process there is no proxy, so the
    // prefix is stripped here instead; without it every client request in a
    // single-process deployment would miss its route.
    rewriteUrl: (request) => {
      const url = request.url ?? "/";
      if (url.startsWith("/api/")) return url.slice(4);
      if (url === "/api" || url.startsWith("/api?")) return `/${url.slice(4)}`;
      return url;
    },
    // Behind a load balancer every request arrives from the balancer's address.
    // The login throttle keys on the client address, so without this it would
    // key every client together — and anyone could lock any account out.
    trustProxy: typeof options.trustProxy === "number" ? trustHops(options.trustProxy) : (options.trustProxy ?? false),
  }).withTypeProvider<ZodTypeProvider>();
  const { service, tokens, auth } = options;
  const ttl = options.attemptTtlSeconds ?? 3 * 60 * 60;

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  // Compressed when the client accepts it (ROADMAP §9): on a 2G connection
  // the exam, the state polls and the client bundles are most of the wait.
  // Small replies are left alone; the probe stream writes to the raw socket
  // and is never buffered by this.
  void app.register(fastifyCompress, { global: true, threshold: 1024, encodings: ["br", "gzip"] });

  void app.register(fastifySwagger, {
    openapi: {
      openapi: "3.1.0",
      info: {
        title: "Parikshaa",
        version: "0.0.0",
        description:
          "Assessment with a tamper-evident ledger and a micro-viva engine. Institution routes take a staff session token (from `POST /auth/login`) or an API key, and act within that account's organisation; candidate routes use a short-lived token scoped to one attempt, which is why they address it as `me`.",
      },
      tags: [
        { name: "Institution", description: "Authoring exams, issuing access codes, grading and review." },
        { name: "Candidate", description: "Sitting one attempt. Scoped entirely by the bearer token." },
        { name: "Account", description: "Signing in, staff accounts, API keys, spend and the audit log." },
        { name: "Library", description: "The Parikshaa Library: Parikshaa's own questions, to browse and copy into the bank; and, for operators, to file and retire." },
        { name: "Operator", description: "Parikshaa's own operators: every organisation by its Company ID, opening one with its owner, pausing it, and giving credits." },
        { name: "Hiring", description: "A company's jobs, for its staff: writing a job, its screening questions and rounds, and publishing, pausing, closing and copying it." },
        { name: "Applicant", description: "A candidate's own account for Hire, across every company they apply to: signing in with a mailed code, the profile, the data export and deleting the account; applying, and where each application stands." },
        { name: "Jobs", description: "A company's published jobs and careers page, for anyone: what the job is, how hiring works there, and the notice to read before applying." },
        { name: "Question bank", description: "Reusable questions, filed by topic and difficulty, and imported from CSV." },
        { name: "Invitations", description: "Scheduling a sitting, inviting a cohort, and delivering each candidate's link." },
        { name: "Results", description: "Results, exports, cohort analytics and per-candidate reports." },
        { name: "Shortlist", description: "What a hiring manager opens from a shortlist link: marks only, and their decision on each candidate. No account; the link is the proof." },
        { name: "Handwritten copies", description: "Paper exams checked here: scanned copies, the model's suggested marks, the examiner's marks, moderation by a second examiner, and the marks sheet." },
        { name: "Interviews", description: "Scheduling an interview, watching the candidate's code, notes and the scorecard." },
        { name: "Interview room", description: "The candidate's side of an interview, by its link: the video call link, the problem, and their code as they type it." },
        { name: "Offer", description: "A candidate's offer, by its link: what it is, and their answer." },
        { name: "Apply", description: "A drive's public link: what a student sees, and applying with their roll number. No account; the link is the proof." },
        { name: "Placement", description: "A placement cell's students on file, and its recruitment drives from eligibility to offer." },
        { name: "Integrations", description: "Signed webhooks, and setting up the Greenhouse connector." },
        { name: "Invigilation", description: "The sitting live: progress, who has gone quiet, announcements, and reopening an attempt." },
        { name: "Safe Exam Browser", description: "Tests that open only in Safe Exam Browser: the setting, a candidate's own configuration, and what the page inside it asks." },
        { name: "Privacy", description: "The DPDP Act: the notice candidates agree to, retention, and erasure." },
        { name: "Billing", description: "Prepaid attempt credits, Razorpay payments and GST tax invoices." },
        { name: "Practice", description: "An institution's practice site, as its learners use it: problems, Run and Submit, progress, contests and discussion. No answer key reaches it." },
        { name: "Practice (staff)", description: "Running a practice site: publishing problems from the bank, editorials, contests, learners and moderation." },
        { name: "LTI", description: "Moodle and other LMSs through LTI 1.3: registering the LMS, the launch, and grades back to its grade book." },
        { name: "Proctoring", description: "Camera proctoring an exam's author turns on: identity photos, webcam photos, browser events. Observations, never verdicts." },
        {
          name: "Contests",
          description:
            "Proctored coding contests, run from the console: the setup, the live wall, review of similarity and integrity cases, and every download. What proctoring records are observations; a person decides, a second countersigns, and a learner may appeal.",
        },
        {
          name: "Greenhouse",
          description: "Greenhouse's Assessment Partner API, called by Greenhouse with the organisation's key as the Basic-auth username.",
        },
      ],
      components: {
        securitySchemes: {
          staffAuth: {
            type: "http",
            scheme: "bearer",
            description: "A staff session token (`pks_…`) or an API key (`pkk_…`).",
          },
          attemptToken: { type: "http", scheme: "bearer", description: "A candidate's attempt-scoped token." },
          learnerAuth: { type: "http", scheme: "bearer", description: "A practice learner's session token (`pl_…`), for one site." },
          candidateAuth: { type: "http", scheme: "bearer", description: "A Hire candidate's session token (`pc_…`), from signing in with a mailed code." },
          eyeToken: {
            type: "http",
            scheme: "bearer",
            description: "A phone's token for one contest attempt's second camera, from claiming the code its laptop shows (`POST /eye/{code}/claim`).",
          },
          greenhouseKey: {
            type: "http",
            scheme: "basic",
            description: "The organisation's Greenhouse key (`ghk.…`) as the username, with no password.",
          },
          razorpaySignature: {
            type: "apiKey",
            in: "header",
            name: "X-Razorpay-Signature",
            description: "HMAC-SHA256 of the raw body with the webhook secret, as Razorpay sends it.",
          },
        },
      },
    },
    transform: jsonSchemaTransform,
  });

  const limits = options.rateLimits ?? DEFAULT_LIMITS;
  const limiters =
    limits === false ? null : { organisation: new RateLimiter(limits.organisation), attempt: new RateLimiter(limits.attempt) };

  /** Refuse with 429 when `key` has spent its bucket. */
  const limited = async (reply: FastifyReply, kind: "organisation" | "attempt", key: string): Promise<boolean> => {
    const verdict = limiters?.[kind].take(key) ?? { ok: true as const };
    if (verdict.ok) return false;
    await reply
      .code(429)
      .header("retry-after", String(verdict.retryAfterSeconds))
      .send({ error: "rate_limited", message: `Too many requests; try again in ${verdict.retryAfterSeconds}s` });
    return true;
  };

  app.addHook("onRequest", async (request, reply) => {
    reply.header("x-request-id", request.id);
    // ROADMAP §11: the same headers the Vercel build serves (page-headers.ts).
    for (const [name, value] of Object.entries(baseHeaders({ openerPolicy: options.openerPolicy !== false, hsts: options.hsts === true }))) reply.header(name, value);
  });
  // The pages themselves (page-headers.ts): scripts only from this origin.
  app.addHook("onSend", async (request, reply, payload) => {
    // Before the type is asked: a 304 has none, and Safari takes that answer's X-Frame-Options over the kept page's.
    if (isPreviewPage(request.originalUrl) || isNotebookPage(request.originalUrl)) {
      for (const [name, value] of Object.entries(isPreviewPage(request.originalUrl) ? previewHeaders() : notebookHeaders())) reply.header(name, value);
      return payload;
    }
    if (request.originalUrl.startsWith(PYTHON_KIT_PATH) && reply.statusCode < 400) reply.header("cache-control", FOR_GOOD);
    const type = reply.getHeader("content-type");
    if (typeof type !== "string" || !type.startsWith("text/html")) return payload;
    reply.header("content-security-policy", pagePolicy(request.originalUrl));
    return payload;
  });
  // The route *pattern*, never the URL: a URL can carry a token or an invitation code.
  app.addHook("onResponse", async (request, reply) => {
    options.watch?.count(request.routeOptions.url ?? "(no route)", reply.statusCode);
    request.log.info(
      {
        method: request.method,
        route: request.routeOptions.url ?? "(no route)",
        status: reply.statusCode,
        ms: Math.round(reply.elapsedTime),
        ...(request.orgId === undefined ? {} : { org: request.orgId }),
      },
      "request",
    );
  });

  const bearer = (request: FastifyRequest): string | null => {
    const header = request.headers.authorization;
    if (typeof header !== "string" || !header.startsWith("Bearer ")) return null;
    return header.slice("Bearer ".length);
  };

  /**
   * The staff actor behind a request, if it may do `permission`.
   *
   * 401 when nobody is signed in, 403 when someone is but their role does not
   * allow this. The service checks the permission again; this check is what
   * lets the route answer before doing any work. A route whose need depends
   * on who asks (a person or an API key) passes a function of the actor.
   */
  const staff = async (
    request: FastifyRequest,
    reply: FastifyReply,
    need: Permission | ((actor: Actor) => Permission) | null,
  ): Promise<Actor | null> => {
    const token = bearer(request);
    const actor = token === null ? null : await auth.resolve(token);
    if (actor === null) {
      await reply.code(401).send({ error: "staff_auth_required" });
      return null;
    }
    request.orgId = actor.orgId;
    const permission = typeof need === "function" ? need(actor) : need;
    // An owner their organisation requires to use a second factor, who has
    // none yet, may do nothing but set one up (routes that ask no permission).
    if (permission !== null && actor.kind === "user" && actor.mustEnrol2fa === true) {
      await reply.code(403).send({ error: "two_factor_required", message: "Set up a second factor before continuing" });
      return null;
    }
    // The role, then a confirmed address, then a second factor for Learn
    // content's publishing steps (D32): the first that refuses says why.
    const refusal = permission === null ? null : refusalOf(actor, permission);
    if (refusal !== null) {
      await reply.code(403).send(refusal);
      return null;
    }
    if (await limited(reply, "organisation", actor.orgId)) return null;
    // A route that names an exam or an attempt reaches a proctored contest's only for a person who may see contests
    // (CONTEST.md §5.1): never a key, never a recruiter. ContestError 403 through the error handler.
    const params = request.params as { readonly examId?: unknown; readonly attemptId?: unknown } | undefined;
    if (params !== undefined && params !== null && (params.examId !== undefined || params.attemptId !== undefined)) {
      await service.contestRuleFor(actor, params);
      // And another department's exam, or an attempt at it, is not there for a member who has a department of their own.
      const named = options.departments === undefined ? null : await service.examNamed(actor.orgId, params);
      if (named !== null) await options.departments!.mayOpen(actor, named);
    }
    return actor;
  };

  const requireAttempt = async (
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<AttemptClaims | null> => {
    const token = bearer(request);
    if (token === null) {
      await reply.code(401).send({ error: "attempt_token_required" });
      return null;
    }
    let claims: AttemptClaims;
    try {
      claims = await tokens.verify(token);
    } catch {
      await reply.code(401).send({ error: "invalid_attempt_token" });
      return null;
    }
    request.orgId = claims.orgId;
    if (await limited(reply, "attempt", claims.attemptId)) return null;
    if (options.lab !== undefined) {
      try {
        await options.lab.check(claims.orgId, claims.examId, request.ip, { attemptId: claims.attemptId });
      } catch (error) {
        if (!(error instanceof OutsideNetwork)) throw error;
        await reply.code(403).send({ error: "outside_network", message: error.message });
        return null;
      }
    }
    // Every request of a test that opens only there, but the one that asks for the way in.
    if (options.safeBrowser !== undefined && request.routeOptions.url !== "/attempts/me/safe-browser") {
      try {
        await options.safeBrowser.check(claims, proofOf(request));
      } catch (error) {
        if (!(error instanceof SafeBrowserRequired)) throw error;
        await reply.code(403).send({ error: "safe_browser_required", message: error.message });
        return null;
      }
    }
    if (options.contests?.sessionLock !== undefined) {
      const refusal = await options.contests.sessionLock.check(claims, headerValue(request.headers[DEVICE_HEADER]), request.ip, headerValue(request.headers["user-agent"]));
      if (refusal !== null) {
        await reply.code(refusal.status).send({ error: refusal.error, message: refusal.message });
        return null;
      }
    }
    return claims;
  };

  app.setErrorHandler(async (error, request, reply) => {
    if (error instanceof AtsError) {
      const status = { invalid_request: 400, unauthorised: 401, not_configured: 409, upstream: 502 }[error.code];
      return reply.code(status).send({ error: error.code, message: error.message });
    }
    if (error instanceof SecurityError) {
      return reply.code(securityStatus[error.code]).send({ error: error.code, message: error.message });
    }
    if (error instanceof PracticeError) {
      const status = {
        not_found: 404,
        closed: 404,
        invalid: 422,
        not_practicable: 422,
        email_taken: 409,
        slug_taken: 409,
        language_not_offered: 409,
        not_yet: 409,
        sign_in_failed: 401,
        too_many_runs: 429,
        contest_not_started: 403,
        in_live_contest: 403,
        reserved: 409,
        contest_running: 409,
        taken_down: 409,
        test_over: 409,
        changed_elsewhere: 409,
        change_moved: 409,
        test_running: 409,
        battles_closed: 403,
        battle_running: 409,
        battle_gone: 409,
        friend_away: 409,
        no_battle_problem: 409,
        submit_closed: 409,
        not_friends: 409,
        chat_closed: 403,
        chat_agree: 403,
        in_battle: 409,
        too_many_friends: 409,
        questions_open: 409,
        email_not_verified: 403,
        sign_in_to_confirm: 403,
        other_account: 403,
        adult_needed: 403,
        plus_required: 402,
        no_credits: 402,
        tutor_closed: 403,
        in_timed_set: 403,
        unavailable: 503,
        payment_invalid: 400,
        not_configured: 409,
        no_coins: 402,
        sold_out: 409,
        price_changed: 409,
        limit_reached: 409,
        too_new: 403,
        coupon_invalid: 422,
        too_large: 413,
        busy: 429,
        // A paid-plan feature not open yet (Sahayak's AI): refused before anything is spent.
        coming_soon: 403,
      }[error.code];
      if (error.code === "busy") reply.header("retry-after", "600");
      return reply.code(status).send({ error: error.code, message: error.message });
    }
    // A proctored contest's refusal: its own status and code, with what the page needs beside them (contest-errors.ts).
    if (error instanceof ContestError) {
      return reply.code(error.status).send({ ...error.detail, error: error.code, message: error.message });
    }
    if (error instanceof AttemptError && CONTEST_ATTEMPT_STATUS[error.code] !== undefined) {
      return reply.code(CONTEST_ATTEMPT_STATUS[error.code]!).send({ error: error.code, message: error.message });
    }
    if (error instanceof AttemptError) {
      // 410 for an expired attempt: the window is gone, not merely a bad
      // request against the current state.
      const status =
        error.code === "not_found"
          ? 404
          : error.code === "expired"
            ? 410
            : error.code === "reason_required" || error.code === "invalid_extension" || error.code === "invalid_privacy" || error.code === "invalid_billing" || error.code === "invalid_proctoring" || error.code === "invalid_integration" || error.code === "no_tests"
              ? 422
              : error.code === "too_many_runs"
                ? 429
                : error.code === "assist_unavailable"
                  ? 503
                  : 409;
      return reply.code(status).send({ error: error.code, message: error.message });
    }
    if (error instanceof JudgeBusy) {
      return reply
        .code(503)
        .header("retry-after", "30")
        .send({ error: "judge_busy", message: "The judge is busy just now, most likely with a contest. Try again in a minute." });
    }
    if (error instanceof RunnerUnavailable) {
      return reply.code(503).send({ error: "runner_unavailable", message: "Code cannot be run just now." });
    }
    if (error instanceof TestsUnavailable) {
      // A problem's stored tests could not be had (storage down, the object missing or not what its row names): the
      // operator must hear of it, and the learner tries again; nothing was recorded.
      request.log.error({ err: error }, "A problem's stored tests could not be read");
      return reply.code(503).header("retry-after", "60").send({ error: "tests_unavailable", message: "This problem's tests cannot be read just now, so the answer was not judged or recorded. Try again in a minute." });
    }
    if (error instanceof AddressUnconfirmed) {
      return reply.code(403).send({ error: "email_unverified", message: error.message });
    }
    if (error instanceof Forbidden) {
      return reply.code(403).send({ error: "forbidden", message: error.message });
    }
    if (error instanceof OutOfCredits) {
      return reply.code(402).send({ error: "out_of_credits", message: error.message });
    }
    if (error instanceof BillingNotConfigured) {
      return reply.code(503).send({ error: "billing_not_configured", message: error.message });
    }
    if (error instanceof GatewayUnavailable) {
      return reply.code(502).send({ error: "payment_gateway_unavailable", message: "Razorpay could not take the order just now. Try again in a moment." });
    }
    if (error instanceof SpendCapReached) {
      return reply.code(402).send({ error: "spend_cap_reached", message: error.message });
    }
    if (error instanceof ExamFrozen) {
      return reply.code(409).send({ error: "exam_frozen", message: error.message });
    }
    if (error instanceof UnsafeUrl) {
      return reply.code(422).send({ error: "unsafe_url", message: error.message });
    }
    if (error instanceof WeakPassword) {
      return reply.code(422).send({ error: "weak_password", message: error.message });
    }
    if (error instanceof ExamInvalidError) {
      return reply.code(422).send({ error: "invalid_exam", problems: error.problems });
    }
    const model = modelFailure(error);
    if (model !== null) {
      // The operator must hear of it; the provider's own words stay out, as they may quote what was asked.
      request.log.error({ model: { failure: model.error, status: (error as { status?: number }).status ?? null } }, "The model did not answer");
      return reply.code(503).send(model);
    }
    if (hasZodFastifySchemaValidationErrors(error)) {
      return reply.code(400).send({ error: "invalid_request", message: error.message });
    }
    if (isResponseSerializationError(error)) {
      // A response that does not match its schema is a bug in this service, and
      // the schema is what keeps a candidate's payload free of an answer key —
      // so it fails loudly rather than shipping an unchecked body.
      return reply.code(500).send({ error: "invalid_response", message: error.message });
    }
    // Fastify's own refusals — malformed JSON, an empty body sent as JSON, an
    // unsupported media type — carry a 4xx status. They are the client's
    // mistake and are reported as such, not as a fault in this service.
    const status = (error as { statusCode?: unknown }).statusCode;
    if (typeof status === "number" && status >= 400 && status < 500) {
      const code = (error as { code?: unknown }).code;
      return reply
        .code(status)
        .send({ error: typeof code === "string" ? code : "bad_request", message: (error as Error).message });
    }
    // The message is left out: a database error quotes the row it tripped on,
    // which can be a roll number or an email. The type, code and call stack
    // are enough to find the fault.
    const failure = error as Error & { code?: unknown };
    request.log.error(
      {
        method: request.method,
        route: request.routeOptions.url ?? "(no route)",
        err: {
          type: failure.name,
          ...(typeof failure.code === "string" ? { code: failure.code } : {}),
          stack: (failure.stack ?? "").split("\n").slice(1, 12).join("\n"),
        },
      },
      "unhandled error",
    );
    return reply.code(500).send({ error: "internal_error" });
  });

  /**
   * Routes live in a child plugin so that they register *after* the OpenAPI
   * plugin above.
   *
   * Fastify defers plugin loading, but a route added straight onto `app` is
   * registered immediately — before `@fastify/swagger` has installed the
   * `onRoute` hook it collects the document from. The result is a valid but
   * empty spec, which is worse than none, so the ordering is made explicit.
   */
  void app.register(async (instance) => {
    const routes = instance.withTypeProvider<ZodTypeProvider>();

    // --- the contract itself --------------------------------------------------

    let document: ReturnType<typeof documentOf> | undefined;
    const documents = new RateLimiter({ perSecond: 0.5, burst: 30 });
    routes.get(
      "/openapi.json",
      {
        compress: false,
        schema: {
          tags: INSTITUTION,
          summary: "This API's OpenAPI document",
          description: "Served from the same schemas the routes validate against, so it cannot drift from them.",
        },
      },
      async (request, reply) => {
        const got = documents.take(request.ip);
        if (!got.ok) return reply.code(429).header("retry-after", String(got.retryAfterSeconds)).send({ error: "too_many_requests", message: `Too many requests; try again in ${got.retryAfterSeconds}s` });
        // It is some megabytes and the same until the next start: put together and packed once.
        const { text, packed, tag } = await (document ??= documentOf(app.swagger()));
        void reply.header("etag", tag).header("cache-control", "public, max-age=300").header("vary", "accept-encoding").type("application/json; charset=utf-8");
        if (request.headers["if-none-match"] === tag) return reply.code(304).send();
        if (!/\bgzip\b/.test(String(request.headers["accept-encoding"] ?? ""))) return reply.send(text);
        return reply.header("content-encoding", "gzip").send(packed);
      },
    );

    // --- institution routes ---------------------------------------------------

    routes.post(
      "/exams",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Create or replace an exam",
          description: "Rejected with 422 and every problem at once if the exam is misconfigured.",
          security: [{ staffAuth: [] }],
          body: S.examSchema,
          response: { 201: S.examSchema.pick({ id: true }), 422: S.examProblems, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:write");
        if (actor === null) return;
        const exam = request.body as unknown as Exam;
        // The id may be an exam's that is there already, which this replaces.
        await options.departments?.mayOpen(actor, exam.id);
        await service.createExam(actor, exam);
        return reply.code(201).send({ id: exam.id });
      },
    );

    routes.post(
      "/exams/:examId/clone",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Copy an exam under a new id",
          description:
            "The way to change an exam that has been sat. A sat exam is frozen, because its ledgers record answers to its questions as they were; the copy has no attempts and can be edited.",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          body: S.cloneExamBody,
          response: { 201: S.examSchema.pick({ id: true }), 422: S.examProblems, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:write");
        if (actor === null) return;
        const { id, title } = request.body;
        await options.departments?.mayOpen(actor, id);
        await service.cloneExam(actor, examId(request.params.examId), examId(id), title);
        return reply.code(201).send({ id });
      },
    );

    routes.put(
      "/exams/:examId/archived",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Put an exam away, or bring it back",
          description:
            "An archived exam is left out of the console's current exams. Nothing else changes: its window, invitations, attempts and results stay as they were.",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          body: S.archiveExamBody,
          response: { 200: S.okResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:write");
        if (actor === null) return;
        await service.archiveExam(actor, examId(request.params.examId), request.body.archived);
        return reply.send({ ok: true });
      },
    );

    routes.get(
      "/exams",
      {
        schema: {
          tags: INSTITUTION,
          summary: "List exams",
          security: [{ staffAuth: [] }],
          response: { 200: S.examListResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:read");
        if (actor === null) return;
        return reply.send({ exams: await service.listExams(actor) });
      },
    );

    routes.post(
      "/questions/code/check",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Run a reference program on a code question being written",
          description:
            "Every test, hidden included, with what the program printed or returned: to take the expected outputs from a program known to be right, and to see a wrong test before a candidate meets it. Nothing is saved.",
          security: [{ staffAuth: [] }],
          body: z.object({ question: S.newQuestionSchema, language: z.string().min(1), source: z.string().min(1).max(256 * 1024) }),
          response: {
            200: z.union([
              z.object({ compiled: z.literal(false), compileOutput: z.string() }),
              z.object({
                compiled: z.literal(true),
                tests: z
                  .array(
                    z.object({
                      id: z.string(),
                      status: z.string(),
                      output: z.string().describe("What it printed; for a function question, the value it returned (JSON)."),
                      stderr: z.string(),
                      timeMs: z.number(),
                      memoryKb: z.number().nullable(),
                    }),
                  )
                  .readonly(),
              }),
            ]),
            ...errors,
            422: S.errorResponse,
          },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:write");
        if (actor === null) return;
        const { question, language, source } = request.body;
        if (question.kind !== "code") return reply.code(422).send({ error: "not_code", message: "Only a code question has tests to run" });
        return reply.send(await service.checkReference(actor, { ...question, id: questionId("draft") } as unknown as CodeQuestion, { language, source }));
      },
    );

    routes.get(
      "/dashboard",
      {
        schema: {
          tags: INSTITUTION,
          summary: "The console's home page",
          description:
            "Sittings open now, scheduled, and closed in the last week; the latest actions, for an account that may read the audit log; and which first steps the organisation has taken.",
          security: [{ staffAuth: [] }],
          response: { 200: S.dashboardResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:read");
        if (actor === null) return;
        return reply.send(await service.dashboard(actor));
      },
    );

    routes.get(
      "/exams/:examId",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Fetch an exam in full",
          description: "Includes the answer key, which is why it is staff-only. Candidates get `GET /attempts/me`.",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          response: { 200: S.examSchema, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:read_key");
        if (actor === null) return;
        return reply.send(await service.loadExam(actor, examId(request.params.examId)));
      },
    );

    routes.get(
      "/exams/:examId/resting",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Which of an exam's sections have questions resting",
          description: "For an exam with `restAfter`: how many of each section's questions enough people have seen. A section with fewer than `pick` left makes up its number with the resting ones fewest have seen, so no paper is short.",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          response: {
            200: z.object({ after: z.number().int().nullable(), sections: z.array(z.object({ id: z.string(), pick: z.number().int(), pool: z.number().int(), resting: z.number().int() })).readonly() }),
            ...errors,
          },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "exam:read");
        if (actor === null) return;
        return reply.send(await service.resting(actor, examId(request.params.examId)));
      },
    );

    routes.get(
      "/exams/:examId/attempts",
      {
        schema: {
          tags: INSTITUTION,
          summary: "List attempts at an exam",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          response: { 200: S.attemptListResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:read");
        if (actor === null) return;
        return reply.send({ attempts: await service.listAttempts(actor, examId(request.params.examId)) });
      },
    );

    routes.post(
      "/exams/:examId/attempts",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Start an attempt and issue its access code",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          body: S.startAttemptBody,
          response: { 201: S.startAttemptResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:start");
        if (actor === null) return;
        const exam = examId(request.params.examId);
        const candidate = candidateId(request.body.candidateId);

        const id = await service.startAttempt(actor, exam, candidate);
        const token = await tokens.issue(
          { orgId: actor.orgId, attemptId: id, examId: exam, candidateId: candidate },
          ttl,
        );
        return reply.code(201).send({ attemptId: id, token, expiresInSeconds: ttl });
      },
    );

    routes.post(
      "/attempts/:attemptId/grade",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Grade a submitted attempt",
          description: "Consults scores only. A viva verdict never moves a grade.",
          security: [{ staffAuth: [] }],
          params: S.attemptParams,
          response: { 200: S.gradeResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:grade");
        if (actor === null) return;
        return reply.send({ total: await service.grade(actor, attemptId(request.params.attemptId)) });
      },
    );

    routes.post(
      "/exams/:examId/extend-open",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Give every candidate still sitting the same extra time",
          description:
            "For a power cut or a fault everyone sat through. Each open attempt is extended as `POST /attempts/{attemptId}/extend` would, with the reason in its ledger and the audit. An attempt that closes meanwhile is listed in `failed`.",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          body: S.extendBody,
          response: { 200: S.extendOpenResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:extend");
        if (actor === null) return;
        return reply.send(await service.extendOpen(actor, examId(request.params.examId), request.body.minutes, request.body.reason));
      },
    );

    routes.post(
      "/exams/:examId/grade-submitted",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Grade the exam's submitted attempts, a batch at a time",
          description:
            "Grades up to 20 submitted attempts, a few at once, each as `POST /attempts/{attemptId}/grade` would. One that cannot be graded is listed in `failed` and left submitted. Call again while `remaining` is above zero and the last call graded any. 402 `spend_cap_reached` stops it.",
          security: [{ staffAuth: [] }],
          params: S.examParams,
          response: { 200: S.gradeSubmittedResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:grade");
        if (actor === null) return;
        return reply.send(await service.gradeSubmitted(actor, examId(request.params.examId)));
      },
    );

    routes.post(
      "/attempts/:attemptId/assess/:probeId",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Record a reading of one micro-viva exchange",
          description: "Evidence about provenance. Separate from grading, and it feeds nothing back into a score.",
          security: [{ staffAuth: [] }],
          params: S.probeParams,
          response: { 200: S.assessmentResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:assess");
        if (actor === null) return;
        const { attemptId: raw, probeId } = request.params;
        return reply.send(await service.assess(actor, attemptId(raw), vivaId(probeId)));
      },
    );

    routes.post(
      "/attempts/:attemptId/void",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Set an attempt aside, with a recorded reason",
          description:
            "A person's decision, so a signed-in user's and never an API key's. Nothing in the system reaches this on its own — no verdict, no confidence, no combination of them. The reason and who decided are written into the ledger and shown to the candidate.",
          security: [{ staffAuth: [] }],
          params: S.attemptParams,
          body: S.voidBody,
          response: { 200: S.okResponse, 422: S.errorResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:void");
        if (actor === null) return;
        await service.voidAttempt(actor, attemptId(request.params.attemptId), request.body.reason);
        return reply.send({ ok: true });
      },
    );

    routes.post(
      "/attempts/:attemptId/extend",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Give an open attempt more time, with a reason",
          description:
            "For a technical failure or an accommodation. A signed-in person's decision, recorded in the ledger with their name and the reason, and shown on the candidate's receipt. Works after the window has passed, as long as nothing has closed the attempt yet.",
          security: [{ staffAuth: [] }],
          params: S.attemptParams,
          body: S.extendBody,
          response: { 200: S.extendResponse, 422: S.errorResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:extend");
        if (actor === null) return;
        const { minutes, reason } = request.body;
        const expiresAt = await service.extendTime(actor, attemptId(request.params.attemptId), minutes, reason);
        return reply.send({ expiresAt });
      },
    );

    routes.get(
      "/attempts/:attemptId/review",
      {
        schema: {
          tags: INSTITUTION,
          summary: "The grade and, separately, the provenance evidence",
          description: "Verdicts are reported beside the grade, never folded into it.",
          security: [{ staffAuth: [] }],
          params: S.attemptParams,
          response: { 200: S.reviewResponse, ...errors },
        },
      },
      async (request, reply) => {
        const actor = await staff(request, reply, "attempt:review");
        if (actor === null) return;
        const projection = await service.projection(actor, attemptId(request.params.attemptId));
        return reply.send({
          state: projection.attempt.state,
          total: projection.total,
          voidReason: projection.voidReason,
          voidedBy: projection.voidedBy,
          assists: projection.assists.map((a) => ({ questionId: a.questionId, prompt: a.prompt, reply: a.reply, code: a.code, at: a.at })),
          vivas: projection.vivas.map((v) => ({
            probeId: v.probe.id,
            questionId: v.probe.questionId,
            prompt: v.probe.prompt,
            rationale: v.probe.rationale,
            reply: v.exchange?.reply ?? null,
            latencyMs: v.exchange?.latencyMs ?? null,
            verdict: v.assessment?.verdict ?? null,
            confidence: v.assessment?.confidence ?? null,
            reasoning: v.assessment?.reasoning ?? null,
          })),
        });
      },
    );

    // --- candidate routes -----------------------------------------------------

    routes.get(
      "/attempts/me",
      {
        schema: {
          tags: CANDIDATE,
          summary: "This attempt, and the exam stripped of its answer key",
          security: [{ attemptToken: [] }],
          response: { 200: S.candidateStateResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        return reply.send(await service.candidateState(claims));
      },
    );

    routes.post(
      "/attempts/me/answers",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Submit or revise an answer",
          security: [{ attemptToken: [] }],
          body: S.answerBody,
          response: { 202: S.okResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        await service.submitAnswer(claims, questionId(request.body.questionId), request.body.answer);
        return reply.code(202).send({ ok: true });
      },
    );

    routes.post(
      "/attempts/me/run",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Run code against the question's examples, or on input of the candidate's own",
          description:
            "Hidden tests are never run on request. Nothing is recorded: running is working, not answering. The answer is what the candidate commits, which is when it is tested in full.",
          security: [{ attemptToken: [] }],
          body: S.runBody,
          response: { 200: S.runResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        const { questionId: q, language, source, input } = request.body;
        return reply.send(await service.runCode(claims, questionId(q), { language, source }, input));
      },
    );

    routes.post(
      "/attempts/me/code/submit",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Commit a code answer and test it against every test",
          description:
            "The answer is committed first, as with any answer, and stands whatever the tests find. What comes back is as much as the exam tells: every test's verdict, a hidden test's without its content — or the visible tests' only.",
          security: [{ attemptToken: [] }],
          body: S.submitCodeBody,
          response: { 200: S.submitCodeResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        const { questionId: q, language, source } = request.body;
        return reply.send(await service.submitCode(claims, questionId(q), { language, source }));
      },
    );

    routes.get(
      "/attempts/me/code/:questionId/submissions",
      {
        schema: {
          tags: CANDIDATE,
          summary: "My submissions of a code question in this attempt",
          description: "Each committed program, newest first, with what testing it found, as much as the exam tells. Only the candidate's own code; a hidden test's content never.",
          security: [{ attemptToken: [] }],
          params: S.draftParams,
          response: { 200: S.codeSubmissionsResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        return reply.send({ submissions: await service.codeSubmissions(claims, questionId(request.params.questionId)) });
      },
    );

    routes.put(
      "/attempts/me/drafts/:questionId",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Autosave what has been typed so far",
          description:
            "Not an answer yet: nothing is written to the ledger. Drafts are committed when the candidate commits the answer, submits, or the window closes — and restored if the page is reopened, on this device or another.",
          security: [{ attemptToken: [] }],
          params: S.draftParams,
          body: S.draftBody,
          response: { 202: S.okResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        await service.saveDraft(claims, questionId(request.params.questionId), request.body.answer);
        return reply.code(202).send({ ok: true });
      },
    );

    routes.post(
      "/attempts/me/heartbeat",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Check in",
          description:
            "Tells an invigilator the candidate is here, and returns the deadline as it now stands so the page learns of an extension without reloading. Records presence only — nothing about what the candidate is doing.",
          security: [{ attemptToken: [] }],
          response: { 200: S.heartbeatResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        const beat = await service.heartbeat(claims);
        const announcements = (await options.invigilation.forCandidate(claims)).length;
        return reply.send({ ...beat, announcements });
      },
    );

    routes.post(
      "/attempts/me/submit",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Submit the attempt",
          security: [{ attemptToken: [] }],
          response: { 200: S.okResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        await service.submitAttempt(claims);
        return reply.send({ ok: true });
      },
    );

    /**
     * Stream the next probe, if one is due.
     *
     * Server-Sent Events, because delivery is one-way and the candidate should
     * see the probe as it is written rather than after a pause. The probe's
     * `askedAt` is recorded server-side when the ledger entry is appended — that
     * timestamp, not anything the client reports, is what reply latency is
     * measured from.
     */
    routes.post(
      "/attempts/me/assist",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Ask the AI assistant, on an AI-fluency question",
          description:
            "Only on a code question whose author allows it, while the attempt is open, up to 20 times a question. The problem, the candidate's code and the conversation so far go with the ask; the exchange is recorded in the ledger (sealed) before the reply returns, for the reviewer. 503 when the organisation's model budget is spent: carry on without it.",
          security: [{ attemptToken: [] }],
          body: S.assistBody,
          response: { 200: S.assistResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        const { questionId: question, prompt, code } = request.body;
        return reply.send(await service.askAssistant(claims, questionId(question), prompt, code));
      },
    );

    routes.post(
      "/attempts/me/sections/next",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Leave the current part and enter the next section",
          description:
            "For an exam whose sections have their own time. The part left is locked; the next section's clock starts now. A section whose time is up keeps only the drafts saved in time.",
          security: [{ attemptToken: [] }],
          response: { 200: z.object({ ok: z.literal(true) }), ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;
        await service.nextSection(claims);
        return reply.send({ ok: true });
      },
    );

    routes.get(
      "/attempts/me/probe",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Stream the next micro-viva probe, if one is due",
          description:
            "text/event-stream. Events: `token` while the probe is written, then `probe` with its id and prompt, or `none` when nothing qualifies — which is the ordinary case. With `stream=0` (low-bandwidth mode), one JSON reply instead: `{ probe: { id, prompt } | null }`.",
          security: [{ attemptToken: [] }],
          querystring: z.object({ stream: z.enum(["0", "1"]).default("1") }),
          // No response schema: this writes to the raw socket, so the serializer
          // never sees it.
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;

        // One reply, no stream: a flaky 2G connection holds a short request
        // better than an open one, and a proxy that buffers streams cannot stall it.
        if (request.query.stream === "0") {
          const probe = await service.raiseProbe(claims, {});
          return reply.send({ probe: probe === null ? null : { id: probe.id, prompt: probe.prompt } });
        }

        reply.raw.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        });

        const send = (event: string, data: unknown): void => {
          reply.raw.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
        };

        try {
          const probe = await service.raiseProbe(claims, {
            onToken: (token) => send("token", { token }),
          });
          send(probe === null ? "none" : "probe", probe === null ? {} : { id: probe.id, prompt: probe.prompt });
        } catch (error) {
          send("error", { message: error instanceof Error ? error.message : "probe failed" });
        } finally {
          reply.raw.end();
        }
        return reply;
      },
    );

    routes.post(
      "/attempts/me/probes/:probeId/reply",
      {
        schema: {
          tags: CANDIDATE,
          summary: "Reply to a probe",
          description:
            "The body carries the reply and nothing else. How long it took is measured on the server, between the probe's recorded `askedAt` and this request arriving.",
          security: [{ attemptToken: [] }],
          params: S.candidateProbeParams,
          body: S.replyBody,
          response: { 200: S.replyResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;

        const exchange = await service.recordReply(
          claims,
          vivaId(request.params.probeId),
          request.body.reply,
        );
        return reply.send({ ok: true, latencyMs: exchange.latencyMs });
      },
    );

    /**
     * The candidate's own ledger.
     *
     * SPEC §6.2: a record kept against someone that they cannot inspect is not
     * evidence. While the attempt is open this returns the head hash only — the
     * candidate pins it now and verifies the chain once the attempt closes, which
     * keeps the tamper-evidence guarantee intact without disclosing the probe
     * rationales and verdicts the entries carry.
     */
    routes.get(
      "/attempts/me/ledger",
      {
        schema: {
          tags: CANDIDATE,
          summary: "This attempt's record",
          description:
            "While the attempt is open, the head hash alone. Once closed, the whole chain — which `@parikshaa/verify` checks offline.",
          security: [{ attemptToken: [] }],
          response: { 200: S.ledgerResponse, ...errors },
        },
      },
      async (request, reply) => {
        const claims = await requireAttempt(request, reply);
        if (claims === null) return;

        const ledger = await service.candidateLedger(claims);
        const jobTest = (await options.jobTest?.(claims.orgId, claims.attemptId)) ?? false;
        return reply.send({
          head: ledger.head,
          length: ledger.length,
          sealed: ledger.sealed,
          entries: ledger.entries === null ? null : entriesFor(ledger.entries, jobTest),
          ...(jobTest ? { note: COMPANYS } : {}),
        });
      },
    );

    routes.get(
      "/.well-known/assetlinks.json",
      { schema: { tags: INSTITUTION, summary: "Digital Asset Links for the Android app (TWA)", description: "Public, for Android to read. 404 when no app is configured.", security: [] } },
      async (_request, reply) => {
        const app = options.androidApp ?? null;
        if (app === null) return reply.code(404).send({ error: "not_found", message: "No Android app is configured" });
        return reply.send([
          {
            relation: ["delegate_permission/common.handle_all_urls"],
            target: { namespace: "android_app", package_name: app.packageName, sha256_cert_fingerprints: app.fingerprints },
          },
        ]);
      },
    );

    const sha = options.sha ?? null;
    routes.get(
      "/health",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Liveness",
          description: "With `sha` when the server knows the commit it was built from.",
          response: { 200: S.okResponse.extend({ sha: z.string().optional().describe("The commit this server was built from.") }) },
        },
      },
      async (_request, reply) => reply.send(sha === null ? { ok: true } : { ok: true, sha }),
    );

    const ready = z.object({ ok: z.boolean(), down: z.array(z.string()).describe("What is down, by name: database, judge, storage. Empty when all is well.") });
    routes.get(
      "/health/ready",
      {
        schema: {
          tags: INSTITUTION,
          summary: "Readiness",
          description: "For an uptime monitor: 200 while everything the server needs answers, 503 with what is down once it has been so for three minutes.",
          response: { 200: ready, 503: ready },
        },
      },
      async (_request, reply) => {
        const down = [...(options.watch?.down() ?? [])];
        reply.header("cache-control", "no-store");
        return down.length === 0 ? reply.send({ ok: true, down }) : reply.code(503).send({ ok: false, down });
      },
    );

    registerClientErrorRoutes(routes);
    registerTelemetryRoutes(routes, { settings: options.telemetry ?? null });
    registerBankRoutes(routes, { service, bank: options.bank, media: options.media, staff });
    const throttle = options.loginThrottle ?? new LoginThrottle();
    if (options.practice !== undefined) {
      const identity = options.practiceIdentity;
      const prep = options.prep;
      registerPracticeRoutes(routes, { practice: options.practice, service, staff, bearer, throttle, ...(identity === undefined ? {} : { identity }), ...(prep === undefined ? {} : { prep }) });
      if (options.practice.media !== null) registerMediaRoutes(routes, { media: options.practice.media });
      if (prep !== undefined) registerPrepRoutes(routes, { practice: options.practice, prep, service, staff, bearer });
      if (options.prepPlus !== undefined) registerPrepPlusRoutes(routes, { practice: options.practice, ...options.prepPlus, service, staff, bearer });
      if (options.prepEngage !== undefined) registerPrepEngageRoutes(routes, { practice: options.practice, engage: options.prepEngage, staff, bearer });
      if (options.learnSettings !== undefined) registerLearnSettingsRoutes(routes, {
          practice: options.practice, settings: options.learnSettings, service, staff,
          tutorFunded: async (orgId) => options.prepPlus === undefined || (await options.prepPlus.plus.settings(orgId)).tutorCeilingUsd !== null,
        });
      if (options.learnAnnouncements !== undefined) registerLearnAnnouncementRoutes(routes, { practice: options.practice, announcements: options.learnAnnouncements, service, staff, bearer });
      // TP1 (migrations 0099, 0100).
      if (options.learnCatalog !== undefined) registerLearnCatalogRoutes(routes, { practice: options.practice, catalog: options.learnCatalog, staff, bearer });
      const learnSettings = options.learnSettings;
      if (learnSettings !== undefined) registerLearnEngageRoutes(routes, { practice: options.practice, settings: (orgId) => learnSettings.config(orgId), staff, bearer });
      if (options.learnSearch !== undefined) registerLearnSearchRoutes(routes, { practice: options.practice, search: options.learnSearch, bearer });
      if (options.learnHome !== undefined) registerLearnHomeRoutes(routes, { practice: options.practice, home: options.learnHome });
      // The plan page may ask the tutor to read what a learner wrote (plan-ask.ts).
      if (options.learnLanes !== undefined && options.prepPlus !== undefined) options.learnLanes.planner.ask.useTutor(options.prepPlus.tutor);
      if (options.learnLanes !== undefined) registerLearnLaneRoutes(routes, options.learnLanes, { staff, bearer, throttle });
      if (options.prepCampus !== undefined) registerPrepCampusRoutes(routes, { campus: options.prepCampus, service, staff });
      if (options.prepCommunity !== undefined) registerPrepCommunityRoutes(routes, { practice: options.practice, community: options.prepCommunity, packs: options.starterPacks, service, staff, bearer });
      if (options.contentUploads !== undefined) registerContentRoutes(routes, { uploads: options.contentUploads, service, staff });
      if (options.contentTakedowns !== undefined) registerContentTakedownRoutes(routes, { takedowns: options.contentTakedowns, service, staff });
      if (options.contentManager !== undefined) {
        registerContentManagerRoutes(routes, { manager: options.contentManager, staff });
        registerMediaAdminRoutes(routes, { staff });
      }
      // ---- TP1 L1 ----
      // The catalog's public counts go through the site's floor, and the console's writes to the audit log.
      if (options.learnCatalog !== undefined) {
        const settings = options.learnSettings;
        options.learnCatalog.connect({
          ...(settings === undefined ? {} : { settings: (orgId) => settings.config(orgId) }),
          audit: (actor, action, target, detail) => service.recordAudit(actor, action, target, detail),
        });
      }
      // ---- end L1 ----
      // ---- TP1 L4a ----
      // A problem's and a lesson's likes show above the site's floor (its Learn settings); staff's hiding of a peer
      // solution is audited like the rest.
      if (learnSettings !== undefined) options.practice.useLearnConfig((orgId) => learnSettings.config(orgId));
      options.practice.useAudit((actor, action, target, detail) => service.recordAudit(actor, action, target, detail));
      // ---- end L4a ----
      // ---- TP1 L5a ----
      // ---- end L5a ----
      // ---- TP1 L5b ----
      // The problem-of-the-day fill is Prep's (prep-routes.ts); the seam's 501 stub is gone.
      if (prep !== undefined) registerPotdFillRoute(routes, { prep, service, staff });
      // ---- end L5b ----
      // ---- TP1 L6 ----
      // The item page and the editor: through the upload intake, audited.
      if (options.contentManager !== undefined && options.contentUploads !== undefined) {
        registerContentEditRoutes(routes, {
          manager: options.contentManager,
          uploads: options.contentUploads,
          service,
          staff,
          ...(options.contentReadAudited === undefined ? {} : { sampleRead: options.contentReadAudited }),
        });
      }
      // ---- end L6 ----
      // ---- TP1 L7 ----
      // ---- end L7 ----
      if (identity !== undefined) registerPracticeIdentityRoutes(routes, { practice: options.practice, identity, service, bearer, staff, ...(options.learnerReset === undefined ? {} : { reset: options.learnerReset }) });
      if (options.learnerReset !== undefined) registerLearnerResetRoutes(routes, { practice: options.practice, reset: options.learnerReset, throttle });
    }

    registerInvitationRoutes(routes, { invitations: options.invitations, throttle, staff });
    registerResultsRoutes(routes, { results: options.results, staff });
    registerIntegrationRoutes(routes, { webhooks: options.webhooks, greenhouse: options.greenhouse, staff });
    if (options.ats !== undefined) registerAtsRoutes(routes, { ats: options.ats, throttle, staff });
    if (options.lti !== undefined) registerLtiRoutes(routes, { lti: options.lti, staff });
    registerInvigilationRoutes(routes, { invigilation: options.invigilation, service, staff, candidate: requireAttempt });
    registerPrivacyRoutes(routes, { privacy: options.privacy, staff, candidate: requireAttempt });
    registerBillingRoutes(routes, { billing: options.billing, staff });
    registerProctoringRoutes(routes, { proctor: options.proctor, staff, candidate: requireAttempt });
    if (options.lab !== undefined) registerLabRoutes(routes, { lab: options.lab, staff });
    if (options.safeBrowser !== undefined) {
      registerSafeBrowserRoutes(routes, {
        safeBrowser: options.safeBrowser,
        throttle,
        staff,
        candidate: requireAttempt,
        bearer,
        hire: options.hireApplications === undefined || options.candidates === undefined ? undefined : { applications: options.hireApplications, candidates: options.candidates },
      });
    }
    if (options.marking !== undefined) registerMarkingRoutes(routes, { marking: options.marking, staff });
    if (options.placement !== undefined) registerPlacementRoutes(routes, { placement: options.placement, staff, throttle });
    registerJobTestRoutes(routes, { jobs: new JobTestService({ bank: options.bank, library: options.libraryStore, exams: service }), staff });
    if (options.seats !== undefined) registerSeatRoutes(routes, { seats: options.seats, throttle, staff });
    if (options.departments !== undefined) registerDepartmentRoutes(routes, { departments: options.departments, staff });
    if (options.examReviews !== undefined) registerExamReviewRoutes(routes, { reviews: options.examReviews, staff });
    if (options.proxy !== undefined) registerProxyRoutes(routes, { proxy: options.proxy, staff });
    if (options.interviews !== undefined) registerInterviewRoutes(routes, { interviews: options.interviews, throttle, staff });
    if (options.aiInterviews !== undefined) registerAiInterviewRoutes(routes, { aiInterviews: options.aiInterviews, throttle, staff });
    if (options.accommodations !== undefined) registerAccommodationRoutes(routes, { accommodations: options.accommodations, staff });
    if (options.shortlists !== undefined) registerShortlistRoutes(routes, { shortlists: options.shortlists, throttle, staff });
    if (options.reports !== undefined) registerCandidateReportRoutes(routes, { reports: options.reports, throttle, staff });
    if (options.classes !== undefined) registerClassRoutes(routes, { classes: options.classes, staff, practice: options.practice, bearer });
    registerProgressRoutes(routes, { progress: new ProgressService({ exams: service, results: options.results }), staff });
    if (options.rechecks !== undefined) registerRecheckRoutes(routes, { rechecks: options.rechecks, staff, candidate: requireAttempt, throttle });
    if (options.feedback !== undefined) registerFeedbackRoutes(routes, { feedback: options.feedback, staff, candidate: requireAttempt, now: () => Date.now() });

    registerAccountRoutes(routes, {
      service,
      auth,
      identity: options.identity,
      throttle,
      bearer,
      staff,
      ...(options.operator === undefined ? {} : { operators: options.operator.operators }),
    });
    if (options.operator !== undefined) registerOperatorRoutes(routes, { operator: options.operator, staff });
    if (options.operator !== undefined && options.hireOperator !== undefined && options.candidates !== undefined) {
      registerHireOperatorRoutes(routes, { hire: options.hireOperator, operator: options.operator, candidates: options.candidates, bearer, staff });
    }
    if (options.questionDrafts !== undefined) registerQuestionDraftRoutes(routes, { drafts: options.questionDrafts, staff });
    if (options.library !== undefined) registerLibraryRoutes(routes, { library: options.library, staff });
    if (options.security !== undefined) registerSecurityRoutes(routes, { service, security: options.security, throttle, staff });
    if (options.onboarding !== undefined) registerOnboardingRoutes(routes, { onboarding: options.onboarding, staff, ...(options.signupLimit === undefined ? {} : { limit: options.signupLimit }) });
    if (options.candidates !== undefined) registerCandidateRoutes(routes, { candidates: options.candidates, bearer, throttle });
    if (options.hire !== undefined) registerHireRoutes(routes, { hire: options.hire, staff });
    if (options.hirePlace !== undefined) registerHirePlaceRoutes(routes, { place: options.hirePlace, staff });
    if (options.hirePipeline !== undefined) registerHirePipelineRoutes(routes, { pipeline: options.hirePipeline, staff });
    if (options.hireInsight !== undefined) registerHireInsightRoutes(routes, { insight: options.hireInsight, staff });
    if (options.hireIntegrity !== undefined) registerHireIntegrityRoutes(routes, { integrity: options.hireIntegrity, staff });
    if (options.hireScreening !== undefined) registerHireScreenRoutes(routes, { screening: options.hireScreening, staff });
    if (options.hireInvitations !== undefined && options.hirePrivacy !== undefined) {
      registerHirePeopleRoutes(routes, { invitations: options.hireInvitations, privacy: options.hirePrivacy, candidates: options.candidates, bearer, staff });
    }
    if (options.hireApplications !== undefined && options.candidates !== undefined) {
      registerHireApplyRoutes(routes, { applications: options.hireApplications, candidates: options.candidates, bearer });
      if (options.hireTests !== undefined) registerHireTestRoutes(routes, { tests: options.hireTests, applications: options.hireApplications, candidates: options.candidates, bearer, staff });
      if (options.hireInterviews !== undefined) registerHireInterviewRoutes(routes, { interviews: options.hireInterviews, applications: options.hireApplications, candidates: options.candidates, bearer, staff });
      if (options.liveVideo !== undefined) registerLiveVideoRoutes(routes, { video: options.liveVideo, applications: options.hireApplications, candidates: options.candidates, throttle, bearer, staff });
      if (options.hireLearn !== undefined && options.practice !== undefined) registerHireLearnRoutes(routes, { learn: options.hireLearn, candidates: options.candidates, practice: options.practice, bearer, staff });
      if (options.hireRooms !== undefined) registerHireRoomRoutes(routes, { rooms: options.hireRooms, applications: options.hireApplications, candidates: options.candidates, bearer, staff });
      if (options.hireQuestions !== undefined) registerHireQuestionRoutes(routes, { questions: options.hireQuestions, candidates: options.candidates, bearer, staff });
      if (options.hireOffers !== undefined) registerHireOfferRoutes(routes, { ...options.hireOffers, applications: options.hireApplications, candidates: options.candidates, bearer, staff });
    }

    // Proctored contests (docs/learn/CONTEST.md §5.2): the contract in place, each route answering 501 not_built until
    // its lane's service is in contest-wiring.ts. Their staff routes are a person's with contest:read (contest-access.ts).
    const contests = options.contests ?? {};
    const contestStaffGate = contestStaff(staff);
    registerContestRoutes(routes, { staff: contestStaffGate, contests });
    registerContestLiveRoutes(routes, { staff: contestStaffGate, contests });
    registerContestReviewRoutes(routes, { staff: contestStaffGate, contests });
    registerContestExportRoutes(routes, { staff: contestStaffGate, contests });
    registerContestExportJobRoutes(routes, { staff: contestStaffGate, contests });
    registerContestLearnerRoutes(routes, { ...(options.practice === undefined ? {} : { practice: options.practice }), bearer, candidate: requireAttempt, contests });
    registerContestAttemptRoutes(routes, { candidate: requireAttempt, contests });
    registerContestEyeRoutes(routes, { candidate: requireAttempt, bearer, contests });
    registerContestMcqRoutes(routes, { staff: contestStaffGate, candidate: requireAttempt, contests }); // contest CB (MCQs)
    registerContestChecksRoutes(routes, { staff: contestStaffGate, contests });
    if (options.practice !== undefined) registerIntegrityLearnerRoutes(routes, { practice: options.practice, bearer, contests });
  });

  if (options.clients !== undefined) {
    const { web, console: consoleRoot } = options.clients;

    void app.register(fastifyStatic, { root: consoleRoot, prefix: "/console/" });
    void app.register(fastifyStatic, { root: web, prefix: "/", decorateReply: false });

    // A practice site's pages share their addresses with its API: /practice/<site>
    // is a page to a browser and JSON to the app, which calls it under /api.
    // A browser's navigation there gets the web client's shell.
    app.addHook("onRequest", async (request, reply) => {
      if (request.method !== "GET" || !request.originalUrl.startsWith("/practice/")) return;
      if (request.headers.accept?.includes("text/html") !== true) return;
      return reply.sendFile("index.html", web);
    });

    // Both clients hold their own view state, so a deep link or a reload must
    // return the shell rather than a 404. API routes are matched first, and
    // anything under /console belongs to the console bundle.
    app.setNotFoundHandler(async (request, reply) => {
      if (request.method !== "GET" || request.headers.accept?.includes("text/html") !== true) {
        return reply.code(404).send({ error: "not_found" });
      }
      return reply.sendFile("index.html", request.url.startsWith("/console") ? consoleRoot : web);
    });
  }

  return app;
}
