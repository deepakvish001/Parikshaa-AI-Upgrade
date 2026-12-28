/**
 * What an SQL problem is about, in the few names a learner picks from. The problems' own tags are its writers': three
 * hundred of them, many two words for one thing (`aggregation`, `aggregates`) or one trick each (`nullif-blank`). Here
 * each belongs to one topic; one that says nothing a learner would look for (`fraud`, `leap-year`) to none. The order is
 * the one they are learnt in, and each name fits the table's narrow column. sql-topics.test.ts holds every SQL problem of content/launch to at least one of these.
 */
const TOPICS: readonly (readonly [name: string, tags: string])[] = [
  ["Select and filter", "select filter filtering expressions computed-column alias pick-columns where-like where-between between-range where-and in-and-brackets where-comparison where-not where-and-or-brackets like-wildcards where-or-in integer-division compound-operator-order open-ended-range"],
  ["Sorting and limits", "sorting order-by order-by-expression multi-column-sort sort-descending sort-ascending custom-sort-order limit-offset distinct-order-limit pagination top-n offset null-ordering nulls-last"],
  ["Duplicates", "distinct computed-distinct deduplication duplicates count-distinct distinct-count distinct-before-count dedupe-before-aggregate union-dedupe keep-best-row"],
  ["NULLs", "null null-handling coalesce coalesce-default is-null three-valued-logic nullif-blank nullif-safe-divide null-safe-inequality null-safe-comparison sum-coalesce avg-ignores-null"],
  ["Text", "strings string-concatenation text-cleaning substring-split split-string count-delimiters pattern-validation build-output-string trim instr padding case-sensitivity"],
  ["Dates", "dates julianday strftime date-modifiers date-filter date-difference date-ranges date-range month-end month-arithmetic age-in-years as-of-date weekday year-boundary leap-year datetime-arithmetic time-zones group-by-month"],
  ["CASE and pivots", "conditional-logic conditional-aggregation case case-labelling pivot-case pivot-with-case conditional-percentage having-conditional-count conditional-count group-by-case bucketing tiered-pricing"],
  ["Group by", "aggregation aggregate aggregates grouping group-by statistics having min-max many-aggregates-one-row count-column weighted-average weighted-rate median percentile nearest-rank pre-aggregation two-level-aggregation aggregate-before-join group-vs-overall share-of-total compare-with-overall ratio-of-sums group-by-expression group-by-sum where-then-having having-count having-min-count group-by-count having-count-distinct group-by-columns multi-column average-of-averages per-user-average percentage max-per-group pareto"],
  ["Joins", "joins join left-join left-join-count left-join-chain left-join-calendar inner-join three-table-join self-join self-join-edges composite-key-join many-to-many link-table-self-join join-then-group join-same-table-twice range-joins range-join date-range-join as-of-join conditional-join on-vs-where fan-out keep-all-groups grid-then-left-join price-history"],
  ["Missing rows", "anti-join not-exists exists semi-join not-in-anti-join not-in-subquery relational-division for-all-groups set-equality set-containment-by-count empty-groups"],
  ["Subqueries", "subquery subqueries scalar-subquery scalar-subquery-in-having correlated-subquery in-subquery compare-with-group compare-with-group-average above-average row-value-in dominance"],
  ["CTEs", "cte ctes named-steps reuse-a-step reuse-a-cte staged-calculation query-rewrite"],
  ["Recursive queries", "recursive-cte recursion hierarchies graphs tree-closure transitive-closure shortest-path longest-path cycle-guard cycle-detection subtree-aggregate parent-pointer-walk path-building path-product bill-of-materials topological-levels connected-components termination-guard state-simulation simulation stateful-scan greedy-packing interval-expansion date-series calendar-series"],
  ["Set operations", "set-operations union union-all union-all-ledger except intersect two-way-diff two-way-difference reconciliation data-quality"],
  ["Window functions", "window-function window-functions lag lead lead-lag change-detection compare-with-previous period-over-period gaps-between-events carry-forward threshold-crossing sequential-state latest-state first-violation-per-group"],
  ["Ranking", "ranking rank dense-rank row-number ntile percent-rank rank-change rank-aggregated-totals aggregate-then-rank rank-one-most-periods top-n-per-group top-1-per-group top-n-distinct-values nth-highest-per-group first-and-last-per-group first-per-group latest-row-per-group latest-per-group latest-row ties tie-break ordering-ties"],
  ["Running totals", "running-total running-sum running-count running-max running-minimum window-frame range-frame rows-frame range-peers frames moving-average moving-window signed-ledger fifo-allocation"],
  ["Gaps and intervals", "gaps-and-islands overlapping-intervals interval-overlap calendar-fill sweep-line sessionisation sessionization scd-type-2"],
  ["Cohorts and funnels", "cohort-retention cohort retention churn funnel ordered-funnel drop-off attribution last-touch"],
];

/** Every topic's name, in the order they are learnt in. */
export const SQL_TOPICS: readonly string[] = TOPICS.map(([name]) => name);

const TOPIC_OF: ReadonlyMap<string, string> = new Map(TOPICS.flatMap(([name, tags]) => tags.split(" ").map((tag) => [tag, name] as const)));
/** The topic a tag belongs to, if it names one. */
export const sqlTopicOf = (tag: string): string | undefined => TOPIC_OF.get(tag.toLowerCase());

/** Half the bank has a NULL to mind somewhere and says so among its last tags. It is what a problem is about only near the front. */
const MINDS_NULL = "null-handling";

/** An SQL problem's topics, each once, what it is mostly about first: its tags come in that order. */
export function sqlTopicsOf(tags: readonly string[]): readonly string[] {
  const own = tags.filter((tag) => tag !== "sql");
  const kept = own.filter((tag, i) => tag !== MINDS_NULL || i < 2);
  return [...new Set(kept.flatMap((tag) => sqlTopicOf(tag) ?? []))];
}
