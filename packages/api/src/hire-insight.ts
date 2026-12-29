import { type AttemptId, type AttemptProjection, type OrgId } from "@parikshaa/core";
import {
  staffScope,
  type HireIntegrityStore,
  type HirePipelineStore,
  type HireReportStore,
  type HireScreeningStore,
  type HireStore,
  type Integrity,
  type Job,
  type JobReport,
  type ProctorStore,
  type RoundKind,
  type RoundResultStatus,
  type ScreenedSkill,
} from "@parikshaa/store";
import { HireRefused } from "./hire.js";
import { overall } from "./hire-overall.js";
import { takesInterviewsOf } from "./interview-reach.js";
import type { CodePlayback, ProctoringView } from "./proctoring.js";
import type { CandidateReport, ResultsService } from "./results.js";
import { AttemptError, Forbidden } from "./service.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * What helps a company decide (docs/HIRE-V2.md §3, §6, §10 M2; H5b): up to
 * four applicants side by side, how the job's hiring goes, and what whoever
 * holds the final check needs in front of them: the photos of who sat the
 * test, and the code they are to be asked about.
 */

export const MAX_COMPARED = 4;
/** Of the photos taken while they answered, this many, spread over the test. */
const FINAL_CHECK_PHOTOS = 3;

export interface Compared {
  readonly id: string;
  readonly name: string;
  readonly ref: string;
  readonly status: string;
  readonly roundId: string | null;
  /** As the applicant wrote it in their profile when they applied. Never the AI's reading. */
  readonly experienceYears: number | null;
  readonly overall: number | null;
  readonly rounds: readonly { readonly id: string; readonly title: string; readonly kind: RoundKind; readonly status: RoundResultStatus | null; readonly score: number | null; readonly rating: number | null; /** Whose marks the rating is; only a person's count (B49). */ readonly ratedBy: "person" | "ai" | null; readonly recommendation: string | null }[];
  /** The test's parts, by title. */
  readonly sections: readonly { readonly title: string; readonly percent: number | null }[];
  /** What the AI found of each skill the job must have, in the resume's words. */
  readonly skills: readonly Pick<ScreenedSkill, "skill" | "level" | "quotes" | "unverified">[];
  readonly integrity: { readonly level: Integrity["level"]; readonly verdict: Integrity["verdict"]; readonly signs: readonly string[]; readonly passed: readonly string[] };
}

export interface FinalCheck {
  readonly name: string;
  readonly ref: string;
  /** The test they are to have sat; null if there was none, or it is gone. */
  readonly test: {
    readonly attemptId: string;
    /** By id: each is read at /hire/applications/{applicationId}/final-check/photos/{id}. */
    readonly photos: { readonly selfie: string | null; readonly id: string | null; readonly during: readonly string[] };
    readonly code: readonly { readonly question: string; readonly language: string; readonly source: string; readonly score: number | null; readonly max: number }[];
    /** What they were asked about it in the test, and said. */
    readonly followUps: readonly { readonly question: string; readonly reply: string | null }[];
  } | null;
}

/** An applicant's test: the marks and answers, what was watched, how the code was written, and what was asked of the assistant. */
export interface TestRead {
  readonly report: CandidateReport;
  readonly watched: ProctoringView | null;
  readonly playback: readonly CodePlayback[];
  readonly assists: readonly { readonly questionId: string; readonly prompt: string; readonly reply: string; readonly code: string | null; readonly at: number }[];
}

export interface HireInsightOptions {
  readonly jobs: HireStore;
  readonly pipeline: Pick<HirePipelineStore, "application" | "jobOf">;
  readonly screenings: Pick<HireScreeningStore, "screening">;
  readonly integrity: Pick<HireIntegrityStore, "get" | "handedIn">;
  readonly reports: HireReportStore;
  readonly results: Pick<ResultsService, "reportFor">;
  readonly proctor: Pick<ProctorStore, "media">;
  /** An attempt's evidence with no one's right asked: who may see it is settled here, by the job. */
  readonly evidence: {
    readonly photo: (orgId: OrgId, attemptId: AttemptId, mediaId: string) => Promise<{ readonly image: Buffer; readonly type: string }>;
    readonly watched: (orgId: OrgId, attemptId: AttemptId) => Promise<ProctoringView>;
    readonly playback: (orgId: OrgId, attemptId: AttemptId) => Promise<readonly CodePlayback[]>;
    readonly assists: (orgId: OrgId, attemptId: AttemptId) => Promise<AttemptProjection["assists"]>;
  };
}

