Sacks in a godown are stacked against the left wall. The stack has `R` rows and `C` columns; row `1` is at the bottom. **Every row is filled from column 1 without gaps, and a row never holds more sacks than the row below it.** A row may be empty.

`ask(r, c)` returns `1` if there is a sack in row `r`, column `c`, and `0` if not.

A **block** is made of the lowest `k` rows and the leftmost `w` columns, with a sack in every place. Its size is `k * w`. **Find the largest size of a block, and the smallest `k` that gives it.** You may call `ask` at most `R + C` times; a further call prints `Too many questions` and stops the program.

Write the function `biggestBlock(R, C)` (in Python and C: `biggest_block`) that returns the size and `k`.
