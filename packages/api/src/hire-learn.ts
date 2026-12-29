import { normalizeProfile, type OrgId } from "@parikshaa/core";
import type { CandidateAccount, HireLearnStore, HirePipelineStore, HireStore, Learner, PracticeSite, PracticeStore } from "@parikshaa/store";
import { normaliseEmail, type Candidates, type CandidateSessionView } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import type { LearnLanes } from "./learn-lanes.js";
import type { LearnerSession, PracticeService, SignInFrom } from "./practice.js";
import type { PracticeIdentity } from "./practice-identity.js";
import { Forbidden } from "./service.js";
import { can, type Actor } from "./staff-auth.js";

/**
 * One person in Learn and Jobs (docs/HIRE-V2.md §10 M1; tracker row 192; docs/hire/lanes/L5.md D8–D13).
 *
 * A learner of Parikshaa's own Learn site whose address is confirmed and a candidate account of the same address are one
 * person: the whole address, letter for letter but for capitals. It is asked each time and kept nowhere, so it cannot
 * outlive an address that changed. Two addresses are never joined, however alike.
 *
 * Either side opens the other without signing in again, but not on a password alone: anyone may open a Learn account in
 * another's address, and Jobs holds a resume, a phone number and offers. What was opened from a session ends with it.
 *
 * A company sees the Learn record only while the candidate shares it with that application, read as it stands and never
 * copied; what it sees is what the candidate was shown.
 */

/** What of the Learn record a company may be shown, the same as its owner sees before sharing. */
export interface LearnRecord {
  /** Problems solved, by how hard they are. */
  readonly solved: { readonly total: number; readonly easy: number; readonly medium: number; readonly hard: number };
  readonly contests: { readonly rating: number; readonly title: string; readonly taken: number } | null;
  /** The Pramaan Score, only where they also said in Learn that companies may see it. */
  readonly proof: { readonly score: number; readonly verified: number } | null;
  /** In their own words, two at most. */
  readonly projects: readonly { readonly title: string; readonly what: string; readonly url: string | null }[];
}

/** `same`: one person. `unconfirmed`: there is a Learn account in the address that nobody has confirmed, so it is nobody's yet. */
export type LearnState = "same" | "unconfirmed" | "none";
export interface Said {
  readonly en: string;
  readonly hi: string;
}

export interface MyLearn {
  readonly site: { readonly slug: string; readonly title: string } | null;
  readonly state: LearnState;
  readonly record: LearnRecord | null;
  /** The applications whose companies can see it now. */
  readonly sharedWith: readonly string[];
  /** What deleting the Jobs account does to Learn; null: there is no Learn account of theirs. */
  readonly ifDeleted: Said | null;
}

const LEARN_STAYS: Said = {
  en: "Your Learn account stays: your progress, your ratings and your sign-in there do not change. No company sees your Learn record any more. To delete Learn too, open your account in Learn.",
  hi: "आपका Learn खाता बना रहता है: वहाँ की आपकी प्रगति, रेटिंग और साइन-इन नहीं बदलते। अब कोई कंपनी आपका Learn रिकॉर्ड नहीं देख सकती। Learn भी मिटाने के लिए Learn में अपना खाता खोलें।",
};
const JOBS_STAYS: Said = {
  en: "Your Jobs account stays: your profile, your resume and your applications do not change, and you sign in there with a code sent to your email. Companies you shared your Learn record with stop seeing it. To delete Jobs too, open your profile in Jobs.",
  hi: "आपका Jobs खाता बना रहता है: आपकी प्रोफ़ाइल, रिज़्यूमे और आवेदन नहीं बदलते, और वहाँ आप अपने ईमेल पर आए कोड से साइन इन करते हैं। जिन कंपनियों से आपने Learn रिकॉर्ड साझा किया था, वे उसे देखना बंद कर देती हैं। Jobs भी मिटाने के लिए Jobs में अपनी प्रोफ़ाइल खोलें।",
};
const MAX_PROJECTS = 2;

export class LearnRefused extends Error {
  constructor(
    readonly code: "not_offered" | "unauthenticated" | "email_not_verified" | "code_needed",
    message: string,
  ) {
    super(message);
    this.name = "LearnRefused";
  }
}

