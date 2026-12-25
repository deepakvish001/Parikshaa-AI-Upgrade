## Problem

**Split each user's events wherever the silence is longer than 30 minutes, then count the pieces and find the longest.**

## Understand The Problem

A session is not a fixed block of time. It lasts as long as the user keeps coming back within 30 minutes, so it can run for hours.

> **Note:** Exactly 1800 seconds does not split. The test for "same session" is `<= 1800`.

## Coming Up With The Solution

Say the events are 23:50, 00:05 and 00:20. **Why this example?** It crosses midnight and two clock half hours, yet each gap is 15 minutes, so it is one session of 1800 seconds. Only the gap to the previous event matters. Mark each event with 1 if it starts a session and 0 if not; a running total of the marks then gives every session its own number.

## Writing The Solution

Turn times into whole seconds with `strftime('%s', ...)`, so the boundary is exact. `LAG`, partitioned by user, gives the previous time; for the first event it is NULL, and the `CASE` falls to 1. A running `SUM` numbers the sessions. Group by user and number, then by user.

[[code-tabs]]

## Testing / Reflection

Test a gap of 30 minutes and one of 30 minutes and 1 second, two users active at once, several events in one second and a lost clock. NULL rows must be removed first, or they become extra events. **Time complexity:** the window sorts dominate, `O(N log N)` for `N` events.
