A jalebi stall has one kadhai for frying and one tub of syrup for soaking. It has `n` orders. Order `i` needs `fry` minutes in the kadhai and after that `soak` minutes in the tub.

The kadhai holds one order at a time, and so does the tub. An order goes into the tub only after its frying is over, and may wait on a plate until the tub is free. The stall may take the orders in any sequence, and nothing is stopped in the middle. Work starts at minute `0`.

The stall is short of ghee, so it must **cancel exactly one order**.

**Find the earliest minute at which all the other orders can be soaked, and which order to cancel for it.** If several orders give that minute, take the one with the smallest number. Orders are numbered from `1`.

Write the function `bestCancel(fry, soak)` (in Python and C: `best_cancel`) that returns the minute and the order.
