## Problem

**Number each user's sessions, then give every order to its last eligible campaign touch.**

## Understand The Problem

There are two separate windows. A session is a chain of events with small gaps, and it can last far longer than 30 minutes. The 24 hour window is measured from the order backwards. A touch qualifies through either one.

> **Note:** An untracked touch has a NULL campaign. It does not wipe out an earlier named touch.

## Coming Up With The Solution

A user taps a push at 09:00 and keeps browsing until ordering at 10:30, with an event every 30 minutes. **Why this example?** The touch is 90 minutes old, yet it is still the same session, because no single gap is more than 30 minutes. Comparing the touch time with the order time cannot tell you that.

The steps:

1. Turn times into seconds.
2. `LAG` flags a session start, and a running `SUM` of flags numbers the sessions.
3. LEFT JOIN each order to the touches it is allowed to have.
4. `ROW_NUMBER` by time, then `event_id`, keeps the winner.

## Writing The Solution

Every condition on the touch stays in the `ON` clause, so an order with no eligible touch survives with NULLs and becomes `'none'`.

[[code-tabs]]

The second approach picks the winning touch id with a correlated subquery and joins back to read its name.

## Testing / Reflection

Test a gap of exactly 30 minutes, a touch exactly 24 hours old, two touches in one second and a user with no touch. **Time complexity:** sorting is `O(N log N)` for `N` events; the join costs each order times that user's touches, so an index on `user_id` matters.
