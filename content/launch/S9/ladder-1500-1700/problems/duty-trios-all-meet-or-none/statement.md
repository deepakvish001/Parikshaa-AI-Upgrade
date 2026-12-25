A hospital has `n` ambulance drivers. Driver `i` is on duty from minute `l[i]` to minute `r[i]`, both included.

Two drivers **know each other** if there is at least one minute when both are on duty.

For a safety check, three different drivers are chosen. The trio is **fair** if either all three pairs in it know each other, or none of the three pairs do.

**Count the fair trios.** The order inside a trio does not matter.

Write the function `fairTrios(n, l, r)` (in Python and C: `fair_trios`) that returns this count.
