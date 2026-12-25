## Problem

**Find the key from 0 to m with the largest total of XOR values, and the smallest such key.**

```text
Input   Output
3 5     5 16
1 0 2
```

The codes are 1, 0 and 2, and the limit is 5. The bit worth 4 is in no code, so turning it on adds 4 to all three numbers.

## Understand The Problem

- The key is one number used for every box.
- Every key from 0 to m is allowed, including m itself.
- The total can be about 10^14, so it needs a 64-bit type.

> **Note:** A lower bit can be worth more than the places above suggest, because the count of boxes that gain differs from place to place.

## Coming Up With The Solution

### Example 1: the top bit is not the best choice

Take the codes 0, 0, 0, 1 and 2 with limit 4. Setting bit 0 changes the total by 3, bit 1 by 6 and bit 2 by 20. The key 4 gains 20. The keys below 4 gain at most 3 + 6 = 9. So 4 wins here. If bit 2 gained only 8, the key 3 would win.

**Why this example?** It shows that the choice between a high bit and the lower bits depends on the counts.

### Brute force

Try every key and add up all boxes. With a billion keys and 100000 boxes this can never finish.

### Optimal

Bit b of the key turns every code bit b over. If `ones` codes have that bit, the total changes by `(n - 2 · ones) · 2^b`. This does not depend on other bits. A key below m first differs from m at a place where m has 1 and the key has 0. Above that place the key equals m. Below it, anything is allowed, so take exactly the bits with a positive change. Compare these keys and m itself, and on equal totals keep the smaller key.

## Writing The Solution

Read the input, call `bestKey`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scanner-key-under-the-limit-run]]

The time complexity is O(30 · n + 900) and the extra space is O(30).

Common mistake: taking bits greedily from the top. One high bit can gain less than several lower bits together.

**Under an upper bound, decide where the number first becomes smaller, and everything after that is free.**
