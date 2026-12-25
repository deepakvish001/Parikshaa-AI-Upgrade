## Problem

**Turn one row per finish into one row per house with `gold`, `silver` and `bronze` columns.**

In the sample Red leads with 2 gold. Blue and Green are level on all three medals, so Blue comes first by name.

## Understand The Problem

> **Note:** Turning row values into columns is called a pivot. The row says which medal; the result wants a column for each.

- **Rows of the answer:** every house, medals or not.
- **Columns:** positions 1, 2 and 3.
- **NULL position:** no medal, but the house still took part.

## Coming Up With The Solution

Take a house with one winner and one disqualified runner. It should show 1, 0, 0.

**Why this example?** Each medal column must look at all rows of the house and count only its own kind. The disqualified row matches none, and a house with only such rows must still appear.

So group by `house`, and give each column its own `CASE`. For gold, a row is worth 1 if `position = 1` and 0 otherwise. `SUM` adds those up. NULL is not equal to 1, so it takes the `ELSE`.

> **Note:** A `WHERE position <= 3` looks tidy, but it removes whole houses before they are grouped.

## Writing The Solution

Three similar expressions, one `GROUP BY`, and a four-part `ORDER BY`. The second tab uses `COUNT` over a `CASE` with no `ELSE`, which gives the same numbers.

[[code-tabs]]

## Testing / Reflection

Check a house with no medal (0, 0, 0), shared first places (both count) and a house with one gold against another with many silvers (gold wins).

**Time complexity:** one scan with a grouping, about `O(n log n)`; the last sort has one row per house.

**Common mistakes:** filtering in `WHERE`; `SUM` without `ELSE 0`; ranking by total medals; forgetting the name as the final tie-break.
