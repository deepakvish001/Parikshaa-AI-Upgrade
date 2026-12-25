## Problem

**Report seasons where a package costs more than it did exactly one year earlier.**

## Understand The Problem

The old and new price live in different rows. So the table plays 2 roles: `n` for the new season and `o` for the old one.

> **Note:** "Previous season" here means `season_year - 1`, not "the last row we happen to have".

## Coming Up With The Solution

1. GOA has 2025 and 2026. **Why this example?** The plain pair.
2. A package with 2022 and 2024 only. **Why this example?** The rows are neighbours, but the years are not.
3. A price that is NULL. **Why this example?** An unknown price cannot prove a rise; `>` with NULL is never true.

**The join condition is the whole definition of a pair:** same package, year minus 1. An inner join already drops rows with no partner, so a package in its first season never shows up, and neither does the first season after a break. The `WHERE` then keeps only true rises; an equal or lower fare is filtered out.

## Writing The Solution

Join, filter the rises, sort. The second tab uses `LAG`, which needs the extra year check.

[[code-tabs]]

## Testing / Reflection

In the first sample `n` = (GOA, 2026) finds `o` = (GOA, 2025): 19500 > 18000, so the rise is 1500. KER fails the filter and LEH finds no partner.

> **Note:** Before trusting the output, check one row by hand and one package with a gap.

**Time complexity:** the primary key on (`package_code`, `season_year`) lets each of the `n` rows find its partner in `O(log n)`, so the join is `O(n log n)`.
