`n` people sit in a row, and each faces left (`L`) or right (`R`). The goal is that **every two neighbours face opposite sides**.

In one switch you pick two people who sit **exactly `k` places apart** (places `i` and `i + k`), and they swap the sides they face.

**Find the smallest number of switches after which the rule holds.** Either side may be first.

Write the function `minSwitches(facing, k)` (in Python and C: `min_switches`) that returns this number, or `-1` if it cannot be done.
