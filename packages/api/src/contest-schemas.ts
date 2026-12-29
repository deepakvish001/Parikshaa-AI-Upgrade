import { z } from "zod";
import {
  CASE_STATES,
  CODE_QUESTION_KINDS,
  CONTEST_STATES,
  DISPLAY_NAME_MAX,
  DISPLAY_NAME_MIN,
  INTEGRITY_KINDS,
  MAX_GROUPS,
  PROCTOR_EVENT_KINDS,
  VERDICTS,
} from "@parikshaa/core";
import { noticeSchema } from "./privacy-routes.js";
import * as S from "./schemas.js";

/**
 * The proctored contest's wire contract (docs/learn/CONTEST.md §5.2; lane C0b): every request and response of the
 * staff routes (tag Contests), a Learn learner's (tag Practice), a candidate's attempt (tag Candidate) and the phone's
 * third eye (tag Proctoring), by the names §5.2 gives them.
 *
 * Kept apart from schemas.ts, which the exam routes share. What a learner, a candidate or a phone is sent never names
 * an answer key or a hidden test (openapi.test.ts holds the names): a hidden test is told by its verdict's letter
 * alone (`statuses`, and only in an unrated contest, since a program picks its own letter by the input it reads), never
 * its input, output, printing, or its own time or memory, which a program could be made to spend by the input it reads
 * (§5.5); the largest time and memory come in buckets (100 ms, 4 MB). Serialization drops
 * any key a schema here does not name, so this is a second lock on what the services hand back.
 *
 * Every timestamp is ISO 8601 (UTC). A contest's minutes (ICPC) count from its start, the whole contest's pauses taken
 * out (§5.6).
 */

// --- shared pieces ---------------------------------------------------------------------------------------------------

const iso = z.string().describe("ISO 8601, UTC.");
const isoNullable = iso.nullable();
/** A time a request sets: with its offset, so an admin in IST does not schedule in UTC by mistake. */
const isoIn = z.iso.datetime({ offset: true });
const sha256 = z.string().regex(/^[0-9a-f]{64}$/, "a 64-character hex SHA-256");
const letter = z.string().regex(/^[A-Z]$/, "one capital letter, A to Z");
const slug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/, "2 to 80 small letters, digits and '-', not at either end");
const id = z.string().min(1).max(100);
/** A reason a person gives for what they did: kept with the record and its audit line. */
const reason = z.string().trim().min(3).max(500).describe("Why, as a person would say it: kept with the record and in the audit log.");
const base64Image = (maxChars: number) => z.string().min(100).max(maxChars).describe("A JPEG, base64 (a data: URL prefix is accepted).");
/** A tab's device id (§5.9): random per contest tab; the server keeps only its SHA-256. */
const deviceId = z.string().min(8).max(64).regex(/^[A-Za-z0-9_-]+$/, "letters, digits, '-' and '_'").describe("This tab's random device id (crypto.randomUUID()); only its SHA-256 is kept.");
const page = z.coerce.number().int().min(1).max(100_000).optional().describe("1-based; the first page when absent.");
const verdict = z.enum(VERDICTS).describe("pending until the judge answers; accepted, partial (IOI, some tests), wrong_answer, time_limit, memory_limit, runtime_error, compile_error, or judge_error (the problem's checker failed, never the candidate's fault).");
/** One letter per test that ran, in order: Accepted, Wrong, Time, Memory, Runtime, Error (core verdictChar). */
const verdictLetters = z.string().regex(/^[AWTMRE]*$/, "one of A, W, T, M, R, E per test").max(4000);
const contestState = z.enum(CONTEST_STATES);
const scoring = z.enum(["icpc", "ioi"]);
const resultsVisibility = z.enum(["live", "after_end", "after_review"]).describe("When learners see the final board: as it happens, once it ends, or once staff publish it after review.");
const feedbackMode = z
  .enum(["first_failure", "all_verdicts", "samples_only"])
  .describe(
    "What a Submit tells of the hidden tests: the first that failed (its number), every test's verdict letter, or nothing (the samples only). Never a hidden test's input, output, time or memory. A program chooses its own verdict on a test by the input it reads (a wrong answer, a crash, too much memory), so each letter it is told is about two bits of that input: all_verdicts is for unrated contests only (a rated one is refused, feedback_leaks_tests), and first_failure tells far less (the first failure's place).",
  );
const preset = z.enum(["standard", "strict", "maximum", "classroom", "custom"]);
const caseState = z.enum(CASE_STATES);
const integrityKind = z.enum(INTEGRITY_KINDS);
const severity = z.enum(["warn", "high"]);
const mediaKind = z.enum(["selfie", "id", "snapshot", "screen", "phone", "room"]);
const pairDecision = z.enum(["pending", "cleared", "void_a", "void_b", "void_both", "case"]);
const registrationState = z.enum(["registered", "withdrawn", "disqualified"]);
const attemptState = z.enum(["created", "in_progress", "submitted", "graded", "void"]);
const eyeLinkState = z.enum(["none", "waiting", "claimed", "paired", "lost", "revoked", "expired"]);
const exportKind = z.enum(["everything", "code", "media", "data", "candidate"]);
const exportState = z.enum(["queued", "running", "ready", "failed", "expired", "revoked"]);
const guardianState = z.enum(["none", "pending", "given", "refused", "expired", "revoked"]);

/** The name a learner chose for the scoreboard (core displayNameProblem has the rest of the rule). */
const displayName = z.string().min(DISPLAY_NAME_MIN).max(DISPLAY_NAME_MAX * 2).describe(`${DISPLAY_NAME_MIN} to ${DISPLAY_NAME_MAX} letters, digits, spaces, '.', '-' and '_'; unique in the contest; shown on the scoreboard.`);

/** What the page's proctoring is asked for: an exam's camera policy (schemas.ts), and a contest's (§4.2, §6.1). */
export const contestProctoringPolicy = S.proctoringPolicy.extend({
  screenShare: z
    .boolean()
    .optional()
    .describe("The whole screen shared for the whole contest, and a second screen recorded. With screenSnapshotEverySeconds a picture of it is taken too (Strict, Maximum), as the notice says."),
  fullscreen: z
    .object({
      enforce: z.boolean(),
      autoSubmitAfter: z.number().int().min(2).max(20).nullable().describe("Submitted at this many counted exits from full screen (an exit the page expected is not counted); null for never."),
    })
    .optional()
    .describe("Ask for full screen and record leaving it."),
  clipboard: z.enum(["record", "block_outside"]).optional().describe("record: copies and pastes recorded; block_outside: a paste of anything not copied in the page is refused."),
  blockKeys: z.boolean().optional().describe("Refuse right-click, drag and drop, print and the developer-tools keys, and record each try."),
  devtools: z.boolean().optional().describe("Record developer tools opened, as the window's size gives it away in full screen."),
  faceCheck: z.boolean().optional().describe("The webcam's picture is checked on the device for no face, more than one, or one turned away; a photo is taken when it finds one."),
  screenSnapshotEverySeconds: z.number().int().min(30).max(900).nullable().optional().describe("A picture of the shared screen this often and on leaving the page; needs screenShare. Null: none."),
  singleScreen: z.enum(["flag", "require"]).optional().describe("A second screen: flag records it; require also keeps the contest from starting while one is connected."),
  singleDevice: z.boolean().optional().describe("One device at a time (the session lock)."),
  thirdEye: z.object({ everySeconds: z.number().int().min(15).max(300) }).nullable().optional().describe("A phone on the desk as a second camera, a photo this often. Null: none."),
  tabSwitchAutoSubmitAfter: z.number().int().min(2).max(20).nullable().optional().describe("Submitted at this many tab or window switches, counted by the server; null: never."),
  startPin: z.boolean().optional().describe("A first entry needs the start PIN the invigilator's screen shows (GET /contests/{id}/start-pin)."),
  shuffle: z.boolean().optional().describe("Each candidate gets the multiple-choice questions in an order of their own."),
});

