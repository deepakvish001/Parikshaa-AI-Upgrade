A blood camp has `n` volunteers but beds and kits for **exactly `k`** of them. The chosen ones give blood one after another.

All volunteers are fasting, and waiting makes them weaker. If volunteer `i` donates after `t` other chosen donors, the camp can safely take `a[i] - b[i] * t` millilitres from her. This number may be negative: she then needs a drip from the camp, and it counts against the total.

**Choose `k` volunteers and their order so that the total is as large as possible. Print that total.**

Write the function `mostBlood(a, b, k)` (in Python and C: `most_blood`).
