## Problem

**List every bill that was paid, or is still waiting, beyond 7 days after its due date, and say by how many days.** The unpaid ones are measured up to 15 April 2026.

## Understand The Problem

Two bills can be due on the same day and end differently, so each row needs its own two dates:

- the last safe day, `due_on` plus 7 days;
- the day we count to, which is `paid_on`, or the report date when there is no payment.

> **Note:** A comparison with NULL is never true. `paid_on > last_day` quietly drops the bills the recovery team needs most.

**Why this example?** A payment exactly on the last safe day and one a day later sit on the two sides of the rule.

## Coming Up With The Solution

ISO dates compare correctly as text, so `>` works on them. Subtraction does not: `'2026-04-10' - '2026-04-01'` reads only the leading year of each and gives 0. Subtracting day-of-month numbers is no better, because 2 April minus 30 March becomes negative.

SQLite has two tools for this. `date(due_on, '+7 days')` moves across month ends on its own. `julianday(d)` turns a date into a day number, so a difference of two of them is a count of days.

Fill the missing payment with `COALESCE`, keep rows where the end date is after the safe day, and subtract.

You can also subtract first: count days from `due_on`, keep gaps above 7, and take 7 away.

## Writing The Solution

A small `WITH` block names both dates once, which keeps the filter and the subtraction readable.

[[code-tabs]]

## Testing / Reflection

Test a grace week that crosses February in 2026 and in 2024, an unpaid bill not yet late, and two bills with equal delay.

**Time complexity:** one scan of `N` bills, then a sort of the late ones, `O(N log N)`.

**Takeaway:** move dates with modifiers, measure them with `julianday`, and decide what a missing date means before you compare.