/** Who may take a contest (core EligibilityRule): the lists stay with staff, a learner hears only whether they may. */
export const eligibilityRule = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("open") }),
  z.object({ kind: z.literal("domains"), domains: z.array(z.string().trim().min(3).max(253)).min(1).max(200).readonly().describe("Addresses at exactly these domains, such as college.edu.in.") }),
  z.object({ kind: z.literal("list"), emails: z.array(z.string().trim().min(3).max(320)).min(1).max(10_000).readonly() }),
  z.object({ kind: z.literal("class"), classId: id }),
]);

/** An IOI group (core ContestGroup): all of tests `from`-`to` (1-based, in order) pass, or no points. */
export const contestGroup = z.object({
  label: z.string().trim().min(1).max(40),
  points: z.number().int().min(0).max(10_000),
  from: z.number().int().min(1),
  to: z.number().int().min(1),
});

/** The contest's own checks (core ContestChecks), each off unless turned on. */
export const contestChecks = z.object({
  order: z.boolean().describe("Each candidate sees the problems, and each problem's examples, in an order of their own; letters, points and judging are the same for everyone."),
  watermark: z.boolean().describe("A faint code on the contest's page, each candidate's own, by which staff find whose page a photo shows."),
  hiddenNumbers: z.boolean().describe("A problem that has a generator is judged on hidden tests that differ between candidates, of the same number, kind and size, made and checked before the lobby opens."),
  codeQuestions: z.boolean().describe("After finishing, two short questions about the candidate's own accepted code: for a reviewer to read, never a score."),
});

const labSettings = z.object({
  networks: z.array(z.string().max(64)).max(50).readonly().describe("IP addresses and CIDR ranges candidates may take it from; empty means anywhere."),
  startTogether: z.boolean().describe("Candidates wait at the start until an invigilator starts the sitting."),
});

// --- params -----------------------------------------------------------------------------------------------------------

export const contestParams = z.object({ contestId: id });
export const contestLetterParams = contestParams.extend({ letter });
export const contestRegistrationParams = contestParams.extend({ registrationId: id });
export const contestAttemptParams = contestParams.extend({ attemptId: id });
export const contestSubmissionParams = contestParams.extend({ submissionId: id });
export const similarityPairParams = contestParams.extend({ letter, a: id, b: id });
export const contestCaseParams = contestParams.extend({ caseId: id });
export const clarificationParams = contestParams.extend({ clarificationId: id });
export const exportJobParams = contestParams.extend({ jobId: id });
export const exportTokenParams = z.object({ token: z.string().min(20).max(2000) });
export const learnerContestParams = z.object({ site: z.string().min(1).max(40), slug });
export const learnerSiteParams = z.object({ site: z.string().min(1).max(40) });
export const learnerCaseParams = learnerSiteParams.extend({ caseId: id });
export const learnerEvidenceParams = learnerCaseParams.extend({ mediaId: id });
/** A guardian's one-time link (§12.2): the request's id and its secret, sent to the guardian alone. */
export const guardianLinkParams = learnerSiteParams.extend({ token: z.string().min(20).max(200).regex(/^[A-Za-z0-9._~-]+$/, "the link's token as sent") });
export const warningParams = z.object({ warningId: id });
export const eyeCodeParams = z.object({ code: z.string().min(8).max(64) });

// --- staff: a contest's setup (§5.2 #1-#12, #80) -------------------------------------------------------------------------

/** Everything the wizard sets (§2.2), each within the bounds migration 0091 holds. */
const settingsInput = z.object({
  title: z.string().trim().min(1).max(160),
  description: z.string().max(20_000).describe("Markdown, for the brief page."),
  visibility: z.enum(["listed", "unlisted"]).describe("Unlisted: reached by its link only."),
  rated: z.boolean().describe("False allows published or practice-contest problems (which learners could have solved already); an unrated contest is on no public record."),
  registrationOpensAt: isoIn.nullable(),
  registrationClosesAt: isoIn.nullable(),
  lobbyMinutes: z.number().int().min(10).max(120).describe("The lobby opens this long before the start."),
  startsAt: isoIn,
  endsAt: isoIn,
  lateEntryMinutes: z.number().int().min(0).max(60).describe("A first entry is refused this long after the start."),
  scoring,
  penaltyMinutes: z.number().int().min(0).max(120).describe("ICPC: minutes added for each wrong try before an accepted one."),
  wrongPenaltyPoints: z.number().int().min(0).max(1000).describe("IOI: points taken off for each wrong try up to the best."),
  freezeMinutes: z.number().int().min(0).max(720).describe("The public board stops changing this long before the end; 0: never."),
  results: resultsVisibility,
  feedback: feedbackMode,
  maxSubmitsPerProblem: z.number().int().min(1).max(200),
  languages: z.array(z.string().min(1).max(20)).min(1).max(8).readonly(),
  preset,
  proctoring: contestProctoringPolicy.describe("Each field of the preset, as changed; the preset is 'custom' when it differs from all three."),
  eligibility: eligibilityRule,
  capacity: z.number().int().min(1).max(100_000).nullable(),
  adultsOnly: z.boolean().describe("Refuse learners under 18. Off: a learner under 18 takes it with a guardian's consent (§12.2)."),
  appealDays: z.number().int().min(3).max(30),
  mediaKeepDays: z.number().int().min(30).max(365).describe("Photos and screen pictures are deleted this many days after results are published."),
  identityReviewTop: z.number().int().min(0).max(100_000).describe("Before results are published, a person reviews the identity of this many from the top, and of anyone with a high case."),
  checks: contestChecks.describe("The contest's own checks. One is turned on only while Learn settings has them on (409 checks_off), and none changes once the lobby has opened (409 problems_locked)."),
});

/**
 * A rated contest refuses all_verdicts: a program that prints garbage, crashes or allocates by what a hidden test's input
 * holds would read that input back a letter at a time, over up to 200 Submits a problem (§5.5 point 6). Unrated
 * contests, on no public record, may tell every letter. The draft is checked here; a change or a schedule that would
 * make a rated contest with all_verdicts is the service's to refuse (lane C1a), with the same code.
 */
export const FEEDBACK_LEAKS_TESTS = "feedback_leaks_tests";

export const contestDraftBody = settingsInput
  .partial()
  .extend({ slug, title: settingsInput.shape.title, startsAt: isoIn, endsAt: isoIn, preset })
  .refine((draft) => !(draft.feedback === "all_verdicts" && draft.rated !== false), {
    path: ["feedback"],
    message: `${FEEDBACK_LEAKS_TESTS}: all_verdicts is for unrated contests only (rated is true unless set false)`,
  })
  .describe("A new contest, a draft: what is left out takes its default (§4.1). A rated contest may not use all_verdicts (400, feedback_leaks_tests).");

export const contestPatchBody = settingsInput
  .partial()
  .extend({
    seen: iso.describe("The contest's updatedAt as last read: a change made since by someone else is refused (409 stale)."),
    labNetworks: labSettings.shape.networks.optional(),
    startTogether: labSettings.shape.startTogether.optional(),
  })
  .describe(
    "Change a contest. Once scheduled, its times, scoring and lab need content:publish. A change that leaves a rated contest with all_verdicts feedback is refused (422 feedback_leaks_tests).",
  );

const checklistItem = z.object({
  item: z.string().describe("problems, problems_tested, start_ahead, privacy_notice, reviewers, judge, languages, room_network (a start PIN needs the room's network) ..."),
  ok: z.boolean(),
  message: z.string(),
});

const staffProblem = z.object({
  letter,
  questionId: z.string().describe("Its random id in the contest's exam (q_…), never the practice problem's slug."),
  title: z.string(),
  sourceProblemId: z.string().nullable().describe("The practice problem it was copied from; null: written in the contest."),
  sourceStamp: isoNullable,
  points: z.number().int(),
  groups: z.array(contestGroup).readonly(),
  checkedAt: isoNullable.describe("When a reference solution last passed every test in the judge."),
  testCount: z.number().int().describe("How many tests it has; their content is read on the problem's own page (content:read)."),
  hinglish: z.boolean().describe("It has a Hinglish statement."),
  position: z.number().int(),
  ownTests: z
    .object({ state: z.enum(["waiting", "making", "ready", "none"]), sets: z.number().int(), reason: z.string().nullable() })
    .optional()
    .describe("With hiddenNumbers on: how far its other sets of hidden tests have come, how many are ready, and why there are none or fewer."),
});

