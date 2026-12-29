Find the longest unbroken time during which at least `k` packers are on the floor.

- There are `n` shifts. The packer of shift `i` is present from minute `l_i` up to minute `r_i` (`r_i - l_i` minutes).
- The machine runs only while **at least `k` packers** are present.
- It does not matter which packers. If one leaves at the very minute another arrives, the number does not drop and the machine does not stop.

**Find the length of the longest unbroken running time.**

Write the function `longestStretch(shifts, k)` (in Python and C: `longest_stretch`).
