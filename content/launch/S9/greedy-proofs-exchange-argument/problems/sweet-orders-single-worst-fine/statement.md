A halwai has `n` sweet orders for Dussehra, and one stove. Order `i` takes `t` minutes, was promised for minute `d`, and has a fine rate `w`. He starts at minute `0`, cooks one order at a time and finishes it before starting the next. Every order must be cooked.

If order `i` is ready at minute `C`, its fine is `w × (C − d)` when `C > d`, and `0` otherwise. The market committee is kind: at the end he pays **only the single largest fine** among all orders.

**Find the smallest fine he can end up paying, by choosing the order of cooking.**

Write the function `smallestWorstFine(t, d, w)` (in Python and C: `smallest_worst_fine`).