const registrationCounts = z.object({
  registered: z.number().int(),
  checked: z.number().int(),
  entered: z.number().int(),
  withdrawn: z.number().int(),
  disqualified: z.number().int(),
});

export const contestResponse = settingsInput
  .extend({
    id: z.string(),
    examId: z.string(),
    slug: z.string(),
    state: contestState,
    registrationOpensAt: isoNullable,
    registrationClosesAt: isoNullable,
    startsAt: iso,
    endsAt: iso,
    lab: labSettings,
    pausedAt: isoNullable.describe("Set while the whole contest is paused."),
    lobbyOpensAt: iso,
    checks: contestChecks.optional(),
    problems: z.array(staffProblem).readonly(),
    registrations: registrationCounts,
    checklist: z.array(checklistItem).readonly().describe("What scheduling needs, item by item; all ok before it may be scheduled."),
    minReviewers: z.number().int().min(1).max(3).describe("How many different people a case takes in this organisation (§12.1)."),
    createdBy: z.string(),
    createdAt: iso,
    updatedAt: iso.describe("Send it back as `seen` with a change."),
    scheduledBy: z.string().nullable(),
    scheduledAt: isoNullable,
    endedBy: z.string().nullable(),
    endedAt: isoNullable,
    endReason: z.string().nullable(),
    resultsPublishedBy: z.string().nullable(),
    resultsPublishedAt: isoNullable,
  })
  .describe("A contest as staff see it: its settings, problems (never their tests' content), and where it stands.");

const contestSummary = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  state: contestState,
  startsAt: iso,
  endsAt: iso,
  preset,
  rated: z.boolean(),
  visibility: z.enum(["listed", "unlisted"]),
  problems: z.number().int(),
  registered: z.number().int(),
  openCases: z.number().int(),
  pausedAt: isoNullable,
});

export const contestListQuery = z.object({ state: contestState.optional() });
export const contestListResponse = z.object({ contests: z.array(contestSummary).readonly() });

export const contestProblemsBody = z.object({
  problems: z
    .array(
      z.object({
        problemId: id.optional().describe("A practice problem to copy in: unpublished and in no practice contest, unless the contest is unrated (409 problem_public)."),
        letter,
        points: z.number().int().min(1).max(10_000),
        groups: z.array(contestGroup).max(MAX_GROUPS).readonly().optional(),
      }),
    )
    .min(1)
    .max(26)
    .readonly(),
});

export const contestProblemPatchBody = z.object({
  points: z.number().int().min(1).max(10_000).optional(),
  groups: z.array(contestGroup).max(MAX_GROUPS).readonly().optional(),
  position: z.number().int().min(0).max(25).optional(),
});

export const problemCheckBody = z.object({
  language: z.string().min(1).max(20),
  source: z.string().max(256 * 1024).describe("The reference solution, run on every test."),
});

export const problemCheckResponse = z.object({
  compiled: z.boolean(),
  compileOutput: z.string().nullable(),
  verdict,
  passed: z.number().int(),
  total: z.number().int(),
  cases: z
    .array(z.object({ number: z.number().int(), status: z.string(), timeMs: z.number().nullable(), memoryKb: z.number().nullable() }))
    .readonly(),
  checkedAt: isoNullable.describe("Set when every test passed."),
});

export const rejudgeBody = z.object({
  reason,
  submissionId: id.optional().describe("One submission; absent: every one of the problem's."),
  full: z.boolean().optional().describe("Every test, without stopping at the first failure; in the practice lane's turn, slower."),
});
export const rejudgeResponse = z.object({ queued: z.number().int() });

export const invitesResponse = z.object({
  sent: z.number().int().describe("Invitations the mailer took."),
  failed: z.number().int().describe("Addresses whose invitation failed; the contest still shows to them in Learn once they sign in."),
  mailer: z.boolean().describe("Whether this server sends email at all; false: nothing was sent."),
  queued: z.number().int().describe("A long list is mailed after the answer: how many invitations are still on their way (0 for a short list)."),
});

export const reasonBody = z.object({ reason });

export const postponeBody = z.object({
  minutes: z.number().int().min(5).max(1440),
  reason,
});

/** 409 on scheduling: what is missing, item by item (`not_ready`), or privacy_notice_missing, reviewers_missing. */
export const notReadyResponse = S.errorResponse.extend({ missing: z.array(checklistItem).readonly().optional() });

// --- staff: registrations (§5.2 #13, #14) ------------------------------------------------------------------------------------

export const registrationsQuery = z.object({ page, state: registrationState.optional() });

const staffRegistration = z.object({
  id: z.string(),
  learnerId: z.string(),
  learnerName: z.string(),
  learnerEmail: z.string(),
  displayName: z.string(),
  state: registrationState,
  adultDeclared: z.boolean(),
  birthYear: z.number().int().nullable(),
  guardian: guardianState.describe("Where a guardian's consent stands; none for an adult."),
  eligibilityBasis: z.string(),
  registeredAt: iso,
  withdrawnAt: isoNullable,
  checkedAt: isoNullable,
  checkResult: z.record(z.string(), z.unknown()).nullable().describe("The latest system check, as the page sent it."),
  attemptId: z.string().nullable(),
  attemptState: attemptState.nullable(),
  device: z.object({ state: z.enum(["active", "superseded", "released"]), lastSeenAt: iso }).nullable(),
  ip: z.string().nullable().describe("The address as it was for attempt:review; for anyone else the first six characters of its HMAC."),
  disqualifiedBy: z.string().nullable(),
  disqualifiedAt: isoNullable,
  disqualifiedReason: z.string().nullable(),
});

export const registrationsResponse = z.object({
  registrations: z.array(staffRegistration).readonly(),
  total: z.number().int(),
  page: z.number().int(),
  counts: registrationCounts,
});

// --- staff: live (§5.2 #15, #20-#27, #39, #81-#83) ------------------------------------------------------------------------

export const liveQuery = z.object({
  page,
  filter: z.enum(["all", "attention", "offline", "flagged"]).optional(),
  sort: z.enum(["attention", "name", "solved", "last_seen"]).optional(),
});

const deviceStatus = z.object({
  visible: z.boolean().optional(),
  focus: z.boolean().optional(),
  fullscreen: z.boolean().optional(),
  screenShare: z.boolean().optional(),
  cameraOn: z.boolean().optional(),
  face: z.enum(["one", "none", "many", "turned", "unavailable"]).optional(),
  eye: z.enum(["none", "claimed", "paired", "lost"]).optional(),
  online: z.boolean().optional(),
  queued: z.number().int().optional(),
  letter: letter.nullable().optional(),
});

const photoRef = z.object({ id: z.string(), takenAt: iso }).describe("Fetch it at GET /attempts/{attemptId}/proctoring/photos/{id}.");

const wallTile = z.object({
  attemptId: z.string(),
  registrationId: z.string(),
  displayName: z.string(),
  learnerName: z.string(),
  status: z.enum(["online", "away", "offline", "paused", "submitted", "not_started"]),
  lastSeenAt: isoNullable,
  device: deviceStatus.nullable().describe("What the latest beat said."),
  latest: z.partialRecord(mediaKind, photoRef).describe("The latest photo of each kind: webcam (snapshot), screen, phone."),
  counts: z.record(z.string(), z.number().int()).describe("Events by kind, for the tile's chips."),
  letter: letter.nullable().describe("The problem open on their screen."),
  solved: z.number().int(),
  score: z.number().nullable(),
  unackedWarnings: z.number().int(),
  paused: z.boolean(),
  openCases: z.number().int(),
  attention: z.boolean().describe("Needs an invigilator's look: listed first."),
});

