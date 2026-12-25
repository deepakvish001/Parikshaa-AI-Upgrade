A godown hires racks for parcels. Parcel `i` needs one rack of its own from day `l_i` up to day `r_i`, that is for `r_i - l_i` days. A rack freed on day `t` can take a parcel that arrives on day `t`.

The godown has no racks at the start. Racks are hired like this:

- every delivery of a rack to the godown costs `F` rupees;
- every rack costs `R` rupees for each day it stays in the godown, used or idle (from day `t` to day `u` is `u - t` days);
- a rack can be returned on any day for free, and hired again later (paying `F` again).

**Find the smallest total cost of keeping all parcels.**

Write the function `cheapestRacks(parcels, R, F)` (in Python and C: `cheapest_racks`) that returns this cost.
