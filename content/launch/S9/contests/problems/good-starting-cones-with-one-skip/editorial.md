## Problem

**Count the starting cones from which the round can be finished with at most one jump.**

```text
Input         Output
5             4
3 -5 4 -1 1
```

In `3 -5 4 -1 1` jumping the `-5` saves the starts 1, 2, 3 and 5. From cone 4 the stamina falls at once, and after jumping that cone the `-5` is still too much.

## Understand The Problem

- `a[i]` is added to the stamina when the runner passes cone `i`.
- The jump is optional, and the jumped cone adds nothing.
- The stamina may be exactly 0, only below 0 ends the round.

> **Note:** Totals can reach 10^11, so use 64 bits.

## Coming Up With The Solution

### Example 1: two hurdles before the fall

Take `5 -4 -2 4 -3` from cone 1. The totals are 5, 1, -1, so the fall is at cone 3. Jumping cone 3 gives 5, 1, then 5, 2: finished. Jumping only the cone where he fell is not always enough, because an earlier `-4` may leave more stamina.

**Why this example?** It shows that the best cone to jump is the smallest one up to the fall, here `-4`: 5, 3, 7, 4.

### Brute force

Try every start with every jump and walk the round. That is about `n^3` steps, 10^15 for the largest ring.

### Optimal

Let `P` be the running totals of the lap and `f` the first place where `P` is below 0. A jumped cone after `f` cannot help, so it is at or before `f`. Jumping cone `j` lowers all later totals by `-a[j]`: before `f` they were not negative, so only the totals from `f` on matter, and they need `P ≥ a[j]`. The easiest is the smallest `a[j]` up to `f`. So the start is good exactly when the minimum of the lap is at least that value. Prefix sums on a doubled array give `f` by a next-smaller stack, which also carries the smallest cone, and the lap minimum by a sliding window.

## Writing The Solution

Read the input, call `goodStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:good-starting-cones-with-one-s-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: jumping the cone of the fall, or the smallest cone of the whole ring.

**With one skip, look only up to the first failure: the skip must be there.**
