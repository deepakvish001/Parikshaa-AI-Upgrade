## Problem

**Merge each tower's overlapping outage records and report the number of spans, total minutes and longest span.**

## Understand The Problem

Adding up row durations counts shared minutes twice. We must first build the union of the intervals.

> **Note:** A row starts a new span only if it begins after the end of **every** earlier row, not just the previous one.

Rows without an end are ignored, touching rows merge, and quiet towers still appear.

## Coming Up With The Solution

**Why this example?** Take records 08:00-12:00, 08:30-09:00 and 10:00-10:30. The third begins after the second ends, yet it is still inside the first.

So `LAG(ended_at)` is not enough. Sort by start and keep the **running maximum** of the end over all earlier rows, the reach so far. If the current start is greater than the reach, there is a real gap. Equality means touching, so it merges.

A running sum of these gap flags numbers the spans. Group by tower and span number, take `MIN` of starts and `MAX` of ends, then summarise per tower with a `LEFT JOIN` from `towers`.

## Writing The Solution

The window frame ends at `1 PRECEDING`; including the current row would mean no start ever exceeds the reach. The second tab finds the starts and ends that no other row covers.

[[code-tabs]]

## Testing / Reflection

On T1 in sample 1 the reach at 09:30 is 09:40, so the rows merge and the span ends at 10:00. At 11:00 the reach is 10:00, so a new span begins.

**Time complexity:** sorting inside each tower gives `O(N log N)`; the sums and grouping are linear after that.
