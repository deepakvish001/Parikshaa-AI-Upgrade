import type { AttemptReview, CandidateReport, CodePlayback, ConsoleClient, ProctoringView } from "../api.ts";

/**
 * Hiring's staff calls (docs/HIRE-V2.md §3, §10): every `/hire/*` route of docs/openapi.json, through the console's own
 * client (`ConsoleClient.request`: its session, its refusals), in a module of its own so that only the Hiring pages load
 * it. A refusal throws a ConsoleError whose `detail` is the server's own sentence; say that, not one of ours.
 */

export type JobStatus = "draft" | "held" | "open" | "paused" | "closed";
export type RoundKind = "screen" | "assessment" | "ai_interview" | "interview" | "final_check" | "review" | "offer";
export type ApplicationStatus = "invited" | "not_claimed" | "active" | "rejected" | "withdrawn" | "hired" | "joined" | "did_not_join";
export type RoundStatus = "pending" | "invited" | "in_progress" | "done" | "passed" | "failed" | "skipped" | "expired" | "abandoned";
export type RejectReason = "skills" | "experience" | "ctc" | "notice" | "location" | "integrity" | "no_show" | "candidate_declined" | "filled" | "other";
export type Recommendation = "advance" | "hold" | "low_match";
export type IntegrityLevel = "not_checked" | "clear" | "review" | "high";
export type Verdict = "genuine" | "not_genuine";
export type Source = "link" | "careers" | "referral" | "manual" | "import";

export interface Knockout {
  readonly equals?: "yes" | "no" | undefined;
  readonly min?: number | undefined;
  readonly max?: number | undefined;
  readonly oneOf?: readonly string[] | undefined;
}
export interface ScreeningQuestion {
  readonly id: string;
  readonly text: string;
  readonly kind: "yes_no" | "number" | "choice" | "text";
  readonly options?: readonly string[] | undefined;
  readonly required: boolean;
  readonly knockout?: Knockout | undefined;
}
export type RoundConfig = Readonly<Record<string, unknown>>;
/** A round as it is sent: with its id it stays the round applicants have been in. */
export interface RoundInput {
  readonly id?: string | undefined;
  readonly kind: RoundKind;
  readonly title: string;
  readonly config: RoundConfig;
}
export interface Round extends RoundInput {
  readonly id: string;
  readonly position: number;
}
export interface JobFields {
  readonly title: string;
  readonly roleId: string | null;
  readonly department: string;
  readonly location: string;
  readonly workMode: "onsite" | "hybrid" | "remote";
  readonly employment: "full_time" | "internship" | "contract";
  readonly expMin: number;
  readonly expMax: number | null;
  readonly ctcMinLpa: number | null;
  readonly ctcMaxLpa: number | null;
  readonly showCtc: boolean;
  readonly openings: number;
  readonly skillsMust: readonly string[];
  readonly skillsNice: readonly string[];
  readonly description: string;
  readonly questions: readonly ScreeningQuestion[];
  readonly noteToCandidates: string;
  readonly rejectionLine: string;
  readonly contactEmail: string | null;
  readonly applyBy: string | null;
  readonly autoScreen: boolean;
  readonly screenThreshold: number;
  readonly screenDailyMax: number;
  readonly maxApplicants: number | null;
  readonly reapplyAfterDays: number;
  readonly reviewSlaDays: number;
  /** Whether "Find a job", the public list of every company's open jobs, may show it. */
  readonly listed: boolean;
  readonly managers: readonly string[];
}
export type JobInput = JobFields & { readonly rounds?: readonly RoundInput[] };
export interface Job extends JobFields {
  readonly id: string;
  readonly status: JobStatus;
  readonly heldReason: string | null;
  readonly takenDown: { readonly at: string; readonly reason: string } | null;
  readonly publicCode: string | null;
  readonly createdBy: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly publishedAt: string | null;
  readonly closedAt: string | null;
  readonly rounds: readonly Round[];
}
export interface JobSummary {
  readonly id: string;
  readonly title: string;
  readonly status: JobStatus;
  readonly publicCode: string | null;
  readonly location: string;
  readonly openings: number;
  readonly createdAt: string;
  readonly publishedAt: string | null;
  readonly applicants: number;
  readonly active: number;
  readonly hired: number;
  readonly newToday: number;
  readonly byRound: Readonly<Record<string, number>>;
}

