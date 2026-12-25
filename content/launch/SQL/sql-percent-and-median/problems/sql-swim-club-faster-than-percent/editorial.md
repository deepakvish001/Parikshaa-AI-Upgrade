## Problem

**For each timed swimmer, find what percent of the other swimmers in the age group were slower.**

## Understand The Problem

The count is of strictly slower rivals, the total is everyone else in the group, and each swimmer appears once with a best time.

> **Note:** Define both halves of a "beats X%" figure: who counts as beaten, and whether you yourself are in the total.

## Coming Up With The Solution

**Why this example?** With five swimmers and no dead heat the steps are 100, 75, 50, 25 and 0, easy to check by hand.

Sort a group from **slowest to fastest**. Then `RANK() - 1` is the number of rows strictly before you, which is exactly the slower swimmers. Tied swimmers share a rank, so neither counts the other.

Sorting the other way and taking `n - rank` would count your equals as beaten.

## Writing The Solution

Reduce to one best time per swimmer first. Divide by `n - 1`, wrapped in `NULLIF` so a lone swimmer gets NULL instead of a division by zero. This is the same figure as `PERCENT_RANK` on the reversed order, but `PERCENT_RANK` gives 0 for a lone swimmer. The second tab counts slower rivals with a self-join.

[[code-tabs]]

## Testing / Reflection

Try dead heats, everyone level (all 0.0), a group of one, repeat swims and disqualifications.

**Time complexity:** grouping plus a sort per group, `O(N log N)`; the self-join is quadratic in group size.

**Common mistakes:** `DENSE_RANK`, which skips no places after a tie, and ranking swims instead of swimmers.
