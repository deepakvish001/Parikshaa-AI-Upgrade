import { createHash } from "node:crypto";
import { orgId as toOrgId, testLevelOf, type AiRule, type OrgId, type TestLevel } from "@parikshaa/core";
import {
  type ApplicationSource,
  type BlindIndex,
  type CandidateAccount,
  type CandidateStore,
  type DataKeys,
  type FindJobs,
  type FoundJob,
  type HireApplicationStore,
  type HirePlaceStore,
  type HirePrivacyStore,
  type HireStore,
  type IdentityStore,
  type Job,
  type Organisation,
  type PortalApplication,
  type PrivacyStore,
  REJECTION_MAIL_DELAY_MS,
  screenDraft,
  staffScope,
  LIVE_ROUNDS,
  type LiveDetail,
  type RoundKind,
  type ScreeningQuestion,
} from "@parikshaa/store";
import { aiRuleOf, HireRefused, levelOf, UNVERIFIED_LIMITS } from "./hire.js";
import { keepDaysOf, SHORT_KEEP_DAYS } from "./hire-privacy.js";

/**
 * Applying to a company's job, and the candidate's own view of where their
 * applications stand (docs/HIRE-V2.md §2, §10 S2, S4, S8, S17, S18, F2, F5,
 * F7; H2b).
 *
 * The job and careers pages are public: anyone may read a published job of a
 * company that is not suspended, and nothing else. Applying needs a candidate
 * session, the notice the candidate was shown (its hash: if the wording has
 * changed since, they are shown the new one), and their resume on file. The
 * application keeps a copy of their profile as it was then.
 *
 * The portal is a projection (S4): which step each application is at and
 * whether it is the candidate's turn, never a score, a note, an AI reading or
 * another applicant.
 */

/** Jobs on one page of the list of every company's (B48). */
export const FOUND_PER_PAGE = 20;
/** Applications one candidate may make in a day, everywhere (S17). */
export const DAILY_APPLICATIONS = 20;
/** Messages a candidate may send about one application in a day, and how long one may be. */
export const DAILY_MESSAGES = 10;
export const LONGEST_MESSAGE = 2000;
/** The notice's version: moves on whenever its wording does, so a consent says which it was. */
export const NOTICE_VERSION = "hire-4";
/** Notices that say an AI may compare a test's photos: under an older one it never does by itself. */
export const NOTICES_WITH_PHOTOS: ReadonlySet<string> = new Set(["hire-2", "hire-3", "hire-4"]);
const DAY = 86_400_000;
/** The applicant's mail is held this long at a time while their company is suspended (F2). */
export const HELD_FOR_MS = 3_600_000;

export interface HireContact {
  readonly name: string;
  readonly email: string;
}

/** What a candidate is told before applying (S8), in English and Hindi, and the hash their consent records. */
export interface ApplyNotice {
  readonly version: string;
  readonly en: readonly string[];
  readonly hi: readonly string[];
  readonly hash: string;
  readonly keepDays: number;
  readonly contacts: { readonly company: HireContact | null; readonly parikshaa: HireContact };
}

/** A company, as anyone may see it. */
export interface PublicCompany {
  readonly name: string;
  readonly publicId: string;
  readonly verified: boolean;
  /** Where it is and about how many it is, in its own words: empty and null until it says, and until it is verified (S18). */
  readonly city: string;
  readonly people: number | null;
  /** Its own line for candidates; empty without one, or until it is verified. */
  readonly line: string;
  /** The logo's address under the API, moving on when the logo does; null without one. */
  readonly logo: string | null;
}

/** A job as its public page shows it. */
export interface PublicJob {
  readonly company: PublicCompany;
  readonly code: string;
  readonly title: string;
  readonly department: string;
  readonly location: string;
  readonly workMode: Job["workMode"];
  readonly employment: Job["employment"];
  readonly expMin: number;
  readonly expMax: number | null;
  readonly ctc: { readonly minLpa: number | null; readonly maxLpa: number | null } | null;
  readonly openings: number;
  readonly applyBy: string | null;
  readonly skillsMust: readonly string[];
  readonly skillsNice: readonly string[];
  readonly description: string;
  readonly noteToCandidates: string;
  /** The questions asked on applying, knockouts shown as such (S23: the candidate knows before applying). */
  readonly questions: readonly ScreeningQuestion[];
  /** `aiRule`: whether the candidate may use AI in the round, as the company set it (M3); null where it has not said. `level`: how strictly a test is watched (M4), so they know before they apply what they will need. */
  readonly steps: readonly { readonly kind: RoundKind; readonly title: string; readonly aiRule: AiRule | null; readonly level: TestLevel | null }[];
  /** Whether it takes applications now, and if not why. */
  readonly accepting: boolean;
  readonly notAccepting: "paused" | "closed" | "past_apply_by" | "full" | null;
  /** Search engines are asked not to list an unverified company's jobs (S18). */
  readonly noindex: boolean;
  readonly notice: ApplyNotice;
}

