## Problem

**Cut the line into exactly k batches so that the AND of the batch XORs is as large as possible.**

```text
Input         Output
5 3           10
1 11 11 6 8
```

With batches (1, 11), (11) and (6, 8) the check codes are 10, 11 and 14, so the seal is 10.

## Understand The Problem

- A batch is a run of neighbouring tubes.
- The number of batches is exactly `k`, not at most.
- The seal is an AND, so a bit stays only if every batch has it.

> **Note:** The batches cannot be chosen bit by bit on their own: one cut must serve all the bits of the answer together.

## Coming Up With The Solution

### Example 1: codes with one useful bit

Take 4, 0, 4, 4 with k equal to 3 and ask for T = 4. The prefixes are 0, 4, 4, 0, 4. The whole line gives 4, which matches an odd k. The cuts need the prefix to be 4 and then 0. Position 1 has 4 and position 3 has 0. Two cuts give the batches 4, then 0 and 4, then 4. Each has bit 4, so T = 4 works.

**Why this example?** It shows that the needed prefix values alternate.

### Brute force

Try every set of k − 1 cuts. With 80000 tubes there are far too many.

### Optimal

Decide the answer from the highest bit down. For a trial mask T, every batch XOR must contain T. A batch XOR is the XOR of the prefix values at its two ends. So when you look only at the bits of T, the prefix at the first cut must be T, at the second 0, then T again, and so on. The full prefix must be T if k is odd and 0 if k is even. If it is, take the first position that has the needed value, then the next, until you have k − 1 cuts. Taking the earliest one leaves the most room. Nothing else needs to be checked, since the last batch then has T by parity.

## Writing The Solution

Read the input, call `bestSeal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-batches-with-strongest-run]]

The time complexity is O(30 · n) and the extra space is O(n).

Common mistake: cutting greedily by batch XOR and merging extra batches. Merging two batches flips the bits of T.

**For an AND of parts, ask for one mask at a time and turn the parts into prefix values.**