export const contestLiveResponse = z.object({
  now: iso,
  state: contestState,
  pausedAt: isoNullable,
  endsAt: iso,
  stats: z.object({
    live: z.number().int(),
    submissionsPerSecond: z.number(),
    judgeQueue: z.number().int(),
    judgeP95Ms: z.number().nullable(),
    errors: z.number().int(),
    openFlags: z.number().int(),
  }),
  tiles: z.array(wallTile).readonly(),
  total: z.number().int(),
  page: z.number().int(),
});

export const announcementBody = z.object({ message: z.string().trim().min(1).max(1000) });
export const announcementResponse = z.object({ id: z.string(), message: z.string(), authorName: z.string(), at: iso });

export const warningBody = z.object({
  preset: z.string().max(40).optional().describe("Which of the console's ready messages; absent: the invigilator's own words."),
  message: z.string().trim().min(1).max(500),
});
export const warningResponse = z.object({
  id: z.string(),
  attemptId: z.string(),
  preset: z.string().nullable(),
  message: z.string(),
  sentBy: z.string(),
  sentAt: iso,
  ackedAt: isoNullable,
});

export const extendBody = z.object({
  minutes: z.number().int().min(1).max(240),
  reason,
});
export const attemptDeadlineResponse = z.object({ expiresAt: iso.describe("The attempt's deadline as it now stands.") });

const pauseView = z.object({
  id: z.string(),
  attemptId: z.string().nullable().describe("Null: the whole contest."),
  startedAt: iso,
  endedAt: isoNullable,
  reason: z.string(),
  startedBy: z.string(),
  endedBy: z.string().nullable(),
});

const staffClarification = z.object({
  id: z.string(),
  attemptId: z.string(),
  displayName: z.string(),
  letter: letter.nullable(),
  question: z.string(),
  askedAt: iso,
  answer: z.string().nullable(),
  answeredBy: z.string().nullable(),
  answeredAt: isoNullable,
  toAll: z.boolean(),
});

export const clarificationsQuery = z.object({ open: z.enum(["true", "false"]).optional().describe("true: unanswered only.") });
export const clarificationsResponse = z.object({ clarifications: z.array(staffClarification).readonly() });
export const clarificationAnswerBody = z.object({
  answer: z.string().trim().min(1).max(1000),
  toAll: z.boolean().describe("Everyone sees it, as an announcement too; false: only the asker."),
});
export const clarificationResponse = staffClarification;

const staffEvent = z.object({
  id: z.string(),
  kind: z.enum(PROCTOR_EVENT_KINDS),
  at: iso.describe("The server's time of arrival: rules, evidence and order go by it."),
  source: z.enum(["page", "phone", "server"]),
  detail: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])).nullable().describe("Small facts with it; the page's own clock as clientAt, and skew when they differ by over 60 s."),
});

const staffMedia = z.object({
  id: z.string(),
  kind: mediaKind,
  takenAt: iso,
  trigger: z.string().nullable().describe("interval, or event:<kind> for one taken on an event."),
  bytes: z.number().int().nullable(),
});

const verdictSummary = z.object({
  id: z.string(),
  seq: z.number().int(),
  letter,
  at: iso,
  language: z.string(),
  verdict,
  passed: z.number().int().nullable(),
  total: z.number().int().nullable(),
  score: z.number().nullable(),
  afterEnd: z.boolean(),
  voidedAt: isoNullable,
});

export const contestCandidateResponse = z.object({
  attempt: z.object({ id: z.string(), state: attemptState, startedAt: isoNullable, expiresAt: isoNullable, submittedAt: isoNullable }),
  registration: staffRegistration,
  identity: z.object({
    accountName: z.string().describe("The learner's account name, to set beside the photo ID."),
    selfie: photoRef.nullable(),
    id: photoRef.nullable(),
    decision: z.enum(["pending", "accepted", "rejected"]).nullable().describe("A person's review of the identity photos; null: not asked for."),
  }),
  media: z.array(staffMedia).readonly(),
  events: z.array(staffEvent).readonly(),
  counts: z.record(z.string(), z.number().int()),
  submissions: z.array(verdictSummary).readonly().describe("Verdicts only; the code is GET /contests/{contestId}/submissions/{submissionId} (attempt:review)."),
  devices: z
    .array(
      z.object({
        state: z.enum(["active", "superseded", "released"]),
        firstSeenAt: iso,
        lastSeenAt: iso,
        ipHmac: z.string(),
        uaHash: z.string(),
        switches: z.number().int(),
        status: deviceStatus.nullable(),
      }),
    )
    .readonly(),
  origins: z
    .array(z.object({ ip: z.string(), userAgent: z.string(), firstSeenAt: iso }))
    .readonly()
    .nullable()
    .describe("The addresses and browsers as they were, unsealed: attempt:review only; null for anyone else, and once erased."),
  eye: z
    .object({ state: eyeLinkState, phoneLabel: z.string().nullable(), claimedAt: isoNullable, confirmedAt: isoNullable, lastPhotoAt: isoNullable })
    .nullable(),
  warnings: z.array(warningResponse).readonly(),
  pauses: z.array(pauseView).readonly(),
  clarifications: z.array(staffClarification).readonly(),
});

// --- staff: board, submissions, judge (§5.2 #16-#19, #28) ---------------------------------------------------------------------

const boardProblem = z.object({ letter, points: z.number().int() });

const boardCell = z.object({
  letter,
  solved: z.boolean(),
  minute: z.number().int().nullable().describe("ICPC: the minute of the first accepted submission, from the start, pauses out."),
  wrong: z.number().int().describe("Wrong tries before the accepted one (or all, unsolved); compile errors are not counted."),
  pending: z.number().int().describe("Waiting for the judge."),
  frozen: z.number().int().describe("Tries in the freeze, shown as '?' on a frozen board; 0 on staff's."),
  score: z.number().nullable().describe("IOI: the best points so far."),
  first: z.boolean().describe("First in the contest to solve it."),
});

const staffBoardRow = z.object({
  rank: z.number().int().nullable().describe("Ties share a rank (1, 2, 2, 4); null for one set aside (disqualified, void)."),
  attemptId: z.string(),
  displayName: z.string(),
  learnerName: z.string(),
  learnerEmail: z.string(),
  solved: z.number().int(),
  penalty: z.number().int().nullable().describe("ICPC minutes."),
  score: z.number().nullable().describe("IOI points."),
  lastSolveMinute: z.number().int().nullable(),
  cells: z.array(boardCell).readonly(),
  setAside: z.enum(["disqualified", "void"]).nullable().describe("Shown grey on staff's board, never on the public one."),
  setAsideReason: z.string().nullable(),
  afterEnd: z.number().int().describe("Submissions made after the contest's end (an extension)."),
});

export const boardQuery = z.object({ page });
export const contestBoardResponse = z.object({
  scoring,
  rated: z.boolean(),
  version: z.string().describe("Moves on with any change; the same version, the same board."),
  problems: z.array(boardProblem).readonly(),
  rows: z.array(staffBoardRow).readonly(),
  total: z.number().int(),
  page: z.number().int(),
});

const staffSubmission = z.object({
  id: z.string(),
  seq: z.number().int(),
  attemptId: z.string(),
  displayName: z.string(),
  letter,
  questionId: z.string(),
  at: iso.describe("When it was submitted (the ledger's time), however long the judge's queue."),
  language: z.string(),
  codeSha256: sha256,
  verdict,
  passed: z.number().int().nullable(),
  total: z.number().int().nullable(),
  score: z.number().nullable(),
  verdicts: verdictLetters.nullable(),
  timesMs: z.array(z.number().int()).readonly().nullable(),
  maxTimeMs: z.number().int().nullable(),
  maxMemoryKb: z.number().int().nullable(),
  firstFailed: z.number().int().nullable(),
  stoppedEarly: z.boolean().describe("The judge stopped at a failure; the tests after it did not run."),
  runnerMs: z.number().int().nullable(),
  afterEnd: z.boolean(),
  judgedAt: isoNullable,
  voidedAt: isoNullable,
  voidedBy: z.string().nullable(),
  voidReason: z.string().nullable(),
});

