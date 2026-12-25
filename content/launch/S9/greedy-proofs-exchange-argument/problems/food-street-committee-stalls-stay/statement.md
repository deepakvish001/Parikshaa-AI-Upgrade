A food street at a mela has `k` stall spots. There are `n` bookings. Booking `i` needs one spot from time `s` to time `e`: the stall is there at time `s`, and at time `e` it has already left, so another stall can use the spot.

Some bookings belong to the temple committee. They have `c = 1` and **cannot be refused**. All other bookings have `c = 0`.

The organisers must refuse some bookings so that at no moment are more than `k` accepted stalls on the street. **Find the fewest bookings to refuse, or `-1` if even refusing every ordinary booking is not enough.**

Write the function `fewestRefused(k, s, e, c)` (in Python and C: `fewest_refused`).
