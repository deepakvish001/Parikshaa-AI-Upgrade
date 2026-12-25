A godown has `n` shelves in one straight row, numbered 1 to `n`. Walking from a shelf to the next one takes 1 step. Shelf `i` now holds `a[i]` parcels, and the plan says it must hold `b[i]` parcels. All parcels are alike, and the totals of `a` and `b` are equal.

You have one trolley that carries at most `C` parcels. You start at shelf 1 with an empty trolley. At the shelf where you stand you may load or unload any number of parcels, as long as the trolley never holds more than `C` and no shelf goes below 0. A shelf may hold any number of parcels on the way. Loading and unloading take no steps.

At the end every shelf must match the plan, the trolley must be empty, and **you must be back at shelf 1**. **Find the smallest number of steps you need to walk.**

Write the function `minSteps(n, c, a, b)` (in Python and C: `min_steps`) that returns this number.
