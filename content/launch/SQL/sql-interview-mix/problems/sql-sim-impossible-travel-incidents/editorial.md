## Problem

**Find impossible jumps between neighbouring pings of a SIM, and merge jumps that touch into incidents.**

## Understand The Problem

Three ideas are stacked: compare each ping with the one before it, look up the city pair in either direction, then group consecutive flags.

> **Note:** Filter the unknown towers before using `LAG`. Otherwise a NULL row sits between two cities and hides the jump.

## Coming Up With The Solution

Take Bengaluru 09:00, Delhi 09:40, Mumbai 10:10. Both steps are impossible and share the Delhi ping. **Why this example?** It must be one incident of 3 pings, not two of 2.

Number the known pings per SIM with `ROW_NUMBER`, and get the previous city and time with `LAG`. Join `city_gap` on `MIN` and `MAX` of the two names, which gives the stored order. Among flagged steps, `rn - ROW_NUMBER()` is the same for consecutive ones: gaps and islands. An incident starts one ping before its first flagged step.

## Writing The Solution

The second tab finds the previous ping with a subquery and opens a new chain whenever a step is possible; chains with 2 or more pings are incidents.

[[code-tabs]]

## Testing / Reflection

In the first sample, the last Mumbai ping is in no incident.

**Time complexity:** `O(N log N)` for the sorts and windows, plus one index lookup in `city_gap` per step.

**Common mistakes:** `<=` instead of `<`, looking up the pair in one direction only, and grouping incidents by date.