export interface HireLearnOptions {
  readonly store: HireLearnStore;
  /** The address (slug) of Parikshaa's own Learn site; null: this server joins nothing. A college's site is never joined. */
  readonly site: string | null;
  readonly practice: PracticeService;
  readonly learners: Pick<PracticeStore, "learnerByEmail" | "learnerById" | "siteBySlug">;
  readonly identity: Pick<PracticeIdentity, "signInProven">;
  readonly lanes: Pick<LearnLanes, "space" | "proof">;
  readonly candidates: Candidates;
  readonly accounts: { accountByEmail(email: string): Promise<CandidateAccount | null>; profile(id: string): Promise<{ readonly name: string | null } | null> };
  readonly applications: Pick<HireApplications, "orgOf" | "one" | "shareLearn">;
  readonly pipeline: Pick<HirePipelineStore, "jobOf">;
  readonly jobs: Pick<HireStore, "job">;
  readonly now?: () => number;
}

export class HireLearn {
  readonly #o: HireLearnOptions;
  readonly #now: () => number;

  constructor(o: HireLearnOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
    o.applications.shareLearn = (account, applicationId) => this.share(account, applicationId, true);
    o.candidates.learnStays = async (account) => ((await this.#mine(account.email)).state === "same" ? LEARN_STAYS.en : null);
  }

  /** Learn's site, while it is there and open. */
  async #site(): Promise<PracticeSite | null> {
    const site = this.#o.site === null ? null : await this.#o.learners.siteBySlug(this.#o.site);
    return site === null || !site.open ? null : site;
  }

  async #offered(): Promise<PracticeSite> {
    const site = await this.#site();
    if (site === null) throw new LearnRefused("not_offered", "Learn and Jobs are not joined here");
    return site;
  }

