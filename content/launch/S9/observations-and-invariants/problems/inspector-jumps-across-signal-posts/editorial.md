## Problem

**Decide which positions can be reached by jumping to mirror points across the posts.**

```text
Input      Output
2 4 1      YYNY
2 5
9 7 5 -3
```

From 1, posts 2 and 5 lead to 3, 7, -3, 13, -9 and so on. These are the numbers that leave 1 or 3 when divided by 6.

## Understand The Problem

- One jump goes from v to 2p − v, so the post is in the middle of the jump.
- The order and number of jumps are free.
- With one post, or all posts at one place, only two positions exist.

> **Note:** Jumping across post a and then post b takes v to v + 2(b − a). The start point drops out.

## Coming Up With The Solution

### Example 1: three posts whose gaps share a factor

Posts 1, 7, 13 and start 2. The differences from 1 are 0, 6 and 12, so g = 12. The mirror of 2 in post 1 is 0. Reachable are numbers leaving 2 or 0 when divided by 12: 14, 12 and -10 work, 6 does not.

**Why this example?** The gaps are 6, but the period is 12, twice the gcd.

### Brute force

Search from x with all jumps. The line is endless and the posts can be 2·10^9 apart, so the search does not finish.

### Optimal

Pairs of jumps add `2(p[i] − p[j])`. All such sums form the multiples of `g = 2·gcd(p[i] − p[1])`, and Bezout says each one is reachable. An odd number of jumps is one jump across `p[1]` followed by pairs. So `y` is reachable exactly when `y ≡ x` or `y ≡ 2p[1] − x` modulo g. Handle g = 0 with plain equality.

## Writing The Solution

Read the input, call `canStop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:inspector-jumps-across-signal-run]]

The time complexity is O(n log P + q), P is the largest distance and the extra space is O(1) besides the input.

Common mistake: forgetting the second class, the one made by an odd number of jumps.

**Look at two moves together; their effect is often a simple shift.**
