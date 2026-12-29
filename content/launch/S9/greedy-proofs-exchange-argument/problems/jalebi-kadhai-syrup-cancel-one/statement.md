There is one kadhai for frying and one tub of syrup for soaking, and `n` orders. Order `i` needs `fry` minutes in the kadhai and after that `soak` minutes in the tub.

The kadhai holds one order at a time, and so does the tub. An order goes into the tub only after its frying is over, and may wait until the tub is free. The orders may be taken in any sequence, and nothing is stopped in the middle. Work starts at minute `0`.

You must **cancel exactly one order**.

**Find the earliest minute at which all the other orders can be soaked, and which order to cancel for it.** If several orders give that minute, take the one with the smallest number. Orders are numbered from `1`.

Write the function `bestCancel(fry, soak)` (in Python and C: `best_cancel`) that returns the minute and the order.