export interface CareersPage {
  readonly company: PublicCompany;
  readonly noindex: boolean;
  readonly jobs: readonly {
    readonly code: string;
    readonly title: string;
    readonly location: string;
    readonly workMode: Job["workMode"];
    readonly employment: Job["employment"];
    readonly expMin: number;
    readonly expMax: number | null;
    /** Only where the company shows it, as on the job's own page. */
    readonly ctc: PublicJob["ctc"];
    readonly publishedAt: string | null;
  }[];
}

export interface ApplyInput {
  readonly company: string;
  readonly code: string;
  readonly answers: Readonly<Record<string, string | number>>;
  readonly noticeHash: string;
  /** "I am 18 or older" (S8). */
  readonly adult: boolean;
  /** Show the company their Learn record with this application, until they stop (M1). */
  readonly shareLearn?: boolean | undefined;
  /** "Have a person read my application without AI" (S8). */
  readonly aiOptOut: boolean;
  /** "A laptop with a webcam is available for the test" (P12; never a knockout). */
  readonly deviceReady: boolean | null;
  readonly source: Extract<ApplicationSource, "link" | "careers" | "referral">;
  readonly sourceTag: string | null;
  readonly referrer: string | null;
}

export type StepState = "waiting" | "your_turn" | "done" | "not_moving_forward";

/** One application as the candidate's portal shows it (S4). */
export interface MyApplication {
  readonly id: string;
  readonly company: { readonly name: string; readonly publicId: string; readonly paused: boolean };
  readonly job: { readonly title: string; readonly code: string | null; readonly location: string; readonly closed: boolean };
  readonly appliedAt: string;
  readonly status: "in_progress" | "not_moving_forward" | "withdrawn" | "hired" | "joined" | "did_not_join";
  readonly decidedAt: string | null;
  readonly steps: readonly { readonly kind: RoundKind; readonly title: string; readonly state: StepState; readonly current: boolean; readonly aiRule: AiRule | null; readonly level: TestLevel | null }[];
  /** The test waiting for them now, if there is one (B23): opened from here, signed in. */
  readonly test: { readonly opensAt: string; readonly closesAt: string; readonly minutes: number; readonly started: boolean; /** How strictly it is watched (M4), where the round says. */ readonly level?: TestLevel } | null;
  /** The AI interview waiting for them now, if there is one (B25). */
  readonly aiInterview: { readonly closesAt: string; readonly minutes: number; readonly questions: number; readonly started: boolean } | null;
  /** The interview with people they are to choose a time for, or come to. The times are asked for on their own. */
  readonly interview: { readonly state: "choose" | "asked" | "scheduled"; readonly scheduledAt: string | null; readonly minutes: number } | null;
  /** The offer they are to answer, or have accepted. What it says is asked for on its own. */
  readonly offer: { readonly state: "open" | "accepted"; readonly expiresOn: string; readonly joiningDate: string | null } | null;
  readonly timeline: readonly { readonly at: string; readonly kind: string }[];
  /** What the company wrote to every applicant of the job (P14). */
  readonly noteToCandidates: string;
  /** What the company and the candidate wrote to each other about this application (P14), oldest first. Never a note (S4). */
  readonly messages: readonly { readonly at: string; readonly by: "me" | "company"; readonly text: string }[];
  /** Whether the candidate can write to the company now. */
  readonly canWrite: boolean;
  /** What the company asked me, the oldest first. `open`: it can be answered still. */
  readonly questions: readonly { readonly id: string; readonly question: string; readonly askedAt: string; readonly answerBy: string; readonly answer: string | null; readonly answeredAt: string | null; readonly open: boolean }[];
  readonly canWithdraw: boolean;
}

export interface HireApplicationsOptions {
  readonly jobs: HireStore;
  readonly applications: HireApplicationStore;
  readonly accounts: CandidateStore;
  readonly identity: IdentityStore;
  readonly privacy: PrivacyStore;
  readonly place: Pick<HirePlaceStore, "place" | "companyAt">;
  /** The company's own period for applications (F4). */
  readonly retention: Pick<HirePrivacyStore, "keepDays" | "company" | "logo">;
  readonly keys: DataKeys;
  /** Parikshaa's grievance officer, named in every notice (S8). Null: this server takes no applications. */
  readonly grievance: HireContact | null;
  /** Jobs may have applications read by the AI as they arrive (P16: off until its readings have been measured). */
  readonly autoScreen?: boolean;
  /** Told of each application made: whether it shares a phone or a resume with another is looked at (H5a, P9). */
  readonly settled?: (orgId: OrgId, applicationId: string) => Promise<void>;
  readonly now?: () => number;
  readonly newId?: () => string;
}

const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

/** Bytes as RFC 4648 base32, unpadded. */
function base32(bytes: Buffer): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  return bits > 0 ? out + BASE32[(value << (5 - bits)) & 31] : out;
}

