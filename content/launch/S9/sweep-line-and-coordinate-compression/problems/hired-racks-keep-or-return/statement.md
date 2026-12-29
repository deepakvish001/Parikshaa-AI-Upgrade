Find the smallest total cost of hiring racks for all parcels.

- Parcel `i` needs its own rack from day `l_i` up to day `r_i` (`r_i - l_i` days). A rack freed on day `t` can take a parcel arriving on day `t`.
- There are no racks at the start.
- Every delivery of a rack costs `F` rupees.
- Every rack costs `R` rupees for each day it stays, used or idle (from day `t` to day `u` is `u - t` days).
- A rack can be returned free on any day, and hired again later (paying `F` again).

**Find the smallest total cost of keeping all parcels.**

Write the function `cheapestRacks(parcels, R, F)` (in Python and C: `cheapest_racks`) that returns this cost.
