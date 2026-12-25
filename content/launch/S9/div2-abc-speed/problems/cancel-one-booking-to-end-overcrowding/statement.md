A special train visits stations `1` to `n` in order. Leg `s` is the run from station `s` to station `s + 1`. It has `c` seats on every leg.

There are `m` group bookings. Booking `i` brings `people[i]` passengers who ride from station `from[i]` to station `to[i]`. A leg is **overcrowded** if more than `c` passengers are on it.

The station master may cancel **exactly one** booking, so that no leg is overcrowded any more.

**Print the number of the booking to cancel: among all that work, the one with the fewest passengers.** If two have equally few, take the smaller number. Print `0` if no leg is overcrowded to begin with, and `-1` if no single booking works.

Write the function `bookingToCancel(n, c, from, to, people)` (in Python and C: `booking_to_cancel`; in Python the first array is `frm`) that returns this number.
