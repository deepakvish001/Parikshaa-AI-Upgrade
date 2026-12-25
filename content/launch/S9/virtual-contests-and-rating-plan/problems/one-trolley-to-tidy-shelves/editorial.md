## Problem

**Find the fewest steps to turn the shelf counts `a` into `b` with one trolley and come back to shelf 1.**

```text
Input       Output
5 2         10
3 0 0 0 0
0 2 0 0 1
```

The surplus to the left of the four gaps is 3, 1, 1 and 1. With `C = 2` they need 2, 1, 1 and 1 trips each way, which is 10 steps.

## Understand The Problem

- A gap is the 1-step stretch between two neighbouring shelves.
- The surplus of a gap is the sum of `a[i] - b[i]` over the shelves left of it.
- A positive surplus must go right, a negative one must come back.

> **Note:** Because you end where you began, every gap is crossed as often to the right as to the left.

## Coming Up With The Solution

### Example 1: one gap with nothing to carry

Take `C = 3`, `a = 0 0 5` and `b = 0 5 0`. The first gap has surplus 0, but you must still pass it to reach shelf 3: 2 steps. The second gap has surplus -5, so 2 trips each way: 4 steps. The total is 6.

**Why this example?** It shows the two separate reasons to cross a gap: to reach a place, and to carry parcels.

### Brute force

Try every order of walking, loading and unloading with a search over all states. The number of shelf contents grows exponentially, so it only works for a handful of parcels.

### Optimal

Look at one gap. Net `|p|` parcels must pass it and each crossing carries at most `C`, so at least `ceil(|p| / C)` crossings go that way, and as many come back. If a wrong shelf lies beyond the gap, at least 1 is needed even when `p` is 0. All these bounds can be reached together, so the answer is their sum over the gaps before the last wrong shelf. Use 64-bit numbers.

## Writing The Solution

Read the input, call `minSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-trolley-to-tidy-shelves-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: giving a gap with zero surplus no steps, although you must walk through it to fix shelves further on.

**When the route looks hard, count how often each single edge must be used.**
