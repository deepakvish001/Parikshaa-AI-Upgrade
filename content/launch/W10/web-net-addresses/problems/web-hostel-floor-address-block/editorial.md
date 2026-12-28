## Problem

**Find the first address, the last address and the size of a block, and say which addresses are in it.**

```text
Input                             Output
1                                 10.4.6.64 10.4.6.127 64
10.4.6.77/26                      yes no no
3
10.4.6.127 10.4.6.128 10.4.6.63
```

/26 leaves 6 bits free, so 64 addresses. 77 lies in the group from 64 to 127, so 127 is inside, while 128 and 63 are just outside.

## Understand The Problem

- A larger `p` means a smaller block: one more fixed bit halves it.
- The written address may stand anywhere in its block.
- Blocks of one size never overlap; they lie side by side.

> **Note:** This way of writing is called CIDR and is described in RFC 4632. You meet it in the network settings of a laptop, on a home router, and in firewall rules in the cloud.

## Coming Up With The Solution

### Example 1: a small floor

Take 10.0.0.22/29. Three bits are free, so the size is 8. 22 divided by 8 leaves 6, and 22 - 6 = 16. The block runs from 10.0.0.16 to 10.0.0.23.

**Why this example?** The written address is in the middle, so you see the step back to the start.

### Brute force

Write each address as 32 letters and compare the first `p`. That is up to 32 steps for each of 50,000 addresses: fine here, only longer to write.

### Optimal

Read the address as one number `n`. Blocks of one size start at the multiples of that size, so the first address is `n` minus its remainder. The last is `size - 1` further. Then a question needs two comparisons.

## Writing The Solution

Read the input, call `floorBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Building the mask with `-1 << (32 - p)`. JavaScript shifts by 32 as if it were 0, and its bit operators give signed numbers, so /0 and addresses from 128.0.0.0 on go wrong.

**An address is a number, and a block is a range of numbers.**
