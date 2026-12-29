There are three lists with `n` entries each: `a` (tablets in a strip), `b` (strips in a box) and `c` (boxes in a carton). You pick one size from each list.

A carton then holds `a[i] * b[j] * c[t]` tablets. A choice is **good** if this number is divisible by `k`.

**Count the good choices** of positions `(i, j, t)`. Equal sizes at different positions are different choices.

Write the function `countChoices(n, k, a, b, c)` (in Python and C: `count_choices`) that returns this count.
