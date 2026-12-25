## Problem

**Pair every ride with each ride you can actually catch after it.**

## Understand The Problem

One table, 2 roles: `a` is the first ride, `b` the second. The pair needs a shared city, no return to the start, and a wait in range.

> **Note:** `strftime('%s', ...)` gives text. Cast it to INTEGER before subtracting, so the intent is clear.

## Coming Up With The Solution

1. A wait of 60 minutes. **Why this example?** The normal case.
2. Arrive 23:00, leave 00:30 next day. **Why this example?** Clock times give a negative number; full timestamps give 90.
3. Pune to Goa and Goa back to Pune. **Why this example?** Cities match and time fits, yet it takes you nowhere.

**Join on the city, then judge the time on full timestamps.** A NULL arrival makes the wait NULL, so it drops out on its own. Do not filter on the second ride's arrival: it plays no part in the wait, and a ride with an unknown arrival can still be caught.

## Writing The Solution

The second tab moves the arrival forward by 45 and 240 minutes and compares text, which works because the format sorts like time.

[[code-tabs]]

## Testing / Reflection

In the first sample leg 1 reaches Goa at 12:00; only the 13:00 ride falls in range.

**Time complexity:** the join compares rides that share a city: `O(n^2)` at worst, about `O(n^2 / c)` with `c` cities and an even spread. An index on (`from_city`, `depart_at`) helps the second form jump to the time window.