export const submissionsQuery = z.object({
  after: z.coerce.number().int().min(0).optional().describe("Only those after this seq: the live feed."),
  letter: letter.optional(),
  attemptId: id.optional(),
  limit: z.coerce.number().int().min(1).max(500).optional(),
});
export const contestSubmissionsResponse = z.object({ submissions: z.array(staffSubmission).readonly() });
export const contestSubmissionResponse = staffSubmission.extend({
  source: z.string().describe("The code, from the attempt's ledger."),
  cases: z
    .array(z.object({ number: z.number().int(), visible: z.boolean(), status: z.string(), timeMs: z.number().nullable(), memoryKb: z.number().nullable() }))
    .readonly()
    .describe("Each test that ran: staff see every one's time and memory."),
});

export const judgeStatsResponse = z.object({
  concurrency: z.number().int(),
  running: z.number().int(),
  waiting: z.record(z.string(), z.number().int()).describe("Programs waiting, by lane: contest, practice, content."),
  served: z.record(z.string(), z.number().int()),
  refused: z.number().int(),
  pending: z.number().int().describe("This contest's submissions waiting for a verdict."),
  oldestPendingAt: isoNullable,
  submissionsPerSecond: z.number(),
  verdictP95Ms: z.number().nullable().describe("From submission to verdict, the last five minutes."),
});

// --- staff: review and integrity (§5.2 #29-#37, §12.1) ------------------------------------------------------------------------

const pairSide = z.object({
  submissionId: z.string(),
  attemptId: z.string(),
  displayName: z.string(),
  language: z.string(),
  verdict,
  at: iso,
  afterEnd: z.boolean(),
});

const pairView = z.object({
  letter,
  a: pairSide,
  b: pairSide,
  similarity: z.number().min(0).max(1),
  shared: z.number().int().describe("Fingerprints shared, the starter's and the common templates' taken out."),
  kind: z.enum(["copy", "probe"]).describe("probe: one's wrong answer is like another's accepted one, which came after."),
  decision: pairDecision,
  decidedBy: z.string().nullable(),
  decidedAt: isoNullable,
  reason: z.string().nullable(),
  foundAt: iso,
});

export const similarityQuery = z.object({ letter: letter.optional(), decision: pairDecision.optional() });
export const contestSimilarityResponse = z.object({ pairs: z.array(pairView).readonly() });
export const similarityRunResponse = z.object({ pairs: z.number().int(), added: z.number().int().describe("New since the last run; decided pairs keep their decisions.") });
export const similarityDecisionBody = z.object({
  decision: pairDecision.exclude(["pending"]).describe("void_* also needs attempt:void; case, attempt:extend."),
  reason: z.string().trim().min(3).max(1000),
});

const caseEvidence = z.object({
  type: z.enum(["event", "media", "pair", "submission", "note"]),
  id: z.string(),
  at: iso,
});

const historyEntry = z.object({
  decidedBy: z.string(),
  decidedAt: iso,
  outcome: z.enum(["cleared", "confirmed"]),
  reason: z.string(),
  disputedBy: z.string(),
  disputedAt: iso,
  disputeReason: z.string(),
});

const appealView = z.object({
  id: z.string(),
  body: z.string(),
  filedAt: iso,
  late: z.boolean().describe("Filed after the deadline; the reason is in the body."),
  decidedAt: isoNullable,
  decidedBy: z.string().nullable(),
  outcome: z.enum(["upheld", "overturned"]).nullable(),
  reason: z.string().nullable(),
});

const caseSummary = z.object({
  id: z.string(),
  contestId: z.string().nullable(),
  attemptId: z.string(),
  displayName: z.string(),
  kind: integrityKind,
  round: z.number().int(),
  severity,
  origin: z.enum(["rule", "similarity", "person"]),
  summary: z.string(),
  state: caseState,
  openedAt: iso,
  decidedAt: isoNullable,
  countersignedAt: isoNullable,
  appealDeadline: isoNullable,
  notifiedAt: isoNullable,
  notifyTries: z.number().int().describe("Emails that did not go; after 3 with the learner not told, the queue says so."),
  finalAt: isoNullable,
});

export const integrityCasesQuery = z.object({ state: caseState.optional(), kind: integrityKind.optional(), severity: severity.optional() });
export const integrityCasesResponse = z.object({ cases: z.array(caseSummary).readonly() });

export const integrityCaseResponse = caseSummary.extend({
  examId: z.string(),
  learnerId: z.string().nullable(),
  rule: z.string().nullable(),
  evidence: z.array(caseEvidence).readonly(),
  evidenceUntil: iso.describe("An open case not decided by then is cleared by the system, never public."),
  history: z.array(historyEntry).readonly().describe("Decisions a countersigner disagreed with."),
  openedBy: z.string().nullable().describe("Null: a rule opened it."),
  decidedBy: z.string().nullable(),
  decisionReason: z.string().nullable(),
  countersignedBy: z.string().nullable(),
  appeal: appealView.nullable(),
  minReviewers: z.number().int().min(1).max(3),
  singleReview: z.boolean().describe("One person decided and countersigned (an organisation with one reviewer, §12.1): labelled so for staff, the learner and any public record."),
});

export const manualCaseBody = z.object({
  attemptId: id,
  summary: z.string().trim().min(1).max(300),
  evidence: z.array(caseEvidence.extend({ at: isoIn })).max(50).readonly(),
});
export const caseDecisionBody = z.object({
  outcome: z.enum(["clear", "confirm"]),
  reason: z.string().trim().min(20).max(2000).describe("At least 20 characters: the learner reads it if the case is confirmed."),
});
export const countersignBody = z.object({
  agree: z.boolean().describe("Disagreeing sends the case back open, the decision kept in its history."),
  reason: z.string().trim().min(3).max(2000),
});
export const appealDecisionBody = z.object({
  outcome: z.enum(["upheld", "overturned"]),
  reason: z.string().trim().min(20).max(2000),
});

export const reviewersResponse = z.object({
  minReviewers: z.number().int().min(1).max(3).describe("How many different people a case takes: deciding, countersigning, hearing the appeal (§12.1)."),
  eligible: z.number().int().describe("People in the organisation who may decide (owner or reviewer, two-step sign-in on)."),
});
export const reviewersBody = z.object({ minReviewers: z.union([z.literal(1), z.literal(2), z.literal(3)]) });

// --- staff: exports (§5.2 #40-#53, #88) --------------------------------------------------------------------------------------

/** A file to save: its content type is the route's; JSON only when it refuses. */
export const fileResponse = (type: string) => z.any().describe(type);

export const exportRequestBody = z.object({
  kind: exportKind.describe("everything; code (code, submissions, playback, the CSVs); media (photos only, in parts); data (the CSVs); candidate (one candidate's all)."),
  attemptId: id.optional().describe("Only for kind candidate."),
  includeIdPhotos: z.boolean().optional().describe("Photo IDs too: only with a reason."),
  idPhotosReason: z.string().trim().min(10).max(300).optional(),
});

export const exportJobResponse = z.object({
  id: z.string(),
  contestId: z.string(),
  kind: exportKind,
  attemptId: z.string().nullable(),
  includeIdPhotos: z.boolean(),
  part: z.number().int(),
  parts: z.number().int().nullable(),
  state: exportState,
  requestedBy: z.string(),
  requestedAt: iso,
  startedAt: isoNullable,
  finishedAt: isoNullable,
  progress: z.number().int().min(0).max(100),
  bytes: z.number().int().nullable(),
  sha256: sha256.nullable(),
  expiresAt: isoNullable,
  downloads: z.number().int(),
  maxDownloads: z.number().int(),
  error: z.string().nullable(),
});
export const exportJobsResponse = z.object({ jobs: z.array(exportJobResponse).readonly() });
export const exportLinkResponse = z.object({
  url: z.string().describe("Opened by the asker only: each download checks their role and two-step sign-in again."),
  expiresAt: iso.describe("Fifteen minutes from now."),
});

// --- a learner (tag Practice; §5.2 #54-#62, §12.2) -----------------------------------------------------------------------------

