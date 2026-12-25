## Problem

**Add up, over all periods, the square of the XOR of the period, modulo 1000000007.**

```text
Input     Output
4         30
1 2 3 1
```

The ten periods of 1, 2, 3, 1 have the values 1, 3, 0, 1, 2, 1, 0, 3, 2, 1, and the sum of their squares is 30.

## Understand The Problem

- A period is a run of minutes next to each other.
- The value of a period is a XOR, not a sum.
- The square is taken before adding.

> **Note:** A square is not linear, so counting one bit at a time is not enough. Bits must be taken two at a time.

## Coming Up With The Solution

### Example 1: three short minutes

Take 2, 2 and 1. The prefixes are 0, 2, 0 and 1. The six pairs of prefixes give 2, 0, 1, 2, 3 and 1. The squares are 4, 0, 1, 4, 9 and 1, so the sum is 19. Bit 1 is set in 3 of these values, which gives 3 times 4. Bit 0 is set in 3 values, which gives 3 times 1. Both bits are set together in only 1 value, and that pair counts twice with weight 2, which gives 4. Together 12 + 3 + 4 = 19.

**Why this example?** It shows the square split into single bits and bit pairs.

### Brute force

Extend every period minute by minute. That is about 5 billion squares for 100000 minutes.

### Optimal

Let prefix t be the XOR of the first t minutes, and prefix 0 be zero. The value of a period is the XOR of two prefixes. Write `v = Σ 2^i` over its set bits. Then `v · v` is the sum of `2^(i+j)` over all ordered pairs of set bits i and j. So for each pair i, j count the prefix pairs that differ at bit i and also at bit j. Sort the prefixes into four classes by those two bits. A pair differs in both when the classes are 00 with 11, or 01 with 10. When i equals j it is just zeros times ones. This is 400 bit pairs, each a pass over the prefixes.

## Writing The Solution

Read the input, call `totalStrain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:monitor-strain-over-all-period-run]]

The time complexity is O(20 · 20 · n) and the extra space is O(n).

Common mistake: multiplying the count by the weight without reducing modulo first.

**A square of a number made of bits is a sum over pairs of bits.**
