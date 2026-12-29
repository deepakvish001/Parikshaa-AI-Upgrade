There are `n` numbers in a row. `a[i]` is an error that may be positive, negative or `0`.

Take a stretch `l..r`. In one step you pick **three neighbouring places inside the stretch** and any whole number `d`, which may be negative, and add `d` to all three. You may do any number of steps.

**Count the stretches `l..r` in which you can make every number exactly `0`.** Each stretch is checked alone, starting from the original numbers.

Write the function `countStretches(a)` (in Python and C: `count_stretches`) that returns this count.
