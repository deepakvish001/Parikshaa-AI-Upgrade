A bedside monitor in a hospital has `20` warning lamps. In each of `n` minutes it **flips** some of them. Minute `i` is written as a number `f[i]`: bit `b` is `1` when lamp `b` is flipped in that minute.

Take a **period** of minutes next to each other, from minute `l` to minute `r`. Start with all lamps off and apply the flips of that period only. Read the lamps as a binary number `v`, which is the XOR of `f[l], ..., f[r]`. The **strain** of the period is `v` multiplied by `v`.

**Find the sum of the strain over all periods**, modulo `1000000007`.

Write the function `totalStrain(n, f)` (in Python and C: `total_strain`) that returns it.
