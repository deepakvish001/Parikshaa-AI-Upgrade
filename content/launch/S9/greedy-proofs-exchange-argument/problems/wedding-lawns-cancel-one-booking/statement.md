A marriage garden rents out lawns in the Diwali wedding season. There are `n` bookings. Booking `i` needs one whole lawn from hour `s` to hour `e`. At hour `e` the lawn is free again, so another booking can start on it at once.

The garden must **cancel exactly one booking**. It wants to do this so that the number of lawns needed for the remaining bookings is as small as possible.

**Find that smallest number of lawns, and how many different bookings can be cancelled to reach it.** Two bookings with the same hours are still different bookings.

Write the function `cancelOne(s, e)` (in Python and C: `cancel_one`) that returns the two numbers.
