## Problem

**Find the turn of the ring that makes the total carrying distance smallest.**

```text
Input       Output
5           1 2
3 4 5 1 1
```

In sample 1 the doors are 2 places ahead for four parcels and 1 place ahead for the last. Turning by 2 leaves only 1 step.

## Understand The Problem

- The offset of a parcel is `(d[i] - i) mod n`: how far clockwise its door is before any turn.
- After a turn by `s`, the offset becomes `x - s` around the circle.
- The cost of offset `x` is `min(x, n - x)`.

> **Note:** Only the number of parcels with each offset matters, not which shelf they are on.

## Coming Up With The Solution

### Example 1: a ring of four places

Let the offsets be 0, 1, 1, 3. At `s = 0` the costs are 0, 1, 1, 1, so the total is 3. At `s = 1` the offsets become 3, 0, 0, 2 and the total is 3 again. At `s = 2` they are 2, 3, 3, 1 with total 5. The best is 3 at `s = 0`.

**Why this example?** It has a tie between two turns, and offsets on both sides of the circle.

### Brute force

Try every turn and add every parcel's distance. That is 10^10 operations for 10^5 parcels.

### Optimal

Raising `s` by 1 lowers every offset by 1. Offsets 1 to `n // 2` get 1 cheaper. Offset 0 and the offsets above `(n + 1) // 2` get 1 dearer. On an odd ring the offset in the middle stays the same. Each group is a range on the circle, so prefix sums over the counts, written twice in a row, give its size at once. Start from the total at `s = 0` and add the change turn by turn.

## Writing The Solution

Read the input, call `bestTurn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turn-the-ring-of-shelves-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the even rule on an odd ring, where one offset does not change at all.

**When all answers for every shift are needed, look at what one more shift changes.**
