## Problem

**For every doctor, count the prescriptions written and the ones the pharmacy never handed out.**

## Understand The Problem

The data is a chain: doctor, prescription, dispensing. Each step can have no row, and the last step can have many.

> **Note:** Before counting after a join, say what one row of the joined result means. Here it can be one part of one prescription.

## Coming Up With The Solution

1. A doctor with no prescription. **Why this example?** The doctor must stay, with 0 and 0.
2. A prescription given in 3 parts. **Why this example?** It makes 3 rows but is 1 prescription.
3. A prescription whose only pack was returned. **Why this example?** It was not given in the end.

A returned pack must not match, so `returned = 0` goes in `ON`. An unmatched prescription then shows NULL in `dispense_id`: an anti join inside the chain. Both numbers count distinct `rx_id` values, one for all rows and one only for the NULL rows.

## Writing The Solution

The second query makes one row per prescription first, so no `DISTINCT` is needed.

[[code-tabs]]

## Testing / Reflection

In the sample, Rao has 3 rows. Only the ORS row has a dispensing, so `written` is 3 and `not_given` is 2. Usha has one all-NULL row: `rx_id` is NULL, and `COUNT(DISTINCT ...)` skips NULL.

The time complexity is index lookups along the chain, then sorting for the grouping and the distinct counts, about `O(n log n)` for `n` joined rows.

**Common mistakes:** `COUNT` without `DISTINCT`; forgetting `returned`; testing `returned` in `WHERE`.
