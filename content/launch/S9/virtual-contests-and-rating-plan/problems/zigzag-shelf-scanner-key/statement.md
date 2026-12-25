A godown row has `n` parcels with codes `x[1], x[2], ..., x[n]`, in that order. The scanner has a secret key `K`, an integer with `0 ≤ K < 2^30`. For a parcel with code `x` it shows `x XOR K`.

The manager wants the shown numbers to go up and down in turn: the first is **smaller** than the second, the second is **larger** than the third, the third is smaller than the fourth, and so on to the end. Equal neighbours are not allowed.

**Find how many keys `K` work, and the smallest working key.** If no key works, the answer is `0 -1`. With one parcel every key works.

Write the function `goodKeys(n, x)` (in Python and C: `good_keys`) that returns the two numbers.
