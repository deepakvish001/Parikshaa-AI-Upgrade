## Problem

We need the courses whose completion rate is strictly below the rate of the whole app.

## Understand The Problem

There are 2 levels of numbers: 1 rate per course, and 1 rate for everything. The second one is **total completed / total enrolled**, so a big course counts for more than a small one.

**Why this example?** The courses have different sizes, so you can see that the platform rate, 5 of 12, comes from the totals.

> **Note:** A plain average of the 3 course rates is a different number. It gives every course the same weight.

## Coming Up With The Solution

Split the query into named steps:

1. `per_course`: enrolled and completed for each course. `COUNT(completed_on)` counts only non-NULL dates.
2. `platform`: the sum of `per_course`. We reuse the step instead of scanning `enrolments` in a new way.
3. Cross join the 1 platform row and keep the weaker courses.

A course with no enrolments never enters `per_course`, so it cannot be listed. A course that nobody completed stays, with `completed` = 0.

To compare 2 fractions, cross-multiply: `completed * total_enrolled < total_completed * enrolled`. It uses integers only, so there is no rounding trouble when a course is exactly at the platform rate.

## Writing The Solution

The first tab uses the step twice. The second puts the totals on each row with `SUM() OVER ()`.

[[code-tabs]]

## Testing / Reflection

Test a course with no enrolments, a course with 0 completions, a course exactly at the platform rate and only 1 course (it equals the platform, so no rows).

**Time complexity:** grouping `N` enrolments is `O(N log N)`; summing, joining and sorting `C` courses is `O(C log C)`.

> **Note:** Round only for display. Filter and sort on the exact values.
