The numbers `L`, `L+1`, ..., `R` are printed on one long strip, one after another with no gap. Add all the digits on the strip. If the total has more than one digit, add the digits of the total, and go on like this until **one digit** is left.

For example, the numbers from `8` to `11` make the strip `891011`. Its digits add to `20`, and `2 + 0 = 2`.

**Find the last digit you get.** There are `t` strips to check.

Write the function `stripDigit(L, R)` (in Python and C: `strip_digit`) that returns this digit.