/**
 * An address as one person has it (S17): lower case, without a plus-tag, and
 * for Gmail without dots, so `a.sha+jobs@gmail.com` and `asha@gmail.com` are
 * the same applicant.
 */
export function canonicalEmail(email: string): string {
  const [local = "", domain = ""] = email.trim().toLowerCase().split("@");
  const gmail = domain === "gmail.com" || domain === "googlemail.com";
  const bare = local.split("+")[0]!;
  return `${gmail ? bare.replace(/\./g, "") : bare}@${gmail ? "gmail.com" : domain}`;
}

/** A phone as compared: its last ten digits. */
export const phoneKey = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/** A candidate's stable reference in a company (F5): the same for every job, before and after they take up an invitation. */
export const hireRef = (refs: BlindIndex, orgId: string, emailCanonicalHash: string): string =>
  "A" + base32(Buffer.from(refs.of(orgId, emailCanonicalHash), "base64url")).slice(0, 8);

/** When a job's last day to apply ends: 23:59:59 India time (P1). */
export const applyByEnds = (applyBy: string) => Date.parse(`${applyBy}T23:59:59.999+05:30`);

/** Why an answer does not fit its question, or null. */
function answerProblem(q: ScreeningQuestion, answer: string | number | undefined): string | null {
  if (answer === undefined || answer === "") return q.required ? `"${q.text}" needs an answer` : null;
  if (q.kind === "yes_no" && answer !== "yes" && answer !== "no") return `Answer "${q.text}" with yes or no`;
  if (q.kind === "number" && (typeof answer !== "number" || !Number.isFinite(answer))) return `Answer "${q.text}" with a number`;
  if (q.kind === "choice" && !(q.options ?? []).includes(String(answer))) return `Choose one of the options for "${q.text}"`;
  if (q.kind === "text" && String(answer).length > 1000) return `Keep the answer to "${q.text}" under 1,000 characters`;
  return null;
}

/** Whether an answer misses the question's knockout rule. An unanswered optional question never does. */
function knocksOut(q: ScreeningQuestion, answer: string | number | undefined): boolean {
  const k = q.knockout;
  if (k === undefined || answer === undefined || answer === "") return false;
  if (k.equals !== undefined && answer !== k.equals) return true;
  if (typeof answer === "number" && k.min !== undefined && answer < k.min) return true;
  if (typeof answer === "number" && k.max !== undefined && answer > k.max) return true;
  if (k.oneOf !== undefined && !k.oneOf.includes(String(answer))) return true;
  return false;
}

export class HireApplications {
  readonly #o: HireApplicationsOptions;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #hashes: BlindIndex;
  readonly #refs: BlindIndex;

  constructor(o: HireApplicationsOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
    this.#newId = o.newId ?? (() => crypto.randomUUID());
    this.#hashes = o.keys.blind("hire");
    this.#refs = o.keys.blind("hire-ref");
  }

  /** Shows the candidate's Learn record with an application, set once Learn is there (hire-learn.ts). */
  shareLearn: ((account: CandidateAccount, applicationId: string) => Promise<void>) | null = null;

