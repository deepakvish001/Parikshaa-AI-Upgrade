## Problem

**For every van, return all valid entries written for its own latest date.**

## Understand The Problem

"Latest" is different for each van. We first find the date, then fetch the full rows.

- Void entries must not decide the date and must not be printed.
- `log_id` does not tell which fill is newer.

## Coming Up With The Solution

**A subquery can give a list of pairs, `(van_no, latest date)`, and `IN` can match 2 columns at once.**

Say V1 filled on 14 and 18 December, and V2 last filled on 14 December. **Why this example?** The list of latest dates is 18 and 14. If we test only `log_date`, V1's old entry of 14 December slips in. Testing the pair `(van_no, log_date)` stops it.

> **Note:** The void filter is needed twice. Inside, it picks the right date. Outside, it removes void rows that share that date.

## Writing The Solution

The first tab compares the pair with the grouped subquery. The second joins the same grouped result as a table.

[[code-tabs]]

## Testing / Reflection

On the sample the list is (V1, 8 December) and (V2, 8 December). Entries 3 and 5 match V1, and entry 4 matches V2.

> **Note:** `SELECT van_no, log_id, MAX(log_date) ... GROUP BY van_no` returns only 1 row per van, so it cannot show 2 entries of the same day.

**Time complexity:** one scan and grouping for the latest dates, one scan to match them, then a sort: about `O(n log n)`. An index on `(van_no, log_date)` helps both the grouping and the lookup.
