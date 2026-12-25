## Problem

**Find the fewest turns of three parcels that sort the godown, or say it cannot be done.**

```text
Input           Output
7               2
2 3 1 5 6 4 7
```

There are two cycles of length 3 and one shelf that is right. All three cycles are odd, so (7 - 3) / 2 = 2.

## Understand The Problem

- `p[i]` is where the parcel on shelf `i` belongs.
- A turn must move all three parcels.
- The answer is `-1` when no sequence of turns works.

> **Note:** A turn equals two swaps, so it never changes whether the number of swaps needed is even or odd.

## Coming Up With The Solution

### Example 1: two cycles of length 4

Take 8 shelves forming two cycles of 4. Sorting by swaps needs 3 + 3 = 6 swaps. But no cycle is odd, so the bound is 8 / 2 = 4 turns, not 3. One turn can join work from both cycles and leave odd pieces behind.

**Why this example?** Halving the swap count gives 3 here, which is too small, so this case separates the right count from the easy guess.

### Brute force

Search all arrangements level by level, trying every turn. There are `n!` arrangements, so this works only for about 8 shelves.

### Optimal

Split the permutation into cycles. A cycle of even length needs an odd number of swaps, so if the number of even cycles is odd, the whole permutation is odd and turns can never sort it. Otherwise count odd cycles. The goal has `n` cycles, all odd. One turn changes the number of odd cycles by at most 2, and while some cycle is longer than 1 there is always a turn that gains exactly 2: cut two shelves off a long odd cycle, or take from two even cycles to make both odd. So the answer is `(n - odd) / 2`.

## Writing The Solution

Read the input, call `fewestTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-shelf-rotation-fewest-mo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: answering `(n - cycles) / 2`, which forgets that each pair of even cycles costs one extra turn.

**Look for a quantity that one move can raise only by a fixed amount.**
