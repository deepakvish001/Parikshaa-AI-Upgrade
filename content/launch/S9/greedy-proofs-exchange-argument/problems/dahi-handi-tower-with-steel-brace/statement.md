You have `n` people and build **one straight tower**: one stands on the ground, the next on their shoulders, and so on. Person `i` weighs `w` kilos, can carry at most `s` kilos on the shoulders, and brings `v` points if in the tower.

The load on a person is the total weight of **all** people above. It must not exceed their `s`. There is one exception: **the person at the bottom wears a steel brace, so they can carry any load.** The brace fits anyone, and only the bottom one wears it.

You may choose any people and any arrangement. Using fewer than all of them is allowed.

**Find the largest total points of a safe tower.**

Write the function `bestCheer(w, s, v)` (in Python and C: `best_cheer`).
