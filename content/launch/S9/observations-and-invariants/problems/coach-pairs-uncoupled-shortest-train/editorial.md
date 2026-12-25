## Problem

**Find the shortest train that the two moves can give, and the first one in dictionary order.**

```text
Input     Output
cbaabca   a
```

The two `a` in the middle leave, then the two `b`, then the two `c`. One `a` stays.

## Understand The Problem

- Each letter of `s` is one coach.
- A removal needs two equal letters side by side.
- Only `a` and `c` may change places.
- An empty result is printed as `-`.

> **Note:** Swaps do not shorten anything by themselves. Their use is to bring two equal letters together.

## Coming Up With The Solution

### Example 1: a stretch that empties

Take `bacacb`. The first `b` opens a stretch. The coaches `a`, `c`, `a`, `c` flip its two bits and leave both at zero. The last `b` meets an empty stretch, so it cancels the first `b`. Nothing is left.

**Why this example?** No two equal letters touch at the start, yet the whole train disappears.

### Brute force

Try every move from every train that can be reached. The number of such trains grows exponentially, so this works only for about ten coaches.

### Optimal

A `b` blocks everything, so letters can meet only inside one stretch of `a` and `c`. Inside it they move freely, so only the parity of each letter survives. Read the coaches once and keep a stack of stretches. An `a` or a `c` flips a bit of the top stretch. A `b` removes the top stretch if it is empty and has a `b` before it, and otherwise opens a new stretch. Print `a` before `c` in each stretch.

## Writing The Solution

Read the input, call `shortestTrain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-pairs-uncoupled-shortest-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: removing only neighbours that already touch. The pair of `a` in `aca` needs one swap first.

**When moves only cancel and reorder, find what each block can never lose.**
