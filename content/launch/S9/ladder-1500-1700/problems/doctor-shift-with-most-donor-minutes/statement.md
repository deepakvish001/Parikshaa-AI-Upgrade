At a blood camp, donor `i` stays in the hall from minute `l` to minute `r`. A doctor can come for one shift of exactly `T` minutes, from some minute `s ≥ 0` to minute `s + T`.

For each donor, the doctor gets as many **donor-minutes** as the length of time they are both in the hall. These are added over all donors.

**Find the largest total of donor-minutes over all start minutes `s`.**

Write the function `bestShift(n, T, l, r)` (in Python and C: `best_shift`) that returns it.
