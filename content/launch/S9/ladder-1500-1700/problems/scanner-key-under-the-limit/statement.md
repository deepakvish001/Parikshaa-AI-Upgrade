A pharmacy has `n` medicine boxes, and box `i` carries a code `a[i]`. Its new scanner is set with one **key** `x`. When it scans a box with code `a[i]`, it shows the number `a[i] XOR x`. The **total** of a key is the sum of the numbers shown for all `n` boxes.

The scanner accepts only keys from `0` to `m`, both included.

**Choose an allowed key with the largest total.** If several keys give the largest total, take the smallest of them.

Write the function `bestKey(n, m, a)` (in Python and C: `best_key`) that returns the key and its total.