  /** A company that may be shown: it exists and is not suspended (F2: a suspended one has no pages). */
  async #company(publicId: string): Promise<Organisation> {
    const org = /^[A-Za-z0-9-]{3,40}$/.test(publicId) ? await this.#o.identity.organisationByPublicId(publicId) : null;
    if (org === null || org.suspended !== null) throw new HireRefused("not_found", "There is no such job");
    return org;
  }

  /** Its own words and logo are shown once Parikshaa has verified it, as its words in mails are (S18). */
  async #publicCompany(org: Organisation): Promise<PublicCompany> {
    const [said, place] = org.verified === null ? [null, null] : await Promise.all([this.#o.retention.company(org.id), this.#o.place.place(org.id)]);
    return { name: org.name, publicId: org.publicId, verified: org.verified !== null, line: said?.line ?? "", logo: said?.logoAt == null ? null : `/hire/public/careers/${org.publicId}/logo?v=${Date.parse(said.logoAt)}`, city: place?.city ?? "", people: place?.people ?? null };
  }

  async logo(publicId: string): Promise<{ readonly mime: string; readonly bytes: Uint8Array }> {
    const org = await this.#company(publicId);
    const logo = org.verified === null ? null : await this.#o.retention.logo(org.id);
    if (logo === null) throw new HireRefused("not_found", "There is no such logo");
    return logo;
  }

  async #publishedJob(publicId: string, code: string): Promise<{ readonly org: Organisation; readonly job: Job }> {
    const org = await this.#company(publicId);
    const upper = code.trim().toUpperCase();
    const job = /^[A-Z0-9]{4,12}$/.test(upper) ? await this.#o.jobs.publishedJob(org.id, upper) : null;
    if (job === null) throw new HireRefused("not_found", "There is no such job");
    return { org, job };
  }

  /** How many may apply: the job's own limit, and a hundred until Parikshaa verifies the company (S18). */
  #maxApplicants(org: Organisation, job: Job): number | null {
    if (org.verified !== null) return job.maxApplicants;
    return Math.min(job.maxApplicants ?? UNVERIFIED_LIMITS.applicants, UNVERIFIED_LIMITS.applicants);
  }

  async #notAccepting(org: Organisation, job: Job): Promise<PublicJob["notAccepting"]> {
    if (job.status === "paused") return "paused";
    if (job.status !== "open") return "closed";
    if (job.applyBy !== null && this.#now() > applyByEnds(job.applyBy)) return "past_apply_by";
    const max = this.#maxApplicants(org, job);
    if (max !== null && (await this.#o.applications.taken(org.id, job.id)) >= max) return "full";
    return null;
  }

  /** The notice for a job of this company (S8): the same words give the same hash. */
  async notice(org: Organisation): Promise<ApplyNotice> {
    const parikshaa = this.#o.grievance;
    if (parikshaa === null) throw new HireRefused("unavailable", "This server is not set up to take applications yet");
    const [privacy, own] = await Promise.all([this.#o.privacy.get(staffScope(org.id)), this.#o.retention.keepDays(org.id)]);
    const keepDays = keepDaysOf(own, privacy);
    const company: HireContact | null = privacy === null ? null : { name: privacy.grievanceName, email: privacy.grievanceEmail };
    const name = org.name;
    const who = company === null ? `Parikshaa's grievance officer, ${parikshaa.name} (${parikshaa.email}), who will pass it on` : `${company.name} (${company.email}) for ${name}`;
    const kaun = company === null ? `Parikshaa ke grievance officer, ${parikshaa.name} (${parikshaa.email}), jo ise aage bhejenge` : `${name} ke liye ${company.name} (${company.email})`;
    const en = [
      `${name} is hiring for this job and decides who moves forward. Parikshaa runs these pages, and the tests and interviews, for ${name}.`,
      "What is collected: your name, email address and phone, the profile and resume you add, your answers to the questions here, and later how you do in each step: your answers, your code and what it printed when it was run, what you draw in an interview, the messages you write, in an interview or to the company, and what you answer when the company asks you about something in it.",
      "An AI model (Claude, made by Anthropic in the United States) may read your resume and answers to help the team sort applications and, if a test takes photos of you, compare them with each other and with your photo ID, so your data leaves India for this. It is not used to train the model. A person makes every decision. Tick the box to have a person do all of this without AI.",
      `${name} keeps your application for ${keepDays} days after a decision on it; then it is erased. If you withdraw, it is erased within ${SHORT_KEEP_DAYS} days.`,
      `Questions or complaints: ${who}; for Parikshaa, ${parikshaa.name} (${parikshaa.email}). After that, the Data Protection Board of India.`,
      "Parikshaa and real employers never ask you to pay to apply or to be hired. If anyone does, report this job.",
    ];
    const hi = [
      `${name} is naukri ke liye bharti kar raha hai aur wahi tay karta hai ki kaun aage badhega. Parikshaa ${name} ke liye ye pages, test aur interview chalata hai.`,
      "Kya liya jaata hai: aapka naam, email aur phone, aapki profile aur resume, yahan ke sawaalon ke jawab, aur baad me har kadam me aapka pradarshan: aapke jawab, aapka code aur chalane par usne jo dikhaya, interview me aapki drawing, interview me ya company ko likhe aapke messages, aur company kisi baat par aapse poochhe to aapka jawab.",
      "Ek AI model (Claude, America ki Anthropic ka) team ki madad ke liye aapka resume aur jawab padh sakta hai, aur kisi test me aapki photo li jaaye to unhe aapas me aur aapki photo ID se mila sakta hai, isliye aapka data iske liye Bharat se bahar jaata hai. Isse model ko train nahi kiya jaata. Har faisla ek insaan karta hai. Agar aap chahte hain ki ye sab bina AI ke ek insaan kare, to box par tick karein.",
      `${name} faisle ke baad aapki application ${keepDays} din rakhta hai, phir use mita diya jaata hai. Aap application wapas lete hain to ${SHORT_KEEP_DAYS} din ke andar mita di jaati hai.`,
      `Sawaal ya shikayat: ${kaun}; Parikshaa ke liye ${parikshaa.name} (${parikshaa.email}). Uske baad Data Protection Board of India.`,
      "Parikshaa aur asli employers kabhi apply karne ya naukri ke liye paise nahi maangte. Koi maange to is job ko report karein.",
    ];
    const hash = createHash("sha256").update(JSON.stringify({ version: NOTICE_VERSION, en, hi })).digest("base64url");
    return { version: NOTICE_VERSION, en, hi, hash, keepDays, contacts: { company, parikshaa } };
  }

  // --- the public pages (F7) ----------------------------------------------------------

  async publicJob(publicId: string, code: string): Promise<PublicJob> {
    const { org, job } = await this.#publishedJob(publicId, code);
    const [notAccepting, notice] = await Promise.all([this.#notAccepting(org, job), this.notice(org)]);
    return {
      company: await this.#publicCompany(org),
      code: job.publicCode!,
      title: job.title,
      department: job.department,
      location: job.location,
      workMode: job.workMode,
      employment: job.employment,
      expMin: job.expMin,
      expMax: job.expMax,
      ctc: job.showCtc ? { minLpa: job.ctcMinLpa, maxLpa: job.ctcMaxLpa } : null,
      openings: job.openings,
      applyBy: job.applyBy,
      skillsMust: job.skillsMust,
      skillsNice: job.skillsNice,
      description: job.description,
      noteToCandidates: job.noteToCandidates,
      questions: job.questions,
      steps: job.rounds.map((r) => ({ kind: r.kind, title: r.title, aiRule: aiRuleOf(r.config), level: levelOf(r) })),
      accepting: notAccepting === null,
      notAccepting,
      noindex: org.verified === null,
      notice,
    };
  }

  /**
   * Every company's open jobs (B48): only those anyone could open and apply to now, of companies Parikshaa has checked,
   * saying nothing their own pages do not. Twenty a page, newest first.
   */
  async find(find: Pick<FindJobs, "place" | "workMode" | "years" | "skills"> & { readonly words: string; readonly page: number }): Promise<{ readonly jobs: readonly FoundJob[]; readonly more: boolean }> {
    // A server that takes no applications shows no jobs either, as the job's own page does not.
    if (this.#o.grievance === null) throw new HireRefused("unavailable", "This server is not set up to take applications yet");
    const found = await this.#o.jobs.findJobs({
      words: find.words.split(/\s+/).filter((w) => w !== "").slice(0, 8),
      place: find.place,
      workMode: find.workMode,
      years: find.years,
      skills: find.skills,
      today: new Date(this.#now() + 5.5 * 3_600_000).toISOString().slice(0, 10),
      limit: FOUND_PER_PAGE,
      offset: (find.page - 1) * FOUND_PER_PAGE,
    });
    return { jobs: found.slice(0, FOUND_PER_PAGE), more: found.length > FOUND_PER_PAGE };
  }

  /** `at`: the company's ID, or an address it picked, now or before. */
  async careers(at: string): Promise<CareersPage> {
    const org = await this.#company((await this.#o.place.companyAt(at.toLowerCase())) ?? at);
    const jobs = await this.#o.jobs.openJobList(org.id);
    return {
      company: await this.#publicCompany(org),
      noindex: org.verified === null,
      jobs: jobs
        .filter((j) => j.applyBy === null || this.#now() <= applyByEnds(j.applyBy))
        .map((j) => ({
          code: j.publicCode!,
          title: j.title,
          location: j.location,
          workMode: j.workMode,
          employment: j.employment,
          expMin: j.expMin,
          expMax: j.expMax,
          ctc: j.showCtc ? { minLpa: j.ctcMinLpa, maxLpa: j.ctcMaxLpa } : null,
          publishedAt: j.publishedAt,
        })),
    };
  }

  // --- applying -----------------------------------------------------------------------

  async apply(account: CandidateAccount, input: ApplyInput): Promise<{ readonly id: string; readonly status: "active" | "rejected" }> {
    const { org, job } = await this.#publishedJob(input.company, input.code);
    const now = new Date(this.#now());
    const of = (kind: string, value: string) => this.#hashes.of(org.id, `${kind}:${value}`);
    const emailCanonical = of("email~", canonicalEmail(account.email));
    // Someone the company invited takes up that invitation, past the job's last day and its limit too (B18).
    const before = await this.#o.applications.live(org.id, job.id, emailCanonical);
    const invitation = before !== null && before.candidateId === null && (before.status === "invited" || before.status === "not_claimed") ? before : null;
    const why = await this.#notAccepting(org, job);
    if (why !== null && !(invitation?.status === "invited" && (why === "full" || why === "past_apply_by"))) {
      const message = { paused: "This job is not taking applications for now", closed: "This job is closed", past_apply_by: "The last day to apply has passed", full: "This job has all the applications it can take" }[why];
      throw new HireRefused("conflict", message, [why]);
    }
    const notice = await this.notice(org);
    if (input.noticeHash !== notice.hash) throw new HireRefused("conflict", "The notice has changed since you read it: read it again", ["notice_changed"]);
    if (!input.adult) throw new HireRefused("invalid", "You need to be 18 or older to apply", ["adult"]);

    const problems = job.questions.map((q) => answerProblem(q, input.answers[q.id])).filter((p): p is string => p !== null);
    const unknown = Object.keys(input.answers).filter((id) => !job.questions.some((q) => q.id === id));
    if (unknown.length > 0) problems.push("Some answers are to questions this job does not ask");
    if (problems.length > 0) throw new HireRefused("invalid", "Some answers need a look", problems);

    const profile = await this.#o.accounts.profile(account.id);
    if (profile === null) throw new HireRefused("not_found", "Your account is gone");
    const name = (profile.name ?? account.name ?? "").trim();
    if (name === "") throw new HireRefused("invalid", "Add your name to your profile first", ["name"]);
    if (profile.resume === null) throw new HireRefused("invalid", "Add your resume first", ["resume"]);
    const [text, file] = await Promise.all([this.#o.accounts.resumeText(account.id), this.#o.accounts.resumeFile(account.id)]);
    if (file === null) throw new HireRefused("invalid", "Add your resume first", ["resume"]);

    const since = now.getTime() - DAY;
    const today = (await this.#o.accounts.links(account.id)).filter((l) => Date.parse(l.createdAt) > since).length;
    if (today >= DAILY_APPLICATIONS) throw new HireRefused("limit", `You can make ${DAILY_APPLICATIONS} applications a day; try again tomorrow`, ["daily_limit"]);

    const id = invitation?.id ?? this.#newId();
    const knockedOut = job.questions.filter((q) => knocksOut(q, input.answers[q.id])).map((q) => q.id);
    const screens = this.#o.autoScreen === true && org.verified !== null && job.autoScreen && !input.aiOptOut && knockedOut.length === 0;
    const made = await this.#o.applications.apply(
      org.id,
      {
        id,
        jobId: job.id,
        candidateId: account.id,
        ref: hireRef(this.#refs, org.id, emailCanonical),
        snapshot: {
          name,
          email: account.email,
          phone: profile.phone,
          profile: profile.details,
          answers: input.answers,
          resume: { text: text ?? "", file: file.file, name: file.name, type: file.type },
        },
        hashes: {
          email: of("email", account.email),
          emailCanonical,
          phone: profile.phone === null || phoneKey(profile.phone) === "" ? null : of("phone", phoneKey(profile.phone)),
          resume: of("resume", profile.resume.sha256),
        },
        source: input.source,
        sourceTag: input.sourceTag,
        referrer: input.source === "referral" ? input.referrer : null,
        consent: { version: notice.version, noticeHash: notice.hash },
        aiOptOut: input.aiOptOut,
        deviceReady: input.deviceReady,
        keepDays: notice.keepDays,
        claims: invitation !== null,
        knockedOut,
        now,
        outbox: [{ kind: "hire", subject: { applicationId: id }, purpose: "mail_applied", id: `hire:${id}:applied`, sendAfter: now }, ...(screens ? [screenDraft(`hire:${id}:screen`, id, null, now)] : [])],
      },
      { maxApplicants: this.#maxApplicants(org, job), reapplyAfterDays: job.reapplyAfterDays },
    );
    switch (made.outcome) {
      case "created":
        await this.#o.accounts.link(account.id, org.id, made.id, now);
        // Asked for as they applied (M1). Without a Learn record of theirs there is nothing to share, and the application stands.
        if (input.shareLearn === true) await this.shareLearn?.(account, made.id).catch(() => undefined);
        await this.#o.settled?.(org.id, made.id);
        return { id: made.id, status: made.status };
      case "duplicate":
        // A link lost after an earlier application was made is put back here.
        if (made.candidateId === account.id) await this.#o.accounts.link(account.id, org.id, made.id, now);
        throw new HireRefused("conflict", "You have applied to this job already", ["already_applied"]);
      case "too_soon":
        throw new HireRefused("conflict", `You can apply to this job again from ${made.from.slice(0, 10)}`, ["reapply_later"]);
      case "full":
        throw new HireRefused("conflict", "This job has all the applications it can take", ["full"]);
      case "closed":
        throw new HireRefused("conflict", "This job is closed", ["closed"]);
    }
  }

  // --- the portal (S4) ----------------------------------------------------------------

  async mine(account: CandidateAccount): Promise<readonly MyApplication[]> {
    const links = await this.#o.accounts.links(account.id);
    const byOrg = new Map<string, string[]>();
    for (const l of links) byOrg.set(l.orgId, [...(byOrg.get(l.orgId) ?? []), l.applicationId]);
    const out: MyApplication[] = [];
    for (const [orgId, ids] of byOrg) {
      const org = await this.#o.identity.getOrganisation(toOrgId(orgId));
      if (org === null) continue;
      for (const a of await this.#o.applications.forCandidate(org.id, account.id, ids)) out.push(this.#project(org, a));
    }
    return out.sort((a, b) => b.appliedAt.localeCompare(a.appliedAt));
  }

  async one(account: CandidateAccount, applicationId: string): Promise<MyApplication> {
    const found = await this.#own(account, applicationId);
    return this.#project(found.org, found.application);
  }

  async #own(account: CandidateAccount, applicationId: string): Promise<{ readonly org: Organisation; readonly application: PortalApplication }> {
    const link = (await this.#o.accounts.links(account.id)).find((l) => l.applicationId === applicationId);
    const org = link === undefined ? null : await this.#o.identity.getOrganisation(toOrgId(link.orgId));
    const [application] = org === null ? [] : await this.#o.applications.forCandidate(org.id, account.id, [applicationId]);
    if (org === null || application === undefined) throw new HireRefused("not_found", "There is no such application");
    return { org, application };
  }

  /**
   * Withdraw an application of the candidate's that is still going. Allowed
   * while the company is suspended too: taking one's consent back is never
   * paused (§10 B6).
   */
  async withdraw(account: CandidateAccount, applicationId: string): Promise<MyApplication> {
    const { org } = await this.#own(account, applicationId);
    const now = new Date(this.#now());
    const done = await this.#o.applications.withdraw(org.id, account.id, applicationId, now, [
      { kind: "hire", subject: { applicationId }, purpose: "mail_withdrawn", id: `hire:${applicationId}:withdrawn`, sendAfter: now },
    ]);
    if (!done) throw new HireRefused("conflict", "This application is not going any more", ["not_active"]);
    return this.one(account, applicationId);
  }

  /**
   * Write to the company about an application (P14). The job's managers and whoever made it hear of it by mail, once a
   * day at most for one application, without the words. The page reads the same while a rejection waits to be told (B12).
   */
  async write(account: CandidateAccount, applicationId: string, body: string): Promise<MyApplication> {
    const { org, application } = await this.#own(account, applicationId);
    const text = body.trim();
    if (text === "") throw new HireRefused("invalid", "Write something first", ["message"]);
    if (text.length > LONGEST_MESSAGE) throw new HireRefused("invalid", `Keep it under ${LONGEST_MESSAGE} characters`, ["message"]);
    if (org.suspended !== null) throw new HireRefused("conflict", "This company's account is paused, so it cannot be written to now", ["paused"]);
    const now = this.#now();
    const job = await this.#o.jobs.job(org.id, application.jobId);
    const people = new Set([...(job?.managers ?? []), ...(job?.createdBy == null ? [] : [job.createdBy])]);
    const day = new Date(now + 5.5 * 3_600_000).toISOString().slice(0, 10);
    const out = await this.#o.applications.write(org.id, account.id, applicationId, text, {
      now: new Date(now),
      toldSince: new Date(now - REJECTION_MAIL_DELAY_MS),
      mostADay: DAILY_MESSAGES,
      outbox: [...people].map((to) => ({ kind: "hire", purpose: "staff_candidate_wrote", subject: { applicationId, to }, id: `hire:${applicationId}:staff_candidate_wrote:${day}:${to}`, sendAfter: new Date(now) })),
    });
    if (out === "over") throw new HireRefused("conflict", "This application is over, so nothing more can be sent", ["over"]);
    if (out === "limit") throw new HireRefused("conflict", `You have sent ${DAILY_MESSAGES} messages today. Write again tomorrow`, ["limit"]);
    return this.one(account, applicationId);
  }

  /** The organisation an application of the candidate's is in, or not found. */
  async orgOf(account: CandidateAccount, applicationId: string): Promise<OrgId> {
    return (await this.#own(account, applicationId)).org.id;
  }

  /** The test the candidate can open now: its round is the current one, it is out, and it has not closed unopened. */
  #test(org: Organisation, a: PortalApplication, over: boolean): MyApplication["test"] {
    const round = a.rounds.find((r) => r.id === a.roundId);
    if (over || org.suspended !== null || round?.kind !== "assessment" || (round.status !== "invited" && round.status !== "in_progress")) return null;
    const { opensAt, closesAt, minutes, level } = round.detail as { readonly opensAt?: string; readonly closesAt?: string; readonly minutes?: number; readonly level?: string };
    if (opensAt === undefined || closesAt === undefined || minutes === undefined) return null;
    const started = round.status === "in_progress";
    const watched = testLevelOf(level);
    return !started && Date.parse(closesAt) <= this.#now() ? null : { opensAt, closesAt, minutes, started, ...(watched === null ? {} : { level: watched }) };
  }

  #aiInterview(org: Organisation, a: PortalApplication, over: boolean): MyApplication["aiInterview"] {
    const round = a.rounds.find((r) => r.id === a.roundId);
    if (over || org.suspended !== null || round?.kind !== "ai_interview" || (round.status !== "invited" && round.status !== "in_progress")) return null;
    const { closesAt, minutes, questions } = round.detail as { readonly closesAt?: string; readonly minutes?: number; readonly questions?: number };
    if (closesAt === undefined || minutes === undefined || questions === undefined) return null;
    const started = round.status === "in_progress";
    return !started && Date.parse(closesAt) <= this.#now() ? null : { closesAt, minutes, questions, started };
  }

  #interview(org: Organisation, a: PortalApplication, over: boolean): MyApplication["interview"] {
    const round = a.rounds.find((r) => r.id === a.roundId);
    if (over || org.suspended !== null || round === undefined || !LIVE_ROUNDS.includes(round.kind) || round.status !== "invited") return null;
    const { offer, askedAt, scheduledAt, minutes } = round.detail as LiveDetail;
    return { state: askedAt !== undefined ? "asked" : offer !== undefined ? "choose" : "scheduled", scheduledAt: scheduledAt ?? null, minutes: offer?.minutes ?? minutes ?? 45 };
  }

  /** Open until its last day is over in India. An accepted one stays, hired or not, for the letter and for the joining date. */
  #offer(org: Organisation, a: PortalApplication): MyApplication["offer"] {
    const round = a.rounds.find((r) => r.id === a.roundId);
    if (org.suspended !== null || round?.kind !== "offer" || (a.status !== "active" && a.status !== "hired")) return null;
    const { expiresOn, joiningDate, answer } = round.detail as { readonly expiresOn?: string; readonly joiningDate?: string | null; readonly answer?: string };
    if (expiresOn === undefined) return null;
    if (answer === "accepted") return { state: "accepted", expiresOn, joiningDate: joiningDate ?? null };
    return round.status === "invited" && applyByEnds(expiresOn) >= this.#now() ? { state: "open", expiresOn, joiningDate: null } : null;
  }

  /**
   * The portal's view of one application. A company's rejection is not shown
   * for the day its mail waits (P14, §10 B12): until then the application
   * reads as in progress, so a rejection undone within the day is never seen,
   * and the timeline leaves out a rejection and the Restore that undid it
   * within the day. A knockout (B10) or a withdrawal shows at once.
   */
  #project(org: Organisation, a: PortalApplication): MyApplication {
    const now = this.#now();
    const held = a.status === "rejected" && a.statusReason === "company" && a.decidedAt !== null && now - Date.parse(a.decidedAt) < REJECTION_MAIL_DELAY_MS;
    const unseen = new Set<number>();
    a.events.forEach((e, i) => {
      if (e.kind !== "rejected") return;
      const back = a.events.findIndex((x, j) => j > i && x.kind === "restored");
      if (back >= 0 && Date.parse(a.events[back]!.at) - Date.parse(e.at) < REJECTION_MAIL_DELAY_MS) unseen.add(i).add(back);
      else if (back < 0 && held) unseen.add(i);
    });
    const ended = a.status !== "active" && !held;
    const currentIndex = a.rounds.findIndex((r) => r.id === a.roundId);
    const steps = a.rounds.map((r, i) => {
      const current = r.id === a.roundId && !ended;
      let state: StepState;
      if (held && r.id === a.roundId) state = "waiting";
      else if (r.status === "failed" || r.status === "expired" || r.status === "abandoned") state = "not_moving_forward";
      else if (r.status === "done" || r.status === "passed" || r.status === "skipped" || (currentIndex >= 0 && i < currentIndex)) state = "done";
      // They asked for another time: the company is to answer.
      else if (current && r.status === "invited" && LIVE_ROUNDS.includes(r.kind) && r.detail["askedAt"] !== undefined) state = "waiting";
      else if (current && (r.status === "invited" || r.status === "in_progress")) state = "your_turn";
      else if (ended && a.status === "rejected" && r.id === a.roundId) state = "not_moving_forward";
      else state = "waiting";
      return { kind: r.kind, title: r.title, state, current, aiRule: aiRuleOf(r.config), level: levelOf(r) };
    });
    const status: MyApplication["status"] =
      held || a.status === "active" || a.status === "invited" || a.status === "not_claimed" ? "in_progress" : a.status === "rejected" ? "not_moving_forward" : a.status;
    return {
      id: a.id,
      company: { name: org.name, publicId: org.publicId, paused: org.suspended !== null },
      job: { title: a.job.title, code: a.job.publicCode, location: a.job.location, closed: a.job.status === "closed" },
      appliedAt: a.createdAt,
      status,
      decidedAt: held ? null : a.decidedAt,
      steps,
      test: this.#test(org, a, ended || held),
      aiInterview: this.#aiInterview(org, a, ended || held),
      interview: this.#interview(org, a, ended || held),
      offer: this.#offer(org, a),
      timeline: a.events.filter((_, i) => !unseen.has(i)).map((e) => ({ at: e.at, kind: e.kind })),
      noteToCandidates: a.job.noteToCandidates,
      messages: a.events.filter((e) => e.text !== null && e.text !== "").map((e) => ({ at: e.at, by: e.by === "candidate" ? ("me" as const) : ("company" as const), text: e.text! })),
      canWrite: org.suspended === null && (held || a.status === "active" || a.status === "hired"),
      questions: a.questions.map((q) => ({ ...q, open: status === "in_progress" && q.answer === null && Date.parse(q.answerBy) > now })),
      canWithdraw: a.status === "active",
    };
  }
}

