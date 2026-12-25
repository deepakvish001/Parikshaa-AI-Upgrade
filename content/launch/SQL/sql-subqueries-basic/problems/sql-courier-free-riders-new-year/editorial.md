## Problem

**List active riders who have no shift on 31 December, in either role.**

## Understand The Problem

We look for something **missing**: a rider whose id is not among the busy ids.

- Both `rider_id` and `helper_id` make a rider busy.
- Only 31 December counts.
- Both columns can hold NULL.

## Coming Up With The Solution

**Collect the busy ids, then keep riders who are `NOT IN` that list, after removing NULL from the list.**

Say the busy list is `(1, NULL)` and we ask about rider 2. **Why this example?** `2 NOT IN (1, NULL)` means `2 <> 1 AND 2 <> NULL`. The second part is unknown, so the whole test is never true. One open shift would empty your result.

> **Note:** `IN` survives a NULL in the list, `NOT IN` does not. Add `IS NOT NULL` inside the subquery whenever the column allows NULL.

## Writing The Solution

The first tab uses two `NOT IN` tests, one for each role. The second uses `NOT EXISTS`, which looks for a matching shift per rider and is not disturbed by NULL.

[[code-tabs]]

## Testing / Reflection

On the sample, the busy ids are 1 and 2. Riders 3 and 4 remain. Rider 5 is dropped as inactive.

> **Note:** A `LEFT JOIN` with `shift_date <> '2026-12-31'` is not the same thing. A busy rider with another day's shift still has a row that passes.

**Time complexity:** with `R` riders and `S` shifts, the two lists are built by scanning `shifts`, and each rider needs two quick lookups: about `O(S log S + R log S)`. The `NOT EXISTS` form with `OR` may scan the day's shifts for each rider unless indexes help.
