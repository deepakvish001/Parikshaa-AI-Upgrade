## Problem

**List the admissions that happened within 30 days of the same patient going home.**

## Understand The Problem

We only need to know that an earlier stay **exists**. We do not need any column from it.

> **Note:** The gap starts at the earlier **discharge**, not at the earlier admission.

## Coming Up With The Solution

1. A patient with 2 recent stays before today's. **Why this example?** A join repeats the row, `EXISTS` does not.
2. A first stay of 10 weeks, then a return after 5 days. **Why this example?** Admission dates are far apart, yet it is a bounce-back.
3. A day-care stay: in and out on the same day. **Why this example?** It would match itself without `p.stay_id <> s.stay_id`.

A NULL `discharged_on` fails both date tests, so open stays drop out on their own.

## Writing The Solution

The first query uses `EXISTS`. The second joins and then removes repeats with `DISTINCT`.

[[code-tabs]]

## Testing / Reflection

In the sample, stay 2 finds stay 1, which ended 18 days earlier. Stay 4 finds only a stay that ended 73 days earlier.

The time complexity with an index on `(patient_id, discharged_on)` is about `O(n log n)` for `n` stays. Without it, each check may scan the table.

**Common mistakes:** a join without `DISTINCT`; comparing admission dates; matching patients by name.

**Follow-up:** to show how many days passed since the last discharge, take `MAX(discharged_on)` of the matching stays in a second subquery and subtract it with `julianday`.