export interface RoundState {
  readonly status: RoundStatus;
  readonly score: number | null;
  /** In a row: an AI interview's marks by the AI alone. They count, as the score, once a person agrees. */
  readonly aiScore?: number;
  /** In a row: a test's written answers that wait for a person to mark them. */
  readonly toMark?: number;
}
export interface ScreeningSummary {
  readonly status: "done" | "failed" | "skipped";
  readonly score: number | null;
  readonly recommendation: Recommendation | null;
}
export interface PipelineRow {
  readonly id: string;
  readonly ref: string;
  readonly name: string;
  readonly status: ApplicationStatus;
  readonly overall: number | null;
  readonly rejectReason: RejectReason | null;
  readonly roundId: string | null;
  readonly roundSince: string;
  readonly pastSla: boolean;
  readonly createdAt: string;
  readonly decidedAt: string | null;
  readonly source: Source;
  readonly sourceTag: string | null;
  readonly current: RoundState | null;
  readonly rounds: Readonly<Record<string, RoundState>>;
  readonly screening: ScreeningSummary | null;
  readonly integrity: { readonly level: IntegrityLevel; readonly verdict: Verdict | null; /** What each sign says, for who decides. */ readonly signs?: readonly string[] };
  /** The candidate has written, and nobody has opened it. */
  readonly unread: boolean;
}
export interface PipelineRound {
  readonly id: string;
  readonly kind: RoundKind;
  readonly title: string;
  readonly position: number;
}
export interface Pipeline {
  readonly job: { readonly id: string; readonly title: string; readonly status: JobStatus; readonly reviewSlaDays: number; readonly rounds: readonly PipelineRound[] };
  readonly rows: readonly PipelineRow[];
  readonly total: number;
  readonly counts: { readonly byRound: Readonly<Record<string, number>>; readonly byStatus: Readonly<Partial<Record<ApplicationStatus, number>>>; readonly pastSla: number };
}
export interface PipelineFilter {
  readonly round?: string | undefined;
  readonly status?: ApplicationStatus | undefined;
  readonly search?: string | undefined;
  readonly recommendation?: Recommendation | undefined;
  readonly integrity?: IntegrityLevel | undefined;
  readonly pastSla?: boolean | undefined;
  readonly limit?: number | undefined;
  readonly offset?: number | undefined;
}

