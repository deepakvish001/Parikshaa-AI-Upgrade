There are `n` boxes, and box `i` carries a code `a[i]`. You set one **key** `x`. For a box with code `a[i]`, the scanner shows the number `a[i] XOR x`. The **total** of a key is the sum of the numbers shown for all `n` boxes.

Only keys from `0` to `m`, both included, are allowed.

**Choose an allowed key with the largest total.** If several keys give the largest total, take the smallest of them.

Write the function `bestKey(n, m, a)` (in Python and C: `best_key`) that returns the key and its total.
