import { type AttemptId, type OrgId } from "@parikshaa/core";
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
import type { ResultsService } from "./results.js";
import { Forbidden } from "./service.js";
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
  readonly rounds: readonly { readonly id: string; readonly title: string; readonly kind: RoundKind; readonly status: RoundResultStatus | null; readonly score: number | null; readonly rating: number | null; readonly recommendation: string | null }[];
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
    /** By id: each is read at /attempts/{attemptId}/proctoring/photos/{id}. */
    readonly photos: { readonly selfie: string | null; readonly id: string | null; readonly during: readonly string[] };
    readonly code: readonly { readonly question: string; readonly language: string; readonly source: string; readonly score: number | null; readonly max: number }[];
    /** What they were asked about it in the test, and said. */
    readonly followUps: readonly { readonly question: string; readonly reply: string | null }[];
  } | null;
}

export interface HireInsightOptions {
  readonly jobs: HireStore;
  readonly pipeline: Pick<HirePipelineStore, "application" | "jobOf">;
  readonly screenings: Pick<HireScreeningStore, "screening">;
  readonly integrity: Pick<HireIntegrityStore, "get" | "handedIn">;
  readonly reports: HireReportStore;
  readonly results: Pick<ResultsService, "reportFor">;
  readonly proctor: Pick<ProctorStore, "media">;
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
        const { rating, recommendation } = (x?.detail ?? {}) as { readonly rating?: number | null; readonly recommendation?: string | null };
        return { id: r.id, title: r.title, kind: r.kind, status: x?.status ?? null, score: x?.score ?? (r.kind === "screen" ? (a.screening?.score ?? null) : null), rating: rating ?? null, recommendation: recommendation ?? null };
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

  /** What to have in front of one in the final check (M2). The photos themselves are opened one by one, as the attempt's are. */
  async finalCheck(actor: Actor, applicationId: string): Promise<FinalCheck> {
    await this.#job(actor, await this.#o.pipeline.jobOf(actor.orgId, applicationId), ["hire:decide", "attempt:review"], "application");
    const [a, handed] = await Promise.all([this.#o.pipeline.application(actor.orgId, applicationId), this.#o.integrity.handedIn(actor.orgId, applicationId)]);
    if (a === null || a.erased) throw new HireRefused("not_found", "There is no such application");
    if (handed === null) return { name: a.name, ref: a.ref, test: null };
    const attemptId = handed.attemptId as AttemptId;
    const [report, media] = await Promise.all([this.#o.results.reportFor(actor.orgId, attemptId), this.#o.proctor.media(staffScope(actor.orgId), attemptId)]);
    const latest = (kind: string) => media.filter((m) => m.kind === kind).at(-1)?.id ?? null;
    const shots = media.filter((m) => m.kind === "snapshot");
    const during = shots.length <= FINAL_CHECK_PHOTOS ? shots : Array.from({ length: FINAL_CHECK_PHOTOS }, (_, i) => shots[Math.floor((i * shots.length) / FINAL_CHECK_PHOTOS)]!);
    return {
      name: a.name,
      ref: a.ref,
      test: {
        attemptId,
        photos: { selfie: latest("selfie"), id: latest("id"), during: during.map((m) => m.id) },
        code: report.questions.filter((q) => q.kind === "code" && q.answer !== null).map((q) => ({ question: q.stem, language: q.language ?? "text", source: q.answer!, score: q.score, max: q.maxScore })),
        followUps: report.vivas.map((v) => ({ question: v.prompt, reply: v.reply })),
      },
    };
  }
}