export interface RoundResult extends RoundState {
  readonly roundId: string;
  readonly detail: Readonly<Record<string, unknown>>;
  readonly invitedAt: string | null;
  readonly completedAt: string | null;
  readonly attemptId: string | null;
  readonly aiInterviewId?: string | null;
  readonly decidedBy: string | null;
  readonly decidedAt: string | null;
}
/** Everyone in a kind of round: the rows, and the jobs they are of with their rounds of that kind. */
export interface InRounds {
  readonly total: number;
  readonly jobs: readonly { readonly id: string; readonly title: string; readonly location: string; readonly rounds: readonly Round[] }[];
  readonly rows: readonly (PipelineRow & { readonly jobId: string })[];
}
/** What an applicant's Learn account shows, while they share it with this application. Read as it stands; not kept. */
export interface LearnRecord {
  readonly solved: { readonly total: number; readonly easy: number; readonly medium: number; readonly hard: number };
  readonly contests: { readonly rating: number; readonly title: string; readonly taken: number } | null;
  readonly proof: { readonly score: number; readonly verified: number } | null;
  readonly projects: readonly { readonly title: string; readonly what: string; readonly url: string | null }[];
}
export type SharedLearn = { readonly shared: false } | { readonly shared: true; readonly record: LearnRecord };
export interface TimelineEntry {
  readonly id: string;
  readonly at: string;
  readonly kind: string;
  readonly roundId: string | null;
  readonly by: string;
  readonly text: string | null;
  readonly candidateVisible: boolean;
}
export interface SkillReading {
  readonly skill: string;
  readonly must: boolean;
  readonly level: "strong" | "some" | "none";
  readonly quotes: readonly string[];
  readonly unverified: boolean;
}
export interface Reading {
  readonly at: string;
  readonly model: string | null;
  readonly status: "done" | "failed" | "skipped";
  readonly reason: string | null;
  readonly score: number | null;
  readonly recommendation: Recommendation | null;
  readonly result: {
    readonly skills: readonly SkillReading[];
    readonly experienceYears: number | null;
    readonly experienceFit: "below" | "within" | "above" | "unknown";
    readonly answered: { readonly given: number; readonly asked: number };
    readonly flags: readonly { readonly kind: "inconsistency" | "vague" | "other"; readonly detail: string }[];
    readonly signs: readonly { readonly code: "resume_injection" | "keyword_stuffing"; readonly detail: string }[];
    readonly summary: string;
  } | null;
}
/** What a candidate's profile may say of them (`contact.profile`); any part may be missing. */
export interface CandidateProfile {
  readonly headline?: string;
  readonly location?: string;
  readonly experienceYears?: number;
  readonly currentCompany?: string;
  readonly currentCtcLpa?: number;
  readonly expectedCtcLpa?: number;
  readonly noticeDays?: number;
  readonly skills?: readonly string[];
  readonly links?: { readonly linkedin?: string; readonly github?: string; readonly portfolio?: string };
}
export interface Application {
  readonly id: string;
  readonly jobId: string;
  readonly ref: string;
  readonly name: string;
  readonly status: ApplicationStatus;
  readonly overall: number | null;
  readonly rejectReason: RejectReason | null;
  readonly roundId: string | null;
  readonly roundSince: string;
  readonly createdAt: string;
  readonly decidedAt: string | null;
  readonly source: Source;
  readonly sourceTag: string | null;
  readonly aiOptOut: boolean;
  readonly deviceReady: boolean | null;
  readonly results: readonly RoundResult[];
  readonly screening: ScreeningSummary | null;
  readonly integrity: { readonly level: IntegrityLevel; readonly verdict: Verdict | null };
  /** The candidate has written, and nobody has opened it. */
  readonly unread: boolean;
  readonly timeline: readonly TimelineEntry[];
  /** Null for someone who may not decide on the application. */
  readonly contact: {
    readonly email: string;
    readonly phone: string | null;
    readonly referrer: string | null;
    readonly profile: CandidateProfile | null;
    readonly answers: Readonly<Record<string, string | number | null>>;
    readonly resume: { readonly name: string; readonly type: "pdf" | "docx"; readonly text: string } | null;
    readonly resumeDownload: boolean;
  } | null;
  readonly reading: Reading | null;
}

export interface Refusal {
  readonly id: string;
  readonly reason: string;
}
/** What a bulk action did, and why each other one was left. */
export interface BulkOutcome {
  readonly done: readonly string[];
  readonly refused: readonly Refusal[];
}
export interface TestSendOutcome extends BulkOutcome {
  /** Who has this very test already, from another job: take that result, or have them sit it again. */
  readonly before: readonly { readonly id: string; readonly reason: "has_this_test" | "took_this_test"; readonly jobTitle: string | null }[];
}
export interface ImportReport {
  readonly dryRun: boolean;
  readonly ready: number;
  readonly invited: number;
  readonly alreadyInvited: number;
  readonly alreadyApplied: number;
  readonly problems: readonly { readonly row: number; readonly message: string }[];
}

