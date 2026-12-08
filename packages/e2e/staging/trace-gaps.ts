/**
 * The DSA problems whose editorial dry run the trace harness does not build yet, so staging serves fewer of their dry
 * runs than the repository lists, and shows the rest as alt text: content the owner fixes (docs/learn/launch/
 * CONTENT-TODO.md, Kaam 3, the harness's list of 4 Dec 2026), and `fibonacci-at-huge-n`, whose caption holds `[[`,
 * which the guard refuses (tracker 142v). About 28 of S0-S5's 1,672.
 *
 * T3 (judge.staging.ts), asked to expect dry runs (STAGING_EXPECT_VISUALS=1), fails a problem that serves fewer than
 * the repository's unless it is listed here: then it is a finding. Take a slug off once its fix is imported and its
 * dry run is served; one left on after that only makes T3 less strict for it.
 */
export const TRACE_GAPS: ReadonlySet<string> = new Set([
  "prime-check-flag",
  "armstrong-number-check",
  "mess-bill-split",
  "test-case-budget",
  "erase-while-walking",
  "merge-two-sorted-lists",
  "running-median-sets",
  "window-max-multiset",
  "rotate-queue-k",
  "undo-typing-stack",
  "spiral-kth-cell",
  "cryptarithm-solver",
  "longest-simple-path-grid",
  "book-trolley-thickest",
  "tray-stack-height",
  "coach-running-middle-score",
  "rangoli-colour-pair-points",
  "village-tank-best-spots",
  "token-machine-repeat",
  "count-smaller-to-right",
  "merge-two-queues",
  "board-pointer-drill",
  "gullak-swap-days",
  "mess-line-about-turn",
  "toy-train-coupling",
  "laddoo-box-lightest",
  "scorer-undo-redo",
  "closest-equal-teams",
  "fibonacci-at-huge-n",
]);
