There are `n` bed bookings. Booking `i` holds one bed from minute `l` up to minute `r`. The bed is free again **at** minute `r`, so another can take it at that same minute.

As many beds are needed as the largest number of bookings that run at the same time.

**Find how many beds are needed now, and how many bookings would lower that number if cancelled alone.**

Write the function `savingBookings(n, l, r)` (in Python and C: `saving_bookings`) that returns both numbers.
