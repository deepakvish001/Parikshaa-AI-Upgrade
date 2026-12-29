import type { HireApi, JobSummary, PipelineRow, Round, RoundKind } from "./hire-api.ts";

/** Someone standing in a round, with their job and that round. */
export interface Standing extends PipelineRow {
  readonly job: JobSummary;
  readonly round: Round;
}
/**
 * Everyone standing in rounds of these kinds, over every job. The server lists applicants by job and round, so each job
 * that has or had someone is asked for each such round.
 */
export async function everyoneIn(api: HireApi, kinds: readonly RoundKind[]): Promise<{ readonly people: readonly Standing[]; readonly more: number }> {
  const jobs = (await api.jobs()).filter((j) => j.active > 0 || j.hired > 0);
  const lists = await Promise.all(
    jobs.map(async (job) => {
      const rounds = (await api.job(job.id)).rounds.filter((r) => kinds.includes(r.kind));
      return Promise.all(
        rounds.map(async (round) => {
          const { rows, total } = await api.pipeline(job.id, { round: round.id });
          return { people: rows.map((row): Standing => ({ ...row, job, round })), left: Math.max(0, total - rows.length) };
        }),
      );
    }),
  );
  const all = lists.flat();
  return { people: all.flatMap((l) => l.people), more: all.reduce((n, l) => n + l.left, 0) };
}
