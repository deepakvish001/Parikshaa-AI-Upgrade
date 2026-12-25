## Problem

**Find which station, or stations, had the highest monthly rainfall in the largest number of months.**

## Understand The Problem

There are three questions stacked on each other: how much fell, who won each month, and who won most often.

- Ties can happen twice: inside a month and in the final count.
- A fully dry month crowns nobody.

> **Note:** Group by year and month together. July 2025 and July 2026 are different contests.

**Why this example?** Ambari needs two readings added to win June, so comparing single readings would give a wrong winner.

## Coming Up With The Solution

First, `SUM(rain_mm)` for each station and `strftime('%Y-%m', read_on)`.

Second, rank inside each month. `RANK` gives 1 to every station level at the top, while `ROW_NUMBER` would pick one of them by chance. Drop totals that are not above 0 first; a NULL total fails that test as well.

Third, count the first places of each station. Keep every station whose count equals the maximum count. A `LIMIT 1` here would hide a joint winner.

The second tab finds each month's maximum and joins back to it.

## Writing The Solution

Three blocks: `monthly`, `placed`, `wins`. The final query adds the name and applies the maximum. `MIN` and `MAX` work on `'2026-07'` text because it sorts like time.

[[code-tabs]]

## Testing / Reflection

Try a shared month, a shared final count, a dry month and the same month in two years.

**Time complexity:** with `N` readings, grouping and ranking cost `O(N log N)`.

**Takeaway:** ask about ties at every level, not only at the last one.
