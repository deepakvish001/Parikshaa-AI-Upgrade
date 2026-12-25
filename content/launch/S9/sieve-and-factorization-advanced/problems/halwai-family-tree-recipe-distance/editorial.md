## Problem

**For each pair of recipes, find the number of steps between them in the family tree.**

```text
Input   Output
3       4
20 30   4
12 18   1
7 1
```

20 and 30 meet at recipe 5, two steps above each of them, so the answer is 4.

## Understand The Problem

- Each line after `q` is one independent pair.
- A step may go up or down the tree.
- Equal recipes need 0 steps.

> **Note:** The path between two nodes of a tree goes up to their lowest common ancestor and down again.

## Coming Up With The Solution

### Example 1: two multiples of 7

Take 28 and 42. The path of 28 is 28, 14, 7, 1. The path of 42 is 42, 21, 7, 1. They first meet at 7, two steps from each, so the answer is 4.

**Why this example?** Their gcd is 14, but 14 is not on the path of 42. The meeting point is not the gcd.

### Brute force

Build both paths, find each smallest prime by trying 2, 3, 4 and so on, and search for the first shared recipe. A large prime costs about a million tries, so 50000 pairs are far too slow.

### Optimal

Sieve the smallest prime factor of every number up to `10^6` once, so a path takes at most 20 quick divisions. Going up removes primes from small to large. So going down from 1 adds them from large to small. Two nodes share the top of their paths exactly as far as their factor lists, written from the largest prime, agree. Stop at the first difference. If the lists have lengths `n` and `m` and share `s` factors, the answer is `n + m - 2 * s`.

## Writing The Solution

Read the input, call `treeDistance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:halwai-family-tree-recipe-dist-run]]

The time complexity is O(V log log V + q log V) and the extra space is O(V).

Common mistake: taking `gcd(a, b)` as the common ancestor, or comparing the lists from the smallest prime.

**In a factor tree, find which end of the factor list is the root before you compare.**
