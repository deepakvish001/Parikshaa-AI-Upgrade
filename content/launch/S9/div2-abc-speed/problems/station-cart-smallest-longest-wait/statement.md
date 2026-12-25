One battery cart takes passengers from the station gate to the far platform. It carries at most `c` passengers. After it leaves the gate, it is back at the gate exactly `d` minutes later.

Passenger `i` reaches the gate at minute `t[i]`; the times are given in order. The cart is at the gate at minute `0`. **You choose when it leaves and who goes on each trip.** The cart may wait at the gate as long as you like. A passenger's **wait** is the minute the cart leaves with them minus `t[i]`.

**Make the longest wait of any passenger as small as possible, and print that wait.**

Write the function `smallestWait(c, d, t)` (in Python and C: `smallest_wait`) that returns it.
