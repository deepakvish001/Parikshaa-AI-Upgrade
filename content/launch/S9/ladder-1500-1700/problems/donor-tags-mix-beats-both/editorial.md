## Problem

**Count the pairs of tags whose XOR is strictly larger than both of them.**

```text
Input     Output
4         4
2 1 9 6
```

The tags are 10, 1, 1001 and 110 in binary. A pair warns when the longer tag has a 0 at the leftmost place of the shorter one.

## Understand The Problem

- The pair is unordered, so each two donors are counted once.
- Equal tags give XOR `0`, so they never warn.
- A tag `0` never warns, because the XOR is just the other tag.

> **Note:** Only the leftmost `1` of the smaller tag matters. Everything below it cannot change which of two numbers is larger.

## Coming Up With The Solution

### Example 1: one long tag and three short ones

Take the tags 12, 1, 2 and 4. In binary these are 1100, 1, 10 and 100. Tag 12 has a 0 at places 1 and 2 from the right, so it works with 1 and with 2. At place 3 it has a 1, so 4 does not work. Tag 4 has a 0 at places 1 and 2, so it works with 1 and 2. Tag 2 has a 0 at place 1, so it works with 1. The count is 5.

**Why this example?** It has a longer tag that works with some shorter tags and fails with another.

### Brute force

Test every pair. With 80000 donors there are about 3 billion pairs, which is far too slow.

### Optimal

Call the smaller tag `s` and the larger one `b`. If both have their leftmost `1` at the same place, that place disappears in the XOR, so the XOR is smaller than `b`. If `b` is longer, look at the place of the leftmost `1` of `s`. Above it the XOR equals `b`. At that place the XOR flips the bit of `b`. So the XOR is larger exactly when `b` has a `0` there. Count how many tags end at each length. Then each tag adds the counts for every lower place where it has a `0`. Every pair is counted once, from its longer tag.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:donor-tags-mix-beats-both-run]]

The time complexity is O(30 · n) and the extra space is O(30).

Common mistake: counting all pairs of different lengths, without looking at the bit of the longer tag.

**To compare two binary numbers, look only at the highest place where they differ.**
