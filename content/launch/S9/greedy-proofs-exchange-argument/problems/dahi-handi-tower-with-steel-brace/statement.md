A dahi handi team has `n` boys. It builds **one straight tower**: one boy stands on the ground, the next stands on his shoulders, and so on. Boy `i` weighs `w` kilos, can carry at most `s` kilos on his shoulders, and brings `v` cheer points if he is in the tower.

The load on a boy is the total weight of **all** boys above him. It must not exceed his `s`. There is one exception: **the boy at the bottom wears a steel brace, so he can carry any load.** The brace fits anyone, and only the bottom boy wears it.

You may choose any boys and any arrangement. Using fewer than all of them is allowed.

**Find the largest total cheer of a safe tower.**

Write the function `bestCheer(w, s, v)` (in Python and C: `best_cheer`).
