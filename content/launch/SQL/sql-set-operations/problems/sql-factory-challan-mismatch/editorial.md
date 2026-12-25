## Problem

**Compare the store register with the supplier statements, in both directions, and report the left-over copies.**

## Understand The Problem

- A line is the 3 values `supplier_id`, `challan_no`, `qty`.
- Copies matter. 3 copies against 1 leaves 2.
- NULL quantity matches NULL quantity.

## Coming Up With The Solution

**Why this example?** The store has a line 3 times and the statement 1 time. `store EXCEPT statement` returns nothing, because the line exists on the other side. The 2 extra copies are lost.

`EXCEPT` answers "is this line there at all?". We need "how many times?". **So give each store line +1 and each statement line -1, stack them with `UNION ALL`, and add up per line.** A sum of 0 means the line pairs off. A positive sum is left over in the store, a negative one in the statement.

> **Note:** `GROUP BY` puts all NULL quantities in one group, which is exactly the NULL rule we need.

## Writing The Solution

One CTE stacks both sides, `HAVING` drops the balanced lines, and `ABS` gives the number of copies. The second tab numbers the copies with `ROW_NUMBER`, so that `EXCEPT` can tell them apart.

[[code-tabs]]

## Testing / Reflection

In the first sample, `CH-101` sums to 1 - 1 = 0 and disappears. `CH-102` gives 2 groups, because 25 and 30 are different lines.

**Time complexity:** both tables are read once and grouped, about `O((s + t) log(s + t))` for `s` store lines and `t` statement lines. The `NOT EXISTS` style would need an index to avoid `O(s · t)`.

> **Note:** A two-way comparison needs one test with repeated lines and one with NULLs.
