Find how many keys `K` turn the list into an up-down zigzag, and the smallest such key.

- There are `n` parcel codes `x[1], x[2], ..., x[n]`, in order.
- The key is an integer `K` with `0 ≤ K < 2^30`. For a code `x` the scanner shows `x XOR K`.
- The shown numbers must go up and down in turn: the first is **smaller** than the second, the second is **larger** than the third, the third smaller than the fourth, and so on. Equal neighbours are not allowed.

**Find how many keys work, and the smallest working key.** If none works, the answer is `0 -1`. With one parcel every key works.

Write the function `goodKeys(n, x)` (in Python and C: `good_keys`) that returns the two numbers.
