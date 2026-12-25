A reservation chart shows the berths of one coach in a row, numbered `1` to `n`. It is a string `chart`: `.` means the berth is free and `X` means it is booked.

The coach is cut into compartments of `c` berths: berths `1` to `c`, then `c+1` to `2c`, and so on. The last compartment may have fewer berths.

A family of `k` wants `k` berths with numbers next to each other, **all free and all in the same compartment**. A choice is named by its first berth. Two choices with different first berths are different, even if they share berths.

**Count the possible choices, and find the smallest first berth.** If there is no choice, the count is `0` and the berth is `-1`.

Write the function `familySpots(chart, c, k)` (in Python and C: `family_spots`) that returns the count and the first berth.
