## Problem

**Find the largest G that divides every distance among at least n - 1 of the posts.**

```text
Input           Output
5               12
29 5 41 32 17
```

Sorted posts are 5, 17, 29, 32, 41. Without 32 the gaps are 12, 12, 12, so G is 12.

## Understand The Problem

- `x[i]` is the position of a post, in any order.
- All distances divisible by G is the same as all neighbour gaps divisible by G.
- One post may be ignored.

> **Note:** With 3 posts the answer is just the distance between the two farthest ones.

## Coming Up With The Solution

### Example 1: the first post is wrong

Take posts 2, 9, 19, 29. Keeping all gives gcd(7, 10, 10) = 1. Dropping 2 leaves gaps 10 and 10, so G = 10. Dropping 19 leaves gaps 7 and 20, so G = 1. The answer is 10.

**Why this example?** The wrong post sits at an end, where no bridge gap exists.

### Brute force

Drop each post and take a fresh gcd over the rest. That is n · n = 10^10 steps.

### Optimal

Sort the posts. The largest G for a sorted set is the gcd of its neighbour gaps. Dropping the post i removes the gaps on both sides of it and adds one gap, `a[i+1] - a[i-1]`. So keep the gcd of the gaps left of every post and right of every post. For each i, join three numbers in constant extra work. For the first and last post there is no bridge. Take the largest result.

## Writing The Solution

Read the input, call `largestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-misplaced-track-marker-run]]

The time complexity is O(n log n + n log X) and the extra space is O(n).

Common mistake: forgetting the bridge gap. It gives a G that the two sides do not share.

**To remove one element from a gcd, keep a prefix and a suffix.**