export interface Compared {
  readonly id: string;
  readonly name: string;
  readonly ref: string;
  readonly status: ApplicationStatus;
  readonly roundId: string | null;
  readonly experienceYears: number | null;
  readonly overall: number | null;
  readonly rounds: readonly {
    readonly id: string;
    readonly title: string;
    readonly kind: RoundKind;
    readonly status: RoundStatus | null;
    readonly score: number | null;
    readonly rating: number | null;
    /** Whose marks the rating is: only a person's count. */
    readonly ratedBy?: "person" | "ai" | null;
    readonly recommendation: string | null;
  }[];
  readonly sections: readonly { readonly title: string; readonly percent: number | null }[];
  readonly skills: readonly Omit<SkillReading, "must">[];
  readonly integrity: { readonly level: IntegrityLevel; readonly verdict: Verdict | null; readonly signs: readonly string[]; readonly passed: readonly string[] };
}
export interface JobReport {
  readonly applied: number;
  readonly byStatus: Readonly<Partial<Record<ApplicationStatus, number>>>;
  readonly rounds: readonly { readonly id: string; readonly title: string; readonly kind: RoundKind; readonly reached: number; readonly passed: number; readonly waiting: number; readonly rejected: number; readonly medianDays: number | null }[];
  readonly sources: readonly { readonly source: Source; readonly tag: string | null; readonly applied: number; readonly offered: number; readonly hired: number; readonly far: number }[];
  /** The round "far" is counted from; null without one. */
  readonly farRound: string | null;
  readonly offers: { readonly made: number; readonly waiting: number; readonly accepted: number; readonly declined: number; readonly expired: number; readonly declineReasons: Readonly<Record<string, number>> };
  readonly hired: number;
  readonly joined: number;
  readonly didNotJoin: number;
  readonly medianDaysToHire: number | null;
  readonly medianDaysToLive: number | null;
  readonly signs: { readonly cases: number; readonly decided: number };
  readonly skills: readonly { readonly roundId: string; readonly title: string; readonly people: number; readonly percent: number; readonly need: number | null }[];
  readonly rejectReasons: Readonly<Partial<Record<RejectReason, number>>>;
}
export interface TestRead {
  readonly report: CandidateReport;
  readonly watched: ProctoringView | null;
  readonly playback: readonly CodePlayback[];
  readonly assists: NonNullable<AttemptReview["assists"]>;
}
export interface FinalCheck {
  readonly name: string;
  readonly ref: string;
  readonly test: {
    readonly attemptId: string;
    readonly photos: { readonly selfie: string | null; readonly id: string | null; readonly during: readonly string[] };
    readonly code: readonly { readonly question: string; readonly language: string; readonly source: string; readonly score: number | null; readonly max: number }[];
    readonly followUps: readonly { readonly question: string; readonly reply: string | null }[];
  } | null;
}
export type SeenBy = "camera" | "screen" | "phone" | "page";
/** The latest test handed in, on one line of time. */
export interface TestTimeline {
  readonly attemptId: string;
  readonly startedAt: string;
  readonly endedAt: string;
  readonly photos: Readonly<Record<Exclude<SeenBy, "page">, readonly { readonly id: string; readonly at: string }[]>>;
  readonly moments: readonly { readonly at: string; readonly code: string; readonly seenBy: SeenBy; readonly seconds: number | null }[];
  readonly more: number;
}
export type Questions = readonly {
  readonly id: string;
  readonly code: string | null;
  readonly question: string;
  readonly askedBy: string;
  readonly askedAt: string;
  readonly answerBy: string;
  readonly answer: string | null;
  readonly answeredAt: string | null;
  readonly state: "waiting" | "answered" | "not_answered";
}[];
export interface IntegrityReason {
  readonly code: string;
  readonly severity: "info" | "warn" | "high";
  /** The record and a person are certain; a pattern and the AI only point. */
  readonly source: "record" | "person" | "pattern" | "ai";
  readonly detail: string;
  readonly counts: boolean;
  readonly confirmedBy?: string;
  readonly confirmedAt?: string;
  readonly note?: string;
}
export interface Integrity {
  readonly computedAt: string;
  readonly level: IntegrityLevel;
  readonly score: number | null;
  readonly reasons: readonly IntegrityReason[];
  readonly coverage: Readonly<Record<string, "passed" | "flagged" | "not_run">>;
  readonly verdict: Verdict | null;
  readonly reviewedBy: string | null;
  readonly reviewedAt: string | null;
  readonly note: string | null;
}