  /** Whether a learner is the person of this address: confirmed, and the very same address as Jobs keeps it. */
  static #is(learner: Pick<Learner, "email" | "emailVerified">, email: string): boolean {
    return learner.emailVerified && normaliseEmail(learner.email) === email;
  }

  async #mine(email: string): Promise<{ readonly site: PracticeSite | null; readonly state: LearnState; readonly learner: Learner | null }> {
    const site = await this.#site();
    const found = site === null ? null : await this.#o.learners.learnerByEmail(site.orgId, email);
    if (found === null || normaliseEmail(found.email) !== email) return { site, state: "none", learner: null };
    const { passwordHash: _, ...learner } = found;
    return HireLearn.#is(learner, email) ? { site, state: "same", learner } : { site, state: "unconfirmed", learner: null };
  }

  // --- from one side into the other ----------------------------------------------------------------------------------

  /**
   * Open Jobs for whoever is signed in to Learn. Their address must be confirmed, and shown to be theirs as this session
   * began: with a password alone they are asked for the code Jobs mails, as anyone is.
   */
  async openJobs(bearer: string | null, keep: boolean): Promise<CandidateSessionView> {
    const site = await this.#offered();
    const learner = bearer === null ? null : await this.#o.practice.learner(site, bearer);
    const origin = learner === null ? null : await this.#o.practice.sessionOrigin(bearer!);
    if (learner === null || origin === null) throw new LearnRefused("unauthenticated", "Sign in to Learn again");
    if (!learner.emailVerified) throw new LearnRefused("email_not_verified", "Confirm your email address in Learn first: open the link we sent you");
    if (!origin.proved) throw new LearnRefused("code_needed", "Enter the code we send to your email, to open Jobs the first time on this device");
    // Kept on this device no longer than Learn is: the session it hangs on decides.
    return this.#o.candidates.openProven(learner.email, keep, origin.root ?? origin.tokenHash);
  }

  /** Open Learn for whoever is signed in to Jobs, who showed the address is theirs with a code. Makes the account the first time. */
  async openLearn(bearer: string | null, given: string | null, from: Omit<SignInFrom, "method">): Promise<LearnerSession & { readonly created: boolean; readonly site: string }> {
    const site = await this.#offered();
    const session = await this.#o.candidates.origin(bearer);
    if (session === null) throw new LearnRefused("unauthenticated", "Sign in again");
    const { account } = session;
    const name = given?.trim() || (await this.#o.accounts.profile(account.id))?.name?.trim() || null;
    const opened = await this.#o.identity.signInProven(site, { email: account.email, name }, { ...from, method: "jobs" }, {
      root: session.root ?? session.tokenHash,
      // Jobs kept for its tab alone: Learn stays when the tab is closed, so it is no way back in.
      ...(session.kept ? {} : { until: Date.parse(session.expiresAt), proved: false }),
    });
    return { ...opened, site: site.slug };
  }

  // --- the candidate ---------------------------------------------------------------------------------------------------

  /** Which Learn site is one with Jobs here, for a page nobody has signed in to yet: null, and it says nothing of Learn. */
  async joined(): Promise<{ readonly slug: string; readonly title: string } | null> {
    const site = await this.#site();
    return site === null ? null : { slug: site.slug, title: site.title };
  }

  async mine(account: CandidateAccount): Promise<MyLearn> {
    const { site, state, learner } = await this.#mine(account.email);
    const shares = learner === null ? [] : (await this.#o.store.of(account.id)).filter((s) => s.learnerId === learner.id);
    return {
      site: site === null ? null : { slug: site.slug, title: site.title },
      state,
      record: site === null || learner === null ? null : await this.#record(site.orgId, learner.id),
      sharedWith: shares.map((s) => s.applicationId),
      ifDeleted: state === "same" ? LEARN_STAYS : null,
    };
  }

  /** Show the record with an application of theirs, or stop. */
  async share(account: CandidateAccount, applicationId: string, on: boolean): Promise<void> {
    const orgId = await this.#o.applications.orgOf(account, applicationId);
    if (!on) {
      await this.#o.store.stop(account.id, applicationId);
      return;
    }
    if ((await this.#o.applications.one(account, applicationId)).status === "withdrawn") throw new HireRefused("conflict", "This application is withdrawn", ["withdrawn"]);
    const { learner } = await this.#mine(account.email);
    if (learner === null) throw new HireRefused("conflict", "There is no Learn record of yours to share: open Learn once from here", ["no_learn_record"]);
    await this.#o.store.share(account.id, orgId, applicationId, learner.id, new Date(this.#now()));
  }

  /** Stop showing it to every company at once. */
  stopAll(account: CandidateAccount): Promise<number> {
    return this.#o.store.stop(account.id, null);
  }

  // --- the learner -------------------------------------------------------------------------------------------------------

  /** What deleting a Learn account does to Jobs, if the learner has a Jobs account. Nothing is said of one to an unconfirmed address. */
  async ofLearner(site: PracticeSite, learner: Learner): Promise<{ readonly jobs: boolean; readonly ifDeleted: Said | null }> {
    const email = normaliseEmail(learner.email);
    const joined = this.#o.site === site.slug && learner.emailVerified && email !== null && (await this.#o.accounts.accountByEmail(email)) !== null;
    return { jobs: joined, ifDeleted: joined ? JOBS_STAYS : null };
  }

  // --- the company -------------------------------------------------------------------------------------------------------

  /**
   * The record as it stands, for those who decide on the application, while it is shared. Everything is asked anew: the
   * share, the application, both accounts, and that they are still one person.
   */
  async read(actor: Actor, applicationId: string): Promise<{ readonly shared: false } | { readonly shared: true; readonly record: LearnRecord }> {
    if (!can(actor, "hire:decide")) throw new Forbidden("hire:decide");
    const jobId = await this.#o.pipeline.jobOf(actor.orgId, applicationId);
    const job = jobId === null ? null : await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such application");
    const site = await this.#site();
    const share = site === null ? null : await this.#o.store.sharedWith(actor.orgId, applicationId);
    const learner = share === null ? null : await this.#o.learners.learnerById(site!.orgId, share.learnerId);
    if (learner === null || !HireLearn.#is(learner, share!.email)) return { shared: false };
    return { shared: true, record: await this.#record(site!.orgId, learner.id) };
  }

  async #record(orgId: OrgId, learnerId: string): Promise<LearnRecord> {
    const { space, proof } = this.#o.lanes;
    const [numbers, parts, profile, proven] = await Promise.all([space.recordOf(orgId, learnerId), space.pageParts(orgId, learnerId), space.store.profile(orgId, learnerId), proof.proofOf({ orgId, id: learnerId })]);
    const of = (level: "easy" | "medium" | "hard") => Object.values(numbers.kinds).reduce((n, k) => n + k[level].solved, 0);
    const [easy, medium, hard] = [of("easy"), of("medium"), of("hard")];
    const { contests } = parts;
    // What the learner keeps back from everyone on their own page is kept back here too.
    const own = profile === null ? null : normalizeProfile(profile.body);
    const kept = (part: "projects" | "contests") => own?.keptBack.includes(part) === true;
    return {
      solved: { total: easy + medium + hard, easy, medium, hard },
      contests: contests === null || contests.rating === null || kept("contests") ? null : { rating: contests.rating, title: contests.title, taken: contests.history.length },
      proof: proven === null || !proven.companies ? null : { score: proven.score, verified: proven.verified.total },
      projects: own === null || kept("projects") ? [] : own.projects.slice(0, MAX_PROJECTS).map((p) => ({ title: p.title, what: p.what, url: /^https?:\/\//i.test(p.link) ? p.link : null })),
    };
  }
}
