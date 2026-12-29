There are `k` spots and `n` bookings. Booking `i` needs one spot from time `s` to time `e`: it is there at time `s`, and at time `e` it has already left, so another can use the spot.

Some bookings have `c = 1` and **cannot be refused**. All other bookings have `c = 0`.

You must refuse some bookings so that at no moment are more than `k` accepted ones present. **Find the fewest bookings to refuse, or `-1` if even refusing every booking with `c = 0` is not enough.**

Write the function `fewestRefused(k, s, e, c)` (in Python and C: `fewest_refused`).
