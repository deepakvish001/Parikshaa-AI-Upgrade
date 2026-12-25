## Problem

**For each reach, count the cleared heights before the third miss ends the practice.**

```text
Input                     Output
6 3                       1 6 0
150 170 180 175 160 155
165 185 140
```

With reach 165 the misses are at positions 2, 3 and 4. She leaves after position 4 with one clear.

## Understand The Problem

- The height at a position is a miss exactly when it is above the reach.
- If the third miss is at position `p`, she made `p` attempts and cleared `p - 3`.
- With fewer than three misses she clears `n` minus the misses.

> **Note:** So we only need the three earliest positions that are above each reach.

## Coming Up With The Solution

### Example 1: misses that are far apart

Heights `9 1 9 1 9 1` and reach 5. The misses are at positions 1, 3 and 5. She leaves after position 5, so she cleared 5 - 3 = 2 heights. The last height does not count.

**Why this example?** The misses are not in a row, and a later easy height is never tried.

### Brute force

Walk the plan for each athlete. With 100000 of each this is 10 billion steps.

### Optimal

A lower reach misses every height a higher reach misses, and some more. So sort athletes from the highest reach down, and heights from the tallest down. Before an athlete is answered, add the positions of all heights above her reach. Keep the three smallest positions in three variables. Each height is added once, so after sorting the work is linear.

## Writing The Solution

Read the input, call `heightsCleared`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:high-jump-three-misses-and-out-run]]

The time complexity is O((n + q) log(n + q)) and the extra space is O(n + q).

Common mistake: counting three misses in a row, or forgetting the one or two misses of an athlete who never leaves.

**When thresholds only move one way, items only get added, and you keep just what the answer needs.**
