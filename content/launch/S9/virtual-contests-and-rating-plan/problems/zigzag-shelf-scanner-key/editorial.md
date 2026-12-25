## Problem

**Count the keys that make the shown numbers go up and down in turn, and give the smallest one.**

```text
Input   Output
3       268435456 6
5 1 3
```

Codes 5 and 1 differ first at bit 2, and 1 and 3 at bit 1. Both bits must be 1, so the smallest key is 6 and there are 2^28 keys.

## Understand The Problem

- `x[i]` is a code; `K` is the same for all parcels.
- XOR with K flips the same bits of both neighbours, so they still differ in the same places.
- The answer is a count of keys and the smallest key.

> **Note:** Bits that no pair forces are free. Each free bit doubles the count.

## Coming Up With The Solution

### Example 1: two pairs on one bit

Take codes 2, 4, 1. The pair 2 and 4 differs first at bit 2 and must go up, so K has 0 there. The pair 4 and 1 also differs at bit 2 and must go down; 4 already has a 1 there, so K needs 0 again. One bit is forced, giving 2^29 keys.

**Why this example?** It shows that pairs can repeat a demand, so count forced bits, not pairs.

### Brute force

Try each of the 2^30 keys on the whole row. That is far beyond any time limit.

### Optimal

Which of x XOR K and y XOR K is larger depends only on the highest bit h where x and y differ. To go up, bit h of x XOR K must be 0, so bit h of K equals bit h of x. To go down it is the opposite. Walk through the pairs, record each forced bit, stop on a clash or an equal pair, and count 2 to the number of free bits.

## Writing The Solution

Read the input, call `goodKeys`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zigzag-shelf-scanner-key-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: Lowering the count once per pair instead of once per distinct bit.

**Comparing two numbers is a question about one bit only.**
