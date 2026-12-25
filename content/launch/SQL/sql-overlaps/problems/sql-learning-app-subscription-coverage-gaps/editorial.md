## Problem

**List, per learner, every run of days between joining and the report date that no subscription covers.**

## Understand The Problem

We are asked for the holes in a union of date ranges, inside a window.

> **Note:** Dates here are inclusive, so a plan ending on the 10th and one starting on the 11th leave no hole.

An open end runs to the report date, later plans are irrelevant, and overlaps must not create false holes.

## Coming Up With The Solution

**Why this example?** A 25-day plan holding a 3-day one, followed by another plan: comparing with the previous end alone would invent a hole after the short plan.

So track the furthest end over all earlier plans. A hole exists when the next start is later than that end plus one day.

Holes before the first plan and after the last one have no neighbour. Add two markers per learner: a one-day piece on the day before joining, and one on the day after the report date. Now every hole lies between two pieces, even for a learner with no plan.

## Writing The Solution

Clip each end with `MIN(COALESCE(ends_on, report_date), report_date)` and skip plans that start later. The frame stops at `1 PRECEDING`. The second tab instead tests each possible first day of a hole.

[[code-tabs]]

## Testing / Reflection

Learner 1 in sample 1: the pieces reach 31 October, then 10, 15 November and the report date. Holes appear before the 4th and the 20th: 3 and 4 days.

**Time complexity:** with `N` pieces the window sort is `O(N log N)`. The second method does a lookup per candidate and needs an index on `learner_id` to stay fast.
