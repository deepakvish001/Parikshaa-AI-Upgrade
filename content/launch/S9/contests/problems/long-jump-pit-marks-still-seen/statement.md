The sand pit of a long jump runway is a long row of cells, numbered from `1`. The coach forgets to rake it, and `n` athletes jump one after another.

Jump `i` leaves a mark that covers exactly `w` cells: `x[i], x[i] + 1, ..., x[i] + w - 1`. Every mark has the same length `w`. A new mark wipes out whatever was in its cells before.

**After all `n` jumps, for each jump find how many cells still show its mark.**

Write the function `visibleCells(n, w, x)` (in Python and C: `visible_cells`) that returns the `n` counts in the order of the jumps.
