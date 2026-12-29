There are `n` volunteers, but **exactly `k`** of them are chosen. The chosen ones give blood one after another.

If volunteer `i` donates after `t` other chosen donors, the camp can take `a[i] - b[i] * t` millilitres from her. This number may be negative: it then counts against the total.

**Choose `k` volunteers and their order so that the total is as large as possible. Print that total.**

Write the function `mostBlood(a, b, k)` (in Python and C: `most_blood`).