/** A contest's notice (§7.3): the organisation's, and the lines this contest's proctoring adds, English and Hindi. */
export const contestNoticeSchema = noticeSchema.extend({
  contest: z.object({
    lines: z.array(z.string()).readonly().describe("What this contest's proctoring collects, line by line, from its policy."),
    automatic: z.array(z.string()).readonly().describe("What happens by itself in this contest (headed 'In this contest, these things happen by themselves:'); empty when nothing does."),
    hi: z.object({ lines: z.array(z.string()).readonly(), automatic: z.array(z.string()).readonly() }),
  }),
});

/** The guardian's version of the notice (§12.2): English, Hindi and Hinglish. */
export const guardianNoticeSchema = z.object({
  version: z.number().int(),
  hash: sha256.describe("What a guardian's consent records."),
  lines: z.array(z.string()).readonly(),
  hi: z.array(z.string()).readonly(),
  hiLatn: z.array(z.string()).readonly().describe("Hinglish."),
});

const signal = z.object({
  key: z.enum(["camera", "identity", "face", "screen", "second_screen", "phone", "fullscreen", "paste", "keys", "devtools", "sound", "one_device", "network"]),
  label: z.string(),
});

const guardianView = z.object({
  required: z.boolean().describe("The learner said they are under 18: the contest opens only with a guardian's consent."),
  state: guardianState,
  channel: z.enum(["email", "phone"]).nullable(),
  contactMasked: z.string().nullable().describe("Enough to recognise it (a…@gmail.com, ••••••4321); never the whole."),
  guardianName: z.string().nullable(),
  codeExpiresAt: isoNullable.describe("When the link sent to the guardian stops working."),
  sendsLeft: z.number().int(),
  triesLeft: z.number().int().describe("Wrong links opened against this request; at 0 it is locked, and the learner asks again."),
  decidedAt: isoNullable,
});

const myRegistration = z.object({
  id: z.string(),
  state: registrationState,
  displayName: z.string(),
  adultDeclared: z.boolean(),
  birthYear: z.number().int().nullable(),
  registeredAt: iso,
  withdrawnAt: isoNullable,
  checkedAt: isoNullable,
  checkOk: z.boolean().nullable().describe("Whether the latest system check passed; null: none yet."),
  entered: z.boolean().describe("The lobby made their attempt."),
  guardian: guardianView.nullable(),
});

const learnerContestCard = z.object({
  slug: z.string(),
  title: z.string(),
  state: contestState.exclude(["draft", "cancelled"]),
  startsAt: iso,
  endsAt: iso,
  problems: z.number().int(),
  registered: z.number().int(),
  preset,
  rated: z.boolean(),
  eligibilityKind: z.enum(["open", "domains", "list", "class"]),
  mine: z.object({ state: registrationState }).nullable().describe("Their registration, signed in; null otherwise."),
});

export const learnerContestListResponse = z.object({ contests: z.array(learnerContestCard).readonly() });

export const learnerContestBriefResponse = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  state: contestState.exclude(["draft", "cancelled"]),
  startsAt: iso,
  endsAt: iso,
  lobbyOpensAt: iso,
  lateEntryUntil: iso,
  registrationOpensAt: isoNullable,
  registrationClosesAt: isoNullable,
  scoring,
  penaltyMinutes: z.number().int(),
  wrongPenaltyPoints: z.number().int(),
  freezeMinutes: z.number().int(),
  results: resultsVisibility,
  feedback: feedbackMode,
  maxSubmitsPerProblem: z.number().int(),
  languages: z.array(z.string()).readonly(),
  rated: z.boolean(),
  preset,
  proctoring: contestProctoringPolicy,
  problems: z
    .array(z.object({ letter, points: z.number().int(), title: z.string().nullable().describe("Null until the contest starts.") }))
    .readonly(),
  rules: z.array(z.string()).readonly().describe("The rules, from the contest's settings."),
  rulesVersion: sha256.describe("SHA-256 of the rules as shown: send it back to register."),
  signals: z.array(signal).readonly().describe("What will be observed, from the policy: one row each."),
  notice: contestNoticeSchema.nullable().describe("The notice the lobby asks agreement to; null when the organisation has none (it cannot be entered then)."),
  eligibility: z.object({
    kind: z.enum(["open", "domains", "list", "class"]),
    eligible: z.boolean().nullable().describe("Whether this learner may take it; null when signed out. Never the list or the domains."),
  }),
  adultsOnly: z.boolean(),
  capacity: z.number().int().nullable(),
  registered: z.number().int(),
  registrationOpen: z.boolean(),
  registration: myRegistration.nullable(),
});

export const registrationBody = z.object({
  displayName,
  adult: z.boolean().describe("I am 18 or older."),
  birthYear: z.number().int().min(1900).max(2100).optional().describe("Needed when not an adult: the lobby then asks a guardian's consent."),
  rulesVersion: sha256.describe("The brief's rulesVersion: the rules as they were shown."),
});
export const registrationResponse = myRegistration;

const checkItem = z.object({
  key: z.enum(["browser", "desktop", "fullscreen", "camera", "microphone", "screen_share", "second_screen", "webgl", "face_model", "face_seen", "network"]),
  status: z.enum(["pass", "fail", "skip"]),
  note: z.string().max(120).optional(),
});
export const systemCheckBody = z.object({
  ok: z.boolean(),
  items: z.array(checkItem).max(20).readonly(),
  browser: z.string().max(80),
  screenWidth: z.number().int().min(0).max(20_000),
  latencyMs: z.number().int().min(0).max(120_000).nullable(),
  uploadKbps: z.number().min(0).max(10_000_000).nullable(),
});
/** The upload test's bytes (application/octet-stream), read as they come and thrown away. */
export const checkUploadBody = z.any().describe("Up to 512 KB of any bytes.");
export const checkUploadResponse = z.object({ ms: z.number().int().describe("How long the server took to receive it, from its first byte.") });

export const enterBody = z.object({
  deviceId,
  consent: z
    .object({ noticeVersion: z.number().int().min(1), noticeHash: sha256 })
    .optional()
    .describe("Agreement to the contest's notice, by version and hash; needed on the first entry (409 consent_required otherwise)."),
  camera: z.boolean().describe("The page has the camera working (Strict and Maximum)."),
  takeover: z.boolean().optional().describe("Move the contest to this device from the one in use (409 device_in_use without it)."),
  pin: z.string().trim().max(12).optional().describe("The start PIN the invigilator's screen shows, when the contest asks for one (403 start_pin_required)."),
});
/** A contest's start PIN (a classroom's): for the invigilator's screen; candidates in the room type it to enter. */
export const startPinResponse = z.object({
  pin: z.string().describe("Six digits, the same for the whole contest."),
  required: z.boolean().describe("Whether this contest's proctoring asks for it (policy.startPin)."),
});
export const enterResponse = z.object({
  attemptToken: z.string(),
  attemptId: z.string(),
  resumed: z.boolean(),
  revealAt: iso.describe("When the problems open: the contest's start."),
  endsAt: iso,
});
export const enterConflict = z.union([
  z.object({ error: z.literal("consent_required"), notice: contestNoticeSchema }),
  z.object({ error: z.literal("device_in_use"), since: iso, lastSeenAt: iso, sameNetwork: z.boolean() }),
  S.errorResponse,
]);

export const guardianAskBody = z.object({
  channel: z.literal("email").describe("Email alone: no text message is sent."),
  contact: z
    .string()
    .trim()
    .min(3)
    .max(254)
    .describe("The guardian's email address, where the one-time link goes: never the learner's own, nor another learner's on the site (422 guardian_contact_is_learner)."),
  guardianName: z.string().trim().min(1).max(120),
});
export const guardianConsentResponse = guardianView.extend({ notice: guardianNoticeSchema.nullable() });

