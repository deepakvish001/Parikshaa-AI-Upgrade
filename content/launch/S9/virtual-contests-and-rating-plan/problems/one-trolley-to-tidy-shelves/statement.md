Find the fewest steps to move parcels so that every shelf matches the plan, using one trolley.

- There are `n` shelves in a row, numbered 1 to `n`. Moving to the next shelf is 1 step.
- Shelf `i` holds `a[i]` parcels and must hold `b[i]`. Parcels are alike, and `a` and `b` have equal totals.
- The trolley carries at most `C` parcels. You start at shelf 1 with it empty.
- Where you stand you may load or unload any number, with the trolley never over `C` and no shelf below 0. A shelf may hold any number on the way. Loading takes no steps.
- At the end every shelf matches, the trolley is empty, and **you are back at shelf 1**.

**Find the smallest number of steps you walk.**

Write the function `minSteps(n, c, a, b)` (in Python and C: `min_steps`) that returns this number.
