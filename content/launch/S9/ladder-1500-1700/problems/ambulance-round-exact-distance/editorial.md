## Problem

**Order the posts from post 1 so that the driven distance is exactly `d`.**

```text
Input   Output
7 19    1 7 2 6 5 3 4
```

The least is 6 and we need 19, so 13 extra. The jumps to 7, 2 and 6 buy 5, 4 and 3, which leaves 1. The last posts are visited as 5, 3, 4 to spend it.

## Understand The Problem

- Post 1 must come first; the end is free.
- Passing a post without stopping is allowed.
- Many orders may be right.

> **Note:** The shortest round is n - 1 and the longest is n(n-1)/2. Everything in between can be built.

## Coming Up With The Solution

### Example 1: a turn at the end

Take n = 5 and d = 6, so 2 extra. Jumping to 5 would buy 3, too much. So visit 2, then 5, 4, 3. The distances are 1, 3, 1, 1, a total of 6.

**Why this example?** It shows the last step, which spends an extra that is smaller than a full jump.

### Brute force

Try every order starting at 1. That is (n-1)! orders, hopeless beyond about n = 10.

### Optimal

The unvisited posts always form a range and you stand just outside one of its ends. Jumping to the far end instead of the near one buys size - 1 extra kilometres. Do it while you can afford it. When the extra left is smaller, walk straight over size - extra - 1 posts, then jump to the far end and come back: that buys exactly the extra.

## Writing The Solution

Read the input, call `planRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ambulance-round-exact-distance-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: stopping the jumps without spending the leftover extra, or computing n(n-1)/2 in 32 bits.

**Build the maximum greedily and keep one flexible step for the remainder.**
