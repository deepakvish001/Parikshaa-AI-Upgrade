A blood bank has `n` different bags. Bag `i` takes `v[i]` millilitres of space and carries a **mark** `g[i]`, a whole number.

A courier will pick some of the bags, maybe none, for one cool box. A pick is **accepted** when both rules hold:

- the total space of the picked bags is **at most** `C`, and
- the **XOR** of their marks is **exactly** `T`.

The XOR of no marks is `0`.

**Count the accepted picks.** Two picks are different if some bag is in one of them and not in the other.

Write the function `countPicks(n, C, T, v, g)` (in Python and C: `count_picks`).
