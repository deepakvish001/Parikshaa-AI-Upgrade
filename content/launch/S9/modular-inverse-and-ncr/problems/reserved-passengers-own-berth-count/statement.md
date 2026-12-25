A sleeper coach has `b` berths, numbered `1` to `b`. `n` passengers, numbered `1` to `n`, get in, and there is at most one passenger on a berth.

Only the first `m` passengers have a reservation: passenger `i` (for `i ≤ m`) has berth `i` on the ticket. The other `n - m` passengers have no berth of their own. The lights are off and everyone lies down on some berth.

**Count the seatings in which exactly `k` of the reserved passengers are on their own berth.** A seating says which berth each passenger takes. Two seatings differ if some passenger is on a different berth. Print the count modulo `1000000007`.

Write the function `countSeatings(n, b, m, k)` (in Python and C: `count_seatings`).