export class HireInsight {
  readonly #o: HireInsightOptions;

  constructor(o: HireInsightOptions) {
    this.#o = o;
  }

  async #job(actor: Actor, jobId: string | null, permissions: readonly Permission[], what: string): Promise<Job> {
    for (const permission of permissions) if (!can(actor, permission)) throw new Forbidden(permission);
    const job = jobId === null ? null : await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", `There is no such ${what}`);
    return job;
  }

  /** Two to four applicants of a job, side by side, in the order asked for. */
  async compare(actor: Actor, jobId: string, ids: readonly string[]): Promise<readonly Compared[]> {
    const job = await this.#job(actor, jobId, ["hire:decide"], "job");
    const unique = [...new Set(ids)];
    if (unique.length < 2 || unique.length > MAX_COMPARED) throw new HireRefused("invalid", `Choose between 2 and ${MAX_COMPARED} applicants`, ["applications"]);
    return Promise.all(unique.map((id) => this.#compared(actor.orgId, job, id)));
  }

  async #compared(orgId: OrgId, job: Job, id: string): Promise<Compared> {
    const [a, screening, integrity] = await Promise.all([this.#o.pipeline.application(orgId, id), this.#o.screenings.screening(orgId, id), this.#o.integrity.get(orgId, id)]);
    if (a === null || a.jobId !== job.id || a.erased) throw new HireRefused("not_found", "One of these applications is not there any more");
    const resultOf = new Map(a.results.map((r) => [r.roundId, r]));
    const test = a.results.filter((r) => job.rounds.find((x) => x.id === r.roundId)?.kind === "assessment").at(-1);
    const sections = test?.detail["sections"];
    const years = (a.profile as { readonly experienceYears?: unknown } | null)?.experienceYears;
    return {
      id: a.id,
      name: a.name,
      ref: a.ref,
      status: a.status,
      roundId: a.roundId,
      experienceYears: typeof years === "number" ? years : null,
      overall: overall(job.rounds, (round) => resultOf.get(round)?.score, a.screening?.score ?? null),
      rounds: job.rounds.map((r) => {
        const x = resultOf.get(r.id);
        const { rating, ratedBy, recommendation } = (x?.detail ?? {}) as { readonly rating?: number | null; readonly ratedBy?: "person" | "ai" | null; readonly recommendation?: string | null };
        return { id: r.id, title: r.title, kind: r.kind, status: x?.status ?? null, score: x?.score ?? (r.kind === "screen" ? (a.screening?.score ?? null) : null), rating: rating ?? null, ratedBy: ratedBy ?? null, recommendation: recommendation ?? null };
      }),
      sections: Array.isArray(sections) ? (sections as Compared["sections"]) : [],
      skills: (screening?.result?.skills ?? []).filter((s) => s.must).map(({ skill, level, quotes, unverified }) => ({ skill, level, quotes, unverified })),
      integrity: {
        level: integrity?.level ?? "not_checked",
        verdict: integrity?.verdict ?? null,
        signs: (integrity?.reasons ?? []).filter((r) => r.severity !== "info" || r.confirmedBy !== undefined).map((r) => r.detail),
        passed: Object.entries(integrity?.coverage ?? {}).filter(([, state]) => state === "passed").map(([check]) => check),
      },
    };
  }

  async report(actor: Actor, jobId: string): Promise<JobReport> {
    await this.#job(actor, jobId, ["hire:review"], "job");
    return this.#o.reports.report(actor.orgId, jobId);
  }

  /**
   * The application, for whoever takes its final check, with the test handed in and the photos shown of it. A hiring
   * manager has them once the applicant has come to that round, not before (B47).
   */
  async #papers(actor: Actor, applicationId: string) {
    const job = await this.#job(actor, await this.#o.pipeline.jobOf(actor.orgId, applicationId), ["hire:decide"], "application");
    if (!takesInterviewsOf(actor, job.managers)) throw new Forbidden("attempt:review");
    const [a, handed] = await Promise.all([this.#o.pipeline.application(actor.orgId, applicationId), this.#o.integrity.handedIn(actor.orgId, applicationId)]);
    if (a === null || a.erased) throw new HireRefused("not_found", "There is no such application");
    if (!can(actor, "attempt:review") && !job.rounds.some((r) => r.kind === "final_check" && (a.roundId === r.id || a.results.some((x) => x.roundId === r.id)))) {
      throw new HireRefused("conflict", "This opens once they reach the final check", ["not_in_final_check"]);
    }
    if (handed === null) return { a, test: null };
    const attemptId = handed.attemptId as AttemptId;
    const media = await this.#o.proctor.media(staffScope(actor.orgId), attemptId);
    const latest = (kind: string) => media.filter((m) => m.kind === kind).at(-1)?.id ?? null;
    const shots = media.filter((m) => m.kind === "snapshot");
    const during = shots.length <= FINAL_CHECK_PHOTOS ? shots : Array.from({ length: FINAL_CHECK_PHOTOS }, (_, i) => shots[Math.floor((i * shots.length) / FINAL_CHECK_PHOTOS)]!);
    return { a, test: { attemptId, photos: { selfie: latest("selfie"), id: latest("id"), during: during.map((m) => m.id) } } };
  }

  /** What to have in front of one in the final check (M2). The photos themselves are opened one by one. */
  async finalCheck(actor: Actor, applicationId: string): Promise<FinalCheck> {
    const { a, test } = await this.#papers(actor, applicationId);
    if (test === null) return { name: a.name, ref: a.ref, test: null };
    const report = await this.#o.results.reportFor(actor.orgId, test.attemptId);
    return {
      name: a.name,
      ref: a.ref,
      test: {
        ...test,
        code: report.questions.filter((q) => q.kind === "code" && q.answer !== null).map((q) => ({ question: q.stem, language: q.language ?? "text", source: q.answer!, score: q.score, max: q.maxScore })),
        followUps: report.vivas.map((v) => ({ question: v.prompt, reply: v.reply })),
      },
    };
  }

  /** One of the photos the final check shows, and no other of the test's. */
  async finalCheckPhoto(actor: Actor, applicationId: string, photoId: string): Promise<{ readonly image: Buffer; readonly type: string }> {
    const { test } = await this.#papers(actor, applicationId);
    if (test === null || ![test.photos.selfie, test.photos.id, ...test.photos.during].includes(photoId)) throw new HireRefused("not_found", "There is no such photo");
    return this.#o.evidence.photo(actor.orgId, test.attemptId, photoId);
  }

  // --- the applicant's test, whole (B47) ----------------------------------------------------------------

  /** That this attempt is this applicant's, and that the reader takes the job's interviews and decides on it. */
  async #theirTest(actor: Actor, applicationId: string, attemptId: string): Promise<AttemptId> {
    const job = await this.#job(actor, await this.#o.pipeline.jobOf(actor.orgId, applicationId), ["hire:decide"], "application");
    if (!takesInterviewsOf(actor, job.managers)) throw new Forbidden("attempt:review");
    const a = await this.#o.pipeline.application(actor.orgId, applicationId);
    if (a === null || a.erased || !a.results.some((r) => r.attemptId === attemptId)) throw new HireRefused("not_found", "There is no such test");
    return attemptId as AttemptId;
  }

  /** The test as a reviewer of attempts reads it, for who decides on this applicant alone. What has been erased of it is left out. */
  async test(actor: Actor, applicationId: string, attemptId: string): Promise<TestRead> {
    const id = await this.#theirTest(actor, applicationId, attemptId);
    const kept = async <T>(read: Promise<T>, none: T): Promise<T> => {
      try {
        return await read;
      } catch (error) {
        if (error instanceof AttemptError && error.code === "not_found") return none;
        throw error;
      }
    };
    const { evidence } = this.#o;
    const [report, watched, playback, assists] = await Promise.all([
      this.#o.results.reportFor(actor.orgId, id),
      kept<ProctoringView | null>(evidence.watched(actor.orgId, id), null),
      kept(evidence.playback(actor.orgId, id), []),
      kept(evidence.assists(actor.orgId, id), []),
    ]);
    return { report, watched, playback, assists: assists.map(({ questionId, prompt, reply, code, at }) => ({ questionId, prompt, reply, code, at })) };
  }

  /** A photo of that test. */
  async testPhoto(actor: Actor, applicationId: string, attemptId: string, photoId: string): Promise<{ readonly image: Buffer; readonly type: string }> {
    const id = await this.#theirTest(actor, applicationId, attemptId);
    try {
      return await this.#o.evidence.photo(actor.orgId, id, photoId);
    } catch (error) {
      if (error instanceof AttemptError && error.code === "not_found") throw new HireRefused("not_found", "There is no such photo");
      throw error;
    }
  }
}
