## Problem

**Fill a full chart of destinations and months, zeros included.** Joining only the data we have can never show a month with nothing in it.

## Understand The Problem

Each output row is a pair (destination, month). Three things can be missing: a pair may have no tour, a tour may have no booking, and a tour may have only cancelled bookings.

> **Note:** The last two must give the same answer: the tour counts as a departure and as an empty one.

## Coming Up With The Solution

1. Coorg in April has no tour. **Why this example?** The row must still exist, so `CROSS JOIN` builds the grid first.
2. A tour with 2 active bookings. **Why this example?** It makes 2 joined rows, so tours need `COUNT(DISTINCT ...)`.
3. A tour whose only booking is cancelled. **Why this example?** A `WHERE` on `cancelled_on` would delete it.

**Every condition about the optional table goes in `ON`.** The second `JOIN` must be `LEFT` too: an inner join there undoes the first one.

## Writing The Solution

Grid, tours of that month, active bookings, then group by the pair. The second tab summarises each tour first.

[[code-tabs]]

## Testing / Reflection

In the first sample Coorg in March joins tours 11 and 12; booking 103 fails the `ON`, so travellers are 4 + 2 = 6.

**Time complexity:** the grid has `D·M` rows. Without a helpful index, each scans the `T` tours, then bookings are matched through a lookup and grouped, about `O(D·M·T + B log B)`. Matching a date range instead of `substr` lets an index on `(dest_id, start_date)` help.
