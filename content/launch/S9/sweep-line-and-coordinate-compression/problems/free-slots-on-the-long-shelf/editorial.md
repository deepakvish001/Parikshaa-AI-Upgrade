## Problem

**For each question, count the slots from a to b that no parcel covers.**

```text
Input   Output
3 4     5
2 4     3
3 6     1
10 11   3
1 12
7 9
1 3
2 11
```

The parcels cover slots 2 to 6 and 10 to 11. From 1 to 12 there are 12 slots and 7 are covered, so 5 are free. Slots 7, 8 and 9 are all free.

## Understand The Problem

- Both ends of a parcel and of a question are included.
- Stacked parcels cover a slot only once.
- The parcels stay the same for all questions.

> **Note:** A range from `a` to `b` has `b - a + 1` slots, and covered slots up to `a - 1` must be taken away, not up to `a`.

## Coming Up With The Solution

### Example 1: one parcel inside another

Take parcels (3, 9) and (4, 5) and the question 1 to 10. The second lies inside the first, so there is one block from 3 to 9 with 7 slots. The range has 10 slots, so 3 are free.

**Why this example?** A careless merge would end the block at 5 and report too many free slots.

### Brute force

For each question, clip all parcels to the range and count their union. With 20000 parcels and 20000 questions this is hundreds of millions of steps.

### Optimal

The parcels never change, so prepare once. Sort them and merge into blocks that do not overlap. For each block keep the number of covered slots before it. To find how many are covered up to `x`, binary search the last block starting at or before `x`, then add its part up to `x`. The covered count in a question is the value at `b` minus the value at `a - 1`.

## Writing The Solution

Read the input, call `freeSlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:free-slots-on-the-long-shelf-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: setting a block's end to the new parcel's end instead of the larger one.

**Fixed data and many range questions call for prefix sums, even when the line is huge.**
