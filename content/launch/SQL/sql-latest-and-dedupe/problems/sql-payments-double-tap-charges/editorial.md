## Problem

Remove repeat taps, where "repeat" is measured from the last charge that was kept.

## Understand The Problem

The rule is a chain of decisions. In the case 0, 90, 180, 270 every charge is close to the one before it, yet 2 are kept. So no single comparison of neighbours can give the answer.

**Why this example?** It shows that card, merchant and amount all take part in the match.

> **Note:** A NULL card matches nothing. Put each such charge in a group of its own.

## Coming Up With The Solution

First build the groups and number the charges in them by time, then id. `DENSE_RANK()` over the three columns gives a group number; an extra `CASE` term separates NULL cards.

Then walk each group with a recursive CTE. It carries the id and time of the last kept charge. For the next row: within 120 seconds, it inherits them; later than that, it becomes the new kept charge. At the end, rows with the same carried id are one real charge and its repeats.

Recursion ends because the row number rises on every step.

## Writing The Solution

The first tab walks every row. The second jumps from one kept charge straight to the next, and derives the counts from the row numbers.

[[code-tabs]]

## Testing / Reflection

Test exactly 120 and 121 seconds, a long chain, 2 charges in one second, NULL cards and a pair across midnight.

**Time complexity:** sorting `N` charges is `O(N log N)`; the walk visits each charge once when the join is indexed.

> **Note:** Fixed windows counted from the first charge look similar but drift from the rule after the first gap.
