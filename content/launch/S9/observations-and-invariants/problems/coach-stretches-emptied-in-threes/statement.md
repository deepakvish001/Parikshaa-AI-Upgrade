A train has `n` coaches in a row. For each coach the ticket office has an **error** `a[i]`: a positive number means too many passengers were written down, a negative number means too few, and `0` means the coach is correct.

A checker repairs a stretch of coaches `l..r`. In one step he picks **three neighbouring coaches inside the stretch** and any whole number `d`, which may be negative. He adds `d` to the errors of all three. He may do any number of steps.

**Count the stretches `l..r` in which he can make every error exactly `0`.** Each stretch is checked alone, starting from the original errors.

Write the function `countStretches(a)` (in Python and C: `count_stretches`) that returns this count.
