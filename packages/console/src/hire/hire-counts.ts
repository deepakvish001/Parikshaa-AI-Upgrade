import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { HireApi, JobSummary, Pipeline, PipelineRow, RoundKind } from "./hire-api.ts";
import { useHire } from "./hire-kit.tsx";
import { waitsForTeam } from "./hire-words.ts";

/**
 * What waits for the company, over its jobs. The server counts applicants by round, not by who is waited for, so each
 * going job's pipeline is read: the same reading the job's own page uses, kept a minute.
 */

/** The most jobs read at once for these counts: those with the most people in them. */
export const MOST_JOBS = 12;
export const pipelineKey = (jobId: string) => ["hire", "pipeline", jobId, {}] as const;

/** Every application of a job: the server gives a thousand at a time. */
export async function wholePipeline(api: Pick<HireApi, "pipeline">, jobId: string): Promise<Pipeline> {
  const first = await api.pipeline(jobId);
  const rows = [...first.rows];
  while (rows.length < first.total) {
    const next = (await api.pipeline(jobId, { offset: rows.length })).rows;
    if (next.length === 0) break;
    rows.push(...next);
  }
  return { ...first, rows };
}

export type WaitingFor = "read" | "send_test" | "test" | "send_interview" | "interview" | "review" | "offer";
export const WAITING: readonly WaitingFor[] = ["read", "send_test", "test", "send_interview", "interview", "review", "offer"];
/** What an application waits for the company to do; null when it is the candidate's turn, or over. */
export function waitingFor(row: Pick<PipelineRow, "status" | "current">, kind: RoundKind | undefined): WaitingFor | null {
  if (kind === undefined || !waitsForTeam(row, kind)) return null;
  const over = row.current !== null && ["done", "abandoned"].includes(row.current.status);
  switch (kind) {
    case "screen":
      return "read";
    case "assessment":
      return over ? "test" : "send_test";
    case "ai_interview":
    case "interview":
    case "final_check":
      return over ? "interview" : "send_interview";
    case "review":
      return "review";
    case "offer":
      return "offer";
  }
}
/** A person has looked, or there is nothing to look at. */
export const hasOpenSigns = (row: Pick<PipelineRow, "status" | "integrity">): boolean => row.status === "active" && row.integrity.verdict === null && (row.integrity.level === "review" || row.integrity.level === "high");
export const kindIn = (p: Pick<Pipeline, "job">, roundId: string | null): RoundKind | undefined => p.job.rounds.find((r) => r.id === roundId)?.kind;
export const waitingRows = (p: Pipeline): readonly PipelineRow[] => p.rows.filter((r) => waitingFor(r, kindIn(p, r.roundId)) !== null);

export interface Going {
  readonly pipelines: ReadonlyMap<string, Pipeline>;
  readonly pending: boolean;
  readonly error: unknown;
  /** Some jobs were left out: there are more than are read at once. */
  readonly more: boolean;
}
export function useGoing(jobs: readonly JobSummary[] | undefined): Going {
  const { api } = useHire();
  const cache = useQueryClient();
  const going = (jobs ?? []).filter((j) => j.active > 0).sort((a, b) => b.active - a.active);
  const ids = going.slice(0, MOST_JOBS).map((j) => j.id);
  // One query for them all, not `useQueries`: that one moves the query library's parts into the console's entry chunk.
  const read = useQuery({
    queryKey: ["hire", "going", ids],
    enabled: jobs !== undefined,
    staleTime: 60_000,
    queryFn: async () => {
      const out = await Promise.allSettled(ids.map((id) => wholePipeline(api, id)));
      const pipelines = out.flatMap((o) => (o.status === "fulfilled" ? [o.value] : []));
      for (const p of pipelines) cache.setQueryData(pipelineKey(p.job.id), p);
      return { pipelines: new Map(pipelines.map((p) => [p.job.id, p] as const)), error: out.find((o) => o.status === "rejected")?.reason as unknown };
    },
  });
  return {
    pipelines: read.data?.pipelines ?? new Map<string, Pipeline>(),
    pending: read.data === undefined && read.error === null,
    error: read.data?.error ?? read.error,
    more: going.length > MOST_JOBS,
  };
}
