`n` chasers sit in a row. Each faces the left side (`L`) or the right side (`R`) of the court. The kho-kho rule wants **every two neighbours to face opposite sides**.

The referee can only call one kind of switch: pick two chasers who sit **exactly `k` places apart** (places `i` and `i + k`), and they swap the sides they face.

**Find the smallest number of switches after which the rule holds.** Either side may be first.

Write the function `minSwitches(facing, k)` (in Python and C: `min_switches`) that returns this number, or `-1` if it cannot be done.
