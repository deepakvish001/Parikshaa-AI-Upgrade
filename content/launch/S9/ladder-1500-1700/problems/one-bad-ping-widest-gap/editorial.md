## Problem

**Find the widest gap that explains all pings except at most one.**

```text
Input             Output
5                 30
10 40 70 33 100
```

With pings 10, 40, 70, 33 and 100, leaving out 33 leaves differences 30, 60 and 90. Their gcd is 30. Keeping 33 forces a much smaller gap.

## Understand The Problem

- All correct pings leave the same remainder when divided by `d`.
- You may ignore one ping, but you need not.
- `0` stands for "no largest gap".

> **Note:** The order of the pings does not matter for the answer.

## Coming Up With The Solution

### Example 1: a wrong first ping

Take 5, 12, 18, 24. Measured from 5 the differences are 7, 13, 19, with gcd 1. Leave out the 5 and measure from 12: the differences are 6 and 12, with gcd 6. The answer is 6.

**Why this example?** Here the reference ping is the faulty one, so it must be replaced.

### Brute force

Leave out each ping and compute the gcd of all others. That is about 10 billion gcd steps for 100000 pings.

### Optimal

Times fit a gap `d` when `d` divides all their differences from one of them. So the best gap is the gcd of those differences. To leave out ping `i`, when `i` is not the first, combine the gcd of the differences before it with the gcd after it. When the first ping is left out, take the gcd of the differences from the second. The answer is the largest of these, and it is `0` if any of them is 0.

## Writing The Solution

Read the input, call `widestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-bad-ping-widest-gap-run]]

The time complexity is O(n log T) and the extra space is O(n).

Common mistake: trusting the first ping as the reference, or reading a gcd of 0 as a tiny gap.

**To drop one element from a gcd, keep prefix and suffix gcds, and watch the element you measure from.**
