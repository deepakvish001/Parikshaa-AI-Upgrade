import { stoppedByHost } from "../api.ts";

/**
 * The candidate's side of Hire's API: `/hire/public/*` (anyone) and `/candidate/*` (signed in). The shapes are
 * docs/openapi.json's; contract.test.ts holds the two together. What the server refuses is shown in its own words, so
 * every failure is a {@link HireError} whose `message` can be put on the page.
 */

export type RoundKind = "screen" | "assessment" | "ai_interview" | "interview" | "final_check" | "review" | "offer";
export type AiRule = "off" | "limited" | "allowed" | null;
/** How strictly a test is watched, where its round says (lane L5). */
export type StepLevel = "secure" | "strict" | "maximum" | null;
export type WorkMode = "onsite" | "hybrid" | "remote";
export type Employment = "full_time" | "internship" | "contract";

export interface Company {
  readonly name: string;
  readonly publicId: string;
  readonly verified: boolean;
  /** Where it is and about how many it is, in its own words; empty and null until it says. */
  readonly city: string;
  readonly people: number | null;
  /** Its own line for candidates, and its logo's address under the API; only where the page shows them. */
  readonly line?: string;
  readonly logo?: string | null;
}
export interface Contact {
  readonly name: string;
  readonly email: string;
}
export interface Question {
  readonly id: string;
  readonly text: string;
  readonly kind: "yes_no" | "number" | "choice" | "text";
  readonly options?: readonly string[];
  readonly required: boolean;
  /** An answer outside it ends the application; it is shown before applying (S23). */
  readonly knockout?: { readonly equals?: "yes" | "no"; readonly min?: number; readonly max?: number; readonly oneOf?: readonly string[] };
}
export interface HireNotice {
  readonly version: string;
  readonly en: readonly string[];
  readonly hi: readonly string[];
  readonly hash: string;
  readonly keepDays: number;
  readonly contacts: { readonly company: Contact | null; readonly parikshaa: Contact };
}
export type NotAccepting = "paused" | "closed" | "past_apply_by" | "full";
export interface PublicJob {
  readonly company: Company;
  readonly code: string;
  readonly title: string;
  readonly department: string;
  readonly location: string;
  readonly workMode: WorkMode;
  readonly employment: Employment;
  readonly expMin: number;
  readonly expMax: number | null;
  readonly ctc: { readonly minLpa: number | null; readonly maxLpa: number | null } | null;
  readonly openings: number;
  readonly applyBy: string | null;
  readonly skillsMust: readonly string[];
  readonly skillsNice: readonly string[];
  readonly description: string;
  readonly noteToCandidates: string;
  readonly questions: readonly Question[];
  readonly steps: readonly { readonly kind: RoundKind; readonly title: string; readonly aiRule: AiRule; readonly level: StepLevel }[];
  readonly accepting: boolean;
  readonly notAccepting: NotAccepting | null;
  readonly noindex: boolean;
  readonly notice: HireNotice;
}
export interface CareersJob {
  readonly code: string;
  readonly title: string;
  readonly location: string;
  readonly workMode: WorkMode;
  readonly employment: Employment;
  readonly expMin: number;
  readonly expMax: number | null;
  /** Null where the company does not show it. */
  readonly ctc: PublicJob["ctc"];
  readonly publishedAt: string | null;
}
export interface Careers {
  readonly company: Company;
  readonly noindex: boolean;
  readonly jobs: readonly CareersJob[];
}
/** A job in "Find a job": nothing its own page does not say. */
export interface FoundJob extends CareersJob {
  readonly company: { readonly name: string; readonly publicId: string };
  readonly openings: number;
  readonly skills: readonly string[];
  readonly applyBy: string | null;
  readonly publishedAt: string;
}
export interface Found {
  readonly jobs: readonly FoundJob[];
  /** Whether another page follows. */
  readonly more: boolean;
}
export type ReportReason = "asks_for_money" | "not_real" | "not_as_said" | "offensive" | "other";

