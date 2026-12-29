import type { HireApi, InRounds, PipelineRow, Round, RoundKind } from "./hire-api.ts";

/** Someone standing in a round, with their job and that round. */
export interface Standing extends PipelineRow {
  readonly job: InRounds["jobs"][number];
  readonly round: Round;
}
/** Everyone standing in rounds of these kinds, over every job; `more`: how many the server left out. */
export async function everyoneIn(api: HireApi, kinds: readonly RoundKind[]): Promise<{ readonly people: readonly Standing[]; readonly more: number }> {
  const { total, jobs, rows } = await api.inRounds(...kinds);
  const people = rows.flatMap((row): Standing[] => {
    const job = jobs.find((j) => j.id === row.jobId);
    const round = job?.rounds.find((r) => r.id === row.roundId);
    return job === undefined || round === undefined ? [] : [{ ...row, job, round }];
  });
  return { people, more: total - rows.length };
}
