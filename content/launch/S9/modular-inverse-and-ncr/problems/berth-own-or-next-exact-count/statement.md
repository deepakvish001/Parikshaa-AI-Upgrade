A coach has `n` berths in one row, numbered `1` to `n`, and `n` passengers. Passenger `i` has berth `i` on the ticket. At night everyone takes some berth, one passenger on each berth.

A passenger is **close** if he is on his own berth `i`, or on the next one, `i + 1`. Passenger `n` has no next berth, so he is close only on berth `n`.

**Count the seatings in which exactly `k` passengers are close.** Two seatings differ if some passenger is on a different berth. Print the count modulo `1000000007`.

Write the function `countClose(n, k)` (in Python and C: `count_close`).
