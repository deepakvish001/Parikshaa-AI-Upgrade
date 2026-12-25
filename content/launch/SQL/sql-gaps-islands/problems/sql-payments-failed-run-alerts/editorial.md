## Problem

**List every stretch of 3 or more failed payments per merchant, in time order, where only a success can end a stretch.**

## Understand The Problem

The order is `created_at`, then `txn_id`. Ids are not handed out in time order, so sorting by id alone is wrong, and ties in the same second need the id. Pending payments are invisible.

> **Note:** "Ignored" and "breaks the run" are very different rules for a NULL status. Read which one is meant.

## Coming Up With The Solution

Take the order `F F P F S F`. **Why this example?** It has a pending row inside a run and a success after it: the answer is one run of 3, and the last failure stands alone.

Number the successes as they pass. Every failure between two successes sees the same running count, so `(merchant_id, successes)` names the island. The count must be per merchant, or another shop's success cuts your run.

The ends of the run are positions, not smallest and largest ids. Keep each row's position, take `MIN` and `MAX` of it, then join back to read the two ids.

## Writing The Solution

`marked` drops pending rows and adds the label and position; `runs` groups the failures; the final query fetches names and ids. The second tab uses the difference of two row numbers instead.

[[code-tabs]]

## Testing / Reflection

In the first sample, Chai Adda has one run of 4. Book Nook's success splits 2 failures from 1. Gym Bro's four share a second and follow their ids.

**Time complexity:** the window sorts each merchant's payments, `O(N log N)`; grouping and the joins back are no more than that.

**Common mistakes:** ordering by id, letting NULL end a run, `> 3` for "3 or more", and forgetting `PARTITION BY`.