export interface Account {
  readonly id: string;
  readonly email: string;
  readonly name: string | null;
  readonly createdAt: string;
}
export interface SignedIn {
  readonly token: string;
  readonly expiresAt: string;
  readonly kept: boolean;
  readonly account: Account;
}
export interface ProfileDetails {
  readonly headline?: string;
  readonly location?: string;
  readonly experienceYears?: number;
  readonly currentCompany?: string;
  readonly currentCtcLpa?: number;
  readonly expectedCtcLpa?: number;
  readonly noticeDays?: number;
  readonly links?: { readonly linkedin?: string; readonly github?: string; readonly portfolio?: string };
  readonly skills?: readonly string[];
}
export interface Resume {
  readonly name: string;
  readonly type: "pdf" | "docx";
  readonly sha256: string;
  readonly at: string;
}
export interface Profile {
  readonly name: string | null;
  readonly phone: string | null;
  readonly details: ProfileDetails | null;
  readonly resume: Resume | null;
}
export interface Export {
  readonly account: Account;
  readonly profile: Profile;
  readonly sessions: readonly { readonly createdAt: string; readonly expiresAt: string; readonly kept: boolean }[];
  readonly applications: readonly { readonly orgId: string; readonly applicationId: string; readonly createdAt: string }[];
}

/** What a company sees of a Learn record while it is shared: exactly what its owner is shown here. */
export interface LearnRecord {
  readonly solved: { readonly total: number; readonly easy: number; readonly medium: number; readonly hard: number };
  readonly contests: { readonly rating: number; readonly title: string; readonly taken: number } | null;
  readonly proof: { readonly score: number; readonly verified: number } | null;
  readonly projects: readonly { readonly title: string; readonly what: string; readonly url: string | null }[];
}
export interface LearnSite {
  readonly slug: string;
  readonly title: string;
}
export interface MyLearn {
  /** Null: this server joins nothing, and the pages say nothing of Learn. */
  readonly site: LearnSite | null;
  readonly state: "same" | "unconfirmed" | "none";
  readonly record: LearnRecord | null;
  /** The applications whose companies can see it now. */
  readonly sharedWith: readonly string[];
  /** What deleting the Jobs account does to Learn. */
  readonly ifDeleted: { readonly en: string; readonly hi: string } | null;
}
export interface LearnOpened {
  readonly token: string;
  readonly expiresAt: string;
  readonly site: string;
  readonly created: boolean;
  readonly learner: { readonly id: string; readonly name: string; readonly email: string; readonly emailVerified: boolean };
}

export interface ApplyBody {
  readonly company: string;
  readonly code: string;
  readonly answers: Readonly<Record<string, string | number>>;
  readonly noticeHash: string;
  readonly adult: boolean;
  readonly aiOptOut: boolean;
  /** Show the company the Learn record with this application, until they stop. */
  readonly shareLearn: boolean;
  readonly deviceReady: boolean | null;
  readonly source: "link" | "careers" | "referral";
  readonly sourceTag: string | null;
  readonly referrer: string | null;
}
export type StepState = "waiting" | "your_turn" | "done" | "not_moving_forward";
export interface MyApplication {
  readonly id: string;
  readonly company: { readonly name: string; readonly publicId: string; readonly paused: boolean };
  readonly job: { readonly title: string; readonly code: string | null; readonly location: string; readonly closed: boolean };
  readonly appliedAt: string;
  readonly status: "in_progress" | "not_moving_forward" | "withdrawn" | "hired" | "joined" | "did_not_join";
  readonly decidedAt: string | null;
  readonly steps: readonly { readonly kind: RoundKind; readonly title: string; readonly state: StepState; readonly current: boolean; readonly aiRule: AiRule; readonly level: StepLevel }[];
  readonly test: { readonly opensAt: string; readonly closesAt: string; readonly minutes: number; readonly started: boolean } | null;
  readonly aiInterview: { readonly closesAt: string; readonly minutes: number; readonly questions: number; readonly started: boolean } | null;
  readonly interview: { readonly state: "choose" | "asked" | "scheduled"; readonly scheduledAt: string | null; readonly minutes: number } | null;
  readonly offer: { readonly state: "open" | "accepted"; readonly expiresOn: string; readonly joiningDate: string | null } | null;
  readonly timeline: readonly { readonly at: string; readonly kind: string }[];
  readonly noteToCandidates: string;
  /** What the company and they wrote to each other, oldest first. */
  readonly messages: readonly { readonly at: string; readonly by: "me" | "company"; readonly text: string }[];
  readonly canWrite: boolean;
  /** What the company asked them. `open`: it can be answered still. */
  readonly questions: readonly { readonly id: string; readonly question: string; readonly askedAt: string; readonly answerBy: string; readonly answer: string | null; readonly answeredAt: string | null; readonly open: boolean }[];
  readonly canWithdraw: boolean;
}
export interface Invitation {
  readonly id: string;
  readonly company: Pick<Company, "name" | "publicId" | "verified">;
  readonly job: { readonly title: string; readonly code: string };
  readonly invitedAt: string;
}

