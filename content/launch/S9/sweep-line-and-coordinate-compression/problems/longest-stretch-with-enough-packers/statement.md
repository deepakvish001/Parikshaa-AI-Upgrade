A parcel warehouse has `n` shifts. The packer of shift `i` is on the floor from minute `l_i` up to minute `r_i`, so the shift lasts `r_i - l_i` minutes. The big machine can run only while **at least `k` packers** are on the floor.

It does not matter which packers they are. If one packer leaves at the very minute another one comes in, the number never drops and the machine does not stop.

**Find the length of the longest unbroken time for which the machine can run.**

Write the function `longestStretch(shifts, k)` (in Python and C: `longest_stretch`).
