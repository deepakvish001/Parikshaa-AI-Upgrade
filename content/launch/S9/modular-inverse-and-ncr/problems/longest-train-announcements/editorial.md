## Problem

**Find the expected sum of the lengths that the announcer reads out.**

```text
Input     Output
4         416666681
5 2 8 1
```

For lengths 5, 2, 8, 1 the chances are 1/2, 1/3, 1 and 1/4, and the weighted sum is 137/12.

## Understand The Problem

- Every order of the trains is equally likely.
- A train as long as the longest so far is not announced.
- The answer adds lengths, not the number of announcements.

> **Note:** `c` is at most 80000, far below the modulus, so it always has an inverse.

## Coming Up With The Solution

### Example 1: a tie at the top

Lengths 3, 7, 7. For 7, two trains are at least 7, so each has chance 1/2. For 3 the count is 3, chance 1/3. The sum is 7/2 + 7/2 + 3/3 = 8.

**Why this example?** The two equal trains split one announcement between them, which shows the tie rule.

### Brute force

Try all `n!` orders. Even 12 trains are already too many.

### Optimal

Linearity of expectation lets us treat each train alone. Train `i` is read exactly when it comes before all other trains of length `a[i]` or more. In a random order each of these `c` trains is first with equal chance, so the chance is `1/c`. Sort the lengths; for a group of equal values `c` is the number from its first position to the end. Add `a[i] * inv[c]`, with all inverses from 1 to `n` built in one pass.

## Writing The Solution

Read the input, call `announcedCoaches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-train-announcements-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting only the longer trains plus one, or giving equal trains different values of `c`.

**For records in a random order, ask who must come after this item.**