/** What the server would not do, or that it could not be reached. `message` is for the page. */
export class HireError extends Error {
  constructor(
    /** 0: no answer came. */
    readonly status: number,
    readonly code: string,
    message: string,
    readonly problems: readonly string[] = [],
    /** The whole answer, for a refusal that carries more (a room's window, a notice to agree to). */
    readonly detail: Readonly<Record<string, unknown>> = {},
  ) {
    super(message);
    this.name = "HireError";
  }
}

const OFFLINE = "No answer came. Check your internet and try again.";
/** For an answer without words of its own. */
function words(status: number): string {
  if (status === 404) return "This is not here.";
  if (status === 413) return "The file is too large. Use one under 2 MB.";
  if (status === 429) return "Too many tries. Wait a few minutes and try again.";
  if (status === 400 || status === 422) return "Something here is not filled in right. Check it and try again.";
  if (status >= 500) return "Something went wrong on our side. Try again in a minute.";
  return "This could not be done. Try again.";
}
/** The words to show for anything thrown. */
export const wordsOf = (error: unknown): string => (error instanceof HireError ? error.message : words(500));

async function refusal(response: Response): Promise<HireError> {
  if (stoppedByHost(response)) return new HireError(403, "browser_check", "Load this page again: your browser needs a quick check first.");
  const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  const code = typeof body["error"] === "string" ? body["error"] : "request_failed";
  // A 400 is the shape of the request, said for programs: not words for a candidate.
  const message = response.status !== 400 && typeof body["message"] === "string" && body["message"] !== "" ? body["message"] : words(response.status);
  const problems = Array.isArray(body["problems"]) ? body["problems"].filter((p): p is string => typeof p === "string") : [];
  return new HireError(response.status, code, message, problems, body);
}

export interface HireClientOptions {
  readonly token?: string | null;
  /** Told when the server no longer knows the session: signed out elsewhere, or its time is over. */
  readonly onSignedOut?: () => void;
  readonly baseUrl?: string;
}

export class HireClient {
  readonly #token: string | null;
  readonly #onSignedOut: () => void;
  readonly #base: string;

  constructor(options: HireClientOptions = {}) {
    this.#token = options.token ?? null;
    this.#onSignedOut = options.onSignedOut ?? (() => undefined);
    this.#base = (options.baseUrl ?? "/api").replace(/\/$/, "");
  }

