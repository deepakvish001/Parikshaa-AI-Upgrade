## Problem

**For each plan and day, find the highest number of streams playing at once and the first moment it happened.**

## Understand The Problem

The count changes only when a stream starts or ends, so those are the only moments worth looking at.

> **Note:** With half-open intervals, at the same second apply ends before starts.

Skips are dropped, a NULL plan becomes `free`, and a stream that closes at midnight stays with its start date.

## Coming Up With The Solution

**Why this example?** Picture one long stream with three short ones inside it, one after another. It overlaps three others, yet only 2 ever play together. Counting overlaps per stream is therefore wrong.

Turn each stream into two events: +1 at the start and -1 at the end. A running sum over events in time order is the number playing. Order by time, then by the change, so -1 comes first. Then keep, per plan and day, the row with the largest sum and the earliest time.

## Writing The Solution

Use `UNION ALL`: two streams starting in the same second are two events, and `UNION` would merge them. Both events carry the start date. The second tab counts, at every start, the streams already running.

[[code-tabs]]

## Testing / Reflection

For premium in sample 1 the sum goes 1, 2, 3, 2, 1, 0, 1, 0. The peak 3 is first seen at 20:20.

**Time complexity:** There are `2N` events to sort within their groups, so `O(N log N)`. The second method compares pairs and can reach `O(N^2)` in a busy group.
