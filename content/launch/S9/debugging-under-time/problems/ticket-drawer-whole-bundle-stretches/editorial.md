## Problem

**Count the stretches with at least L entries whose sum is divisible by m.**

```text
Input        Output
5 2 5        2
3 4 -2 5 1
```

The prefix sums are 0, 3, 7, 5, 10, 11, with remainders 0, 3, 2, 0, 0, 1 for 5. The equal remainders at distance 2 or more are positions 0 and 3, and 0 and 4. So the answer is 2.

## Understand The Problem

- A stretch is entries next to each other.
- Sums can be negative, and a negative multiple of `m` counts.
- The count can reach about 1.25·10^9 and the sums 5·10^13.

> **Note:** The sum from entry `i+1` to `j` is `prefix[j] - prefix[i]`.

## Coming Up With The Solution

### Example 1: refunds and a minimum length

Take `L = 2`, `m = 4` and entries -1, 5, -4. The prefixes are 0, -1, 4, 0, so the remainders are 0, 3, 0, 0. At right end 2 insert prefix 0: remainder 0 matches once. At right end 3 insert prefix 1 (remainder 3): remainder 0 still matches once. The answer is 2.

**Why this example?** A prefix is negative here, and the pair at distance 1 must not be counted.

### Brute force

Sum every stretch from every start. With 50000 entries that is over a billion additions.

### Optimal

Two prefixes give a liked stretch when they leave the same remainder and are at least `L` apart. Walk the right end `j` from `L`. First put the remainder of prefix `j - L` into a map, then add the map's count of the remainder of prefix `j`.

## Writing The Solution

Read the input, call `bundleStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-drawer-whole-bundle-str-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting `%` return negative numbers, or inserting the current prefix too early, which counts stretches shorter than `L`.

**A minimum length just means that a prefix enters the map late.**
