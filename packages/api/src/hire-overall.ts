import type { RoundKind } from "@parikshaa/store";

/**
 * An applicant's marks over the whole job (docs/HIRE-V2.md §6; H5b): the mean
 * of the rounds that have a score, each by its weight. A company sets a
 * round's weight in its settings; otherwise these. Whether they are who they
 * say stands beside it, never in it.
 */
export const DEFAULT_WEIGHTS: Readonly<Partial<Record<RoundKind, number>>> = { screen: 20, assessment: 40, ai_interview: 20, interview: 20 };

export const weightOf = (round: { readonly kind: RoundKind; readonly config: Readonly<Record<string, unknown>> }): number => {
  const set = round.config["weight"];
  return typeof set === "number" ? set : (DEFAULT_WEIGHTS[round.kind] ?? 0);
};

/** Out of 100, or null until some round that counts has a score. `screenScore`: the AI's reading of the resume, which is the screening round's. */
export function overall(
  rounds: readonly { readonly id: string; readonly kind: RoundKind; readonly config: Readonly<Record<string, unknown>> }[],
  scoreOf: (roundId: string) => number | null | undefined,
  screenScore: number | null,
): number | null {
  let sum = 0;
  let weights = 0;
  for (const r of rounds) {
    const score = scoreOf(r.id) ?? (r.kind === "screen" ? screenScore : null);
    const weight = weightOf(r);
    if (score == null || weight === 0) continue;
    sum += score * weight;
    weights += weight;
  }
  return weights === 0 ? null : Math.round((sum / weights) * 10) / 10;
}