  /** The response itself, once it is a good one. For a call this client has no method for, use {@link call}. */
  async fetch(method: string, path: string, body?: unknown): Promise<Response> {
    let response: Response;
    try {
      response = await fetch(`${this.#base}${path}`, {
        method,
        headers: { ...(this.#token === null ? {} : { authorization: `Bearer ${this.#token}` }), ...(body === undefined ? {} : { "content-type": "application/json" }) },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
    } catch {
      throw new HireError(0, "offline", OFFLINE);
    }
    if (response.ok) return response;
    const error = await refusal(response);
    if (error.status === 401 && error.code === "unauthenticated" && this.#token !== null) this.#onSignedOut();
    throw error;
  }

  async call<T>(method: string, path: string, body?: unknown): Promise<T> {
    const response = await this.fetch(method, path, body);
    try {
      return (await response.json()) as T;
    } catch {
      throw new HireError(response.status, "bad_answer", words(500));
    }
  }

  // --- anyone ---------------------------------------------------------------------------------
  job = (company: string, code: string) => this.call<PublicJob>("GET", `/hire/public/jobs/${encodeURIComponent(company)}/${encodeURIComponent(code)}`);
  /** `query`: q, place, mode, years, skill (again for each), page. */
  find = (query: string) => this.call<Found>("GET", `/hire/public/jobs${query === "" ? "" : `?${query}`}`);
  careers = (company: string) => this.call<Careers>("GET", `/hire/public/careers/${encodeURIComponent(company)}`);
  report = (company: string, code: string, reason: ReportReason, note: string) =>
    this.call<{ ok: boolean }>("POST", `/hire/public/jobs/${encodeURIComponent(company)}/${encodeURIComponent(code)}/report`, { reason, note });

  // --- signing in -----------------------------------------------------------------------------
  sendCode = (email: string) => this.call<{ ok: boolean }>("POST", "/candidate/code", { email });
  verify = (email: string, code: string, keep: boolean) => this.call<SignedIn>("POST", "/candidate/verify", { email, code, keep });
  me = () => this.call<Account>("GET", "/candidate/me");
  signOut = () => this.call<{ ok: boolean }>("POST", "/candidate/signout");
  signOutEverywhere = () => this.call<{ ended: number }>("POST", "/candidate/signout-everywhere");
  /** A fresh code by email, for a step that needs one: deleting the account, answering an offer. */
  stepUp = () => this.call<{ ok: boolean }>("POST", "/candidate/step-up");

  // --- profile --------------------------------------------------------------------------------
  profile = () => this.call<Profile>("GET", "/candidate/profile");
  saveProfile = (next: { readonly name: string | null; readonly phone: string | null; readonly details: ProfileDetails }) => this.call<Profile>("PUT", "/candidate/profile", next);
  /** `file`: base64. */
  saveResume = (name: string, file: string) => this.call<Profile>("PUT", "/candidate/resume", { name, file });
  resumeFile = async () => (await this.fetch("GET", "/candidate/resume")).blob();
  deleteResume = () => this.call<Profile>("DELETE", "/candidate/resume");
  export = () => this.call<Export>("GET", "/candidate/export");
  deleteAccount = (code: string) => this.call<{ ok: boolean }>("DELETE", "/candidate/me", { code });

  // --- applications ---------------------------------------------------------------------------
  applications = async () => (await this.call<{ applications: readonly MyApplication[] }>("GET", "/candidate/applications")).applications;
  application = (id: string) => this.call<MyApplication>("GET", `/candidate/applications/${encodeURIComponent(id)}`);
  apply = (body: ApplyBody) => this.call<{ id: string; status: "active" | "rejected" }>("POST", "/candidate/applications", body);
  write = (id: string, text: string) => this.call<MyApplication>("POST", `/candidate/applications/${encodeURIComponent(id)}/messages`, { text });
  withdraw = (id: string) => this.call<MyApplication>("POST", `/candidate/applications/${encodeURIComponent(id)}/withdraw`);
  // --- Learn (M1) ------------------------------------------------------------------------------
  joinedLearn = async () => (await this.call<{ site: LearnSite | null }>("GET", "/hire/public/learn")).site;
  /** With a client that carries Learn's session, not Jobs'. */
  fromLearn = (keep: boolean) => this.call<SignedIn>("POST", "/candidate/from-learn", { keep });
  learn = () => this.call<MyLearn>("GET", "/candidate/learn");
  openLearn = () => this.call<LearnOpened>("POST", "/candidate/learn/session", {});
  shareLearn = (id: string, share: boolean) => this.call<{ ok: boolean }>("PUT", `/candidate/applications/${encodeURIComponent(id)}/learn-share`, { share });
  stopSharingLearn = () => this.call<{ stopped: number }>("POST", "/candidate/learn/stop-sharing");

  invitations = async () => (await this.call<{ invitations: readonly Invitation[] }>("GET", "/candidate/invitations")).invitations;
}
