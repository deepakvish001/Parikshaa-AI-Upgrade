## Problem

**Count the valid push and pull lists that never reach any red moment.**

```text
Input   Output
3 3     0
1 0
2 2
3 1
```

With `n = 3` the first move always gives `(1, 0)`. That moment is red, so the answer is 0.

## Understand The Problem

- A red moment is a pair (pushes done, pulls done).
- Pulls can never be more than pushes, which is the empty siding rule.
- The lists all end at `(n, n)`.

> **Note:** The rule about the empty siding must hold on every stretch between red points, not only from the start.

## Coming Up With The Solution

### Example 1: one red moment in the middle

Take `n = 2` with red `(1, 1)`. The lists are IN, OUT, IN, OUT and IN, IN, OUT, OUT. The first reaches `(1, 1)`, the second does not. So the answer is 1.

**Why this example?** It shows that only walks through the point are removed, and the rest stay.

### Brute force

Fill a table over pushes and pulls, skipping red cells. It has about `n^2 / 2` cells, 5 billion here.

### Optimal

Sort the red points by pushes, then pulls, and add `(n, n)` at the end. For each point, count walks that reach it as their first red point. Start with all valid walks to it, and subtract `first[q]` times the walks from `q` to it for every earlier point `q`. A valid walk from `(a, b)` to `(i, j)` starts with `h = a - b` wagons inside. All walks are `C(di+dj, di)`; the ones that pull from an empty siding are mirrored to `C(di+dj, di+h+1)`. The answer is the value of the last point.

## Writing The Solution

Read the input, call `countShunts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shunting-siding-forbidden-mome-run]]

The time complexity is O(n + k^2) and the extra space is O(n + k).

Common mistake: forgetting the mirrored term between two red points, or using `h = 0` there.

**First-hit counting over points, with a mirrored binomial for each leg.**
