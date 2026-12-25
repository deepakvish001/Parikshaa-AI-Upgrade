## Problem

**Give every learner a monthly status: new, retained, reactivated or churned.**

## Understand The Problem

`churned` describes a month with **no** data for that learner, so no `GROUP BY` over `study_log` can produce it. The month has to be created first.

> **Note:** A row with 0 or NULL minutes is not activity. Filter it before anything else, including the calendar limits.

## Coming Up With The Solution

Take a learner who studies in January and then in April. **Why this example?** It needs every rule: `new` in January, `churned` in February, nothing in March, `reactivated` in April. A query that only looks at the learner's previous active row would call April retained.

The plan:

1. `active`: one row per learner and month.
2. `months`: a recursive calendar from the first active month to the last.
3. `grid`: each learner crossed with the months from their first one, LEFT JOINed to `active`.
4. `LAG` over the grid gives last month's flag.

## Writing The Solution

Keep months as the first day of the month, so the year is never lost and `date(m, '+1 month')` works across December. Then keep only rows where the learner is active now or was active last month.

[[code-tabs]]

The second approach needs no grid: label the active months, and add a `churned` row one month after any active month that has no active successor.

## Testing / Reflection

Test a month where nobody studied, a December to January step and an app-open with NULL minutes. **Time complexity:** grouping the log is `O(R log R)` for `R` rows; the grid is at most learners times months, sorted once.
