For the annual sports day, the students of a school have put `n` chalk dots on the ground for a rangoli. No two dots are at the same point. Dot `i` is at `(x[i], y[i])`.

The head coach wants the rangoli to look the same from both sides. You may pick **any vertical line** `x = c` as the mirror; `c` need not be a whole number. The rangoli is balanced when, for every dot, its mirror image in that line is also a dot. The mirror image of `(x, y)` is `(2c - x, y)`. A dot lying on the line is its own image.

Dots can only be added, never erased or moved.

**Find the smallest number of dots to add so that the rangoli becomes balanced.**

Write the function `dotsToAdd(n, x, y)` (in Python and C: `dots_to_add`) that returns this number.
