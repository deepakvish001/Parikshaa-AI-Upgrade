There are `n` distinct dots, dot `i` at `(x[i], y[i])`.

You may pick **any vertical line** `x = c` as a mirror; `c` need not be a whole number. The picture is balanced when, for every dot, its mirror image in that line is also a dot. The mirror image of `(x, y)` is `(2c - x, y)`. A dot lying on the line is its own image.

Dots can only be added, never erased or moved.

**Find the smallest number of dots to add so that the picture becomes balanced.**

Write the function `dotsToAdd(n, x, y)` (in Python and C: `dots_to_add`) that returns this number.
