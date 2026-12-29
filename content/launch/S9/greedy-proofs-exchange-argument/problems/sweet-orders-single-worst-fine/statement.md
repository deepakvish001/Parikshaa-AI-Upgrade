There are `n` orders and one stove. Order `i` takes `t` minutes, is due at minute `d`, and has a fine rate `w`. You start at minute `0`, cook one order at a time and finish it before the next. Every order must be cooked.

If order `i` is ready at minute `C`, its fine is `w × (C − d)` when `C > d`, and `0` otherwise. At the end you pay **only the single largest fine** among all orders.

**Find the smallest fine you can end up paying, by choosing the order of cooking.**

Write the function `smallestWorstFine(t, d, w)` (in Python and C: `smallest_worst_fine`).
