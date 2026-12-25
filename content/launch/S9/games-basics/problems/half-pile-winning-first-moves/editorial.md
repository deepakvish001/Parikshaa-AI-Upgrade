## Problem

**Count the first moves that leave the second courier in a losing position.**

```text
Input      Output
3          2
10 11 12
```

The piles 10, 11 and 12 have numbers 5, 1, 6. Their XOR is 2, so each pile must change to 7, 3 or 4. Only 3 and 4 are reachable.

## Understand The Problem

- A move takes from one pile and never more than half of it.
- A pile of 1 has no move at all.
- The count is over moves, not over piles, but a pile can give at most one.

> **Note:** The pattern comes from printing Grundy numbers of small piles.

## Coming Up With The Solution

### Example 1: reaching a bigger number

The pile 6 has number 3. Its moves reach 3, 4 and 5 parcels. Their numbers are 0, 2 and 1. So 0, 1 and 2 each appear exactly once.

**Why this example?** It shows that reachable numbers are a block with no repeats.

### Brute force

Search the game over all pile sizes. With sizes up to 10^18 even one table is impossible.

### Optimal

Printing values shows `g(x) = x/2` for even x and `g((x-1)/2)` for odd x, so strip the trailing one bits of x and halve. Let X be the XOR. A pile wins by moving to number `t = g XOR X`. Each number other than its own with `2t + 1 ≤ a[i]` appears exactly once among the reachable sizes, so it adds exactly one move. Since X is not 0, t differs from g.

## Writing The Solution

Read the input, call `countWinningTakes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:half-pile-winning-first-moves-run]]

The time complexity is O(n log a) and the extra space is O(n).

Common mistake: counting only when t is smaller than g. A Grundy number can also go up.

**Print small Grundy values, find the pattern, then ask what each move can reach.**