export type InterviewLanguage = "python" | "javascript" | "java" | "cpp" | "c" | "sql" | "text";
/** How an interview is held, where not as its round says. */
export interface InterviewHow {
  readonly minutes?: number;
  readonly panel?: readonly string[];
  readonly meetingUrl?: string | null;
  readonly problem?: string;
  readonly language?: InterviewLanguage;
}
export interface OfferInput {
  readonly title?: string;
  readonly ctcLpa: number;
  readonly fixedLpa?: number | null;
  readonly variableLpa?: number | null;
  readonly joiningDate?: string | null;
  readonly location?: string;
  readonly expiresOn: string;
  readonly note?: string;
}
export interface Offer {
  readonly id: string;
  readonly title: string;
  readonly ctcLpa: number;
  readonly fixedLpa: number | null;
  readonly variableLpa: number | null;
  readonly joiningDate: string | null;
  readonly location: string;
  readonly expiresOn: string;
  readonly note: string;
  readonly status: "sent" | "accepted" | "declined" | "withdrawn" | "expired";
  readonly respondedAt: string | null;
  readonly declineReason: "ctc" | "another_offer" | "location" | "joining_date" | "personal" | "other" | null;
  readonly createdBy: string;
  readonly createdAt: string;
  readonly openings: number;
  readonly filled: number;
}
export interface HireSettings {
  readonly keepDays: number;
  /** The company's own choice; null while it follows its privacy setting, else 180 days. */
  readonly ownKeepDays: number | null;
  /** What it says once for all its jobs; a job's own words, address and days come first. */
  readonly company: CompanySaid & { readonly logoAt: string | null };
}
export interface CompanySaid {
  readonly line: string;
  readonly replyTo: string | null;
  readonly rejectionLine: string;
  /** Null: thirty days. */
  readonly videoDays: number | null;
}

export type WaitingFor = "read" | "send_test" | "test" | "send_interview" | "interview" | "review" | "offer";
/** What waits for the company, over every job the reader sees: only jobs where something does, the most first. */
export interface HomeJob {
  readonly id: string;
  readonly title: string;
  readonly waiting: number;
  /** `roundId`: where most of them stand; null for signs and messages, which are over the whole job. */
  readonly asks: readonly { readonly ask: WaitingFor | "signs" | "message"; readonly n: number; readonly roundId: string | null }[];
}

/** Whether a job's interviews may be recorded. Even then only with the candidate's yes, when someone on the panel begins it. */
export interface RecordingSetting {
  readonly record: boolean;
  readonly keepDays: number;
  /** The server can record at all. */
  readonly available: boolean;
}

const at = encodeURIComponent;

/** Where the company is, about how many it is, and the short address of its careers page. */
export interface CompanyPlace {
  readonly city: string;
  readonly people: number | null;
  readonly address: string | null;
  /** It has no address, and Parikshaa has verified it. */
  readonly mayChoose: boolean;
}

export class HireApi {
  readonly #client: Pick<ConsoleClient, "request" | "download">;

  constructor(client: Pick<ConsoleClient, "request" | "download">) {
    this.#client = client;
  }

