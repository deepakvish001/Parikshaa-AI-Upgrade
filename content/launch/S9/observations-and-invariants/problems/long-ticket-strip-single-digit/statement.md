A counter prints tickets with the numbers `L`, `L+1`, ..., `R` on one long strip, one number after another with no gap. The clerk adds all the digits on the strip. If the total has more than one digit, she adds the digits of the total, and goes on like this until **one digit** is left.

For example, the tickets from `8` to `11` make the strip `891011`. Its digits add to `20`, and `2 + 0 = 2`.

**Find the last digit she gets.** There are `t` strips to check.

Write the function `stripDigit(L, R)` (in Python and C: `strip_digit`) that returns this digit.
