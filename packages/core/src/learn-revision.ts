/** Days that must pass before solving the same problem again counts as revision. */
export const REVISION_GAP_DAYS = 7;
/** How many times one problem can count as revision. */
export const REVISION_MAX = 3;

/** Whether an accepted answer at `at` counts as revision, given the times (ISO) of the same learner's earlier accepted answers to that problem. */
export function revisionCounts(acceptedBefore: readonly string[], at: string): boolean {
  const gap = REVISION_GAP_DAYS * 86_400_000;
  const times = acceptedBefore.map((t) => Date.parse(t)).sort((a, b) => a - b);
  const last = times.at(-1);
  if (last === undefined || Date.parse(at) - last < gap) return false;
  let counted = 0;
  for (let i = 1; i < times.length; i += 1) if (times[i]! - times[i - 1]! >= gap) counted += 1;
  return counted < REVISION_MAX;
}
