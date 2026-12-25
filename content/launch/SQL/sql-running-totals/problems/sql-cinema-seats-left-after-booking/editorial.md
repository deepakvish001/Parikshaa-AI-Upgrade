## Problem

**After each booking entry, show how many seats of that show are still free.**

## Understand The Problem

The number depends on history: everything booked for **this show** before now, plus the current entry. A negative `seats` value gives seats back, so the free count can rise.

> **Note:** Time order is `booked_on`, then `booking_id`. The id alone is not time: a late upload has a big id and an old date.

## Coming Up With The Solution

**Why this example?** A show has 116 seats free, then booking 2 (6 seats) and booking 3 (2 seats) arrive on one date. The log must read 110 and then 108, not 108 twice.

Join each booking to its show to get `hall_seats`. Then keep a sum per show that grows one entry at a time, and subtract it from the hall size. A window function does this without losing any row.

> **Note:** With `ORDER BY booked_on` only, the default frame is `RANGE`, which includes every row with the same date. Ordering by the unique pair and writing `ROWS` avoids that.

## Writing The Solution

The first tab uses a window. The second joins every entry to the entries at or before it, comparing the pair `(booked_on, booking_id)`.

[[code-tabs]]

## Testing / Reflection

Take show 1 with entries 4, 6, 2 and -4: sums are 4, 10, 12, 8, so free seats are 116, 110, 108, 112. A second show starts its own sum.

**Time complexity:** the window version sorts the bookings once, `O(N log N)`. The self-join costs about `O(N * K)`, where `K` is the entries of one show, so it slows down for a popular film.

Common mistakes: forgetting `PARTITION BY`, ordering by id, and trusting the default frame. 