  #get<T>(path: string): Promise<T> {
    return this.#client.request<T>(`/hire${path}`);
  }
  #send<T>(method: "POST" | "PUT" | "DELETE", path: string, body?: unknown): Promise<T> {
    return this.#client.request<T>(`/hire${path}`, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }

  async home(): Promise<readonly HomeJob[]> {
    return (await this.#get<{ jobs: readonly HomeJob[] }>("/home")).jobs;
  }

  /** Everyone standing in a round of these kinds, over every job. */
  inRounds(...kinds: readonly RoundKind[]): Promise<InRounds> {
    return this.#get(`/applications?${kinds.map((k) => `kind=${k}`).join("&")}`);
  }

  // --- jobs -------------------------------------------------------------------
  async jobs(): Promise<readonly JobSummary[]> {
    return (await this.#get<{ jobs: readonly JobSummary[] }>("/jobs")).jobs;
  }
  job(id: string): Promise<Job> {
    return this.#get(`/jobs/${at(id)}`);
  }
  createJob(job: JobInput): Promise<Job> {
    return this.#send("POST", "/jobs", job);
  }
  saveJob(id: string, job: JobInput): Promise<Job> {
    return this.#send("PUT", `/jobs/${at(id)}`, job);
  }
  async deleteJob(id: string): Promise<void> {
    await this.#send("DELETE", `/jobs/${at(id)}`);
  }
  /** Open a job, stop it for now, close it, or copy it as a new draft. */
  jobStep(id: string, step: "publish" | "pause" | "close" | "duplicate"): Promise<Job> {
    return this.#send("POST", `/jobs/${at(id)}/${step}`);
  }
  /** Close the job and turn down everyone still going; those with an offer out stay. */
  closeAndTell(id: string, tell = true): Promise<{ readonly rejected: number; readonly offered: number }> {
    return this.#send("POST", `/jobs/${at(id)}/close-and-tell`, { tell });
  }
  recording(jobId: string): Promise<RecordingSetting> {
    return this.#get(`/jobs/${at(jobId)}/interview-recording`);
  }
  setRecording(jobId: string, setting: { readonly record: boolean; readonly keepDays: number }): Promise<RecordingSetting> {
    return this.#send("PUT", `/jobs/${at(jobId)}/interview-recording`, setting);
  }
  report(jobId: string): Promise<JobReport> {
    return this.#get(`/jobs/${at(jobId)}/report`);
  }

  // --- the pipeline -----------------------------------------------------------
  pipeline(jobId: string, filter: PipelineFilter = {}): Promise<Pipeline> {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(filter)) if (value !== undefined && value !== "" && value !== false) query.set(key, String(value));
    return this.#get(`/jobs/${at(jobId)}/applications${query.size === 0 ? "" : `?${query}`}`);
  }
  /** `from`: the round they were seen in, so that asking twice moves nobody twice. */
  move(jobId: string, input: { readonly ids: readonly string[]; readonly to: string; readonly from?: string | null; readonly overrideReason?: string | null }): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/move`, input);
  }
  reject(
    jobId: string,
    input: { readonly ids: readonly string[]; readonly rejectReason: RejectReason; readonly mail?: boolean; readonly filter?: { readonly recommendation?: Recommendation | null } | null; readonly reason?: string | null },
  ): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/reject`, input);
  }
  screen(jobId: string, ids: readonly string[]): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/screen`, { ids });
  }
  sendTest(jobId: string, ids: readonly string[]): Promise<TestSendOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/send-test`, { ids });
  }
  extendTest(jobId: string, ids: readonly string[], days: number): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/extend-test`, { ids, days });
  }
  nudgeTest(jobId: string, ids: readonly string[]): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/nudge-test`, { ids });
  }
  async testAgain(jobId: string, applicationId: string, how: "reuse" | "retake", reason: string | null = null): Promise<void> {
    await this.#send("POST", `/jobs/${at(jobId)}/applications/${at(applicationId)}/test-again`, { how, reason });
  }
  /** `again`: why someone who has had it has it once more. */
  sendAiInterview(jobId: string, ids: readonly string[], again: string | null = null): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/send-ai-interview`, { ids, ...(again === null ? {} : { again }) });
  }
  extendAiInterview(jobId: string, ids: readonly string[], days: number): Promise<BulkOutcome> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/extend-ai-interview`, { ids, days });
  }
  compare(jobId: string, ids: readonly string[]): Promise<{ readonly applicants: readonly Compared[] }> {
    return this.#get(`/jobs/${at(jobId)}/compare?ids=${ids.map(at).join(",")}`);
  }

  // --- inviting people --------------------------------------------------------
  invite(jobId: string, person: { readonly name: string; readonly email: string; readonly phone?: string | null }): Promise<{ readonly outcome: "invited" | "already_invited" | "already_applied" }> {
    return this.#send("POST", `/jobs/${at(jobId)}/invitations`, person);
  }
  importPeople(jobId: string, csv: string, dryRun: boolean): Promise<ImportReport> {
    return this.#send("POST", `/jobs/${at(jobId)}/invitations/import`, { csv, dryRun });
  }

  // --- one application --------------------------------------------------------
  application(id: string): Promise<Application> {
    return this.#get(`/applications/${at(id)}`);
  }
  learnRecord(id: string): Promise<SharedLearn> {
    return this.#get(`/applications/${at(id)}/learn-record`);
  }
  resume(id: string): Promise<Blob> {
    return this.#client.download(`/hire/applications/${at(id)}/resume`);
  }
  restore(id: string): Promise<Application> {
    return this.#send("POST", `/applications/${at(id)}/restore`);
  }
  note(id: string, text: string): Promise<Application> {
    return this.#send("POST", `/applications/${at(id)}/notes`, { text });
  }
  /** The candidate's messages up to this one have been opened. */
  messagesRead(id: string, messageId: string): Promise<unknown> {
    return this.#send("POST", `/applications/${at(id)}/messages/read`, { messageId });
  }
  message(id: string, text: string): Promise<Application> {
    return this.#send("POST", `/applications/${at(id)}/messages`, { text });
  }
  finalCheck(id: string): Promise<FinalCheck> {
    return this.#get(`/applications/${at(id)}/final-check`);
  }
  /** An applicant's test, for who decides on them but reviews no attempts of the organisation's. */
  test(id: string, attemptId: string): Promise<TestRead> {
    return this.#get(`/applications/${at(id)}/tests/${at(attemptId)}`);
  }
  testPhoto(id: string, attemptId: string, photoId: string): Promise<Blob> {
    return this.#client.download(`/hire/applications/${at(id)}/tests/${at(attemptId)}/photos/${at(photoId)}`);
  }
  /** One of the photos `finalCheck` names. */
  finalCheckPhoto(id: string, photoId: string): Promise<Blob> {
    return this.#client.download(`/hire/applications/${at(id)}/final-check/photos/${at(photoId)}`);
  }

  // --- integrity --------------------------------------------------------------
  integrity(id: string): Promise<Integrity> {
    return this.#get(`/applications/${at(id)}/integrity`);
  }
  async testTimeline(id: string): Promise<TestTimeline | null> {
    return (await this.#get<{ timeline: TestTimeline | null }>(`/applications/${at(id)}/integrity/timeline`)).timeline;
  }
  async questions(id: string): Promise<Questions> {
    return (await this.#get<{ questions: Questions }>(`/applications/${at(id)}/questions`)).questions;
  }
  async ask(id: string, input: { readonly question: string; readonly code: string | null }): Promise<Questions> {
    return (await this.#send<{ questions: Questions }>("POST", `/applications/${at(id)}/questions`, input)).questions;
  }
  refreshIntegrity(id: string): Promise<Integrity> {
    return this.#send("POST", `/applications/${at(id)}/integrity/refresh`);
  }
  reviewIntegrity(id: string, verdict: Verdict, note: string): Promise<Integrity> {
    return this.#send("POST", `/applications/${at(id)}/integrity/review`, { verdict, note });
  }
  confirmSign(id: string, code: string, note: string): Promise<Integrity> {
    return this.#send("POST", `/applications/${at(id)}/integrity/confirm`, { code, note });
  }

  // --- interviews with people -------------------------------------------------
  bookInterview(jobId: string, applicationId: string, input: InterviewHow & { readonly scheduledAt: string; readonly evenIfBusy?: boolean }): Promise<{ readonly interviewId: string; readonly scheduledAt: string; readonly minutes: number }> {
    return this.#send("POST", `/jobs/${at(jobId)}/applications/${at(applicationId)}/interview`, input);
  }
  async cancelInterview(jobId: string, applicationId: string): Promise<void> {
    await this.#send("DELETE", `/jobs/${at(jobId)}/applications/${at(applicationId)}/interview`);
  }
  /** Someone on the panel cannot hold it: it goes on with the others. */
  async takeOffPanel(jobId: string, applicationId: string, userId: string): Promise<void> {
    await this.#send("DELETE", `/jobs/${at(jobId)}/applications/${at(applicationId)}/interview/panel/${at(userId)}`);
  }
  async offerTimes(jobId: string, applicationId: string, input: InterviewHow & { readonly slots: readonly string[] }): Promise<void> {
    await this.#send("POST", `/jobs/${at(jobId)}/applications/${at(applicationId)}/interview/offer`, input);
  }
  async didNotCome(jobId: string, applicationId: string): Promise<void> {
    await this.#send("POST", `/jobs/${at(jobId)}/applications/${at(applicationId)}/interview/no-show`);
  }

  // --- the offer --------------------------------------------------------------
  /** 404 while none has been made. */
  offer(id: string): Promise<Offer> {
    return this.#get(`/applications/${at(id)}/offer`);
  }
  makeOffer(id: string, offer: OfferInput): Promise<Offer> {
    return this.#send("POST", `/applications/${at(id)}/offer`, offer);
  }
  withdrawOffer(id: string): Promise<Offer> {
    return this.#send("POST", `/applications/${at(id)}/offer/withdraw`);
  }
  offerLetter(id: string): Promise<Blob> {
    return this.#client.download(`/hire/applications/${at(id)}/offer/letter`);
  }
  outcome(id: string, outcome: "hired" | "joined" | "did_not_join", reason?: string): Promise<Offer> {
    return this.#send("POST", `/applications/${at(id)}/outcome`, { outcome, ...(reason === undefined ? {} : { reason }) });
  }

  // --- settings ---------------------------------------------------------------
  settings(): Promise<HireSettings> {
    return this.#get("/settings");
  }
  saveSettings(keepDays: number | null): Promise<HireSettings> {
    return this.#send("PUT", "/settings", { keepDays });
  }
  place(): Promise<CompanyPlace> {
    return this.#get("/settings/place");
  }
  savePlace(said: Pick<CompanyPlace, "city" | "people">): Promise<CompanyPlace> {
    return this.#send("PUT", "/settings/place", said);
  }
  chooseAddress(address: string): Promise<CompanyPlace> {
    return this.#send("POST", "/settings/address", { address });
  }
  saveCompany(said: CompanySaid): Promise<HireSettings> {
    return this.#send("PUT", "/settings/company", { line: said.line, replyTo: said.replyTo, rejectionLine: said.rejectionLine, videoDays: said.videoDays });
  }
  /** A picture in base64, or null to take it away. */
  setLogo(logo: string | null): Promise<HireSettings> {
    return this.#send("PUT", "/settings/logo", { logo });
  }
  async morningMail(): Promise<boolean> {
    return (await this.#get<{ on: boolean }>("/morning-mail")).on;
  }
  async setMorningMail(on: boolean): Promise<boolean> {
    return (await this.#send<{ on: boolean }>("PUT", "/morning-mail", { on })).on;
  }
}
