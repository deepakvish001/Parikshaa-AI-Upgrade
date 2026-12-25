A day-care ward has `n` bed bookings. Booking `i` holds one bed from minute `l` up to minute `r`. The bed is free again **at** minute `r`, so another patient can take it at that same minute.

The ward needs as many beds as the largest number of bookings that run at the same time. The manager wants to cancel exactly one booking so that the ward needs fewer beds.

**Find how many beds are needed now, and how many bookings would lower that number if cancelled alone.**

Write the function `savingBookings(n, l, r)` (in Python and C: `saving_bookings`) that returns both numbers.