/** What a guardian sees on their link's page: whose request it is, for what, and their notice. */
export const guardianRequestResponse = z.object({
  state: guardianState.exclude(["none"]),
  learnerName: z.string().describe("The name on the learner's account, so the guardian knows whose request it is."),
  displayName: z.string().describe("The name they chose for the scoreboard."),
  contest: z.object({ title: z.string(), startsAt: iso, endsAt: iso, preset }),
  guardianName: z.string().describe("As the learner gave it."),
  codeExpiresAt: isoNullable.describe("When this link stops working."),
  decidedAt: isoNullable,
  notice: guardianNoticeSchema,
});

/** The guardian agrees, on their own page: to the notice as shown, and that they are this learner's guardian. */
export const guardianAgreeBody = z.object({
  noticeVersion: z.number().int().min(1),
  noticeHash: sha256.describe("The guardian's notice as shown to them."),
  guardian: z.literal(true).describe("I am this learner's parent or lawful guardian, and 18 or older (the notice says so; its hash is kept)."),
});

const publicCell = boardCell;
const publicBoardRow = z.object({
  rank: z.number().int(),
  displayName: z.string(),
  solved: z.number().int(),
  penalty: z.number().int().nullable(),
  score: z.number().nullable(),
  cells: z.array(publicCell).readonly(),
  me: z.boolean(),
});
export const publicBoardResponse = z.object({
  scoring,
  rated: z.boolean().describe("False: an 'Unrated' badge, and no public record."),
  frozen: z.boolean().describe("Others' tries in the last minutes show as '?'; one's own row is always live."),
  frozenAt: isoNullable,
  version: z.string(),
  problems: z.array(boardProblem).readonly(),
  rows: z.array(publicBoardRow).readonly(),
  mine: publicBoardRow.nullable().describe("Their own row wherever it falls, with its neighbours on the page."),
  total: z.number().int(),
  page: z.number().int(),
});

export const learnerResultResponse = z.object({
  slug: z.string(),
  title: z.string(),
  state: contestState.exclude(["draft", "cancelled"]),
  rated: z.boolean(),
  provisional: z.boolean().describe("Results are not published yet: it may change after review."),
  rank: z.number().int().nullable(),
  of: z.number().int(),
  solved: z.number().int(),
  penalty: z.number().int().nullable(),
  score: z.number().nullable(),
  problems: z
    .array(
      z.object({
        letter,
        title: z.string(),
        points: z.number().int(),
        solved: z.boolean(),
        minute: z.number().int().nullable(),
        wrong: z.number().int(),
        score: z.number().nullable(),
        editorial: z.string().nullable().describe("The problem's practice page once it is published there; null until then."),
      }),
    )
    .readonly(),
  inReview: z.number().int().describe("Open cases: a count only, never what they are."),
  integrity: z
    .array(z.object({ id: z.string(), kind: integrityKind, state: caseState, appealDeadline: isoNullable }))
    .readonly()
    .describe("Their confirmed and countersigned cases."),
  mcq: z
    .object({
      questions: z.number().int(),
      maxScore: z.number(),
      answered: z.number().int(),
      score: z.number().nullable().describe("null until the results are published."),
      items: z
        .array(
          z.object({
            number: z.number().int(),
            stem: z.string(),
            images: z.array(z.object({ media: z.string(), alt: z.string() })).readonly(),
            options: z.array(z.string()).readonly(),
            points: z.number(),
            negativeMarks: z.number(),
            multiple: z.boolean(),
            chosen: z.array(z.number().int()).readonly(),
            correct: z.array(z.number().int()).readonly().nullable(),
            score: z.number().nullable(),
          }),
        )
        .readonly(),
    })
    .nullable()
    .describe("The contest's MCQs (null when it has none): marked apart from the board's rank; the key and marks once the results are published."),
  codeQuestions: z.boolean().optional().describe("This contest asks two questions on their own accepted code (GET .../code-questions)."),
});

// --- questions on their own accepted code (docs/learn/PROOF-BUILD.md, P3) --------------------------------------------------------

export const codeRoundResponse = z
  .object({
    state: z
      .enum(["off", "finish_first", "making", "ready", "open", "done", "none", "closed"])
      .describe("off: this contest asks none, or their attempt does not count; finish_first: their contest is still running; making: ask again in a moment; ready: they may open them; open: the clock runs; done: answered, or their time ran out; none: no fair question could be made of their code; closed: too late to begin."),
    now: iso,
    closesAt: isoNullable.describe("Until when they may be opened: an hour after the contest's end, or after their own."),
    questions: z.number().int(),
    minutes: z.number().int().describe("How long they have once they open them."),
    dueAt: isoNullable.describe("When their time is over, while open."),
    asked: z
      .array(
        z.object({
          letter,
          title: z.string(),
          language: z.string(),
          source: z.string().describe("Their own accepted code."),
          question: z.object({
            kind: z.enum(CODE_QUESTION_KINDS),
            inputs: z.array(z.string()).readonly().describe("What the code is given; for `change`, the choices."),
            line: z.number().int().nullable(),
            change: z.object({ from: z.string(), to: z.string() }).nullable(),
            variable: z.string().nullable(),
          }),
          review: z
            .object({ given: z.array(z.string()).readonly().nullable(), answer: z.array(z.string()).readonly(), right: z.boolean() })
            .nullable()
            .describe("What they answered and what the code does: only once the contest's results are published."),
        }),
      )
      .readonly()
      .describe("The questions while they are open, and again once the results are published; else empty."),
  })
  .describe("Two questions on their own accepted code. They change no score and no rank: a reviewer may read the answers.");

export const codeRoundAnswerBody = z.object({
  answers: z.array(z.array(z.string().max(2000)).max(8)).max(10).describe("One for each question, in order: one text for each input it is asked of; for `change`, the choice's place from 0, as text."),
});

// --- a learner's integrity cases (§5.2 #63-#66) -------------------------------------------------------------------------------

const learnerCaseSummary = z.object({
  id: z.string(),
  contest: z.object({ slug: z.string(), title: z.string() }).nullable(),
  kind: integrityKind,
  round: z.number().int(),
  severity,
  summary: z.string(),
  state: caseState.exclude(["open", "cleared"]),
  decidedAt: iso,
  appealDeadline: isoNullable,
  finalAt: isoNullable,
});

export const learnerCasesResponse = z.object({ cases: z.array(learnerCaseSummary).readonly().describe("Only cases a reviewer confirmed and a second countersigned; never open or cleared ones.") });

export const learnerCaseResponse = learnerCaseSummary.extend({
  decisionReason: z.string(),
  countersignedAt: iso,
  notifiedAt: isoNullable,
  singleReview: z.boolean().describe("One person decided and countersigned it (§12.1)."),
  found: z.array(z.object({ kind: z.string(), at: iso, count: z.number().int() })).readonly().describe("What was observed, and when."),
  photos: z.array(z.object({ mediaId: z.string(), kind: mediaKind, takenAt: iso })).readonly().describe("Their own photos of the time, from the case's evidence."),
  appeal: appealView.omit({ decidedBy: true }).nullable(),
  canAppeal: z.boolean(),
  appealLate: z.boolean().describe("The deadline has passed: an appeal is still heard, marked late, with the reason in it."),
});

export const appealBody = z.object({ body: z.string().trim().min(20).max(4000) });

// --- a candidate's attempt (tag Candidate; §5.2 #67-#76, #84-#87) ---------------------------------------------------------------

/** The Hinglish of a problem's statement (§2.2): the same parts in other words, never anything of its tests. */
const hinglishText = z.object({
  stem: z.string(),
  inputFormat: z.string().nullable(),
  outputFormat: z.string().nullable(),
  constraints: z.string().nullable(),
  sampleExplanations: z.array(z.string().nullable()).readonly(),
});

const attemptProblem = z.object({
  letter,
  points: z.number().int(),
  groups: z.array(z.object({ label: z.string(), points: z.number().int() })).readonly().describe("IOI groups, by name and points."),
  question: S.candidateQuestion.nullable().describe("Null until the contest starts: letters and points only before."),
  hinglish: hinglishText.nullable(),
  submitsLeft: z.number().int(),
});

const candidateWarning = z.object({ id: z.string(), message: z.string(), sentAt: iso, ackedAt: isoNullable });

