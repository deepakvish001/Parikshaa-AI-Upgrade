A medicine store packs tablets in three steps. It picks one **strip** size from the list `a` (tablets in a strip), one **box** size from the list `b` (strips in a box) and one **carton** size from the list `c` (boxes in a carton). Each list has `n` entries.

A carton then holds `a[i] * b[j] * c[t]` tablets. The hospital buys in pallets of exactly `k` tablets, so a choice is **good** only if this number is divisible by `k`.

**Count the good choices** of positions `(i, j, t)`. Equal sizes at different positions are different choices.

Write the function `countChoices(n, k, a, b, c)` (in Python and C: `count_choices`) that returns this count.
