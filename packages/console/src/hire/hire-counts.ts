import type { HireApi, Pipeline, PipelineRow, RoundKind, WaitingFor } from "./hire-api.ts";
import { waitsForTeam } from "./hire-words.ts";

/** Who waits for the company in one job's pipeline, by the same rule as the server's counts (api hire-pipeline.ts `askOf`; B43). */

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
