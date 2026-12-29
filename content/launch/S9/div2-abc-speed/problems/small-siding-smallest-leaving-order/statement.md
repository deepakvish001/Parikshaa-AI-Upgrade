`n` wagons wait in a line, with different numbers `a[1], ..., a[n]` from `1` to `n`. They must all pass through a **siding** closed at one end, so the wagon that went in last comes out first. It holds **at most `c` wagons** at a time.

At each step you do one of two things:

- push the front wagon of the line into the siding, if it has room;
- pull the last wagon pushed out of the siding and send it away.

**Find the smallest possible order in which the wagons can leave.** Compare two orders at the first place where they differ; the one with the smaller number there is smaller.

Write the function `leavingOrder(c, a)` (in Python and C: `leaving_order`) that gives this order.