const eyeStatus = z.object({
  state: eyeLinkState,
  phoneLabel: z.string().nullable().describe("The phone's browser as a person reads it ('Chrome on Android'), to confirm it is theirs."),
  lastPhotoAt: isoNullable,
});

const standing = z.object({
  rank: z.number().int().nullable(),
  of: z.number().int(),
  solved: z.number().int(),
  penalty: z.number().int().nullable(),
  score: z.number().nullable(),
});

export const contestAttemptResponse = z.object({
  attemptId: z.string(),
  mark: z.string().optional().describe("The faint code this candidate's page carries, when the contest has it on."),
  state: attemptState,
  contest: z.object({
    slug: z.string(),
    title: z.string(),
    scoring,
    feedback: feedbackMode,
    results: resultsVisibility,
    freezeMinutes: z.number().int(),
    penaltyMinutes: z.number().int(),
    maxSubmitsPerProblem: z.number().int(),
    languages: z.array(z.string()).readonly(),
    rated: z.boolean(),
  }),
  now: iso,
  revealAt: iso,
  endsAt: iso.describe("This attempt's deadline: the contest's end, with any time given to it."),
  started: z.boolean(),
  paused: z.boolean(),
  frozen: z.boolean(),
  problems: z.array(attemptProblem).readonly().describe("In this candidate's own order when the contest gives each one theirs; a problem's letter is the same for everyone."),
  standing: standing.nullable(),
  warnings: z.array(candidateWarning).readonly(),
  eye: eyeStatus.nullable(),
  policy: contestProctoringPolicy,
  identityCaptured: z.boolean(),
});

export const beatBody = z.object({
  deviceId,
  visible: z.boolean(),
  focus: z.boolean(),
  fullscreen: z.boolean(),
  screenShare: z.boolean(),
  cameraOn: z.boolean(),
  face: z.enum(["one", "none", "many", "turned", "unavailable"]).nullable(),
  eye: z.enum(["none", "claimed", "paired", "lost"]),
  online: z.boolean(),
  queued: z.number().int().min(0).max(10_000).describe("Events waiting in the page's queue."),
  letter: letter.nullable().optional().describe("The problem open on the screen, for the wall."),
});

export const beatResponse = z.object({
  state: attemptState,
  now: iso,
  endsAt: iso,
  revealAt: iso,
  paused: z.boolean(),
  warnings: z.array(candidateWarning).readonly().describe("Not yet acknowledged."),
  announcements: z.number().int().describe("How many so far; fetch them when it goes up."),
  clarifications: z.number().int().describe("Answers so far, theirs and everyone's; fetch them when it goes up."),
  eye: eyeStatus.nullable(),
  boardVersion: z.string().describe("Refetch the board when it changes."),
});

export const contestRunBody = z.object({
  letter,
  language: z.string().min(1).max(20),
  source: z.string().max(256 * 1024),
  input: z.string().max(1024 * 1024).optional().describe("Run on this input instead of the samples."),
});
/** §5.2 #69 answers in the exam's run shape (schemas.ts runResponse): samples or one's own input only. */
export const candidateRunResponse = S.runResponse;

export const contestSubmitBody = z.object({
  letter,
  language: z.string().min(1).max(20),
  source: z.string().max(256 * 1024),
});

const sampleResult = z.object({
  number: z.number().int(),
  status: z.string(),
  timeMs: z.number().nullable(),
  memoryKb: z.number().nullable(),
  input: z.string(),
  expectedOutput: z.string(),
  stdout: z.string(),
});

export const contestVerdictResponse = z
  .object({
    submissionId: z.string(),
    letter,
    at: iso,
    verdict,
    queued: z.boolean().describe("The judge is busy: it waits in line, timed as now."),
    passed: z.number().int().nullable().optional(),
    total: z.number().int().nullable().optional(),
    firstFailed: z.number().int().nullable().optional().describe("first_failure: the number of the first test that failed, nothing else of it."),
    score: z.number().nullable().optional(),
    groups: z
      .array(z.object({ label: z.string(), points: z.number().int(), earned: z.number().int(), passed: z.boolean() }))
      .readonly()
      .optional(),
    statuses: verdictLetters
      .optional()
      .describe("all_verdicts, in an unrated contest only: each test's letter, nothing else of the hidden ones. Each letter a program can choose by what it reads, so it is a little of the input: never on a rated contest."),
    samples: z.array(sampleResult).readonly().optional().describe("The samples only (visible tests): their input, output, time and memory."),
    maxTimeBucket: z.number().int().nullable().optional().describe("The slowest test's time, rounded down to 100 ms."),
    maxMemoryBucket: z.number().int().nullable().optional().describe("The most memory a test took, rounded down to 4 MB, in MB."),
    penaltyMinutes: z.number().int().nullable().optional(),
    compileOutput: z.string().nullable().optional(),
    submitsLeft: z.number().int(),
  })
  .describe("A Submit's verdict, as the contest's feedback allows.");

export const ownSubmissionsQuery = z.object({ letter: letter.optional() });
export const ownSubmissionsResponse = z.object({
  submissions: z
    .array(
      contestVerdictResponse
        .omit({ queued: true, submitsLeft: true, samples: true, compileOutput: true })
        .extend({ language: z.string(), afterEnd: z.boolean(), voided: z.boolean() }),
    )
    .readonly(),
});

export const screenSnapshotBody = z.object({
  image: base64Image(420_000).describe("A JPEG of the shared screen, at most 300 KB, base64."),
  trigger: z.string().regex(/^(interval|event:[a-z_]{1,32})$/, "interval, or event:<kind>"),
  eventId: id.optional().describe("The event it was taken for."),
});

export const eyeLinkResponse = z.object({
  code: z.string().describe("To type on the phone: the organisation's prefix and ten characters."),
  url: z.string(),
  expiresAt: iso.describe("Five minutes from now."),
  qr: z.object({
    size: z.number().int().min(21).max(177),
    modules: z.array(z.string().regex(/^[01]+$/)).readonly().describe("The QR code's rows, 1 dark, 0 light."),
  }),
});
export const eyeStateResponse = eyeStatus.extend({
  required: z.boolean().describe("This contest needs a phone (Maximum)."),
  claimedAt: isoNullable,
  confirmedAt: isoNullable,
  expiresAt: isoNullable,
});
export const eyeConfirmBody = z.object({ yes: z.boolean().describe("Yes: the phone is theirs and its photos count; no: the link is revoked.") });

export const clarificationBody = z.object({
  letter: letter.nullable().optional().describe("The problem it is about; absent: the contest in general."),
  question: z.string().trim().min(1).max(500),
});
/** A question as its asker reads it, and staff's answers to everyone (§5.2 #84, #85). */
export const attemptClarificationResponse = z.object({
  id: z.string(),
  letter: letter.nullable(),
  question: z.string().nullable().describe("Null for another's question answered to everyone: its answer only."),
  askedAt: isoNullable,
  answer: z.string().nullable(),
  answeredAt: isoNullable,
  toAll: z.boolean(),
  mine: z.boolean(),
});
export const attemptClarificationsResponse = z.object({ clarifications: z.array(attemptClarificationResponse).readonly() });

// --- the phone (tag Proctoring; §5.2 #77-#79) ---------------------------------------------------------------------------------

export const eyeClaimBody = z.object({ deviceId });
export const eyeClaimResponse = z.object({
  eyeToken: z.string(),
  everySeconds: z.number().int(),
  endsAt: iso,
  title: z.string(),
});
export const eyePhotoBody = z.object({
  image: base64Image(560_000).describe("A JPEG, base64: a desk photo at most 250 KB, a room photo at most 400 KB."),
  kind: z.enum(["phone", "room"]),
  clientAt: z.number().int().optional().describe("The phone's clock when taken, ms; kept as detail only: the server times it."),
});
export const eyeEventsBody = z.object({
  kinds: z.array(z.enum(["phone_camera_off", "phone_camera_on", "phone_backgrounded"])).min(1).max(20).readonly(),
});
